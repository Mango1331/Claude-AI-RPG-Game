// Fixed situations, not a population generator. All action resolution belongs to A0.
import assert from 'node:assert/strict';
import {setup} from '../../../sim/combat.mjs';
import {skillOf} from '../../../../src/content.js';
import {rawPower} from '../../../../src/derived.js';
import {Dice} from '../../../../src/rng.js';
import * as C from '../../../../src/combat.js';

// Unambiguous pairs. "focus" is deliberately extreme and style-specific.
const kits = {
    shield: ['warrior', 'warrior.guard', 'warrior.heavy_slash', 'STR'],
    longsword: ['warrior', 'warrior.wake_cut', 'warrior.stormstep', 'STR'],
    dagger: ['rogue', 'rogue.blind_angle', 'rogue.twin_fang', 'AGI'],
    bow: ['rogue', 'rogue.reedline_shot', 'rogue.evasive_step', 'PER'],
    runebook: ['mage', 'mage.flame_lance', 'mage.arcane_wave', 'INT'],
    staff: ['mage', 'mage.forked_ember', 'mage.thunderstone', 'INT'],
};
export const styles = Object.keys(kits);
export const builds = ['favored','balanced','focus'];
export function build(style, level, weights) {
    const [cls, first, second, main] = kits[style];
    const split = {
        warrior:{STR:2,VIT:2,AGI:1}, mage:{INT:2,WIL:1,VIT:2},
        rogue: style==='bow' ? {PER:2,AGI:1,VIT:2} : {AGI:2,PER:1,VIT:2},
    };
    assert.ok(builds.includes(weights));
    const stats = {favored: undefined, balanced: split[cls], focus: {[main]:1}}[weights];
    const direction = {warrior:'offense',mage:'arcane',rogue:'precision'}[cls];
    return {class:cls, level, skills:[first, second], stats,
        ...(level>=15 ? {evolution:'normal',direction} : {})};
}

export const foes = enc => Object.values(enc.combatants).filter(f => f.side==='hostile');
export const start = (content, situation, seed) => {
    const ctx = setup(content, situation, seed);
    // The trigger is an open engagement, never an attack or an ambush.
    assert.ok(ctx.enc.trigger.engage && !ctx.enc.ambush);
    ctx.enc.trigger_done = true;
    const stop = C.runCombat(ctx, null);
    assert.ok(!stop.illegal && !stop.records.some(r=>r.illegal || r.actor==='pc'));
    assert.ok(C.terminal(ctx.enc) || (stop.stopped==='pc_turn' && ctx.enc.current==='pc'));
    return ctx;
};

// Do not expose the real dice cursor to a policy or to the legality preview.
// Only ordinary attacks, skills and steps here, no inventory mutation.
export function view(ctx) {
    return {...ctx, dice:new Dice(0), state:{...ctx.state, rng:{seed:0,n:0}}};
}
export function preview(ctx, phase) {
    const result = C.orderedPhase(view(ctx), phase, {preview:true});
    return result.illegal || result.records.some(r=>r.illegal) ? null : result.records;
}
const known = ctx => Object.keys(ctx.enc.combatants.pc.fixed.actions)
    .map(id=>skillOf(ctx.content, id, ctx.state));
const step = (target, dir) => ({kind:'move',dir,target});
export const label = phase => phase.map(a => a.skill || a.dir || a.kind).join('+');

// A shortlist, not every HUD permutation. Rank by own raw damage (area only
// counts targets really reached in preview), tie by cheaper action, then kit order.
export function attacks(ctx, basic=false) {
    const {enc} = ctx;
    const pc = enc.combatants.pc.fixed;
    const targets = C.activeHostiles(enc).sort((a,b)=>a.current.hp-b.current.hp);
    const orders = [];
    for (const foe of targets) {
        for (const skill of known(ctx).filter(k=>k.attack)) {
            const attack = {kind:'attack',target:foe.id,skill:skill.id};
            let phase = [attack], check = preview(ctx, phase);
            if (!check) {
                phase = [step(foe.id,'closer'),attack];
                check = preview(ctx, phase);
            }
            if (!check) continue;
            const record = check.at(-1);
            const power = rawPower(skill,pc.stats,pc) * (skill.strikes || 1) * (record.targets?.length || 1);
            const priority = Number(basic && Boolean(skill.basic || skill.weapon_attack));
            orders.push({phase,priority,power,cost:record.cost?.amount || 0});
        }
        if (orders.length && !known(ctx).some(k=>k.range?.area)) break;
    }
    orders.sort((a,b)=>b.priority-a.priority || b.power-a.power || a.cost-b.cost);
    return orders.map(o=>o.phase);
}

export function pick(ctx, tactic='press') {
    assert.ok(['press','basic','protect'].includes(tactic));
    const phase = attacks(ctx, tactic==='basic')[0];
    const target = C.activeHostiles(ctx.enc)[0].id;
    if (!phase) {
        const approach = [step(target,'closer')];
        return preview(ctx, approach) ? approach : [{kind:'flee'}];
    }
    if (tactic==='protect' && phase.length===1) {
        for (const k of known(ctx).filter(k=>!k.attack)) {
            const skill = {kind:'skill',skill:k.id,
                ...(k.effects.some(e=>e.kind==='reposition') ? {dir:'away',target} : {})};
            const pair = [...phase,skill];
            if (C.combatSlot(skill,ctx.content,ctx.state)==='minor' && preview(ctx,pair)) return pair;
        }
    }
    return phase;
}

// Separate error, truncation, escape, surrender and actual kills, including on PC loss.
export function result(enc, error=null) {
    const pc = enc.combatants.pc, hs = foes(enc);
    const killed = hs.filter(f=>f.current.defeated && f.current.hp===0).length;
    const escaped = hs.filter(f=>f.current.escaped).length;
    const surrendered = hs.filter(f=>f.current.surrendered && f.current.hp>0).length;
    const complete = !!C.terminal(enc);
    const outcome = error ? 'error' : !complete ? 'cap' :
        pc.current.defeated && pc.current.hp===0 ? 'dead' : pc.current.escaped ? 'fled' :
        killed===hs.length ? 'won' : killed+escaped+surrendered===hs.length ? 'resolved' : 'unknown';
    const own = enc.log.filter(r=>r.actor==='pc');
    const pct = resource => 100*pc.current[resource]/pc.fixed['max_'+resource];
    return {outcome,complete,error,killed,escaped,surrendered,round:enc.round,
        hp:pct('hp'),sta:pct('sta'),mp:pct('mp'), actions:own.length,
        arrows:own.reduce((n,r)=>n+(r.ammo?.used||0),0)};
}

export function play(ctx, choose, {limit=50,resolve=(ctx,phase)=>C.runCombat(ctx,{phase})}={}) {
    const history = [];
    let error = null;
    while (!C.terminal(ctx.enc) && history.length<limit) {
        assert.equal(ctx.enc.current,'pc');
        const phase = choose(view(ctx));
        const turn = resolve(ctx, phase);
        history.push(phase);
        error = turn.illegal || turn.records.find(r=>r.illegal)?.illegal;
        if (!error && !['pc_turn','terminal'].includes(turn.stopped)) error = 'unexpected stop '+turn.stopped;
        if (error) break;
    }
    return {...result(ctx.enc,error || null), turns:history.length,history};
}
export function requireValid(row) {
    assert.ok(row.complete && !row.error && !['unknown','cap','error'].includes(row.outcome),
        'Invalid fight '+JSON.stringify(row));
    return row;
}
