// Build .187 stage 2 (P2) – the Warrior's drift past a refused arrival (testrun_10b/npc-20261114-094810Z/REVIEW.md §9,
// GEGENREVIEW_OPUS.md §4; natural batch 14.11.2026 on .186, Warrior #117–#128). Original chat #0–#122 as fixture.
//  #117 "I keep backing up the dark track toward the gate palisade …": the planner's own answer (n162) was
//       move away from Goblin A – who stood at LONG already, so the step moved him nowhere and fell to story fiction
//       (NOTHING TO BOOK). The narrator took him to the gate anyway; #118/#120 arrivals no_go, the gate's people
//       scene_context; #121 GO to a new "watch-house" under the realm, refused (an interior needs a site).
// Fix: a step back that moves him nowhere in the scene, said as the way back ("backing up the track"), is the way back
// (retreatGo, as a flight outside a fight already is); a step that moves him stays a tactical step. The stay correction
// names where he is and the place he never reached. Topology unchanged: an interior out in the open stays refused.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { mapPlan } from '../../src/v4/planner.js';
import { buildCatalog } from '../../src/v4/catalog.js';
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded as validateState } from '../helpers/area_model.js';
import { Chat4 } from './harness.js';
import { say, sayRepaired, outcomeOf, linesOf } from './patch8_lib.js';
import { ineffectiveMoves } from '../../src/v4/planner.js';

const content = await loadProductContent();
const fx = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch186_warrior_drift.json.gz', import.meta.url))));
const A = 'mon.goblintrack_ambush_1';
const Q117 = 'I keep backing up the dark track toward the gate palisade, sword raised and eyes on the tallest goblin';
const M117 = { type: 'move', dir: 'away', target: A, quote: Q117 }; // the planner's original answer (n162)
const at = (i) => foldChat(structuredClone(fx.chat), i).state;
const plan = (i, cmds, fight = false) => { const s = at(i); return mapPlan(cmds.map((c, k) => ({ seq: k + 1, ...c })), { fight, opponents: [], catalog: buildCatalog(s, content, { c: true }) }, content, fx.chat[i].mes, s); };
function chatAt(n) {
    const g = new Chat4(content);
    g.chat = fx.chat.slice(0, n).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
/** The original refused extractor deltas of a reply (they are in its record's delta.rejected items). */
const refusedOf = (i) => rec(fx.chat[i]).events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.item).filter((d) => d && d.type !== 'expected');

test('.187 P2 #117 (original state and planner answer) .190 4B: the step back from Goblin A, already at LONG, moves him relative to nobody: the engine reads no way back out of his words, it asks the planner once', () => {
    const s = at(117);
    assert.equal(s.scene.positions[A].band, 'LONG', 'nobody to step back from');
    assert.deepEqual(ineffectiveMoves(s, { fight: false }, [{ seq: 1, ...M117 }]), ['move seq 1: this step moves him relative to nobody here (no fight, no one it brings him nearer to or farther from); if he goes somewhere, answer with go (back the way he came: RECENT ROUTE, or a known place), else leave this command out']);
    const r = plan(117, [M117]);
    assert.deepEqual(r.commands, [], 'no GO from his words');
    assert.equal(r.free.length, 1);
});

test('.187 P2 #117 host path .190 4B: the planner\'s one repair answers go back to Mossback Warrens; the turn books GOES there, and the original arrival is then accepted', async () => {
    const g = chatAt(117);
    const { repair } = await sayRepaired(g, fx.chat[117].mes, [M117], [{ type: 'go', to: 'loc.mossback_warrens', quote: Q117 }]);
    assert.ok(repair && JSON.stringify(repair.messages).includes('moves him relative to nobody here'));
    assert.match(linesOf(g), /GOES — to Mossback Warrens/);
    assert.doesNotMatch(linesOf(g), /NOTHING TO BOOK/);
    const arrive = refusedOf(118).find((d) => d.type === 'arrive');
    assert.equal(arrive.at, 'loc.mossback_warrens', 'the original extractor answer of #118');
    const r = await g.reply(fx.chat[118].mes, { expected: { 1: { arrived: true, at: 'loc.mossback_warrens', with: null } }, deltas: [{ ...arrive, seq: 1 }] });
    assert.equal(r.record.extraction.status, 'applied', JSON.stringify(r.record.extraction));
    assert.equal(g.state().scene.at, 'loc.mossback_warrens');
    const again = foldChat(structuredClone(g.chat)).state;
    assert.deepEqual(again, g.state());
    assert.deepEqual(validateState(again, content), []);
    // a repair that keeps the step books nothing: story fiction, as .186
    const h = chatAt(117);
    await sayRepaired(h, fx.chat[117].mes, [M117], [M117]);
    assert.match(linesOf(h), /NOTHING TO BOOK/);
});

test('.187 P2 against: a step that moves him (#113, SHORT → MEDIUM) stays the tactical step, no repair; in a fight nothing changes; his own GO stays the one GO', () => {
    const q113 = 'I raise my sword between us and back slowly up the track, away from the hut, giving ground without ever turning my back on their spears.';
    const s113 = plan(113, [{ type: 'move', dir: 'away', target: null, quote: q113 }]);
    assert.deepEqual(s113.commands.map((c) => [c.type, c.dir]), [['move', 'away']], '#113 original');
    assert.deepEqual(ineffectiveMoves(at(113), { fight: false }, [{ seq: 1, type: 'move', dir: 'away', target: null, quote: q113 }]), [], 'a step the scene has: no repair');
    assert.deepEqual(ineffectiveMoves(at(117), { fight: true }, [{ seq: 1, ...M117 }]), [], 'a fight keeps its own rules');
    const fight = plan(117, [M117], true);
    assert.ok(!(fight.commands || []).some((c) => c.type === 'go'));
    const withGo = plan(117, [M117, { type: 'go', to: 'loc.charcoal_burners_hut_at_the_second_bend', quote: 'toward the gate palisade' }]);
    assert.deepEqual(withGo.commands.filter((c) => c.type === 'go').map((c) => c.to), ['loc.charcoal_burners_hut_at_the_second_bend'], 'his own GO stays the one GO');
});

// Arch-P3/4 (§13.4.3, §13.7.3, §13.7.5, §13.8): the told arrival refused (no_go), the gate's people refused (scene_context)
// and a stay correction naming both places → the arrive is no line any more and books nothing (he is not moved); the gate's
// person snaps to where he is (no refusal); the location stay correction is gone (corrections only for P); the travel the
// story invented is the extractor's overreach line, which gives the visible hint and the correction
test('.187 P2 #119 (original): an arrival the story tells without a GO books no move; the gate\'s person is kept where he is; the invented journey is an overreach hint', async () => {
    const g = chatAt(119);
    await say(g, fx.chat[119].mes);
    assert.match(linesOf(g), /NOTHING TO BOOK/);
    const deltas = refusedOf(120).map((d, k) => ({ ...d, seq: k + 1 }));
    assert.ok(deltas.some((d) => d.type === 'arrive') && deltas.some((d) => d.type === 'person.new'));
    const before = g.state();
    const r = await g.reply(fx.chat[120].mes, { expected: {}, deltas });
    const s = g.state();
    assert.equal(s.scene.at, before.scene.at, 'not moved');
    const met = Object.values(s.entities).filter((e) => e.kind === 'npc' && !before.entities[e.id]);
    assert.equal(met.length, 1, 'the gatekeeper is kept');
    assert.ok(s.scene.present.includes(met[0].id), 'where he is');
    assert.deepEqual((r.record.rejected || []).map((x) => x.rule).filter((x) => ['no_go', 'scene_context'].includes(x)), []);
    assert.ok(!(r.record.corrections || []).some((c) => c.startsWith('Alaric did not voluntarily travel')));
    // ADAPTED MOCK (Arch-P3/4): the same recorded answer with the overreach line the line contract asks for an invented journey
    const h = chatAt(119);
    await say(h, fx.chat[119].mes);
    const o = await h.reply(fx.chat[120].mes, { expected: {}, deltas: [...deltas, { seq: deltas.length + 1, type: 'overreach', kind: 'travel', what: "went to the charcoal-burner's hut at the second bend" }] });
    assert.equal(h.state().scene.at, before.scene.at, 'not moved');
    assert.ok((o.record.system || []).some((x) => /^NOT APPLIED — went to the charcoal-burner's hut at the second bend/.test(x)), JSON.stringify(o.record.system));
    assert.ok((o.record.corrections || []).some((c) => /had Alaric decide something he had not decided \(went to the charcoal-burner's hut at the second bend\)/.test(c)));
});

// Arch-P3/4 (§13.7.3, §13.8): the topology refusal 'place' → a snap with the same reason (he stays, no interior out in the
// open); at the Living Dungeon the AT THE GATE line of the removed arrive path → the place line's dungeon_way refusal (no room)
test('.187 P2 #121 (original): the authorized GO to a new watch-house under the realm stays refused (an interior needs a site); under a reached site it is accepted', async () => {
    const g = chatAt(121);
    await say(g, fx.chat[121].mes, { type: 'go', to: { new: 'the watch-house' }, within: null, quote: 'I follow the keeper\'s direction to the watch-house' });
    const arrive = refusedOf(122).find((d) => d.type === 'arrive');
    assert.equal(arrive.at.new.parent, 'realm.duskreach', 'the original wrong parent');
    const before = g.state().scene.at;
    const r = await g.reply(fx.chat[122].mes, { expected: { 1: { arrived: true, at: arrive.at, with: null } }, deltas: [{ ...arrive, seq: 1 }] });
    assert.equal(g.state().scene.at, before);
    const snaps = rec(g.chat.at(-1)).events.find((e) => e.t === 'extract.applied').d.snaps || [];
    assert.ok(snaps.some((x) => x.rule === 'place' && /an? interior cannot lie in Duskreach/.test(x.why)), JSON.stringify(snaps));
    assert.ok(!(r.record.rejected || []).some((x) => x.rule === 'place'), JSON.stringify(r.record.rejected));
    assert.ok(!Object.values(g.state().places).some((p) => p.name === 'watch-house by the gate'));
    // the same GO after the way back reached Mossback Warrens: the watch-house is a room of a site
    const h = chatAt(117);
    await sayRepaired(h, fx.chat[117].mes, [M117], [{ type: 'go', to: 'loc.mossback_warrens', quote: Q117 }]);
    await h.reply(fx.chat[118].mes, { expected: { 1: { arrived: true, at: 'loc.mossback_warrens', with: null } }, deltas: [{ ...refusedOf(118).find((d) => d.type === 'arrive'), seq: 1 }] });
    await say(h, 'I follow the keeper\'s direction to the watch-house.', { type: 'go', to: { new: 'the watch-house' }, within: null, quote: 'I follow the keeper\'s direction to the watch-house' });
    const room = { new: { name: 'watch-house by the gate', kind: 'interior', parent: 'loc.mossback_warrens' } };
    const there = await h.reply('He goes into the watch-house by the gate.', { expected: { 1: { arrived: true, at: room, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: room, forced_by: null, with: null }] });
    // .190 (B5): a Living Dungeon's interiors are its engine sections, reached by going in; the keeper's watch-house
    // by the gate is the gate he stands at – no room of the Dungeon is made for it
    assert.equal(h.state().scene.at, 'loc.mossback_warrens');
    assert.ok(!Object.values(h.state().places).some((p) => p.name === 'watch-house by the gate'));
    assert.ok((there.record.rejected || []).some((x) => x.rule === 'dungeon_way' && /the parts of Mossback Warrens are the engine's sections/.test(x.why)), JSON.stringify(there.record.rejected));
});

// ------------------------------------------------------------------------------------- .187 follow-up (review 14.11.)
// A step back said to stay where he is ("holding my ground", "a few paces", "without leaving the bend") is no journey,
// even when it names the track: it stays the story's step; the way back needs the way and no stay.
test('.187 P2 follow-up .190 4B: whether a step back with "staying" words is a way back is the planner\'s reading, never an engine word list (#117 state)', () => {
    for (const q of [
        'I back up the track a few paces, holding my ground here at the bend',
        'I take two steps back along the path, staying where I am with my sword raised',
        'I back up the road a single step and hold my position',
        'I back out the way I came, staying close to the wall',
    ]) {
        const r = plan(117, [{ ...M117, quote: q }]);
        assert.ok(!(r.commands || []).some((c) => c.type === 'go'), `the engine books no way back: ${q}`);
        assert.equal(ineffectiveMoves(at(117), { fight: false }, [{ seq: 1, ...M117, quote: q }]).length, 1, `the planner is asked: ${q}`);
    }
});
