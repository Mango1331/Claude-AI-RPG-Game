// .281 Etappe 3 Teil B – the way in its order and the Return Stone (Dungeonreview B3, V2, R7 and §7 Abnahmeschutz;
// ENT-349, ENT-345; Kanon §7 "Fallen auf einem bekannten Weg" (D9) and "Eine Eintrittsgruppe" (R2-04)). Played through
// the product's host path (tests/v4/patch8_lib.js: scripted planner and extractor answers, Old Crown Catacombs, seed 7)
// and the archived User21 gate (tests/v4/fixtures/user21_276.jsonl.gz); no provider, no network.
//  - Way order (ENT-349, B3/V2): one rule which section an encounter is met in (sections.js slotSection). A walk through
//    sections he knows goes section by section: the first that holds an encounter (one that waits in its own section of
//    the track, or a met one that stands there) is a real halt as a trap that catches him is: the walk ends there, only
//    its encounter is placed, no trap behind it is rolled and no later step of the message is done; also on the way back.
//    D9 stays as it is: a trap he avoids lets the walk go on, one that catches him stops it, traps behind are not rolled.
//    A way back through rooms he cleared is told in passing as before.
//  - Return Stone (ENT-345, R7): it carries only him, and the option says so before he uses it; a companion stays in the
//    room as she is (identity, mode, party), booked at that room, so the gate counts her inside.
//  - One entry group (R2-04): going in explicitly alone, the gate counts him only (who is counted goes in with him).
// "until .280" marks a case red on 502b4c76; the others are protection cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, delve, hero, fightAll, living, inject, linesOf, outcomeOf, slotDelta, GO, CATA } from './patch8_lib.js';
import { occupancy, gateCard } from '../../src/v4/living.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { availableActions } from '../../src/action_input.js';
import { inventoryModel } from '../../src/ui/model/panes.js';
import { inventoryHtml } from '../../src/ui/view/hub.js';
import * as Validate from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';

const content = await loadProductContent();
const E = await engineAt();
const S = (k, n = 1) => `${CATA}.l${n}_s${k}`;
const days = (g, n) => inject(g, [{ t: 'time.advanced', d: { minutes: n * 1440, why: 'test' } }]);
const slotOf = (g, id, n = 1) => living(g).run.floors[n].slots.find((sl) => sl.id === id);
const of = (r, t) => (r?.record?.events || r?.events || []).filter((e) => e.t === t);
const springs = (g) => (outcomeOf(g)?.conditionals || []).filter((k) => k.kind === 'spring');
const aheadNow = (g) => { const x = living(g); return x?.ahead?.turn === g.state().turn ? x.ahead : null; };
/** For one test: every check of this difficulty is (nearly) sure to succeed or to fail (as tests/v4/patch7.test.js). */
async function scores(set, fn) {
    const was = { ...content.rules.checks.difficulty_scores };
    Object.assign(content.rules.checks.difficulty_scores, set);
    try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); }
}
const NEVER = 1e9, SURE = 0.0001;
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const QUIET = { open: false };
/** A hidden trap that springs as he enters this section (a test's precondition, as tests/ui/ui1_travel.test.js). */
const trap = (id, at) => ({ t: 'feature.set', d: { feature: { id, at, name: `loose flagstone ${id}`, kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'hard', harm: 'hp', on: null, since: { turn: 1, minute: 0 }, found: null, history: [], by: 'test' } } });
/** The last player message again (its booking removed): the same state, another variant of the test. */
const again = (g) => { g.chat.pop(); };

/** The whole chat: log keys and the halt rule (scanChat), the Prüfer from the end of the precondition, the fold. */
function whole(g, label) {
    assert.deepEqual(Validate.scanChat(g.chat, { eventsOf: messageEvents, recordOf: rec }), []);
    const s = E.state.emptyState();
    for (const [i, m] of g.chat.entries()) {
        if (m.is_user && i > g.from) assert.deepEqual(Validate.validateState(s, content), [], `${label}#${i} state`);
        const events = messageEvents(m);
        if (i <= g.from) for (const e of events) E.state.applyEvent(s, e);
        else Pruefer.checkRecord(E, s, events, `${label}#${i}`);
    }
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, g.state(), 'the fold of the chat is the state');
}
/** A campaign with Alaric strong enough for the Catacombs (the precondition ends at message g.from). */
async function delver() {
    const g = await campaign(content);
    hero(g);
    g.from = g.chat.length - 1;
    return g;
}
/** Level 1 cleared (sections 1–4: encounters in 1, 2 and 4), out, six days in Alderwatch, back at the gate: renewed. */
async function renewed() {
    const g = await delver();
    await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
    for (let i = 1; i <= 4; i++) { await delve(g, `Part ${i}`); await fightAll(g); }
    assert.ok(living(g).run.floors[1].cleared);
    await walk(g, CATA, { text: '*I go back out*', prose: 'The chapel.' });
    await walk(g, 'loc.alderwatch', { text: '*I go back to Alderwatch*', prose: 'Alderwatch.' });
    days(g, 6);
    await walk(g, CATA, { text: '*I go to the catacombs again*', prose: 'The chapel again.' });
    // precondition of seed 7: the level is renewed; a company took the bones of section 1, the gallery (section 2) and
    // the warden (section 4) wait in their sections
    assert.ok(living(g).cycle >= 2);
    assert.deepEqual(['bones', 'gallery', 'warden'].map((id) => !!slotOf(g, id).taken), [true, false, false]);
    return g;
}

test('ENT-349 B3/V2: straight from the gate into a deep known section of a renewed level: the walk ends at the first section that holds an encounter (its own), nothing behind it is placed, later steps wait; the way on and back', async () => {
    await withForce(QUIET, async () => {
        const g = await renewed();
        await say(g, '*I go to part 4, then I walk back out*', GO(S(4), 'I go to part 4'), GO(CATA, 'then I walk back out'));
        const lines = linesOf(g);
        const o = outcomeOf(g);
        assert.equal(o.auth.gos[0].stop, S(2), `until .280: no halt on the way, the gallery placed in part 4\n${lines}`);
        // Arch-P3/4 (§13.3.1, §13.7.1): old → the sections bore the story's names ("Part 2", the old answers' arrivals at new
        // rooms); new → a Dungeon section is the engine generator's ("part 2 of level 1"): the same rule, its names (also below)
        assert.match(lines, /GOES — toward part 4 of level 1: the walk ends in part 2 of level 1 \(THE WAY below\); part 4 of level 1 is not reached in this reply/);
        assert.match(lines, /THE WAY — toward part 4 of level 1 through part 1 of level 1: the walk stops in part 2 of level 1/);
        assert.doesNotMatch(lines, /through part 1 of level 1, part 2 of level 1, part 3 of level 1/);
        assert.equal(aheadNow(g).slot, 'gallery', 'the encounter of the section of the halt, never the warden behind it');
        assert.equal(o.resolutions.find((r) => r.seq === 2)?.reason, 'walk stopped');
        assert.match(lines, /NOT DONE — "then I walk back out": the walk of step 1 stops in part 2 of level 1, where the encounter told there meets him/);
        // the story carries him on to part 4: he is where the walk ended, the gallery's skeletons meet him there
        const gallery = slotOf(g, 'gallery');
        await g.reply('He walks deep in; in the second gallery the skeletons rise, and he goes on to the fourth.', { expected: { 1: { arrived: true, at: S(4), with: null } }, deltas: [slotDelta(gallery)] });
        assert.equal(g.state().scene.at, S(2), 'the arrival ends at the halt (world.js viaStop)');
        assert.equal(slotOf(g, 'gallery').at, S(2), 'met in its own section');
        assert.equal(slotOf(g, 'gallery').entities.length, gallery.count);
        await fightAll(g);
        // on to part 4: part 3 is quiet, the warden waits in his own section now that the minions are dealt with
        await say(g, '*I go on to part 4*', GO(S(4), 'I go on to part 4'));
        assert.ok(!outcomeOf(g).auth.gos[0].stop);
        assert.equal(aheadNow(g).slot, 'warden');
        assert.match(linesOf(g), /DUNGEON AHEAD \(the engine's\) — in part 4 of level 1, a part of level 1 he knows, there he meets The Gallery Warden/, 'a known part, never "a part he has not seen" (B3)');
        await g.reply('In the fourth gallery the warden stands.', { expected: { 1: { arrived: true, at: S(4), with: null } }, deltas: [slotDelta(slotOf(g, 'warden'))] });
        await fightAll(g);
        assert.ok(living(g).run.floors[1].cleared, 'the renewed level is cleared to its guardian');
        // back out through the rooms he cleared: told in passing, no halt, nothing placed (protection)
        await say(g, '*I walk back out*', GO(CATA, 'I walk back out'));
        assert.ok(!outcomeOf(g).auth.gos[0].stop);
        assert.equal(aheadNow(g), null);
        assert.match(linesOf(g), /THE WAY — through part 3 of level 1, part 2 of level 1, part 1 of level 1: rooms he knows, every way on it open/);
        await g.reply('He walks out.', { expected: { 1: { arrived: true, at: CATA, with: null } }, deltas: [] });
        assert.equal(g.state().scene.at, CATA);
        whole(g, 'r281_way_b3');
    });
});

test('ENT-349 with D9: in way order a trap he avoids lets the walk go on to the section of the encounter; one that catches him stops it before it (nothing placed); traps behind the halt are not rolled', async () => {
    await withForce(QUIET, async () => {
        const g = await renewed();
        inject(g, [trap('feat.81', S(1)), trap('feat.83', S(3))]);
        // (1) he avoids the trap of part 1: on to part 2, where the gallery meets him; the trap of part 3 is not rolled
        await scores({ hard: SURE }, () => say(g, '*I go to part 4*', GO(S(4), 'I go to part 4')));
        assert.deepEqual(springs(g).map((k) => [k.feature, k.success, !!k.passed]), [['feat.81', true, true]], `until .280: the trap of part 3, behind the halt, was rolled too`);
        assert.equal(outcomeOf(g).auth.gos[0].stop, S(2));
        assert.equal(aheadNow(g).slot, 'gallery');
        again(g);
        // (2) the trap of part 1 catches him: the walk stops there; no encounter is placed behind it, part 3 not rolled
        await scores({ hard: NEVER }, () => say(g, '*I go to part 4*', GO(S(4), 'I go to part 4')));
        assert.deepEqual(springs(g).map((k) => [k.feature, k.success]), [['feat.81', false]]);
        assert.equal(outcomeOf(g).auth.gos[0].stop, S(1));
        assert.equal(aheadNow(g), null, 'until .280: the gallery was reserved for part 4 behind the halt');
        assert.doesNotMatch(linesOf(g), /DUNGEON AHEAD/);
        assert.match(linesOf(g), /the walk stops in part 1 of level 1/); // Arch-P3/4 (§13.3.1): "Part 1" → the engine section's name
        again(g);
        // (1) again, played to its end: the story carries him on; he is in part 2, the trap he passed is booked, the
        // trap behind the halt stays hidden and active
        await scores({ hard: SURE }, async () => {
            await say(g, '*I go to part 4*', GO(S(4), 'I go to part 4'));
            await g.reply('A flagstone tilts in the first gallery; he steps aside and walks on; in the second the skeletons rise.', { expected: { 1: { arrived: true, at: S(4), with: null } }, deltas: [slotDelta(slotOf(g, 'gallery'))] });
        });
        const s = g.state();
        assert.equal(s.scene.at, S(2));
        assert.equal(s.features['feat.81'].status, 'disabled', 'passed on the way to the halt: booked');
        assert.deepEqual([s.features['feat.83'].status, s.features['feat.83'].hidden], ['active', true], 'behind the halt: never rolled, still hidden');
        whole(g, 'r281_way_d9');
    });
});

test('ENT-349 the way back up through a level renewed while he was below: its guardian waits in his own section and ends the walk there (until .280: told as rooms he knows, nothing new)', async () => {
    await withForce(QUIET, async () => {
        const g = await delver();
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        for (let i = 1; i <= 4; i++) { await delve(g, `Part ${i}`); await fightAll(g); }
        await delve(g, 'Lower crypt', { text: '*I go down*', words: 'down' });
        await fightAll(g);
        assert.equal(g.state().scene.at, S(1, 2));
        days(g, 4);
        await say(g, '*I wait a moment*', { type: 'activity', kind: 'rest', minutes: 5, quote: 'I wait a moment' });
        await g.reply('He waits.', { expected: {}, deltas: [] });
        // precondition of seed 7: level 1 is renewed (level 2, where he is, is deferred: it keeps its instance); companies
        // took both of its minion encounters, its warden waits in part 4
        assert.ok(living(g).cycle >= 2 && living(g).deferred.includes(2));
        assert.deepEqual(['bones', 'gallery', 'warden'].map((id) => !!slotOf(g, id).taken), [true, true, false]);
        await say(g, '*I walk back out to the chapel*', GO(CATA, 'I walk back out to the chapel'));
        const lines = linesOf(g);
        assert.equal(outcomeOf(g).auth.gos[0].stop, S(4), `until .280: ${lines}`);
        assert.equal(aheadNow(g).slot, 'warden');
        // Arch-P3/4 (§13.3.1, §13.7.1): old → the sections bore the story's names ("Part 4", the old answers' arrivals at new
        // rooms); new → a Dungeon section is the engine generator's ("part 4 of level 1"): the same rule, its names
        assert.match(lines, /in part 4 of level 1, a part of level 1 he knows, there he meets The Gallery Warden/);
        assert.doesNotMatch(lines, /through part 4 of level 1, part 3 of level 1, part 2 of level 1, part 1 of level 1/);
        await g.reply('He climbs back up; in the fourth gallery the warden stands.', { expected: { 1: { arrived: true, at: CATA, with: null } }, deltas: [slotDelta(slotOf(g, 'warden'))] });
        assert.equal(g.state().scene.at, S(4));
        assert.equal(slotOf(g, 'warden').at, S(4));
        whole(g, 'r281_way_back');
    });
});

test('ENT-345 R7: a Return Stone carries only him, and the option says so before he uses it; his companion stays in the room as she is, booked there, so the gate counts her inside', async () => {
    await withForce(QUIET, async () => {
        const g = await delver();
        const start = g.state().scene.at;
        // Mara joined him on the road outside Alderwatch and follows him (a test's precondition)
        inject(g, [
            { t: 'entity.created', d: { entity: { id: 'npc.mara', kind: 'npc', name: 'Mara', descriptors: ['lantern-bearer'], traits: '', status: 'alive', at: start, created: { turn: 1, minute: 0 }, card: {} } } },
            { t: 'scene.entered', d: { id: 'npc.mara', band: 'SHORT' } },
            { t: 'party.member', d: { who: 'npc.mara', mode: 'follow', standard: true, combat: false, watch: false, at: start, previous: 0 } }]);
        g.from = g.chat.length - 1;
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First gallery');
        await fightAll(g);
        let s = g.state();
        assert.equal(s.scene.at, S(1));
        assert.ok(s.scene.present.includes('npc.mara'), 'she came in with him');
        const stone = { id: 'obj.loot.return_stone.test', name: 'Return Stone', kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' }, return_stone: true, use: 'consumable', value_gold: 60 };
        inject(g, [{ t: 'object.created', d: { object: stone } }]);
        s = g.state();
        // before he uses it: the option (the action menu, the inventory) says that only he goes
        const option = availableActions(s, content).actions.find((a) => a.key === `use:${stone.id}`);
        assert.match(option.label, /^Return Stone \(trägt nur Alaric zum Tor; Mara bleibt zurück\)$/, `until .280: ${option.label}`);
        const item = inventoryModel(s, content).groups.flatMap((x) => x.items).find((i) => i.id === stone.id);
        assert.equal(item.hint, 'Trägt nur Alaric zum Tor; Mara bleibt zurück.');
        assert.ok(inventoryHtml(inventoryModel(s, content)).includes(item.hint), 'shown beside its "✎ Benutzen"');
        await say(g, '*I crush the return stone*', { type: 'use', object: stone.id, qty: null, quote: 'I crush the return stone' });
        // Arch-P3/4 (§13.3.1, §13.7.1): old → the section he went into bore the story's name ("First gallery", the old
        // answer's arrival at a new room); new → a Dungeon section is the engine generator's: "part 1 of level 1" (the arrival
        // at a new room has no line, a part told of is no place)
        assert.match(linesOf(g), /USES — Return Stone: crushed in his hand, it carries him out to the gate of Old Crown Catacombs; .*It carries only its holder: Mara stays behind in part 1 of level 1, as they are .*nobody goes with him\./);
        await g.reply('The stone cracks; he stands in the chapel. Mara is still below.', { expected: {}, deltas: [] });
        s = g.state();
        assert.equal(s.scene.at, CATA);
        assert.ok(!s.scene.present.includes('npc.mara'), 'no co-travel');
        const m = s.party.members['npc.mara'];
        assert.deepEqual([m.mode, m.standard, m.at, s.entities['npc.mara'].at, s.entities['npc.mara'].status], ['follow', true, S(1), S(1), 'alive'],
            'until .280: her place stayed the road where she joined (no mode change, no dissolution)');
        // her capacity: she is inside, the gate counts her (until .280: Inside 0)
        const inside = occupancy(s, living(g));
        assert.equal(inside.pc, 1);
        assert.match(gateCard(s, content, CATA)[1], new RegExp(`Inside: ${inside.parties + 1}/`), 'the companies inside and Mara');
        // the stone is spent; one use
        assert.equal(s.objects[stone.id].holder.consumed, 'pc');
        whole(g, 'r281_return_stone');
    });
});

// The archived User21 gate (as tests/v4/r277_gate_group.test.js): at the gate of Glimmerdeep Grotto with four
// companions. Precondition of this test: the grotto holds four at once (archived: six), so the five are too many.
const chat21 = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).map((l) => JSON.parse(l));
const GROTTO = 'loc.glimmerdeep_grotto';
async function enterGrotto(words) {
    const c = structuredClone(chat21.slice(0, 25));
    for (const msg of c) for (const e of rec(msg)?.events || []) if (e.t === 'dungeon.established' && e.d.dungeon.id === GROTTO) e.d.dungeon.capacity = 4;
    const raw = structuredClone(chat21[24].extra.avereth.extraction.raw);
    raw.deltas.find((d) => d.type === 'arrive').with = null;
    delete c[24].extra.avereth;
    const reply = c.pop();
    c[23].mes = words; delete c[23].extra.avereth; delete c[23].extra.avereth_action_input;
    await prepareGenerationAsync(c, content, { type: 'normal', settings: { planner: true }, llm: async (req) => { if (req.purpose.startsWith('plan')) return JSON.stringify({ commands: [{ seq: 1, type: 'go', to: GROTTO, quote: words }] }); throw new Error('no model'); } });
    const o = rec(c[23]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
    c.push(reply);
    processReplyAny(c, 24, content, {});
    await runExtraction(c, 24, content, async () => JSON.stringify(raw));
    const s = foldChat(c).state;
    return { o, lines: [...o.actions, ...o.extra, ...(o.engine_lines || [])].join('\n'), at: s.scene.at, with: s.scene.present.filter((id) => id.startsWith('npc.')).sort() };
}

test('R2-04 one entry group: going in explicitly alone, the gate counts him only and he goes in alone; with his four the full gate turns them back', async () => {
    const together = await enterGrotto('I enter Glimmerdeep Grotto.');
    assert.match(together.lines, /CANNOT ENTER — Glimmerdeep Grotto is full/);
    assert.equal(together.at, GROTTO);
    const alone = await enterGrotto('I enter Glimmerdeep Grotto alone.');
    assert.doesNotMatch(alone.lines, /CANNOT ENTER/, `until .280: his four were counted although he goes alone\n${alone.lines}`);
    assert.equal(alone.o.auth.gos[0].solo, true);
    assert.equal(alone.at, `${GROTTO}.l1_s1`, 'the arrival is let past the gate as well (world.js gateRefusal: the same group)');
    assert.deepEqual(alone.with, [], 'they wait at the gate');
});

test('F4a halt rule: a stored record with a later step done, or a trap rolled behind the halt, is named by the log scan', () => {
    const outcome = (gos, conditionals, resolutions) => ({ t: 'outcome.recorded', d: { outcome: { auth: { gos }, conditionals, resolutions } } });
    const path = [CATA, S(1), S(2), S(3), S(4)];
    const go = { seq: 1, to: S(4), stop: S(2) };
    const ok = outcome([go], [{ seq: 1, kind: 'spring', feature: 'feat.81', path, index: 1 }], [{ seq: 1, status: 'authorized' }, { seq: 2, status: 'refused', reason: 'walk stopped' }]);
    const scan = (events) => { const x = Validate.createLogScan(); x.events(events, 'message 9'); return x.problems; };
    assert.deepEqual(scan([ok]), []);
    assert.deepEqual(scan([outcome([go], [{ seq: 1, kind: 'spring', feature: 'feat.83', path, index: 3 }], [])]), ['message 9: the trap feat.83 behind the halt of step 1 in loc.old_crown_catacombs.l1_s2 was rolled']);
    assert.deepEqual(scan([outcome([go], [], [{ seq: 1, status: 'authorized' }, { seq: 2, status: 'resolved' }])]), ['message 9: step 2 was done behind the halt of step 1 in loc.old_crown_catacombs.l1_s2']);
});
