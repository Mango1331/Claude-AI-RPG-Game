// Laboratory only. No campaign, skill or monster definition is changed.
import assert from 'node:assert/strict';
import {character} from '../../sim/combat.mjs';
import {activeHostiles, alive, combatSlot, distance, initEncounter, runCombat, terminal} from '../../../src/combat.js';
import {activePartner} from '../../../src/combat_roles.js';
import {fightFeats} from '../../../src/v4/feats.js';
import {skillOf} from '../../../src/content.js';
import {scaleCreature} from '../../../src/npcgen.js';
import {Dice} from '../../../src/rng.js';
import {skillCostAmount} from '../../../src/passives.js';
import {bandIndex} from '../../../src/util.js';

export const builds = {
    warrior: ['warrior.heavy_slash', 'warrior.guard'],
    mage: ['mage.arcane_bolt', 'mage.arcane_ward'],
};
export const encounters = [
    // Anchor, number, monster level, type, distance. Scout starts toward the foes unless marked rear.
    ['wolf', 4, 10, 'normal', 'MEDIUM'],
    ['boar', 3, 10, 'normal', 'MEDIUM'],
    ['bear', 1, 11, 'elite', 'SHORT'],
    ['boar', 1, 11, 'boss', 'MEDIUM'],
    ['spirit', 2, 10, 'normal', 'MEDIUM'],
    ['wolf', 4, 10, 'normal', 'MEDIUM', 'rear'],
    ['boar', 3, 10, 'normal', 'MEDIUM', 'rear'],
    ['bear', 1, 11, 'elite', 'SHORT', 'rear'],
    ['wolf', 3, 11, 'normal', 'SHORT'],
    ['wolf', 3, 10, 'normal', 'ENGAGED'],
    ['boar', 2, 10, 'normal', 'SHORT'],
    ['bear', 1, 10, 'elite', 'SHORT'],
    ['boar', 1, 11, 'boss', 'SHORT'],
    ['boar', 1, 12, 'boss', 'ENGAGED'],
    ['spirit', 2, 10, 'normal', 'SHORT'],
];
export const policies = ['strike', 'self', 'give', 'watch', 'once'];
export const followUp = ['strike','give','watch','close','harm'];

export function opening(content, build, [anchor,count,level,type,band,formation='front'], seed, mp) {
    const state = character(content, {class:build, level:10, skills:builds[build]});
    if (mp != null) state.entities.pc.sheet.mp = mp;
    const scout = character(content, {class:'rogue', level:10, skills:['rogue.long_lunge','rogue.piercing_thrust']});
    const place = (id, pos, body) => {
        state.entities[id] = {id, location:state.scene.location, status:'alive', ...body};
        state.scene.present.push(id);
        state.scene.positions[id] = {band:pos, cover:'none'};
        state.scene.awareness[id] = 'aware';
    };
    place('scout', 'SHORT', {kind:'npc', name:'Ria', sheet:scout.entities.pc.sheet});
    state.party = {members:{scout:{who:'scout', mode:'follow', combat:true, formation}}};
    const foe = content.anchors.get(anchor);
    const participants = Array.from({length:count}, (_,i) => {
        const id = 'foe'+i;
        place(id, band, {kind:'creature', name:foe.name, anchor, profile:scaleCreature(foe, level, type, content)});
        return {id, side:'hostile'};
    });
    const trigger = {actor:'pc', target:'foe0', engage:true};
    const dice = new Dice(seed);
    const enc = initEncounter(state,content,dice,trigger,participants,'escort-'+seed,{c:true});
    enc.trigger_done = true;
    const ctx = {state,content,enc,dice,c:true};
    step(ctx,null);
    return ctx;
}

// Move, never duplicate, a new single-purpose defense paid by the PC. Keep source and expiry.
const transferable = new Set(['temp_def', 'temp_mdef', 'barrier']);
export function eligible(ctx, id, skill) {
    const {enc} = ctx;
    return !skill.attack && activePartner(enc,id) && !ctx.state.scene.concealed.includes(id)
        && ['ENGAGED','SHORT'].includes(distance(enc,'pc',id))
        && skill.effects?.length > 0 && skill.effects.every(e => transferable.has(e.kind))
        && !enc.combatants[id].current.effects.some(e => e.name === skill.name);
}
function lend(ctx, records) {
    const {pc,scout} = ctx.enc.combatants;
    const record = records.find(r => r.kind==='skill' && r.actor==='pc');
    if (!record) return; // A final blow can cancel a queued secondary action.
    const skill = skillOf(ctx.content,record.skill,ctx.state);
    assert.ok(eligible(ctx,'scout',skill));
    const effects = pc.current.effects.filter(e => e.source==='pc' && e.name===skill.name &&
        e.expires==='start_of_source_next_turn' && e.round===ctx.enc.round && transferable.has(e.kind));
    assert.equal(effects.length, skill.effects.length);
    pc.current.effects = pc.current.effects.filter(e => !effects.includes(e));
    scout.current.effects.push(...effects);
    // A hit on the caster must no longer demonstrate a held defense.
    const pp = ctx.enc.pp;
    if (pp.wait?.skill===skill.id) pp.wait = null;
    if (pp.guarding===skill.id) pp.guarding = null;
    if (pp.minorGuard===skill.id) delete pp.minorGuard;
    record.givenTo = 'scout';
}

function choice(ctx, build, policy, casts) {
    const {enc,content,state} = ctx;
    const {pc,scout} = enc.combatants;
    const [main,support] = builds[build].map(id => skillOf(content,id,state));
    const cost = sk => skillCostAmount(content,sk,pc.fixed.actions[sk.id].prof,pc.fixed.passive?.cost,true);
    const reserve = pc.current[main.cost.resource];
    const hit = reserve >= cost(main) ? main : skillOf(content, build+'.basic_attack', state);
    const target = activeHostiles(enc).sort((a,b) => a.current.hp-b.current.hp)[0].id;
    const attack = {kind:'attack', target, skill:hit.id};
    const reach = bandIndex(hit.range.band);
    const gap = bandIndex(distance(enc,'pc',target)) - reach;
    const move = {kind:'move',dir:'closer',target};
    const offense = gap > 1 ? move : gap === 1 ? {phase:[move,attack]} : attack;
    const defend = {kind:'skill',skill:support.id};
    const minor = combatSlot(defend,content,state)==='minor';
    if (policy==='strike' || (minor && gap > 0) || reserve < cost(support)+(minor?cost(hit):0)) return {act:offense};

    const near = eligible(ctx,'scout',support);
    const recent = enc.log.slice(enc.log.findLastIndex(r=>r.actor==='pc')+1);
    const threatened = recent.some(r => r.strikes?.some(k => k.target==='scout'));
    const low = scout.current.hp*2 <= scout.fixed.max_hp;
    if (['close','harm'].includes(policy) && activePartner(enc,'scout') && low && threatened) {
        const wounded = recent.some(r=>r.strikes?.some(k=>k.target==='scout' && k.hp_after<k.hp_before));
        if (policy==='harm' && !wounded) return {act:offense};
        if (distance(enc,'pc','scout')==='MEDIUM') {
            assert.ok(!minor);
            return {act:{phase:[{...move,target:'scout'},defend]}, transfer:true};
        }
        if (near) return {act:defend,transfer:true};
    }
    const risk = near && threatened && (minor || low);
    // 'self' and 'watch' share the casting rule. 'give' is deliberate spam.
    if (!minor && !risk && !(policy==='give' && near)) return {act:offense};
    if (policy==='once' && casts && !minor) return {act:offense};
    const transfer = policy==='give' ? near : risk && (policy==='watch' || (policy==='once' && !casts));
    return {act:minor ? {phase:[attack,defend]} : defend, transfer};
}

function step(ctx, act) {
    const result = runCombat(ctx,act);
    assert.ok(!result.illegal, result.illegal);
    assert.ok(!result.records.some(r=>r.illegal));
    assert.ok(result.stopped==='terminal' || result.stopped==='pc_turn' && ctx.enc.current==='pc');
    return result.records;
}

// Match only the common attack prefix of two realized resolutions of this turn.
// Identical target, prior HP, power and rolls. No simulated future enters choice().
function firstPrevention(actual, control) {
    const hits = rs => rs.flatMap(r=>(r.strikes||[]).map(k=>[r.actor,k]));
    const other = hits(control);
    for (const [i,[id,k]] of hits(actual).entries()) {
        const [actor,p] = other[i] || [];
        if (actor!==id || ['target','hp_before','power','variance','crit_roll'].some(key=>k[key]!==p[key])) break;
        if (k.hp_after===p.hp_after) continue;
        if (k.target==='scout' && k.hp_after>p.hp_after)
            return {actor, before:k.hp_before, with:k.hp_after, without:p.hp_after};
        break;
    }
}

export function simulate(ctx,build,policy,detail=false) {
    const {enc} = ctx;
    assert.ok(policies.includes(policy) || build==='mage' && followUp.includes(policy));
    let casts=0, effective=0, spent=0, proof;
    while (!terminal(enc)) {
        assert.ok(enc.round<60, 'stall');
        const {act,transfer} = choice(ctx,build,policy,casts);
        const copy = transfer && {...ctx,enc:structuredClone(enc),state:structuredClone(ctx.state),
            dice:new Dice(ctx.dice.seed, ctx.dice.n)};
        if (transfer) ctx.afterPcAction = lend;
        const records = step(ctx,act);
        delete ctx.afterPcAction;
        for (const r of records) if (r.actor==='pc') spent += r.cost?.amount || 0;
        const given = records.find(r=>r.givenTo);
        assert.ok(!transfer || given || terminal(enc), 'transfer hook absent');
        if (given) {
            casts++;
            const prevention = firstPrevention(records,step(copy,act));
            if (prevention) {
                effective++;
                proof ??= {round:given.round, skill:given.skill, ...prevention};
            }
        }
        if (!terminal(enc)) assert.ok(!enc.combatants.scout.current.effects.some(e=>e.source==='pc'));
    }
    const {pc,scout} = enc.combatants;
    const win = alive(pc) && !activeHostiles(enc).length;
    const both = win && alive(scout);
    // Shadow the existing career source. This does not grant a kill, PP or a new direction.
    const event = fightFeats(ctx.state,ctx.content,enc)[0];
    const credit = both && !!proof && enc.combatants[proof.actor].fixed.level >= pc.fixed.level;
    const novel = credit && !event.d.proofs.defense;
    if (novel) event.d.proofs.defense = {skill:skillOf(ctx.content,proof.skill,ctx.state).name, family:null};
    return {win:+win,both:+both,hp:pc.current.hp,ally:scout.current.hp,spent,rounds:enc.log.at(-1).round,
        casts,effective,credit:+credit,novel:+novel,noPersonal:+(novel && !event.d.stats.foes_defeated),
        ...(detail?{proof,event,log:enc.log.map(r=>[r.round,r.actor,r.skill || r.kind,r.givenTo || r.target,
            r.strikes?.map(k=>[k.target,k.hp_before,k.hp_after])])}:{})};
}
