// .281 Etappe 5, Teil A – Benutzen, Munition, Leichen (Wirtschaftsreview B1, B6, B8, B13, B15, S2; ENT-358, ENT-362,
// ENT-363, ENT-368). One test per cause:
//   TAKE_USE_BINDUNG: a USE of what his own TAKE of the same message got him runs the one use handler (commands.js
//     useItem: effect and consumption together), bound to that TAKE step, its confirmed object and its units; nothing
//     after a failed TAKE, in a fight the reply brought, or of a stone after the reply; TAKE carries its units (B15); an
//     object exists at least once (B13, delta-1.20).
//   ZWEI_GEGENSTANDSMODELLE: arrows he holds as objects are ammunition of the one query of their actual holder (B6);
//     what a body lying here holds is taken like a thing on the ground (B8).
//   Invariants of the region (src/validate.js, tools/replay/mechanical_invariants.mjs).
// "until .280" marks a case red on 502b4c76; the rest are protection cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { campaign, say, inject, outcomeOf } from './patch8_lib.js';
import { resolveCommands } from '../../src/v4/commands.js';
import * as Commands from '../../src/v4/commands.js';
import * as Trade from '../../src/v4/trade.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';
import { validateState } from '../../src/validate.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Prüfer from '../../tools/replay/mechanical_invariants.mjs';
import { clone } from '../../src/util.js';

const content = await loadProductContent();
const E = await engineAt();
const missing = (name) => () => { throw new Error(`${name} is not in this build`); };
const useItem = Commands.useItem || missing('useItem');
const heldAmmo = Trade.heldAmmo || missing('heldAmmo');
const ammoSpent = Trade.ammoSpent || missing('ammoSpent');
const checkRecord = Prüfer.checkRecord || missing('checkRecord');

const POTION = (name = 'Healing Potion', effect = 'heal') => ({ type: 'object.new', name, kind: 'item', effect, qty: 1, unit: null, holder: 'pc', for_quest: null, in: null, teaches: null });
const TAKE = (name, qty = null) => ({ type: 'take', object: { new: name }, qty, quote: `I take the ${name}` });
const USE = (name, qty = null) => ({ type: 'use', object: { new: name }, qty, quote: 'and use it' });
const sheet = (g) => g.state().entities.pc.sheet;
const named = (g, name) => Object.values(g.state().objects).filter((o) => o.name === name);
const replyEvents = (g) => rec(g.chat.at(-1)).events;
const low = (g, resource, value) => inject(g, [{ t: 'resource.changed', d: { id: 'pc', resource, value, why: 'test: spent' } }]);

// ------------------------------------------------------------------------------------------------ TAKE_USE_BINDUNG
test('TAKE_USE_BINDUNG (B1, B15, S2, B13): the USE of what his own TAKE got him is the one use handler, bound to that step, its object and its units', async () => {
    // (1) until .280: "I take the healing potion and drink it" in one message used the potion up and healed nothing
    let g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    low(g, 'hp', 20);
    await say(g, '*I take the healing potion from the shelf and drink it*', TAKE('Healing Potion'), USE('Healing Potion'));
    assert.deepEqual(outcomeOf(g).resolutions.map((r) => r.status), ['authorized', 'conditional']);
    await g.reply('He takes the healing potion from the shelf and drinks it down.', { expected: { 1: { taken: true } }, deltas: [POTION()] });
    assert.equal(sheet(g).hp, 50, 'the potion heals by its own profile');
    const used = replyEvents(g).filter((e) => e.t === 'object.consumed');
    assert.equal(used.length, 1, 'used up exactly once');
    assert.deepEqual(replyEvents(g).find((e) => e.t === 'cmd.completed' && e.d.seq === 2)?.d, { seq: 2, ok: true, reason: null });

    // (2) a TAKE the reply does not confirm: nothing is used, the step expires
    g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    low(g, 'hp', 20);
    await say(g, '*I take the healing potion from the shelf and drink it*', TAKE('Healing Potion'), USE('Healing Potion'));
    await g.reply('He reaches for the shelf, but it is empty.', { expected: { 1: { taken: false } }, deltas: [] });
    assert.equal(sheet(g).hp, 20);
    assert.ok(!replyEvents(g).some((e) => e.t === 'object.consumed' || e.t === 'resource.changed'));
    assert.ok(replyEvents(g).some((e) => e.t === 'cmd.expired' && e.d.seq === 2));

    // (3) until .280: the USE took a namesake among everything he got ("potion"): the last one reported, the healing
    // potion, was used up and the mana potion he drank did nothing. Bound to its own TAKE step, the mana potion
    g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    low(g, 'mp', 2);
    await say(g, '*I take the healing potion and the mana potion and drink the mana potion*', TAKE('Healing Potion'), TAKE('Mana Potion'), USE('Mana Potion'));
    assert.equal(outcomeOf(g).resolutions[2].status, 'conditional');
    await g.reply('He takes both and drinks the mana potion.', { expected: { 1: { taken: true }, 2: { taken: true } }, deltas: [POTION('Mana Potion', 'restore_mp'), POTION('Healing Potion', 'heal')] });
    assert.ok(sheet(g).mp > 2, 'the mana potion restores MP');
    assert.equal(named(g, 'Healing Potion')[0].holder.entity, 'pc', 'the healing potion stays his, whole');
    assert.equal(named(g, 'Mana Potion')[0].holder.consumed, 'pc');

    // (4) until .280: a potion at full HP was used up after the reply; it would do nothing, so it stays his
    g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await say(g, '*I take the healing potion from the shelf and drink it*', TAKE('Healing Potion'), USE('Healing Potion'));
    await g.reply('He takes the healing potion and drinks it.', { expected: { 1: { taken: true } }, deltas: [POTION()] });
    assert.equal(named(g, 'Healing Potion')[0].holder.entity, 'pc');
    assert.deepEqual(replyEvents(g).find((e) => e.t === 'cmd.completed' && e.d.seq === 2)?.d, { seq: 2, ok: false, reason: 'no effect' });

    // (5) until .280: a Skill Stone reported as a resource was used up after the reply and taught nothing. A stone's
    // teaching is booked with his own turn: after the reply it stays whole, and his next message wakes it
    g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await say(g, '*I pick up the Skill Stone from the altar and use it*', TAKE('Skill Stone'), USE('Skill Stone'));
    assert.match(outcomeOf(g).actions[1], /not woken in this message/);
    await g.reply('He lifts the warm Skill Stone of Embers from the altar.', { expected: { 1: { taken: true } }, deltas: [{ type: 'object.new', name: 'Skill Stone of Embers', kind: 'resource', effect: null, qty: 1, unit: null, holder: 'pc', for_quest: null, in: null, teaches: { source: 'stone', fn: 'bolt', tags: null, aspects: ['Fire'] } }] });
    const stone = named(g, 'Skill Stone of Embers')[0];
    assert.equal(stone.holder.entity, 'pc', 'whole and his');
    const skills = Object.keys(sheet(g).skills).length;
    await say(g, '*I wake the Skill Stone*', { type: 'use', object: stone.id, qty: null, quote: 'I wake the Skill Stone' });
    assert.equal(Object.keys(sheet(g).skills).length, skills + 1, 'his own message learns from it');
    assert.equal(g.state().objects[stone.id].holder.consumed, 'pc');

    // (6) a tool he takes and uses stays his
    g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await say(g, '*I take the rope and use it*', TAKE('coil of rope'), USE('coil of rope'));
    await g.reply('He takes the coil of rope and ties it off.', { expected: { 1: { taken: true } }, deltas: [{ type: 'object.new', name: 'coil of rope', kind: 'item', effect: null, qty: 1, unit: null, holder: 'pc', for_quest: null, in: null, teaches: null }] });
    assert.equal(named(g, 'coil of rope')[0].holder.entity, 'pc');
    assert.equal(replyEvents(g).find((e) => e.t === 'cmd.completed' && e.d.seq === 2)?.d.ok, true);

    // (7) until .280 (B15): a bare confirmation of "three horseshoe nails" took one; the TAKE step's units go with it
    g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await say(g, '*I take three horseshoe nails from the bench*', TAKE('three horseshoe nails', 3));
    await g.reply('Alaric scoops three horseshoe nails off the bench.', { expected: { 1: { taken: true } }, deltas: [] });
    assert.equal(named(g, 'three horseshoe nails')[0].qty, 3);
    assert.deepEqual(validateState(g.state(), content), []);

    // (8) never a free action of a fight the reply brought, and no stone after a reply (useItem itself)
    const s = clone(g.state());
    const nails = named(g, 'three horseshoe nails')[0];
    const events = [];
    const emit = (e) => { events.push(e); applyEvent(s, e); };
    s.pending_combat = [{ by: 'mon.x', target: 'pc' }];
    assert.equal(useItem(s, content, s.objects[nails.id], { emit, c: true, after: true }).reason, 'in a fight');
    assert.deepEqual(events, []);
});

test('TAKE_USE_BINDUNG (B13, delta-1.20): an object exists at least once, in whole units, in the contract and in the applier', async () => {
    const spec = content.deltaVocab.deltas.find((d) => d.type === 'object.new' || d.type === 'object').fields.qty; // Arch-P4: the object line
    assert.equal(spec.min, 1);
    assert.ok(['delta-1.20', 'delta-1.21', 'delta-1.22', 'delta-1.23-exp-arch1', 'delta-1.24-exp-arch3', 'delta-2.0-exp-arch4', 'delta-2.1-exp-u29', 'delta-2.2-exp-u30'].includes(content.deltaVocab.version), 'delta-1.20; delta-1.21 (.282 K5: person.new distinct_from a list) and delta-1.23-exp-arch1 (Paket 1C: whole gold) keep qty >= 1');
    assert.match(content.deltaVocab.note, /delta-1\.20 \(Build \.281/);
    // until .280: the applier booked a thing of 0 units (in no inventory, "used up" again later)
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await say(g, '*I take the empty oil flask from the bench*', TAKE('oil flask'));
    const s = g.state();
    s.last.outcome = { ...s.last.outcome, c: true };
    const r = applyWorld(s, content, { scene: 'here', expected: { 1: { taken: true } }, deltas: [{ seq: 1, ...POTION('oil flask', null), qty: 0 }] });
    assert.ok(!r.events.some((e) => e.t === 'object.created'), 'nothing of 0 units, and no namesake fallback');
    // Arch-P4: the line check drops a line of 0 units before the applier (rule schema); the applier's own rule stays
    assert.ok(r.events.some((e) => e.t === 'delta.rejected' && ['object_quantity', 'schema'].includes(e.d.rule)));
});

// ------------------------------------------------------------------------------------------------ ZWEI_GEGENSTANDSMODELLE
const fixture = (name) => JSON.parse(gunzipSync(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url))));
async function sayChat(chat, text, commands) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm: async (req) => (req.purpose.startsWith('plan') || req.purpose.startsWith('interpret') ? JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, quote: text, ...c })) }) : null) });
    if (r.action === 'panels') chat.push({ mes: r.panels.join('\n\n'), is_user: false, is_system: true, extra: { avereth_panel: true } });
    return { r, record: rec(chat.findLast((m) => m.is_user)) };
}
async function replyChat(chat, prose, answer = { expected: {}, deltas: [] }) {
    chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const id = chat.length - 1;
    const p = processReplyAny(chat, id, content, {});
    if (p.extract) await runExtraction(chat, id, content, async () => JSON.stringify({ scene: 'here', ...answer }));
    return rec(chat[id]);
}
const stateOf = (chat) => foldChat(chat).state;

test('ZWEI_GEGENSTANDSMODELLE (B6): arrows held as objects are ammunition of the one query of their holder; a shot uses one up once', async () => {
    // until .280: the smith's twenty arrows were an object, the fight counted only the sheet ("has 0 arrow(s)")
    const chat = structuredClone(fixture('batch26_gear_alias.json.gz').prefix);
    await sayChat(chat, 'Thank you.', []);
    await replyChat(chat, 'The smith hands Alaric an old shortbow and a bundle of twenty standard arrows as thanks.', { expected: {}, deltas: [
        { seq: 1, type: 'object.new', name: 'shortbow', kind: 'item', qty: 1, unit: null, holder: 'npc.npcalderwatch_smith', for_quest: null, in: null, effect: null, equipment: true, teaches: null },
        { seq: 2, type: 'object.move', object: { new: 'shortbow' }, qty: null, to: 'pc' },
        { seq: 3, type: 'object.new', name: 'Standard Arrow', kind: 'item', qty: 20, unit: null, holder: 'npc.npcalderwatch_smith', for_quest: null, in: null, effect: null, equipment: null, teaches: null },
        { seq: 4, type: 'object.move', object: { new: 'Standard Arrow' }, qty: null, to: 'pc' },
    ] });
    let s = stateOf(chat);
    const bow = Object.values(s.objects).find((o) => o.name === 'shortbow');
    const arrows = Object.values(s.objects).find((o) => o.name === 'Standard Arrow');
    assert.equal(heldAmmo(s, content, 'pc').standard_arrow, 20, 'the object stack counts; the sheet mirror of it does not count again');
    assert.equal(heldAmmo(s, content, 'npc.npcalderwatch_smith').standard_arrow, undefined, 'only its actual holder carries it');
    await sayChat(chat, 'I string the shortbow and ready it.', [{ type: 'equip', object: bow.id, slot: null }]);
    await replyChat(chat, 'Bow in hand.');
    // the use of a skill on a thing (src/engine.js worldUse) reads and spends the same arrows
    const aim = await sayChat(chat, 'I shoot an arrow through the rope of the bell.', [{ type: 'ability_world', skill: content.weaponAttacks.bow, target: { new: 'the rope of the bell' }, target_words: 'the rope of the bell', goal: 'ring the bell' }]);
    assert.deepEqual(aim.record.events.filter((e) => e.t === 'object.consumed' || e.t === 'item.changed').map((e) => [e.t, e.d.id, e.d.qty]), [['object.consumed', arrows.id, 1]]);
    await replyChat(chat, 'The arrow cuts the rope; the bell clangs.');
    await sayChat(chat, 'I look around.', []);
    await replyChat(chat, 'A grey wolf slinks out from behind the coal shed.', { expected: {}, deltas: [{ seq: 1, type: 'creature.new', ref: 'wolf1', species: 'grey wolf', anchor: 'wolf', desc: ['lean grey wolf'], count: 1, present: true, band: 'SHORT', stronger: null, threat: null, population: 'independent', life_stage: 'adult' }] });
    s = stateOf(chat);
    const wolf = s.scene.present.find((id) => s.entities[id]?.kind === 'creature' && s.entities[id].status !== 'dead');
    const shot = await sayChat(chat, 'I shoot the wolf with my bow.', [{ type: 'use_skill', skill: content.weaponAttacks.bow, target: wolf }]);
    const o = shot.record.events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    assert.equal(o.illegal ?? null, null, 'the shot is legal');
    s = stateOf(chat);
    assert.equal(s.objects[arrows.id].qty, 18, 'one arrow of the stack is used up by each shot');
    assert.equal(o.board.pc.arrows, 18, 'the fight board (its HUD) reads the same count');
    const spent = shot.record.events.filter((e) => (e.t === 'object.consumed' && e.d.id === arrows.id) || (e.t === 'item.changed' && e.d.item === 'standard_arrow'));
    assert.deepEqual(spent.map((e) => [e.t, e.d.qty]), [['object.consumed', 1]], 'used up once, in the form he carries it');

    // the spend, unit by unit: the sheet's units first, then the stacks in id order, never more than carried
    const t = clone(s);
    t.entities.pc.sheet.inventory.standard_arrow = 1;
    assert.equal(heldAmmo(t, content, 'pc').standard_arrow, 19);
    assert.deepEqual(ammoSpent(t, content, 'pc', 'standard_arrow', 2, 'Twin Shot').map((e) => [e.t, e.d.qty]), [['item.changed', -1], ['object.consumed', 1]]);
    assert.deepEqual(ammoSpent(t, content, 'pc', 'standard_arrow', 30, 'x').map((e) => [e.t, e.d.qty ?? 'all']), [['item.changed', -1], ['object.consumed', 'all']]);
});

test('ZWEI_GEGENSTANDSMODELLE (B8): what a body lying here holds is taken like a thing on the ground; a body elsewhere and the living stay closed', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const at = g.state().scene.at;
    const base = g.state();
    const person = (id, status) => [
        { t: 'entity.created', d: { entity: { id, kind: 'npc', name: null, descriptors: ['scarred cutpurse'], traits: '', status: 'alive', at, created: { turn: 1, minute: 0 }, card: {} } } },
        { t: 'scene.entered', d: { id } },
        ...(status === 'dead' ? [{ t: 'entity.status', d: { id, status: 'dead' } }] : []),
    ];
    const ledger = (holder) => ({ t: 'object.created', d: { object: { id: 'obj.ledger', name: 'stolen ledger', kind: 'document', stack: false, qty: 1, unit: null, holder: { entity: holder }, marks: [], for_quests: ['q.find_ledger'], source: { turn: 1, how: 'story' } } } });
    const world = (events) => { const s = clone(base); for (const e of events) applyEvent(s, e); return s; };
    const take = (s) => { const events = []; const r = resolveCommands(s, content, [{ seq: 1, type: 'take', object: 'obj.ledger', qty: null, quote: 'I take the ledger from him' }], (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg: 90, text: 'I take the ledger from him' }); return { r, events, s }; };

    // until .280: "CANNOT TAKE — the bandit holds stolen ledger" from a dead man lying here
    let x = take(world([...person('npc.cutpurse', 'dead'), ledger('npc.cutpurse')]));
    assert.equal(x.r.resolutions[0].status, 'resolved', x.r.resolutions[0].line);
    assert.deepEqual(x.events.filter((e) => e.t.startsWith('object.')).map((e) => [e.t, e.d.id, e.d.to?.entity]), [['object.moved', 'obj.ledger', 'pc']], 'the same object, once; nothing created');
    assert.deepEqual(x.s.objects['obj.ledger'].for_quests, ['q.find_ledger'], 'its quest binding goes with it');

    // a body that is not here: out of reach
    const away = world([...person('npc.cutpurse', 'dead'), ledger('npc.cutpurse')]);
    away.scene.present = away.scene.present.filter((id) => id !== 'npc.cutpurse');
    x = take(away);
    assert.equal(x.r.resolutions[0].status, 'refused');
    assert.ok(!x.events.some((e) => e.t === 'object.moved'));

    // the living keep what they hold: a request, never a take
    x = take(world([...person('npc.cutpurse', 'alive'), ledger('npc.cutpurse')]));
    assert.notEqual(x.r.resolutions[0].status, 'resolved');
    assert.ok(!x.events.some((e) => e.t === 'object.moved'));

    // the dead hand nothing over: the story's move from a body without his own take is refused
    const s = world([...person('npc.cutpurse', 'dead'), ledger('npc.cutpurse')]);
    s.last.outcome = { c: true, auth: { c: true, take: [], takeNames: {} }, resolutions: [], conditionals: [] };
    const r = applyWorld(s, content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'object.move', object: 'obj.ledger', qty: null, to: 'pc' }] });
    assert.ok(r.events.some((e) => e.t === 'delta.rejected' && e.d.rule === 'pc_inventory'));
    assert.ok(!r.events.some((e) => e.t === 'object.moved'));
});

// ------------------------------------------------------------------------------------------------ invariants
test('Invariants of the region: whole units of at least one in every sheet; nothing used up twice or beyond what is carried', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const s = g.state();
    assert.deepEqual(validateState(s, content), []);
    const bad = clone(s);
    bad.entities.pc.sheet.inventory.standard_arrow = 0.5;
    assert.ok(validateState(bad, content).some((p) => /carries standard_arrow ×0\.5/.test(p)));
    const created = { t: 'object.created', d: { object: { id: 'obj.flask', name: 'oil flask', kind: 'item', stack: false, qty: 2, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'taken' } } } };
    const run = (events) => checkRecord(E, clone(s), events, 'case');
    run([created, { t: 'object.consumed', d: { id: 'obj.flask', by: 'pc', qty: 1 } }]);
    assert.throws(() => run([{ ...created, d: { object: { ...created.d.object, qty: 0 } } }]), /object quantity/);
    assert.throws(() => run([created, { t: 'object.consumed', d: { id: 'obj.flask', by: 'pc' } }, { t: 'object.consumed', d: { id: 'obj.flask', by: 'pc' } }]), /used up twice/);
    assert.throws(() => run([created, { t: 'object.consumed', d: { id: 'obj.flask', by: 'pc', qty: 3 } }]), /beyond its units/);
    assert.throws(() => run([{ t: 'item.changed', d: { id: 'pc', item: 'standard_arrow', qty: -1, why: 'shot' } }]), /beyond what is carried/);
});
