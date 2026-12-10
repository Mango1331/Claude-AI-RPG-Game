// Mechanikrunde nach dem Naturtest, Paket 3 (Fachplan §3.4, §12.6 N6 A und T8; ENT-422): using a thing where it is changes
// no possession, and a use uses up only what is used up by its kind. Originals of the natural test, reproduced without a
// provider from tests/replay/naturtest/:
//   K13-R #49   one sound crystal shard lowered on canvas as a lure was used up (T8): it stays his, whole
//   W-57-T1 #6  "touch the measuring stone": the stone ended in his pack (planner take + use)
//   K13-R #28   "I drink the hot water": the inn's jug ended in his pack
//   W-57-T1 #30 "I grab the hauling rope and rig the block": the rope ended in his pack
// The recorded planner answers wrote take + use (the old contract allowed use only of a held thing); the turns are
// replayed with the plan the corrected rule asks for (use with its id), and the originals' own take stays a take.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { loadNaturtest, replayTurn, userIndex } from '../../tools/replay/naturtest.mjs';
import { usedUpByUse } from '../../src/v4/items.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const plan = (commands) => [{ purpose: 'plan', content: JSON.stringify({ commands }) }];
const lines = (r) => r.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome?.actions || [];
const moved = (r, id) => r.events.filter((e) => e.t === 'object.moved' && e.d.id === id);
const consumed = (r) => r.events.filter((e) => e.t === 'object.consumed' || (e.t === 'item.changed' && e.d.qty < 0));

test('T8 K13-R #49: the sound crystal shard lowered on canvas as a lure is not used up (K14: object.consumed, 1 left)', async () => {
    const r = await replayTurn(E, 'K13-R', 49, { reply: false });
    assert.deepEqual(r.errors, []);
    assert.deepEqual(consumed(r), []);
    assert.match(lines(r)[0], /^1\. USES — sound crystal shards \(it stays with him, not used up: a material is spent only by crafting/);
    assert.equal(r.after.objects['obj.t96.sound_crystal_shards'].qty, r.before.objects['obj.t96.sound_crystal_shards'].qty);
    assert.equal(r.after.objects['obj.t96.sound_crystal_shards'].holder.entity, 'pc');
});

test('T8: what a use uses up is decided by the kind of thing, not by being a resource', () => {
    const c = E.content;
    assert.equal(usedUpByUse(c, { name: 'sound crystal shards', kind: 'resource', use: 'consumable' }), false);
    assert.equal(usedUpByUse(c, { name: 'F-Rank Adder Venom Sac', kind: 'resource', material: 'venom' }), false);
    assert.equal(usedUpByUse(c, { name: 'slab of canvas', kind: 'item', use: 'tool' }), false);
    assert.equal(usedUpByUse(c, { name: 'minor healing potion', kind: 'item' }), true);
    assert.equal(usedUpByUse(c, { name: 'torch', kind: 'item' }), true);
    assert.equal(usedUpByUse(c, { name: 'bundle of arrows', kind: 'item' }), true);
    assert.equal(usedUpByUse(c, { name: 'travel rations', kind: 'item' }), true);
    assert.equal(usedUpByUse(c, { name: 'loaf of bread', kind: 'item', use: 'consumable' }), true);
});

test('N6 A W-57-T1 #6: touching the measuring stone (use with its id) registers him and the stone stays where it is (K14: in his pack)', async () => {
    const stone = 'obj.t10.measuring_stone';
    const r = await replayTurn(E, 'W-57-T1', 6, { reply: false, answers: plan([
        { seq: 1, type: 'offer.accept', offer: 'offer.registration', lines: ['l1'], qty: null, agreed_gold: 20, price_evidence: { basis: 'total', quote: 'twenty gold' }, quote: 'I pay the clerk twenty gold' },
        { seq: 2, type: 'use', object: stone, qty: 1, quote: 'touch the measuring stone' }]) });
    assert.deepEqual(r.errors, []);
    assert.deepEqual(moved(r, stone), []);
    assert.deepEqual(r.after.objects[stone].holder, r.before.objects[stone].holder);
    assert.notEqual(r.after.objects[stone].holder.entity, 'pc');
    assert.ok(r.events.some((e) => e.t === 'object.created' && e.d.object.id === 'obj.guild_plate'), 'registered: his plate');
    assert.match(lines(r)[1], /^2\. USES HERE — measuring stone, where it is: using it does not make it his/);
    // the original plan (take + use) still takes it: a take stays a take
    const original = await replayTurn(E, 'W-57-T1', 6, { reply: false });
    assert.equal(moved(original, stone).length, 1);
});

test('N6 A K13-R #28: drinking the hot water from the inn\'s jug leaves the jug at the inn; taking it along takes it', async () => {
    const jug = 'obj.t54.jug_of_hot_water';
    const go = { seq: 2, type: 'go', to: 'loc.glimmerdeep_grotto', quote: 'set out for the Glimmerdeep Cleft up the high street toward the north gate' };
    const r = await replayTurn(E, 'K13-R', 28, { reply: false, answers: plan([{ seq: 1, type: 'use', object: jug, qty: 1, quote: 'I drink the hot water' }, go]) });
    assert.deepEqual(r.errors, []);
    assert.deepEqual(moved(r, jug), []);
    assert.deepEqual(consumed(r), []);
    assert.equal(r.after.objects[jug].holder.loc, 'loc.glassmere.the_lens_and_ladle');
    assert.match(lines(r)[0], /^1\. USES HERE — jug of hot water, where it is: using it does not make it his, and it stays where it lies/);
    assert.ok(r.events.some((e) => e.t === 'cmd.resolved' && e.d.seq === 2 && e.d.type === 'go'), 'the rest of his message goes on');
    // counter-case: "I take the jug along and drink from it" stays a take (and then a use of his own)
    const along = await replayTurn(E, 'K13-R', 28, { reply: false, text: 'I take the jug of hot water along and drink from it.', answers: plan([
        { seq: 1, type: 'take', object: jug, quote: 'I take the jug of hot water along' },
        { seq: 2, type: 'use', object: jug, qty: 1, quote: 'and drink from it' }]) });
    assert.equal(moved(along, jug).length, 1);
    assert.equal(along.after.objects[jug].holder.entity, 'pc');
    assert.match(lines(along)[1], /^2\. USES — jug of hot water \(a tool: it stays with him, not used up/);
});

test('N6 A W-57-T1 #30: rigging the hauling rope where it hangs leaves it there; the original "grab … and rig" plan still takes it', async () => {
    const rope = 'obj.t58.hauling_rope_and_block';
    const r = await replayTurn(E, 'W-57-T1', 30, { reply: false, answers: plan([{ seq: 1, type: 'use', object: rope, quote: 'rig the block to haul the mother serpent up off the gate onto the rack' }]) });
    assert.deepEqual(r.errors, []);
    assert.deepEqual(moved(r, rope), []);
    assert.deepEqual(r.after.objects[rope].holder, r.before.objects[rope].holder);
    const original = await replayTurn(E, 'W-57-T1', 30, { reply: false });
    assert.equal(moved(original, rope).length, 1);
});

test('N6 A protections: a potion or food that is not his gives no effect and is not used up; a thing elsewhere cannot be used; give still needs his own thing', async () => {
    const run = loadNaturtest('K13-R');
    const i = userIndex(run, 28);
    // the chat as played, with a healing potion standing on the inn table and a loaf held by Bram, the innkeeper (present)
    const chat = structuredClone(run.messages.slice(0, i));
    const at = 'loc.glassmere.the_lens_and_ladle';
    const thing = (id, name, holder) => ({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: false, qty: 1, unit: null, holder, marks: [], for_quests: [], source: { turn: 27, how: 'story' } } } });
    chat.at(-1).extra.avereth.events.push(
        thing('obj.test.potion', 'minor healing potion', { loc: at }),
        thing('obj.test.loaf', 'loaf of bread', { entity: 'npc.bram' }),
        thing('obj.test.far_rope', 'coil of rope', { loc: 'loc.glimmerdeep_grotto' }));
    const pc = (s) => s.entities.pc.sheet;
    const before = E.host.foldChat(structuredClone(chat)).state;
    const turn = async (commands) => {
        const r = await replayTurn(E, 'K13-R', 28, { reply: false, chat: [...chat, ...structuredClone(run.messages.slice(i))], text: `${commands.map((c) => c.quote).join(', then ')}.`, answers: plan(commands) });
        assert.deepEqual(r.errors, []);
        return r;
    };
    const potion = await turn([{ seq: 1, type: 'use', object: 'obj.test.potion', qty: 1, quote: 'I drink the healing potion on the table' }]);
    assert.deepEqual([moved(potion, 'obj.test.potion'), consumed(potion)], [[], []]);
    assert.ok(!potion.events.some((e) => e.t === 'resource.changed'), 'no healing');
    assert.equal(pc(potion.after).hp, pc(before).hp);
    assert.match(lines(potion)[0], /^1\. USES HERE — minor healing potion, where it is: it is not his; nothing of it is used up and the engine books no effect of it \(no meal, no healing, no power\), and it stays where it lies/);
    const loaf = await turn([{ seq: 1, type: 'use', object: 'obj.test.loaf', qty: 1, quote: 'I eat Bram\'s loaf' }]);
    assert.deepEqual([moved(loaf, 'obj.test.loaf'), consumed(loaf)], [[], []]);
    assert.match(lines(loaf)[0], /^1\. USES HERE — loaf of bread, .* it stays Bram's\./);
    // a thing at another place is not in his catalog here: a plan naming it is no valid plan, nothing is used or moved
    const far = await turn([{ seq: 1, type: 'use', object: 'obj.test.far_rope', quote: 'I use the coil of rope' }]);
    assert.deepEqual(moved(far, 'obj.test.far_rope'), []);
    assert.ok(!far.events.some((e) => e.t === 'cmd.resolved' && e.d.type === 'use' && e.d.status === 'resolved'));
    assert.deepEqual(far.after.objects['obj.test.far_rope'].holder, { loc: 'loc.glimmerdeep_grotto' });
    // the guard still drops a give of a thing he does not hold (the jug is the inn's)
    const give = await turn([{ seq: 1, type: 'give', object: 'obj.t54.jug_of_hot_water', to: 'npc.bram', quote: 'I hand Bram the jug' }]);
    const dropped = give.events.find((e) => e.t === 'cmd.interpreted')?.d?.dropped || [];
    assert.ok(dropped.some((d) => d.rule === 'not_held' || /not_held/.test(JSON.stringify(d))), JSON.stringify(dropped));
});
