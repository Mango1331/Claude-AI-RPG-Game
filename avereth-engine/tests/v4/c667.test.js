// c.6.6.7: combat initiation and reaction continuity. Scenes from the live chat of 18.10.2026 (Branch #3).
// c.6.6.7 resolved an open attack that starts a fight first (First Strike; live: "*i arcane burst*" among four aware
// hounds struck all four after C and D had closed from SHORT in their Turns before his). .277 (User21 R2-05, user
// decision): First Strike is abolished for both sides. An open attack waits for its maker's place in the Initiative
// order and is made with the bands of that Turn (so the live result, all four struck after C and D closed, is the rule
// again, told to player and narrator in its order); an impossible one still commits nothing; a true Ambush keeps its
// Opening Action. Someone who is no foe of his and was struck answers the strike before the fight ends.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadContent, ROOT } from '../helpers.js';
import { rec, turnBlock } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { bystanderEvents } from '../../src/v4/settlement.js';
import { scaleCreature } from '../../src/npcgen.js';
import { applyEvent } from '../../src/state.js';
import { addCombatant } from '../../src/combat.js';
import { Chat4 } from './harness.js';

const content = await loadContent();
const fx = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/v4/live_1018.json'), 'utf8'));
const A = 'mon.hound_pair_1';
const B = 'mon.hound_pair_2';
const C = 'mon.monhound_bitch_leader';
const D = 'mon.monhound_young';
const HORSE = 'mon.packhorse';
const BURST = { type: 'use_skill', skill: 'mage.arcane_burst', target: null, quote: 'i arcane burst' };

function live(n) {
    const g = new Chat4(content);
    g.chat = fx.messages.slice(0, n).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
async function say(g, text, ...commands) {
    g.chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    g.plans = [JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, ...c })) })];
    return prepareGenerationAsync(g.chat, content, { type: 'normal', settings: { planner: true }, llm: g.llm });
}
const lastUser = (g) => rec(g.chat.findLast((m) => m.is_user));
const outcomeOf = (g) => lastUser(g).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
const opened = (g) => lastUser(g).events.find((e) => e.t === 'encounter.started')?.d.encounter;
function inject(g, events) {
    const m = g.chat.findLast((x) => x.extra?.avereth?.events);
    m.extra.avereth.events.splice(-1, 0, ...events);
}
/** The hounds of Tannery Row after #104, no fight yet: where they stand and whether they noticed him. */
function hounds(bands, level = 'aware') {
    const g = live(105);
    inject(g, Object.entries(bands).flatMap(([id, band]) => [{ t: 'scene.position', d: { id, band, cover: 'none' } }, { t: 'scene.awareness', d: { id, level } }]));
    return g;
}
const pcRecords = (o) => o.records.filter((r) => r.actor === 'pc');
/** .277: Alaric quicker than the hounds (Initiative from AGI), to see his own Turn come first in the order. */
function quick(g) {
    const sheet = structuredClone(g.state().entities.pc.sheet);
    sheet.stats.AGI += 30;
    inject(g, [{ t: 'entity.sheet_set', d: { id: 'pc', sheet } }]);
    return g;
}
/** The actors of the records before his first one, and the Turn order of the fight. */
const before = (o) => o.records.slice(0, o.records.findIndex((r) => r.actor === 'pc')).map((r) => r.actor);
const struckBy = (r) => (r?.strikes || []).map((k) => k.target).sort();
function horseEvents(s, band = 'ENGAGED') {
    return [
        { t: 'entity.created', d: { entity: { id: HORSE, kind: 'creature', name: null, species: 'packhorse', anchor: 'horse', descriptors: ['tethered packhorse'], status: 'alive', threat: false, location: s.scene.location, at: s.scene.at, created: { turn: s.turn, minute: s.clock.minute }, source: { kind: 'engine', why: 'test' }, card: {}, profile: scaleCreature(content.anchors.get('horse'), 1, 'normal', content) } } },
        { t: 'scene.entered', d: { id: HORSE, band } },
    ];
}
/** A town guard standing by, no foe of his (attitude 0), aggressive by temperament. */
function guardEvents(s, band = 'ENGAGED', level = 6) {
    const made = bystanderEvents(s, content, { ref: 'town guard' });
    const e = made.events.find((x) => x.t === 'entity.created').d.entity;
    e.template = 'guard';
    e.level = level;
    made.events.find((x) => x.t === 'scene.entered').d.band = band;
    return { events: made.events, id: made.ids[0] };
}

// ------------------------------------------------------------------------------------------------ First Strike
test('c.6.6.7 A (.277 R2-05): among four aware hounds his Arcane Burst waits for his place in the Initiative order; C and D close first, and the burst strikes all in its band on his Turn; one cost, no Ambush crit; he acts once', async () => {
    const g = hounds({ [A]: 'ENGAGED', [B]: 'ENGAGED', [C]: 'SHORT', [D]: 'SHORT' });
    const mp = g.state().entities.pc.sheet.mp;
    await say(g, '*i arcane burst*', BURST);
    const o = outcomeOf(g);
    const enc = opened(g);
    assert.equal(enc.ambush, false, 'they had noticed him: no Ambush');
    assert.ok(!enc.first_strike, 'no First Strike any more');
    assert.match(o.started.reason, /the trigger action waits for Alaric's Turn/);
    assert.equal(enc.order.at(-1), 'pc', 'the hounds are quicker (Initiative 12-14 against his 7)');
    assert.deepEqual(before(o), enc.order.slice(0, -1), 'every hound ahead of him acts first, in the order');
    for (const id of [C, D]) assert.equal(o.records.find((r) => r.actor === id).move?.from, 1, `${id} closes in its Turn before his`);
    const mine = pcRecords(o);
    assert.equal(mine.length, 1, 'one action of his in Round 1');
    const first = mine[0];
    assert.equal(first.round, 1);
    assert.ok(!first.first_strike && !first.opening);
    assert.deepEqual(struckBy(first), [A, B, C, D].sort(), 'the bands of his Turn: C and D had closed (the live result)');
    assert.ok(first.strikes.every((k) => !k.crit?.ambush), 'no Ambush Critical Hit');
    assert.deepEqual(first.cost, { resource: 'mp', amount: 14, before: mp, after: mp - 14 });
    assert.equal(g.state().entities.pc.sheet.mp, mp - 14, 'one cost');
    const dead = first.strikes.filter((k) => k.defeated).map((k) => k.target);
    assert.ok(!o.records.slice(o.records.indexOf(first) + 1).some((r) => dead.includes(r.actor)), 'the defeated do not act');
    if (g.state().encounter) assert.match(o.next, /^Alaric's Turn \(Round 2\)$/);
    // what the narrator and the player read: the order as it was, no First Strike
    const u = g.chat.findLastIndex((m) => m.is_user);
    const text = turnBlock(g.chat, u, content).context.text;
    assert.match(text, /Alaric: Arcane Burst -> /);
    assert.doesNotMatch(text, /FIRST STRIKE/);
    const x = await g.reply('The hounds close; the burst cracks out.');
    assert.match(x.record.panel, /— Round 1 —/);
    assert.doesNotMatch(x.record.panel, /First Strike/);
});

test('c.6.6.7 A2 (.277 R2-05): when he is the quicker, his burst comes first in the order and strikes only the two in reach; C and D close after it', async () => {
    const g = quick(hounds({ [A]: 'ENGAGED', [B]: 'ENGAGED', [C]: 'SHORT', [D]: 'SHORT' }));
    await say(g, '*i arcane burst*', BURST);
    const o = outcomeOf(g);
    assert.equal(opened(g).order[0], 'pc');
    assert.equal(o.records[0].actor, 'pc');
    assert.ok(!o.records[0].first_strike);
    assert.deepEqual(struckBy(o.records[0]), [A, B].sort(), 'exactly the two in reach on his Turn');
    for (const id of [C, D]) {
        const own = o.records.filter((r) => r.actor === id);
        if (own.length) assert.equal(own[0].move?.from, 1, `${id} was at SHORT when he cast`);
    }
    assert.equal(pcRecords(o).length, 1);
});

test('c.6.6.7 B (.277 R2-05): a single-target Flame Lance at an aware hound waits for his Turn; the quicker hound acts first; no Ambush bonus; the lance is made at the hound he chose', async () => {
    const g = hounds({ [A]: 'MEDIUM', [B]: 'MEDIUM' });
    await say(g, '*i flame lance hound A*', { type: 'use_skill', skill: 'mage.flame_lance', target: A, quote: 'i flame lance hound A' });
    const o = outcomeOf(g);
    assert.deepEqual(before(o), [A], 'the hound is quicker');
    const mine = pcRecords(o);
    assert.equal(mine.length, 1);
    assert.ok(!mine[0].first_strike);
    assert.deepEqual(struckBy(mine[0]), [A], 'his chosen target');
    assert.ok(!mine[0].strikes[0].crit?.ambush);
    // quicker than the hound: the lance first, then the hound answers in its Turn
    const h = quick(hounds({ [A]: 'MEDIUM', [B]: 'MEDIUM' }));
    await say(h, '*i flame lance hound A*', { type: 'use_skill', skill: 'mage.flame_lance', target: A, quote: 'i flame lance hound A' });
    const q = outcomeOf(h);
    assert.equal(q.records[0].actor, 'pc');
    assert.deepEqual(struckBy(q.records[0]), [A]);
    if (h.state().entities[A].status !== 'dead') assert.ok(q.records.slice(1).some((r) => r.actor === A), 'the hound answers in its Turn');
});

test('c.6.6.7 C: a hound that has not noticed him is still an Ambush: Opening Action with the Critical Hit, and his Round 1 Turn stays his', async () => {
    const g = hounds({ [A]: 'ENGAGED', [B]: 'MEDIUM' }, 'unaware');
    await say(g, '*i flame lance hound A*', { type: 'use_skill', skill: 'mage.flame_lance', target: A, quote: 'i flame lance hound A' });
    const o = outcomeOf(g);
    const enc = opened(g);
    assert.equal(enc.ambush, true);
    assert.ok(!enc.first_strike, 'an Ambush is no First Strike');
    assert.equal(o.records[0].opening, true);
    assert.ok(!o.records[0].first_strike);
    assert.ok(o.records[0].strikes.every((k) => k.crit?.ambush), 'the Ambush Critical Hit');
    assert.equal(o.records[0].cost.amount, 16);
    if (g.state().encounter) assert.match(o.next, /\(Round 1\)$/, 'the Opening Action is extra: his Round 1 Turn is still to come');
});

test('c.6.6.7 D (.277 R2-05): a hound that committed its attack makes it on its own Turn in the order, no First Strike for it either; Alaric\'s attack is an ordinary Turn', async () => {
    // committed in the reply: the fight opens at once with the hound's open attack
    const g = hounds({ [A]: 'ENGAGED', [B]: 'SHORT' });
    await say(g, '*i watch them*');
    const x = await g.reply('The big hound lunges at him.', { expected: {}, deltas: [{ seq: 1, type: 'hostile', by: [A] }] });
    const opener = x.record.events.find((e) => e.t === 'encounter.started')?.d.encounter;
    assert.ok(opener, 'the reply opened the fight');
    assert.equal(opener.trigger.actor, A);
    assert.deepEqual(opener.order, [A, 'pc'], 'the hound is the quicker');
    const pre = opener.log;
    assert.equal(pre[0].actor, A, 'its Turn comes first in the order');
    assert.ok(!pre[0].first_strike);
    assert.ok(!pre.some((r) => r.actor === 'pc'));
    await say(g, '*i arcane burst*', BURST);
    const o = outcomeOf(g);
    assert.ok(pcRecords(o).length <= 1);
    assert.ok(pcRecords(o).every((r) => !r.first_strike));
    // still pending when he speaks (no reply opened it): the hound attacks in its place in the order, before his Turn
    const h = hounds({ [A]: 'ENGAGED', [B]: 'SHORT' });
    const s0 = h.state();
    inject(h, [{ t: 'combat.pending', d: { by: A, target: 'pc', turn: s0.turn, minute: s0.clock.minute } }]);
    await say(h, '*i arcane burst*', BURST);
    const p = outcomeOf(h);
    assert.equal(p.records[0].actor, A);
    assert.ok(!p.records[0].first_strike);
    assert.ok(pcRecords(p).every((r) => !r.first_strike));
    // the same commitment against a quicker Alaric: the hound's attack waits for its Turn; his burst comes first
    const k = quick(hounds({ [A]: 'ENGAGED', [B]: 'SHORT' }));
    const s1 = k.state();
    inject(k, [{ t: 'combat.pending', d: { by: A, target: 'pc', turn: s1.turn, minute: s1.clock.minute } }]);
    await say(k, '*i arcane burst*', BURST);
    const q = outcomeOf(k);
    assert.equal(q.records[0].actor, 'pc', 'no First Strike for the hound: Alaric is quicker');
    assert.deepEqual(struckBy(q.records[0]), [A]);
});

test('c.6.6.7 E (.277 R2-05): a step combined with the burst is taken with it on his own Turn: the bands are those at the moment it is cast; a step in an earlier message starts no fight by itself', async () => {
    // quicker than the hounds: his step and burst first; the step brings B and C into reach, D (MEDIUM) stays out
    const g = quick(hounds({ [A]: 'ENGAGED', [B]: 'SHORT', [C]: 'SHORT', [D]: 'MEDIUM' }));
    await say(g, '*i step in among them and arcane burst*', { type: 'move', dir: 'closer', target: null, quote: 'i step in among them' }, { ...BURST, quote: 'arcane burst' });
    const first = outcomeOf(g).records[0];
    assert.equal(first.actor, 'pc');
    assert.ok(!first.first_strike);
    assert.ok(first.move, 'the step is part of his action');
    assert.deepEqual(struckBy(first), [B, C].sort(), 'he leaves A at 0 and reaches B and C at 1, D stays at 2');
    // slower than the hounds (the live sheet): they close first; on his Turn the step and the burst together, once
    const k = hounds({ [A]: 'ENGAGED', [B]: 'SHORT', [C]: 'SHORT', [D]: 'MEDIUM' });
    const mp = k.state().entities.pc.sheet.mp;
    await say(k, '*i step in among them and arcane burst*', { type: 'move', dir: 'closer', target: null, quote: 'i step in among them' }, { ...BURST, quote: 'arcane burst' });
    const o = outcomeOf(k);
    const mine = pcRecords(o);
    assert.equal(mine.length, 1);
    assert.equal(mine[0].move, undefined, 'the hounds have already closed, no zero-length step');
    assert.deepEqual(struckBy(mine[0]), [A, B, C, D].sort(), 'all four at contact when he casts');
    assert.equal(mine[0].cost.amount, 14);
    assert.equal(k.state().entities.pc.sheet.mp, mp - 14);
    const engaged = Object.entries(k.state().scene.positions).filter(([id, p]) => [A, B, C, D].includes(id) && p.band === 'ENGAGED').map(([id]) => id);
    for (const id of struckBy(mine[0])) assert.ok(engaged.includes(id) || k.state().entities[id].status === 'dead', `${id} was in his band on his Turn`);
    // the step on its own, the message before: the distances change, nobody attacks for it
    const h = quick(hounds({ [A]: 'SHORT', [B]: 'SHORT', [C]: 'MEDIUM', [D]: 'MEDIUM' }));
    await say(h, '*i step closer*', { type: 'move', dir: 'closer', target: null, quote: 'i step closer' });
    const s = h.state();
    assert.ok(!s.encounter, 'no fight from a step');
    assert.ok(!(s.pending_combat || []).length);
    assert.equal(s.scene.positions[A].band, 'ENGAGED');
    await h.reply('He edges closer; the hounds bristle but hold.');
    await say(h, '*i arcane burst*', BURST);
    assert.deepEqual(struckBy(outcomeOf(h).records[0]), [A, B].sort(), 'those ENGAGED now');
});

test('c.6.6.7 F: an impossible opening attack commits nothing: no MP, no step, no fight (.277: judged when he declares it, though it waits for his Turn)', async () => {
    const g = hounds({ [A]: 'ENGAGED', [B]: 'SHORT' });
    inject(g, [{ t: 'resource.changed', d: { id: 'pc', resource: 'mp', value: 5 } }]);
    const before = structuredClone(g.state());
    await say(g, '*i step in and arcane burst*', { type: 'move', dir: 'closer', target: null, quote: 'i step in' }, { ...BURST, quote: 'arcane burst' });
    const s = g.state();
    assert.ok(!s.encounter);
    assert.equal(s.entities.pc.sheet.mp, 5);
    assert.deepEqual(s.scene.positions, before.scene.positions, 'no step taken');
    assert.match(outcomeOf(g).illegal, /lacks MP/);
    // out of reach: the same
    const h = hounds({ [A]: 'MEDIUM', [B]: 'LONG' });
    const mp = h.state().entities.pc.sheet.mp;
    await say(h, '*i arcane burst*', BURST);
    assert.ok(!h.state().encounter);
    assert.equal(h.state().entities.pc.sheet.mp, mp);
});

test('c.6.6.7 path A unchanged: the planner-off burst among aware hounds still waits for his place in the Turn order', async () => {
    const g = hounds({ [A]: 'ENGAGED', [B]: 'ENGAGED', [C]: 'SHORT', [D]: 'SHORT' });
    await g.player('I cast Arcane Burst at Feral Hound A', []);
    const o = outcomeOf(g);
    const enc = opened(g);
    assert.ok(enc && !enc.first_strike);
    assert.notEqual(o.records[0].actor, 'pc', 'A: the hounds ahead of him in the order act first');
});

// ------------------------------------------------------------------------------------------------ reactions
test('c.6.6.7 G: a burst that strikes only a bystander (a packhorse, no foe): the strike, its answer (it backs away), then the fight is over; no XP', async () => {
    const g = live(119);
    inject(g, horseEvents(g.state()));
    const xp = g.state().entities.pc.sheet.xp;
    // .148: a deliberate attack still triggers the existing bystander reaction.
    await say(g, 'I cast Arcane Burst at the packhorse.', { ...BURST, target: HORSE, quote: 'I cast Arcane Burst at the packhorse.' });
    const o = outcomeOf(g);
    // .277 (R2-05): the horse is quicker; in its Turn it keeps out of the fight (no foe of his), then his burst
    assert.ok(before(o).every((id) => id === HORSE) && o.records.filter((r) => r.actor === HORSE && !r.reaction).every((r) => r.kind !== 'attack'));
    assert.deepEqual(struckBy(pcRecords(o)[0]), [HORSE]);
    const answer = o.records.filter((r) => r.actor === HORSE && r.reaction);
    if (g.state().entities[HORSE].status !== 'dead') {
        assert.equal(answer.length, 1, 'one answer');
        assert.equal(answer[0].reaction, true);
        assert.ok(!answer[0].turned, 'a skittish animal flees what hurt it');
        assert.match(answer[0].why, /no foe of his, struck by his Arcane Burst: steps back out of reach/);
    }
    assert.ok(o.ended, 'no foe, no answer still due: over');
    assert.ok(!g.state().encounter);
    assert.equal(g.state().entities.pc.sheet.xp, xp, 'no XP for a bystander');
    // an aggressive bystander answers with an attack: from then on it is his foe and the fight goes on
    const h = live(119);
    const guard = guardEvents(h.state(), 'ENGAGED', 1);
    inject(h, guard.events);
    await say(h, 'I cast Arcane Burst at the guard.', { ...BURST, target: guard.id, quote: 'I cast Arcane Burst at the guard.' });
    const p = outcomeOf(h);
    // .277 (R2-05): the guard is quicker; it keeps out of the fight in its Turn before his, then answers the burst
    const turn = p.records.find((r) => r.actor === guard.id && r.reaction);
    const rounds = p.records.filter((r) => r.actor === guard.id).map((r) => r.round);
    assert.equal(new Set(rounds).size, rounds.length, `one action of the guard per Round: ${rounds}`);
    if (h.state().entities[guard.id].status !== 'dead') {
        assert.equal(turn.turned, 'struck by his Arcane Burst');
        assert.equal(turn.reaction, true);
        assert.ok(!p.ended);
        assert.match(p.next, /^Alaric's Turn \(Round 2\)$/);
        assert.equal(h.state().encounter.combatants[guard.id].side, 'hostile');
        assert.equal(typeof h.state().encounter.combatants[guard.id].fixed.defeat_xp, 'number');
    }
});

test('c.6.6.7 H: the burst kills the last hound and hurts a packhorse beside it: the horse still answers before the fight ends; a guard who answers with an attack keeps it going', async () => {
    const g = live(111);
    const s0 = g.state();
    inject(g, [...[B, C, D].map((id) => ({ t: 'scene.position', d: { id, band: 'SHORT', cover: 'none' } })), ...horseEvents(s0)]);
    // .148: explicitly attack the horse/companion to keep the reaction regression meaningful.
    await say(g, 'I cast Arcane Burst at the packhorse.', { ...BURST, target: HORSE, quote: 'I cast Arcane Burst at the packhorse.' });
    const o = outcomeOf(g);
    const burst = o.records.find((r) => r.actor === 'pc');
    assert.deepEqual(struckBy(burst), [A, HORSE].sort());
    assert.equal(g.state().entities[A].status, 'dead');
    const answer = o.records.filter((r) => r.actor === HORSE);
    assert.equal(answer.length, 1, 'one reaction to the deliberate attack');
    assert.equal(answer[0].reaction, true);
    assert.ok(o.ended);
    assert.deepEqual(o.ended.defeated, [A]);
    assert.equal(o.ended.xp_awarded, s0.encounter.combatants[A].fixed.defeat_xp, 'XP for the hound only');
    // a guard caught beside the last hound answers with an attack: the fight goes on with him as Alaric's foe
    const h = live(111);
    const guard = guardEvents(h.state());
    inject(h, [...[B, C, D].map((id) => ({ t: 'scene.position', d: { id, band: 'SHORT', cover: 'none' } })), ...guard.events]);
    await say(h, 'I cast Arcane Burst at the guard.', { ...BURST, target: guard.id, quote: 'I cast Arcane Burst at the guard.' });
    const p = outcomeOf(h);
    if (h.state().entities[guard.id].status !== 'dead') {
        const turn = p.records.filter((r) => r.actor === guard.id);
        assert.equal(turn.length, 1);
        assert.equal(turn[0].turned, 'struck by his Arcane Burst');
        assert.ok(!p.ended);
        assert.match(p.next, /^Alaric's Turn/);
    }
});

test('c.6.6.7 I: nothing left to answer, the fight ends at once; a companion answers a strike once, never an old one again', async () => {
    // a companion fighting at his side, the last hound beside it: one answer, then the end, no empty Turns
    const g = live(111);
    const s0 = g.state();
    const dog = 'mon.brindle';
    const made = [
        { t: 'entity.created', d: { entity: { id: dog, kind: 'creature', name: 'Brindle', species: 'war dog', anchor: 'wolf', descriptors: ['Alaric\'s war dog'], status: 'alive', location: s0.scene.location, at: s0.scene.at, created: { turn: s0.turn, minute: s0.clock.minute }, source: { kind: 'engine', why: 'test' }, card: {}, profile: scaleCreature(content.anchors.get('wolf'), 3, 'normal', content) } } },
        { t: 'scene.entered', d: { id: dog, band: 'ENGAGED' } },
        ...[B, C, D].map((id) => ({ t: 'scene.position', d: { id, band: 'SHORT', cover: 'none' } })),
    ];
    const s1 = structuredClone(s0);
    for (const e of made) applyEvent(s1, e);
    const enc = structuredClone(s1.encounter);
    addCombatant(enc, s1, content, dog, 'ally', null, { c: true });
    inject(g, [...made, { t: 'encounter.updated', d: { encounter: enc } }]);
    await say(g, 'I cast Arcane Burst at Brindle.', { ...BURST, target: dog, quote: 'I cast Arcane Burst at Brindle.' });
    const o = outcomeOf(g);
    assert.deepEqual(o.records.map((r) => `${r.actor}:${r.kind}`), ['pc:attack', `${dog}:move`], 'his burst and its one answer, nothing else');
    assert.equal(o.records[1].reaction, true);
    assert.match(o.records[1].why, /on Alaric's side, struck by his Arcane Burst: steps back out of reach/);
    assert.ok(o.ended);
    // no fight, no answer due: nothing more happens
    assert.ok(!g.state().encounter);
    // in a fight that goes on, an answered strike is not answered again
    const h = live(111);
    const t0 = h.state();
    const m2 = [made[0], made[1]];
    const t1 = structuredClone(t0);
    for (const e of m2) applyEvent(t1, e);
    const enc2 = structuredClone(t1.encounter);
    addCombatant(enc2, t1, content, dog, 'ally', null, { c: true });
    enc2.combatants[A].current.hp = 400; // the hound lives through the burst: the fight goes on
    inject(h, [...m2, { t: 'encounter.updated', d: { encounter: enc2 } }]);
    await say(h, 'I cast Arcane Burst at Brindle.', { ...BURST, target: dog, quote: 'I cast Arcane Burst at Brindle.' });
    assert.ok(h.state().encounter, 'the fight goes on');
    const first = outcomeOf(h).records.filter((r) => r.actor === dog);
    assert.equal(first.length, 1, 'its own Turn answers the fresh strike');
    assert.match(first[0].why, /struck by his Arcane Burst: steps back out of reach/);
    await say(h, '*i hold my ground*', { type: 'activity', kind: 'wait', what: null, minutes: null, until: null, quote: 'i hold my ground' });
    const next = outcomeOf(h).records.filter((r) => r.actor === dog);
    assert.ok(next.length >= 1);
    assert.ok(next.every((r) => r.kind === 'hold' && /keeps out of the fight/.test(r.why)), JSON.stringify(next));
});

// ------------------------------------------------------------------------------------------------ P2 narration
test('c.6.6.7 P2: the narrator reads each hound\'s step before its bite, in order, and where everyone stands once the steps are done', async () => {
    const g = hounds({ [A]: 'ENGAGED', [B]: 'ENGAGED', [C]: 'SHORT', [D]: 'SHORT' });
    await say(g, '*i arcane burst*', BURST);
    const u = g.chat.findLastIndex((m) => m.is_user);
    const block = turnBlock(g.chat, u, content).context.text;
    assert.match(block, /Feral Hound C: first moves 1 -> 0 \(now ENGAGED\), then Bite -> Alaric/);
    const stand = block.split('\n').find((l) => l.startsWith('- Where everyone stands after these steps'));
    assert.ok(stand, block);
    assert.match(stand, /Feral Hound C ENGAGED/);
    assert.ok(!/Feral Hound A /.test(stand) || g.state().entities[A].status !== 'dead', 'the dead are not listed as standing');
});
