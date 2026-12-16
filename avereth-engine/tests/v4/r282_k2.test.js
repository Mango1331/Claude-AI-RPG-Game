// .282 K2 – Besitzautorität und Gegenstandsidentität (Patchplan .282 §4 K2, §9 E2-A; ENT-379; GPT-281-E5-01/02,
// E9-03/C.2, E12-01/C.4 P1). One reader of an authorised change of possession in a reply (world.js takeStepsFor): the
// conditional USE, the anchor binding and the duplicate check read it. "until .281" marks a case red on 8d49ec3a.
//   (1) E5-01/02: two USE of the same fallback object of one TAKE use it once; a single taken thing of another name is not
//       what his TAKE of a potion got him.
//   (2) E12-01/C.4 (P1): a foreign TAKE ("a copper coin") does not put the contract's seal in his hands; a report of another
//       thing under its anchor binds nothing; a seal in a shut chest is neither found nor taken; the TAKE that means it
//       takes it (protection), a regenerate books the same.
//   (3) E2-A/C.2: the lantern "at his belt" again, and the same table find twice in one reply, are the one piece;
//       another holder or another name stays possible; a gift during an independent TAKE is a gift, never its USE.
//   Protection: S5 (corpse loot outside a fight), Wren's satchel handed on (r281_resolution), mehrere echte TAKE.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, hero, inject, outcomeOf, GO } from './patch8_lib.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { boardListings } from './quest_fixture.js';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
const POTION = (name = 'Healing Potion', effect = 'heal') => ({ type: 'object.new', name, kind: 'item', effect, qty: 1, unit: null, holder: 'pc', for_quest: null, in: null, teaches: null });
const TAKE = (name, qty = null) => ({ type: 'take', object: { new: name }, qty, quote: `I take the ${name}` });
const USE = (name, qty = null) => ({ type: 'use', object: { new: name }, qty, quote: 'and use it' });
const OBJ = (name, holder, more = {}) => ({ seq: 1, type: 'object.new', name, kind: 'item', qty: 1, unit: null, holder, for_quest: null, in: null, effect: null, equipment: null, teaches: null, ...more });
const named = (g, name) => Object.values(g.state().objects).filter((o) => o.name === name);
const replyEvents = (g) => rec(g.chat.at(-1)).events;
const refused = (r) => (r.record.rejected || []).map((x) => `${x.type}:${x.rule}`);
// Arch-P3/4 (§13.7.3): a D/V line against the world is snapped (kept as what it means), no longer refused
const snapped = (r) => r.record.events.filter((e) => e.t === 'extract.applied').flatMap((e) => e.d.snaps || []).map((x) => `${x.type}:${x.rule}`);
const low = (g, resource, value) => inject(g, [{ t: 'resource.changed', d: { id: 'pc', resource, value, why: 'test: spent' } }]);

test('(1) E5-01/02: two USE of one fallback object use it once; a taken thing of another name is not his potion', async () => {
    let g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    low(g, 'hp', 10);
    await say(g, '*I take the healing potion and drink it, then drink it again*', TAKE('Healing Potion'), USE('Healing Potion'), { ...USE('Healing Potion'), quote: 'drink it again' });
    await g.reply('He takes the healing potion and drinks it.', { expected: { 1: { taken: true } }, deltas: [] });
    const used = replyEvents(g).filter((e) => e.t === 'object.consumed');
    assert.equal(used.length, 1, `until .281: the one fallback potion was used up ${used.length} times`);
    assert.equal(replyEvents(g).filter((e) => e.t === 'cmd.completed' && e.d.ok === false && e.d.reason === 'not his any more').length, 1);

    // the only thing his TAKE got him is a copper coin: no potion is drunk, the coin stays his
    g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    low(g, 'hp', 10);
    await say(g, '*I take the healing potion from the shelf and drink it*', TAKE('Healing Potion'), USE('Healing Potion'));
    await g.reply('He reaches for the shelf and finds a copper token instead.', { expected: { 1: { taken: true } }, deltas: [POTION('Copper Token', null)] });
    assert.ok(!replyEvents(g).some((e) => e.t === 'object.consumed'), 'until .281: the token his take got him was "drunk" as the potion');
    assert.equal(named(g, 'Copper Token')[0].holder.entity, 'pc');
    // protection: the potion he takes and drinks is used once and heals
    g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    low(g, 'hp', 20);
    await say(g, '*I take the healing potion from the shelf and drink it*', TAKE('Healing Potion'), USE('Healing Potion'));
    await g.reply('He drinks it.', { expected: { 1: { taken: true } }, deltas: [POTION()] });
    assert.equal(g.state().entities.pc.sheet.hp, 50);
});

// ------------------------------------------------------------------------------------------------ (2) anchors
const HALL = 'loc.alderwatch.guild_hall';
const QUIET = { open: false };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'The Miller of Alderwatch', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover brass survey seal from the collapsed tally hut.', desired_end_state: 'brass survey seal is back with its owner.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the collapsed tally hut', parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'an heirloom of the family', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }], partial: null };
async function sealThere() {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    const ask = g.llm;
    g.listings = boardListings({ listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable: SEAL, fallback_hunt: hunt(4) });
    await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
    await g.reply('He reads the board.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
    const q = Object.values(g.state().quests).find((x) => x.terms_v === 2 && !!x.anchors?.site);
    await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
    await g.reply('The clerk logs it.');
    const at = g.state().anchors[q.anchors.site].place;
    await say(g, '*I go there*', GO(at, 'I go there'));
    await g.reply('He reaches it.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
    return { g, q: g.state().quests[q.id], at, a2: q.anchors.thing, ref: g.state().anchors[q.anchors.thing].reserved };
}

test('(2) E12-01/C.4 (P1): a foreign TAKE, another thing under the anchor or a shut chest never put the seal in his hands; his own TAKE of it does', async () => {
    await withForce(QUIET, async () => {
        // a TAKE of a copper coin; the reply puts the seal in his hands: found where he is, never taken by that TAKE
        let { g, a2, ref, at } = await sealThere();
        await say(g, '*I take 1 gold coin from the rubble*', TAKE('1 gold coin'));
        await g.reply('Among the rubble lies a brass survey seal.', { expected: { 1: { taken: true } }, deltas: [OBJ('brass survey seal', 'pc', { anchor: ref })] });
        let s = g.state();
        assert.equal(s.anchors[a2].bound?.self?.ref, ref, 'found and bound');
        assert.deepEqual(s.objects[ref].holder, { loc: at }, `until .281: the coin's TAKE put the seal in his hands (${JSON.stringify(s.objects[ref].holder)})`);

        // the reply reports a copper coin under the seal's anchor: no binding, an ordinary coin of the story
        ({ g, a2, ref } = await sealThere());
        await say(g, '*I take 1 gold coin from the rubble*', TAKE('1 gold coin'));
        await g.reply('He takes 1 gold coin.', { expected: { 1: { taken: true } }, deltas: [OBJ('Gold coin', 'pc', { anchor: ref })] });
        s = g.state();
        assert.ok(!s.anchors[a2].bound?.self, 'until .281: the coin was bound as the brass survey seal');
        assert.ok(!s.objects[ref]);
        assert.ok(!Object.values(s.objects).some((o) => /seal/i.test(o.name) && !o.id.startsWith('obj.slip.')), 'no seal of any kind came of the coin');

        // in a chest that is still locked: neither found in his hands nor bound
        ({ g, a2, ref, at } = await sealThere());
        inject(g, [{ t: 'feature.set', d: { feature: { id: 'feat.k2_chest', name: 'locked chest', at, kind: 'obstacle', status: 'active', hidden: false } } }]);
        await say(g, '*I take the brass seal*', TAKE('the brass seal'));
        const shut = await g.reply('The seal lies in the locked chest.', { expected: { 1: { taken: true } }, deltas: [OBJ('brass survey seal', 'pc', { anchor: ref, in: 'locked chest' })] });
        s = g.state();
        assert.ok(!s.anchors[a2].bound?.self, 'until .281: bound in his hands out of the locked chest');
        assert.ok(!Object.values(s.objects).some((o) => o.holder?.entity === 'pc' && /seal/i.test(o.name) && !o.id.startsWith('obj.slip.')));
        assert.deepEqual(refused(shut), ['object.new:shut_in']);

        // protection: the TAKE that means it takes it, the same on a regenerate
        ({ g, a2, ref } = await sealThere());
        await say(g, '*I take the brass seal*', TAKE('the brass seal'));
        await g.reply('He lifts the brass survey seal out of the rubble.', { expected: { 1: { taken: true } }, deltas: [OBJ('brass survey seal', 'pc', { anchor: ref })] });
        s = g.state();
        assert.equal(s.anchors[a2].bound.self.ref, ref);
        assert.deepEqual(s.objects[ref].holder, { entity: 'pc' });
        assert.equal(Object.values(s.objects).filter((o) => /seal/i.test(o.name) && o.holder?.entity === 'pc' && !o.id.startsWith('obj.slip.')).length, 1, 'no copy beside it');
        const before = structuredClone(foldChat(g.chat).state);
        g.chat.pop();
        await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
        await g.reply('He lifts the brass survey seal out of the rubble.', { expected: { 1: { taken: true } }, deltas: [OBJ('brass survey seal', 'pc', { anchor: ref })] });
        assert.deepEqual(foldChat(g.chat).state.objects[ref], before.objects[ref], 'a regenerate books the same, no respawn');
    });
});

// ------------------------------------------------------------------------------------------------ (3) E2-A
async function world(people = [], objects = []) {
    const g = await campaign(content);
    const s = g.state();
    const ev = [];
    for (const [id, name] of people) {
        ev.push({ t: 'entity.created', d: { entity: { id, kind: 'npc', name, descriptors: ['trader'], traits: '', status: 'alive', location: s.scene.location, at: s.scene.at, created: { turn: 0, minute: 0 }, source: { kind: 'narration', msg: 1 }, card: {}, template: 'commoner' } } });
        ev.push({ t: 'knowledge.gained', d: { who: id, about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } });
        ev.push({ t: 'scene.entered', d: { id, band: 'SHORT' } });
    }
    for (const [id, name, holder] of objects)
        ev.push({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: false, qty: 1, unit: null, holder: holder === 'here' ? { loc: s.scene.at } : { entity: holder }, marks: [], for_quests: [], source: { turn: 0, how: 'story' } } } });
    inject(g, ev);
    return g;
}

test('(3) E2-A/C.2: the same lantern "at his belt" and the same table find twice are one piece; another holder or name stays possible; a gift during a TAKE is no TAKE', async () => {
    // the lantern at Odo's belt, reported again with the same words
    let g = await world([['npc.odo', 'Odo']], [['obj.lantern', 'lantern', 'npc.odo']]);
    await say(g, '*I look at Odo*');
    let r = await g.reply('A lantern hangs at his belt.', { expected: {}, deltas: [OBJ('lantern', 'npc.odo', { in: 'at his belt' })] });
    assert.equal(named(g, 'lantern').length, 1, 'until .281: a second lantern at Odo');
    // Arch-P3/4 (§13.7.3): old → refused 'object_identity'; new → snapped 'object_identity' (the line means Odo's lantern)
    assert.deepEqual([refused(r), snapped(r)], [[], ['object.new:object_identity']]);
    // the same table find reported twice in one reply
    g = await world();
    await say(g, '*I look at the table*');
    r = await g.reply('A brass key lies on the table. He looks again: a brass key lies on the table.', { expected: {}, deltas: [OBJ('brass key', 'here', { in: 'table' }), { ...OBJ('brass key', 'here', { in: 'table' }), seq: 2 }] });
    assert.equal(named(g, 'brass key').length, 1, 'until .281: two keys from one find');
    // protection: another holder, another name
    g = await world([['npc.odo', 'Odo'], ['npc.wren', 'Wren']], [['obj.lantern', 'lantern', 'npc.odo']]);
    await say(g, '*I look around*');
    r = await g.reply('Wren holds a lantern too, and a hooded lantern hangs at Odo\'s belt.', { expected: {}, deltas: [OBJ('lantern', 'npc.wren'), { ...OBJ('hooded lantern', 'npc.odo'), seq: 2 }] });
    assert.deepEqual(refused(r), []);
    assert.equal(named(g, 'lantern').length, 2);
    // a gift Wren hands him while he takes an apple: a gift (her hand-over), never what his TAKE got him for its USE
    g = await world([['npc.wren', 'Wren']], []);
    low(g, 'hp', 20);
    await say(g, '*I take the apple from the bowl and eat it*', TAKE('apple'), USE('apple'));
    await g.reply('Wren presses a healing potion into his hand; the bowl is empty.', { expected: { 1: { taken: false } }, deltas: [OBJ('Healing Potion', 'npc.wren', { effect: 'heal' }), { seq: 2, type: 'object.move', object: { new: 'Healing Potion' }, qty: null, to: 'pc' }] });
    const potion = named(g, 'Healing Potion')[0];
    assert.equal(potion.holder.entity, 'pc', 'the gift is his');
    assert.ok(!replyEvents(g).some((e) => e.t === 'object.consumed'), 'never used as the apple of his TAKE');
});
