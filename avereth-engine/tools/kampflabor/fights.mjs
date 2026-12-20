import assert from 'node:assert/strict';
import {attackAction,combatTargets,combatSlot,orderedPhase,terminal} from '../../src/combat.js';
import {rawPower} from '../../src/derived.js';
import {skillOf} from '../../src/content.js';
import {fightFeats} from '../../src/v4/feats.js';
import {advance,warning} from './signal.mjs';

export const plans = {
    gd5:['press','basic','paid','guard','kite','routine'],
    tell:['press','basic','guard','kite','routine','watch','stay','leave','read','focus','wrong','jab','answer'],
    bind:['basic','read','jab','answer']
};
// No enemy stat, future roll, or opponent decision in policy. Only action preview, own
// resources, visible target order & positions. The baseline intentionally ignores the signal.
export function options(ctx, focus) {
    const {content,state,enc} = ctx, f = enc.combatants.pc.fixed;
    const known = Object.keys(f.actions).map(id=>skillOf(content,id,state)).filter(Boolean);
    const targets = combatTargets(enc);
    assert.ok(targets.length);
    if (focus) targets.sort((a,b)=>Number(b.id===focus)-Number(a.id===focus));
    for (const {id:target} of targets) {
        const hits=[];
        for (const k of known) {
            if (!k.attack) continue;
            const view = attackAction(ctx,'pc',target,k.id,{validateOnly:true,autoNormalMove:true});
            if (!view.legal || view.approach_only) continue;
            const action = {kind:'attack',target,skill:k.id,...view.move?{move:'closer'}:{}};
            const value=rawPower(k,f.stats,f)*(k.strikes||1)*view.targets.length;
            hits.push({action,value,cost:view.cost,plain:!!(k.basic||k.weapon_attack)});
        }
        if (!hits.length) continue;
        hits.sort((a,b)=>b.value-a.value || a.cost-b.cost);
        const minor = known.find(k=>!k.attack && k.effects.some(e=>['temp_def','incoming_damage_reduction'].includes(e.kind))
            && combatSlot({kind:'skill',skill:k.id},content,state)==='minor');
        return {power:hits[0].action,paid:hits.find(x=>!x.plain)?.action,basic:hits.find(x=>x.plain)?.action,minor};
    }
    const target = targets.find(t=>t.band!=='ENGAGED');
    if (!target) throw Error('No usable attack or approach');
    return {power:{kind:'move',dir:'closer',target:target.id}};
}

export function choose(ctx, policy) {
    const mark = ctx.enc.signal;
    let answer = policy;
    if (mark && ['read','focus','wrong','answer'].includes(policy)) {
        const out = (mark.kind==='sweep') !== (policy==='wrong');
        answer = out ? 'leave' : policy==='answer' ? 'jab' : 'stay';
    }
    const focus = mark && ['focus','jab','answer'].includes(policy) ? mark.id : null;
    const {power,basic,paid,minor} = options(ctx,focus);
    if (policy==='paid') return paid || power;
    // Follow-up for a minor that both moves and reduces damage. At contact a
    // spring punishes distance, but other creatures may also be about to strike.
    if (policy==='layer') {
        const evade=minor?.effects.some(e=>e.kind==='reposition') &&
            minor.effects.some(e=>e.kind==='incoming_damage_reduction');
        policy=evade && mark && (mark.kind==='sweep' || combatTargets(ctx.enc).length>1)
            ? 'guard' : 'watch';
    }
    if (policy==='routine' || policy==='watch') {
        if (policy==='watch' && mark) answer=mark.kind==='sweep'?'leave':'stay';
        else policy=minor?'guard':'kite';
    }
    const act = (policy==='basic' || (mark && answer==='jab')) && basic || power;
    if (act.kind!=='attack' || act.move) return act;
    if (policy==='kite' || (mark && answer==='leave')) {
        const away={...act,move:'away',move_target:mark && policy!=='kite' ? mark.id : act.target};
        if (attackAction(ctx,'pc',act.target,act.skill,{validateOnly:true,move:'away',moveTarget:away.move_target}).legal)
            return away;
    }
    if ((policy==='guard' || (mark && ['stay','jab'].includes(answer))) && minor) {
        if (policy!=='guard' && minor.effects.some(e=>e.kind==='reposition')) return act;
        const phase=[act,{kind:'skill',skill:minor.id,dir:'away',target:act.target}];
        if (!orderedPhase(ctx,phase,{preview:true}).illegal) return {phase};
    }
    return act;
}

function recap(enc,records,mark,act) {
    const summarize = r=>({actor:r.actor,action:r.skill_name||r.skill||r.kind,
        ...(r.move||r.after_move||r.change?{step:r.move||r.after_move||r.change}:{}),
        ...(r.intent?{intent:r.intent,bound:!!r.bound,factor:r.factor}:{}),
        ...(r.why?{why:r.why}:{}),...(r.cost?{cost:r.cost}:{}),
        ...(r.strikes?{hits:r.strikes.map(s=>[s.target,s.hp_before,s.hp_after])}:{})});
    return {warning:warning(mark),act,events:records.map(summarize),x:{...enc.line.x},
        pools:((p)=>[p.hp,p.sta,p.mp])(enc.combatants.pc.current)};
}

export function fight(ctx,mode,policy,first,trace=null) {
    const {enc,state,content}=ctx;
    const opening=advance(ctx,null,mode,first);
    if (trace) trace.push(recap(enc,opening.records,null,null));
    let choice='', next=-1, turns=0, signals=0;
    while (!terminal(enc)) {
        assert.equal(enc.current,'pc');
        assert.ok(++turns<=60,'nonterminal fight');
        const mark=enc.signal;
        const act=choose(ctx,policy);
        const r=advance(ctx,act,mode,first);
        if (trace) trace.push(recap(enc,r.records,mark,act));
        if (mark && ++signals===1) {
            choice = describe(act);
            next=enc.combatants.pc.current.hp;
        }
    }
    const pc=enc.combatants.pc, own=enc.log.filter(r=>r.actor==='pc');
    const outcome=pc.current.defeated ? 'loss' : pc.current.escaped ? 'flee' :
        enc.escaped.length ? 'escape' : Object.values(enc.combatants).some(c=>c.current.surrendered) ? 'surrender' : 'win';
    if (outcome==='win') assert.ok(Object.values(enc.combatants).every(c=>c.id==='pc'||c.current.defeated));
    const spend=k=>own.reduce((n,r)=>n+(r.cost?.resource===k?r.cost.amount:0),0);
    const proofs=Object.keys(fightFeats(state,content,enc)[0]?.d?.proofs||{}).sort().join('+');
    return {outcome,turns,round:enc.log.at(-1).round,hp:pc.current.hp,sta:spend('sta'),mp:spend('mp'),
        arrows:own.reduce((n,r)=>n+(r.ammo?.used||0),0),signals,choice,next,proofs,
        bound:enc.log.filter(r=>r.bound).length,miss:enc.log.filter(r=>r.intent&&r.kind==='hold').length};
}

export function describe(act) {
    if (act.phase) return act.phase.map(describe).join('+');
    return [act.target,act.skill||act.kind,act.move].filter(Boolean).join('/');
}
