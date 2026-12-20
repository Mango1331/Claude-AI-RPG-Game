const bands = ['ENGAGED','SHORT','MEDIUM','LONG'];
export function relation(line, from, to) {
    const dx = line.x[to] - line.x[from];
    if (!Number.isSafeInteger(dx)) throw new Error('Missing combat position');
    const steps = Math.abs(dx);
    return {dx, steps, band:bands[Math.min(3,steps)]};
}
export const lineBand = (line,a,b) => relation(line,a,b).band;
export function recentlyAlert(s,id,content) {
    const w=s.entities[id]?.wary;
    return !!w && s.clock.minute-(w.minute??0)<(content?.rules?.combat?.wary_min??360);
}
export const visibleToPc = (s,id) => id==='pc' || !s?.scene?.concealed?.includes(id);
// A hit still happened when its source went out of sight. Keep the receipt
// for visible recipients without the attacker's ID, technique or movement.
export function observedRecord(state,r) {
    if (!state?.scene?.concealed?.length) return r;
    const seen=id=>visibleToPc(state,id);
    if (!seen(r.target)) return null;
    const strikes=r.strikes?.filter(s=>seen(s.target));
    if (r.strikes?.length && !strikes.length) return null;
    if (seen(r.actor)) return strikes ? {...r,strikes} : r;
    if (r.kind!=='attack' || !strikes?.length) return null;
    return {round:r.round,actor:null,unseen:true,kind:'attack',skill_name:'strike',strikes};
}
// Keep a spectator's actual side and raw distance when a projected band is written back.
export function syncSpectator(enc, id, band, left=false) {
    const line=enc?.line;
    if (!line || id==='pc' || enc.combatants[id]) return;
    if (left) { delete line.x[id]; return; }
    if (!bands.includes(band)) return;
    if (Number.isFinite(line.x[id]) && (!band || lineBand(line,'pc',id)===band)) return;
    line.x[id]=line.x.pc+(line.x[id]<line.x.pc?-1:1)*bandSteps(band);
}
const bandSteps = b => bands.includes(b) ? bands.indexOf(b) : 2;

export function startLine(s,enc,members) {
    const line = {x:{pc:0}};
    const ids = [...new Set([...s.scene.present,...Object.keys(enc.combatants)])].filter(id=>id!=='pc');
    const member = id => members.find(m=>m.who===id);
    // A combatant without a band starts at MEDIUM. Bystanders need a known position:
    // neither an unlocated person nor an old body acquires a range by standing in scene.present.
    for(const id of ids) {
        const entity=s.entities?.[id], band=s.scene.positions[id]?.band;
        const placed=['npc','creature'].includes(entity?.kind) && !['dead','expired'].includes(entity.status) && bands.includes(band);
        if(!member(id) && (enc.combatants[id] || placed)) line.x[id]=bandSteps(band);
    }
    const foes = ids.filter(id=>visibleToPc(s,id) && !member(id) && enc.combatants[id]?.side==='hostile').map(id=>line.x[id]);
    for (const id of ids) if (member(id)) line.x[id] = memberX(0, s.scene.positions[id]?.band, member(id).formation, foes);
    return line;
}
/**
 * User29 P05 (Fachplan §6 P05, §10 F3, GPT-FP01): where a companion stands on the line, from Alaric's x. Only the
 * formation and the band the scene gives him, never words of a story: rear behind Alaric as before (−band); front one
 * step toward the foes, at most to the nearest foe; without a formation beside Alaric where he has no band or ENGAGED,
 * else on Alaric's side at that very distance (SHORT −1, MEDIUM −2, LONG −3: SHORT stays SHORT). With foes on both sides
 * "his side" is the side away from the nearest visible foe, without a wall at the original start.
 */
export function memberX(pcX, band, formation, foeXs) {
    const near = foeXs.length ? foeXs.reduce((a,b)=>Math.abs(b-pcX)<Math.abs(a-pcX) ? b : a) : null;
    const toward = near==null || near===pcX ? 1 : Math.sign(near-pcX);
    let x;
    if (formation==='rear') x = pcX - toward*bandSteps(band);
    else if (formation==='front') x = near!=null && near===pcX ? pcX : pcX + toward;
    else if (!bands.includes(band) || band==='ENGAGED') x = pcX;
    else x = pcX - toward*bands.indexOf(band);
    return x;
}

const samePair = ([x,y],a,b) => (x===a && y===b) || (x===b && y===a);
export function protectedPair(enc,a,b) {
    return (enc.agreements || []).some(g=>g.pairs?.some(pair=>samePair(pair,a,b)) && !g.breaches?.some(pair=>samePair(pair,a,b)));
}
export function canFight(enc,a,b,{renew=false}={}) {
    const left=enc.combatants[a], right=enc.combatants[b];
    return [left,right].every(c=>c && !c.current.defeated && !c.current.escaped && !c.current.surrendered && c.side!=='neutral')
        && (left.side==='hostile') !== (right.side==='hostile') && (renew || !protectedPair(enc,a,b));
}

// The direction denotes the walk, including for 'away'. Only a named target binds an identity.
export function projectedStep(enc, actor, dir, target=null, {state, direction, after=false}={}) {
    const {x}=enc.line, from=x[actor], closer=dir==='closer';
    const fail=(reason,illegal)=>({reason,illegal});
    const selected=direction==='left'?-1:direction==='right'?1:0;
    if (!Number.isSafeInteger(from) || (!closer && dir!=='away') || (direction!=null && !selected))
        return fail('direction','Invalid direction.');
    const known=id=>actor!=='pc' || visibleToPc(state,id);
    // A deliberate opening against a neutral target activates that reference
    // for the opening only. No bystander supplies a side or becomes hostile.
    const opening = actor==='pc' && enc.trigger?.actor==='pc' && !enc.trigger.engage &&
        !enc.log?.some(r=>r.actor==='pc') ? enc.trigger.target : null;
    const others=Object.keys(enc.combatants).filter(id=>{
        if (!known(id)) return false;
        const c=enc.combatants[id];
        return canFight(enc,actor,id) || (id===opening && c.side==='neutral' &&
            !c.current.escaped && !c.current.defeated && !c.current.surrendered && !protectedPair(enc,actor,id));
    });
    const c=enc.combatants[target];
    if (target!=null && (!known(target) || actor===target || !Number.isSafeInteger(x[target]) ||
        (c && (c.current.escaped || c.current.surrendered || (c.current.defeated && !after)))))
        return fail('target','No valid movement target.');
    const refs=target==null?others:[target];
    if (!refs.length) return fail('target','No opponent to run from or to.');
    const deltas=refs.map(id=>x[id]-from);
    const dirs=new Set(deltas.filter(d=>d && (closer || Math.abs(d)<3)).map(d=>Math.sign(d)*(closer?1:-1)));
    const contact=!closer && deltas.includes(0);
    if (!dirs.size && !contact) {
        if (closer) return {from,to:from,reason:'contact'};
        return fail('limit','Already at LONG. Flee to leave the encounter.');
    }
    if (selected) {
        if (!dirs.has(selected) && !contact) return fail('direction','The chosen direction no longer fits the move.');
        return {from,to:from+selected};
    }
    // A contact can be left either way. Prefer the side away from other foes when unambiguous.
    if (contact && actor==='pc') for (const id of others) if (x[id]!==from) dirs.add(Math.sign(from-x[id]));
    if (dirs.size>1) return fail('side','Choose which side or opponent to move towards or away from.');
    const sign=[...dirs][0] || (enc.combatants[actor].side==='hostile'?1:-1);
    return {from,to:from+sign};
}

export function projectMove(enc, actor, dir, target, opts={}) {
    const first=projectedStep(enc,actor,dir,target,opts);
    if (first.illegal) return first;
    if (first.from===first.to) return {reason:'contact',illegal:opts.sprint?'One step already reaches: a sprint is two steps.':'Already ENGAGED. No step is possible.'};
    if (!opts.sprint) return first;
    const line={x:{...enc.line.x,[actor]:first.to}};
    const direction=first.to<first.from?'left':'right';
    const second=projectedStep({...enc,line},actor,dir,target,{...opts,direction});
    if (second.illegal || second.to===first.to)
        return {reason:second.reason,illegal:second.illegal?'Sprint: '+second.illegal:'One step already reaches: a sprint is two steps.'};
    return {from:first.from,via:first.to,to:second.to};
}

export function placeActor(enc,actor,to) {
    if(enc.line.x[actor]!==to) enc.combatants[actor].current.cover='none';
    enc.line.x[actor]=to;
    projectBands(enc);
}

// Old HUD/formatter fields are projections of the single persisted geometry.
export function projectBands(enc) {
    for(const c of Object.values(enc.combatants)) c.current.band=lineBand(enc.line,'pc',c.id);
}
export function stepLine(enc,actor,dir,target,opts) {
    const step=projectMove(enc,actor,dir,target,opts);
    if(step.illegal) return step;
    placeActor(enc,actor,step.to);
    return {...step,change:step.from+' → '+step.to};
}
/**
 * Whom this actor goes for in its Turn: a declared target, the one who struck its charge, its own last attacker, else
 * the nearest foe. .279 (User22 R5, K3): reaches(id) is the product's own legality of striking that foe in this Turn
 * (src/combat.js reachesThisTurn: its attack after at most its one normal step; skills, weapon, resources, cover,
 * relation). A last attacker it cannot reach this Turn gives way to one it can, the latest of its other attackers first,
 * else the nearest; only when none is in reach does it go after its last attacker (Kampf 3: the Chief left Dole at his
 * side every round to walk after the mage and never struck). A declared target or charge is kept as declared.
 * .282 K9 (S1): pursue(attacker, inReach) lets a tactically minded actor keep a dangerous attacker from range.
 */
export function lineTarget(enc,actor,{instinctive=false,reaches=null,pursue=null}={}) {
    const c=enc.combatants[actor], p=c.current.priority;
    const targets=enc.order.filter(id=>canFight(enc,actor,id) && enc.combatants[id].current.cover!=='full');
    const harm=who=>enc.log?.findLast(r=>targets.includes(r.actor) && r.strikes?.some(k=>k.target===who))?.actor;
    if(p?.kind==='target' && targets.includes(p.target)) return p.target;
    if(p?.kind==='protect' && harm(p.target)) return harm(p.target);
    const attacker=harm(actor);
    if (attacker && instinctive && c.model==='creature' && !c.fixed.sapient && c.fixed.attack?.range==='ENGAGED') {
        const engaged=targets.filter(id=>lineBand(enc.line,actor,id)==='ENGAGED');
        if (engaged.length && !engaged.includes(attacker)) return engaged[0];
    }
    if (attacker && reaches && !reaches(attacker)) {
        const inReach=targets.filter(id=>id!==attacker && reaches(id));
        // .282 K9 (S1, GPT-282-02, ENT-382): a tactically minded actor may keep after a dangerous attacker from range
        // (combat.js pursuesRanged); an instinctive one, and any other case, takes the foe in reach as since .279
        if (inReach.length && !(pursue && pursue(attacker,inReach))) {
            const struck=id=>enc.log.findLastIndex(r=>r.actor===id && r.strikes?.some(k=>k.target===actor));
            const near=id=>Math.abs(enc.line.x[id]-enc.line.x[actor]);
            return inReach.sort((a,b)=>struck(b)-struck(a) || near(a)-near(b))[0];
        }
    }
    if (attacker) return attacker;
    const ref=p?.kind==='protect' && enc.combatants[p.target] ? p.target : actor;
    return targets.sort((a,b)=>Math.abs(enc.line.x[a]-enc.line.x[ref])-Math.abs(enc.line.x[b]-enc.line.x[ref]))[0];
}

export function renewedTerms(enc,a,b) {
    return (enc.agreements || []).map(g=>g.pairs?.some(pair=>samePair(pair,a,b)) &&
        !g.breaches?.some(pair=>samePair(pair,a,b)) ? {...g,breaches:[...(g.breaches || []),[a,b]]} : g);
}
