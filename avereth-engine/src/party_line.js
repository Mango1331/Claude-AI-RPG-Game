const bands = ['ENGAGED','SHORT','MEDIUM','LONG'];
export const lineBand = (line,a,b) => bands[Math.min(3,Math.abs(line.x[a]-line.x[b]))];
const bandSteps = b => bands.includes(b) ? bands.indexOf(b) : 2;

export function startLine(s,enc,members) {
    const line = {lo:-3,hi:3,x:{pc:0}};
    const ids = [...new Set([...s.scene.present,...Object.keys(enc.combatants)])].filter(id=>id!=='pc');
    const member = id => members.find(m=>m.who===id);
    // everyone else on the far side at the band the scene gives them (as before)
    for (const id of ids) if (!member(id)) line.x[id] = bandSteps(s.scene.positions[id]?.band);
    const foes = ids.filter(id=>!member(id) && enc.combatants[id]?.side==='hostile').map(id=>line.x[id]);
    for (const id of ids) if (member(id)) line.x[id] = memberX(0, s.scene.positions[id]?.band, member(id).formation, foes, line);
    return line;
}
/**
 * User29 P05 (Fachplan §6 P05, §10 F3, GPT-FP01): where a companion stands on the line, from Alaric's x. Only the
 * formation and the band the scene gives him, never words of a story: rear behind Alaric as before (−band); front one
 * step toward the foes, at most to the nearest foe; without a formation beside Alaric where he has no band or ENGAGED,
 * else on Alaric's side at that very distance (SHORT −1, MEDIUM −2, LONG −3: SHORT stays SHORT). With foes on both sides
 * "his side" is the side away from the nearest foe; within the line's bounds (lo, hi), the nearest x there of that side.
 */
export function memberX(pcX, band, formation, foeXs, {lo=-3,hi=3}={}) {
    const near = foeXs.length ? foeXs.reduce((a,b)=>Math.abs(b-pcX)<Math.abs(a-pcX) ? b : a) : null;
    const toward = near==null || near===pcX ? 1 : Math.sign(near-pcX);
    let x;
    if (formation==='rear') x = pcX - toward*bandSteps(band);
    else if (formation==='front') x = near!=null && near===pcX ? pcX : pcX + toward;
    else if (!bands.includes(band) || band==='ENGAGED') x = pcX;
    else x = pcX - toward*bands.indexOf(band);
    return Math.max(lo, Math.min(hi, x));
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

export function projectedStep(enc,actor,dir,target=null) {
    const line=enc.line, from=line.x[actor];
    let sign;
    if (target && Number.isFinite(line.x[target])) sign=Math.sign(line.x[target]-from);
    else {
        const directions=new Set(Object.keys(enc.combatants).filter(id=>canFight(enc,actor,id)).map(id=>Math.sign(line.x[id]-from)).filter(Boolean));
        if (directions.size>1) return {illegal:'Choose which side or opponent to move towards or away from.'};
        sign=[...directions][0] || 0;
    }
    if (!sign && dir==='closer') return {from,to:from};
    if (!sign) sign=enc.combatants[actor].side==='hostile' ? -1 : 1;
    const to=from+(dir==='closer'?sign:-sign);
    if(to<line.lo || to>line.hi) return {illegal:'The edge of the encounter is reached. Flee to leave it.'};
    return {from,to};
}

// Old HUD/formatter fields are projections of the single persisted geometry.
export function projectBands(enc) {
    for(const c of Object.values(enc.combatants)) c.current.band=lineBand(enc.line,'pc',c.id);
}
export function stepLine(enc,actor,dir,target) {
    const step=projectedStep(enc,actor,dir,target);
    if(step.illegal) return step;
    enc.line.x[actor]=step.to;
    if(step.from!==step.to) enc.combatants[actor].current.cover='none';
    projectBands(enc);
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
