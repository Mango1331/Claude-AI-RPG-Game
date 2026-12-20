// Named population specials. All definitions are checked here, never supplied by a
// planner. The encounter owns a copy of the exact table the player saw.
import {fieldEdge,spendField} from './battlefield.js';
import {canFight, lineBand, visibleToPc} from '../party_line.js';

const distances = ['ENGAGED','SHORT','MEDIUM','LONG'];
const attack = pct => ({kind:'attack',pct,steps:0});
const miss = {kind:'miss',pct:0,steps:0,why:'Out of reach'};
const step = (kind,pct) => ({kind,pct,steps:1});
const definition = (id,eligibility,trigger,branches,publicCue) => ({
    id,revision:1,trigger,eligibility,targetKind:id==='swarm'?'opponent':'pc',
    branches:branches.map((branch,i)=>({band:distances[i],...branch})),
    limit:id==='swarm'?'attack':id==='rush'?'duel':'life',publicCue,
});
const steal = {kind:'steal',pct:0,steps:0};
const catalogue = {
    raid:definition('raid','wolf','wounded',[attack(100),steal,steal,steal],
        'Goes for the herbs next turn'),
    sweep:definition('sweep','bear','contact',[attack(120),miss,miss,miss],
        'Heavy sweep at you next turn · stronger in contact, misses from SHORT.'),
    spring:definition('spring','feline','contact',[attack(100),step('leap',120),miss,miss],
        'Spring at you next turn · ordinary in contact, stronger leap from SHORT, misses beyond.'),
    swarm:definition('swarm','arthropod','natural',[attack(100),miss,miss,miss],
        'Two stings above half health, one at half or below.'),
    // GD5 is still the sole writer for the boar.
    rush:definition('rush','boar','duel',[{kind:'stop',pct:0,steps:0,why:'Jammed'},step('leap',100),
        {...miss,steps:1},{...miss,steps:1}],'Head lowered · straight rush next turn. Close to jam, open the distance to evade or guard at SHORT.'),
};

function pattern(id) {
    return typeof id==='string' && Object.hasOwn(catalogue,id) ? catalogue[id] : null;
}
export function checkSignature({tactic,body}) {
    if (tactic!=null && (!pattern(tactic) || pattern(tactic).eligibility!==body)) throw new Error('Invalid monster signature for '+body);
}
export function signatureOf(entity) {
    const p=entity.profile, spec=pattern(entity.tactic);
    return spec && p.type==='elite' && ['F','E'].includes(p.rank) && p.anchor===spec.eligibility &&
        p.attack?.range==='ENGAGED' ? spec.id : null;
}
export const rushCue=catalogue.rush.publicCue;

export function swarmCount(c) {
    if (c?.model!=='creature' || c.fixed.tactic!=='swarm' || c.fixed.attack?.range!=='ENGAGED' ||
        c.current.hp<=0 || c.current.defeated || c.current.escaped || c.current.surrendered) return 0;
    return c.current.hp*2>c.fixed.max_hp ? 2 : 1;
}
export function swarmCue(c) {
    const count=swarmCount(c);
    return count ? (count===2?'Dense swarm · 2 stings':'Scattered swarm · 1 sting')+
        ' · 1 at ≤ '+Math.floor(c.fixed.max_hp/2)+' HP' : '';
}

export function patternBranch(plan,band) {
    if (plan.secured) return {kind:'stop',pct:0,steps:0,why:'Rope secured'};
    const table=plan.branchTable || pattern(plan.patternRef)?.branches;
    return table?.find(b=>b.band===band) || miss;
}

// Concealment here is relative to the observer. Being unseen by the player
// never prevents the attacker seeing their target or following through.
export function seesOpponent(state,id) {
    // In a fight a recorded observer can see through the general concealment
    // left over from entering the scene. The inverse flag hides the NPC only.
    return !state?.scene?.concealed?.includes('pc') || state.scene.awareness?.[id]==='aware';
}
function activePair(enc,id,state) {
    const me=enc.combatants[id], pc=enc.combatants.pc;
    return enc.line && seesOpponent(state,id) && canFight(enc,id,'pc') && me.side==='hostile' &&
        [me,pc].every(c=>c.current.hp>0 && !c.current.peace && c.current.cover!=='full' &&
            Number.isSafeInteger(enc.line.x[c.id])) &&
        !(me.current.priority?.kind==='target' && me.current.priority.target!=='pc');
}
export function visiblePatterns(state,enc=state?.encounter) {
    if (!enc?.line || enc.negotiation) return [];
    const result=[];
    for (const id of enc.order || []) {
        const me=enc.combatants[id], plan=enc.pending?.[id];
        if ((!plan && me?.current?.rush!=='ready') || id==='pc' || !visibleToPc(state,id) || !activePair(enc,id,state)) continue;
        if (me.fixed.tactic==='rush' && me.current.rush==='ready' && Object.keys(enc.combatants).length===2)
            result.push({id:enc.id+'/'+id+'/rush',actor:id,patternRef:'rush',targetRef:'pc',cue:rushCue});
        else if (plan && !plan.closed) {
            if (plan.patternRef==='raid' && !inReach(enc,plan)) continue;
            const cue=catalogue[plan.patternRef].publicCue;
            const details=plan.patternRef==='raid' ? raidForecast(enc,plan) : {};
            const {actor,patternRef,targetRef,anchorRef}=plan;
            result.push({id:plan.id,actor,patternRef,targetRef,cue,...details,...(anchorRef ? {anchorRef} : {}),
                ...(plan.secured ? {secured:true} : {}),branchTable:(plan.branchTable || catalogue[patternRef].branches).map(b=>({...b}))});
        }
    }
    return result;
}

export function announcePattern(ctx,accepts) {
    const {state,enc}=ctx;
    if (!ctx.c || !enc.line || enc.pending || enc.negotiation || enc.observe) return;
    for (let i=1;i<enc.order.length;i++) {
        const id=enc.order[(enc.turn_index+i)%enc.order.length], me=enc.combatants[id];
        const spec=pattern(me.fixed.tactic);
        if (spec?.limit!=='life' || me.current.patternSpent || !visibleToPc(state,id) || !activePair(enc,id,state)) continue;
        if (spec.trigger==='contact' && lineBand(enc.line,id,'pc')!=='ENGAGED') continue;
        if (spec.trigger==='wounded' && (me.current.hp>=me.fixed.max_hp ||
            state.objects?.[enc.field?.cargoRef]?.fieldCargo?.guard!==id ||
            !inReach(enc,{actor:id,anchorRef:enc.field?.anchorRef,cargoRef:enc.field?.cargoRef}) || !ropeNear(enc))) continue;
        if (!accepts(id)) continue;
        const turn=me.current.patternTurns || 0;
        enc.pending={[id]:{
            id:[enc.id,id,spec.id,spec.revision,turn].join('/'),actor:id,patternRef:spec.id,
            targetRef:'pc',issuedAt:enc.round_marker,answerTurn:state.turn,dueActorTurn:turn+1,
            visibility:'public',branchTable:spec.branches.map(b=>({...b})),revision:spec.revision,
            sourceRef:state.entities[id]?.special || id,
            ...(spec.id==='raid' ? {anchorRef:enc.field.anchorRef,cargoRef:enc.field.cargoRef,reference:raidReference} : {}),
        }};
        me.current.patternSpent=true;
        return;
    }
}

// Irreversible invalidations remain bound to the slot until it is consumed.
// An actor that has left the order no longer owns a slot.
export function checkPending(enc,state) {
    for (const plan of Object.values(enc.pending || {})) {
        const c=enc.combatants[plan.actor];
        if (!c || !enc.order.includes(plan.actor) || c.current.defeated || c.current.escaped ||
            c.current.peace || c.current.surrendered || enc.combatants.pc.current.escaped) delete enc.pending;
        else if (!activePair(enc,plan.actor,state) || plan.targetRef!=='pc' || plan.patternRef!==c.fixed.tactic)
            plan.closed='Lost target';
        else if (plan.patternRef==='raid' && !inReach(enc,plan)) plan.closed='No herbs within reach';
    }
}

export function takePattern(enc,id) {
    const c=enc.combatants[id], plan=enc.pending?.[id];
    if (pattern(c.fixed.tactic)?.limit==='life') c.current.patternTurns=(c.current.patternTurns||0)+1;
    if (!plan) return null;
    delete enc.pending;
    if (plan.dueActorTurn!==c.current.patternTurns) plan.closed='Turn passed';
    return plan;
}

// Persist expenditure at publication. The bestiary records only witnessed
// follow-throughs, never unused branches or a vanished warning.
export function patternMemory(s,enc,records,emit) {
    for (const c of Object.values(enc.combatants)) {
        const e=s.entities[c.id];
        if (!e?.special || !signatureOf(e)) continue;
        const set={};
        if (c.current.patternSpent && !e.patternSpent) set.patternSpent=true;
        if ((c.current.uncreditedHeal || 0)!==(e.uncreditedHeal || 0)) set.uncreditedHeal=c.current.uncreditedHeal || 0;
        const r=records.findLast(r=>r.actor===c.id && (r.pattern===e.tactic && !['lost','step'].includes(r.branch)
            || e.tactic==='rush' && ['stop','charge','miss'].includes(r.rush)));
        if (r && visibleToPc(s,c.id)) {
            const observation={patternRef:e.tactic,branch:r.branch || r.rush,
                ...(e.tactic==='swarm'?{stings:r.strikes.length}:{})};
            if (JSON.stringify(e.observedPattern)!==JSON.stringify(observation)) set.observedPattern=observation;
        }
        if (Object.keys(set).length) emit({t:'entity.updated',d:{id:c.id,set}});
    }
}
export function bestiary(e) {
    const o=e?.observedPattern;
    if (!o || o.patternRef!==e.tactic) return '';
    const action=o.patternRef==='swarm' ? 'swarm · '+o.stings+' sting'+(o.stings===1?'':'s') :
        o.patternRef+' · '+({attack:'struck in contact',leap:'leapt from one step away',charge:'charged',
            stop:'jammed',miss:'fell short',secured:'foiled by the rope',steal:'stole herbs and healed'}[o.branch] || o.branch);
    return ' · Bestiary · '+action;
}

// Fixed L7 reference, never read from the player's build. A starting warrior's
// ordinary strike (STR 21, ATK 8) against the L7 elite wolf, DEF 1, variance 1,
// no cover or crit. round(4 + 21 × 1.25 + 8 - 1) = 37.
export const raidReference=37;
function inReach(enc,plan) {
    const f=enc.field;
    return f?.kind==='wagon' && f.stock>0 && f.capacity>0 && f.anchorRef===plan.anchorRef &&
        f.cargoRef===plan.cargoRef && f.interactions.includes('secure') &&
        Math.abs(enc.line.x[plan.actor]-fieldEdge(enc))<=1.5;
}
function ropeNear(enc) {
    // Each bank has a handle on the tile adjacent to the edge, plus MEDIUM reach.
    return Math.abs(enc.line.x.pc-fieldEdge(enc))<=2.5;
}
export function raidHealingLimit(plan,field) {
    return Math.floor(plan.reference*field.stock/field.capacity);
}
function raidForecast(enc,plan) {
    const c=enc.combatants[plan.actor], f=enc.field;
    const healing=Math.min(c.fixed.max_hp-c.current.hp,raidHealingLimit(plan,f));
    return {stock:f.stock,healing,rope:ropeNear(enc),cue:plan.secured?'Rope secured · grab blocked':
        catalogue.raid.publicCue+' · '+f.stock+' at risk, heals '+healing+' HP · strikes you instead in contact. '+
        (ropeNear(enc)?'Secure the rope to stop both.':'Rope out of reach.')};
}

export function secureChoice(state,enc=state?.encounter) {
    if (!enc || enc.current!=='pc') return null;
    const plan=visiblePatterns(state,enc).find(p=>p.patternRef==='raid' && !p.secured);
    return plan ? {kind:'secure',anchorRef:plan.anchorRef,intentId:plan.id} : null;
}
export function secureRope(ctx,act) {
    const {state,enc}=ctx;
    const plan=Object.values(enc.pending || {}).find(p=>p.id===act.intentId && p.anchorRef===act.anchorRef);
    if (!plan || plan.patternRef!=='raid' || secureChoice(state,enc)?.intentId!==act.intentId)
        return {illegal:'No such grab is pending at this wagon.'};
    if (!ropeNear(enc)) return {illegal:'The handle on this bank is beyond MEDIUM.'};
    plan.secured=true;
    const text='Rope secured against this grab. Crossing hits still cost cargo.';
    const objectiveDelta={kind:'secure',anchorRef:plan.anchorRef,intentId:plan.id,text};
    return {round:enc.round,actor:'pc',phase_slot:'major',kind:'secure',anchorRef:plan.anchorRef,
        intentId:plan.id,skill_name:'Secure the rope',why:text,objectiveDelta};
}
export function stealCargo(enc,plan) {
    const thief=enc.combatants[plan.actor], before=thief.current.hp;
    const {stock,healing}=raidForecast(enc,plan);
    const stolen=spendField(enc,stock);
    thief.current.hp+=healing;
    thief.current.uncreditedHeal=(thief.current.uncreditedHeal || 0)+healing;
    return {round:enc.round,actor:plan.actor,kind:'steal',pattern:'raid',branch:'steal',
        anchorRef:plan.anchorRef,intentId:plan.id,stolen,healed:healing,before,after:thief.current.hp,
        fieldImpact:{anchorRef:plan.anchorRef,before:stock,after:enc.field.stock,spent:stolen},
        why:'Stole '+stolen+(stolen===1?' dose':' doses')+' · recovered '+healing+' HP'};
}

// A standalone choice is as precise as a click. Additional actions, speech,
// negation and uncertainty stay with the ordinary planner.
export function ropeWords(text) {
    return /^(?:(?:I )?(?:secure|pull|tighten) (?:the )?(?:wagon )?rope|(?:ich )?(?:sichere (?:das )?(?:wagen|sicherungs)?seil|ziehe am (?:wagen|sicherungs)?seil|ziehe (?:die )?plane zu)|seil sichern)[.!]?$/iu.test(text.trim());
}
