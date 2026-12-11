// User23 (.283) – begrenzte Korrekturen nach GPT-Runreview und Claude-Gegenreview (testrun_10b/user-20261202-141141-283):
//   R1  a contract v2 is READY by its goal (objectives.js goalState), as its seal, the quests tab and the desk read it: the
//       READY line, the narrator's quest memory and the narrator's correction read that state; the story's word alone
//       neither makes nor tells it, a fulfilment without the story's word is told as well, READY again after open again.
//   S14 the start board takes the engine's own introductory hunt at once where only the introductory requirement refused
//       the first answer and that hunt makes it whole under all its checks (no repair call); any other refusal as before.
// The fixture holds the original User23 states (foldChat before M11, M16, M22) with the original extractor output and the
// two recorded board answers. "until 8e94fc35" marks a case red on the product before this correction.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { worldPanel } from '../../src/display.js';
import { contractReady } from '../../src/v4/guild.js';
import { runCommands } from '../../src/commands.js';
import { buildContext } from '../../src/context.js';
import { journeyReady } from '../../src/v4/catalog.js';
import { boardFor, generateBoard } from '../../src/v4/runtime.js';
import { campaign, say, inject, GO } from './patch8_lib.js';
import { rec } from '../../src/host.js';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user23_originals.json.gz', import.meta.url)))).records;
const Q = 'quest.check_the_verge_boundary_stone';
const at = (k) => structuredClone(R[k].state);
const world = (k, raw = R[k].raw) => { const before = at(k); const w = applyWorld(structuredClone(before), content, raw, { msg: R[k].msg, prose: R[k].mes });
    return { before, w, ready: String(worldPanel(before, content, { state: w.state, events: w.events, system: w.system, corrections: w.corrections }) || '').split('\n').filter((l) => l.includes('QUEST READY FOR TURN-IN')) }; };
const memory = (s) => { const c = buildContext(s, content, { c: true }); return typeof c === 'string' ? c : JSON.stringify(c); };

// ------------------------------------------------------------------------------------------------ R1
test('R1 M16: the story calls the boundary stone reached at the plots – no READY, no outcome in the memory, the narrator is told what is open', () => {
    const { w, ready } = world('m16');
    const q = w.state.quests[Q];
    assert.equal(contractReady(w.state, content, q, { c: true }).ok, false);
    assert.deepEqual(ready, [], 'until 8e94fc35: QUEST READY FOR TURN-IN from the story alone');
    assert.equal(w.events.some((e) => e.t === 'quest.ready'), false);
    // the progress "REACH …: done" is refused by the goal; the readiness that cites it falls with it
    assert.deepEqual(w.rejected.filter((x) => x.type.startsWith('quest.')).map((x) => [x.type, x.rule]), [['quest.progress', 'quest_goal'], ['quest.ready', 'quest_dependency']]);
    assert.deepEqual(w.corrections.filter((c) => c.includes('NOT READY for turn-in yet')), ['"Check the Verge Boundary Stone" is NOT READY for turn-in yet: he has not arrived at public roadside verge outside Ashbridge since he took the contract. Do not tell it as done or ready; the contract and its goal stay as they are.']);
    assert.ok(!q.ready && !q.notes.some((n) => /^Outcome achieved|: done$/.test(n)), JSON.stringify(q.notes));
    assert.equal(w.state.scene.at, 'realm.duskreach.the_plots_by_the_public_roadside_verge_outside_ashbridge', 'the arrival itself stands');
    // journeyReady reads the story's readiness of escort/delivery work only (catalog.js journeyWork): a contract v2 is none
    assert.notEqual(journeyReady(w.state, { c: true })?.id, Q);
    // the readiness alone, citing only the arrival: refused by the goal itself
    const raw = structuredClone(R.m16.raw); raw.deltas = raw.deltas.filter((d) => d.type !== 'quest.progress').map((d) => (d.type === 'quest.ready' ? { ...d, depends_on: ['1'] } : d));
    const alone = world('m16', raw);
    assert.deepEqual(alone.ready, []);
    assert.deepEqual(alone.w.rejected.filter((x) => x.type === 'quest.ready').map((x) => x.rule), ['quest_goal']);
    assert.ok(alone.w.corrections.some((c) => c.includes('is NOT READY for turn-in yet: he has not arrived at public roadside verge')));
});

test('R1 M22: the arrival at the anchor makes it READY – told with the story\'s words, and without them as well', () => {
    const story = world('m22');
    assert.deepEqual(story.ready, ['`QUEST READY FOR TURN-IN — Check the Verge Boundary Stone · Alaric has reached the verge and seen the boundary stone properly: chipped recently, trampled ground and hoofprints around it, enough for the reeve to settle the grazing dispute`']);
    assert.ok(story.w.events.some((e) => e.t === 'quest.objective') && story.w.events.some((e) => e.t === 'quest.ready'), 'the story\'s readiness stands where the goal holds');
    const raw = structuredClone(R.m22.raw); raw.deltas = raw.deltas.filter((d) => d.type !== 'quest.ready');
    const formal = world('m22', raw);
    assert.equal(contractReady(formal.w.state, content, formal.w.state.quests[Q], { c: true }).ok, true);
    assert.deepEqual(formal.ready, ['`QUEST READY FOR TURN-IN — Check the Verge Boundary Stone · its goal is met (the engine\'s check)`'], 'until 8e94fc35: no READY line without the story\'s quest.ready');
});

test('R1 protection: other progress of the story stays; an objective done where its goal holds stays done', () => {
    const raw = structuredClone(R.m16.raw);
    raw.deltas = raw.deltas.filter((d) => !d.type.startsWith('quest.'));
    raw.deltas.push({ scene: null, seq: 90, type: 'quest.progress', quest: Q, objective: 'spoke with the shepherd at the fence', status: 'done', depends_on: null },
        { scene: null, seq: 91, type: 'quest.progress', quest: Q, objective: 'REACH public roadside verge outside Ashbridge', status: 'open', depends_on: null });
    const { w } = world('m16', raw);
    assert.deepEqual(w.events.filter((e) => e.t === 'quest.progressed').map((e) => [e.d.objective, e.d.status]).sort(), [['REACH public roadside verge outside Ashbridge', 'open'], ['spoke with the shepherd at the fence', 'done']]);
    assert.equal(w.rejected.filter((x) => x.rule === 'quest_goal').length, 0);
    const raw22 = structuredClone(R.m22.raw);
    raw22.deltas.push({ scene: null, seq: 90, type: 'quest.progress', quest: Q, objective: 'REACH public roadside verge outside Ashbridge', status: 'done', depends_on: null });
    const m22 = world('m22', raw22);
    // not refused: the arrival at the anchor holds it (the original state already has it done from M16, so no new entry)
    assert.equal(m22.w.rejected.filter((x) => x.rule === 'quest_goal').length, 0);
    assert.ok(m22.w.state.quests[Q].progress.some((p) => p.objective === 'REACH public roadside verge outside Ashbridge' && p.status === 'done'));
});

// a contract v2 whose goal holds, then no longer, then again (RECOVER: the seal in his hands, sold, bought back)
const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'The Miller of Alderwatch', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover brass survey seal from the collapsed tally hut.', desired_end_state: 'brass survey seal is back with its owner.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the collapsed tally hut', parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'an heirloom of the family', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }, { id: 'o2', block: 'RECOVER', anchor: 'a2' }], partial: { name: 'the hut reached', needs: ['o1'] } };
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });
const OBJ = (name, holder, more = {}) => ({ seq: 1, type: 'object.new', name, kind: 'item', qty: 1, unit: null, holder, for_quest: null, in: null, effect: null, equipment: null, teaches: null, ...more });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };

test('R1: READY, open again, READY again – each READY told once, the story\'s word refused while open, the memory follows the goal', async () => {
    const was = content.rules.pulse.force; content.rules.pulse.force = { open: false };
    try {
        const g = await campaign(content);
        inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
        const ask = g.llm;
        g.llm = async (req) => (req.purpose === 'board' ? JSON.stringify({ listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable: SEAL, fallback_hunt: hunt(4) }) : ask(req));
        const HALL = 'loc.alderwatch.guild_hall';
        await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
        await g.reply('He reads the board.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
        const q = Object.values(g.state().quests).find((x) => x.terms_v === 2);
        await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
        await g.reply('The clerk logs it.');
        const hut = g.state().anchors[q.anchors.a1].place, ref = g.state().anchors[q.anchors.a2].reserved;
        await say(g, '*I go to the hut*', GO(hut, 'I go to the hut'));
        await g.reply('He reaches the hut. Under a beam lies the brass survey seal.', { expected: { 1: { arrived: true, at: hut, with: null } }, deltas: [OBJ('brass survey seal', 'here', { anchor: ref })] });
        const step = async (text, prose, deltas = [], cmds = []) => {
            const before = g.state();
            await say(g, text, ...cmds);
            const r = await g.reply(prose, { expected: cmds.length ? { 1: { taken: true } } : {}, deltas });
            const panel = String(worldPanel(before, content, { state: g.state(), events: [...(rec(g.chat.findLast((m) => m.is_user)).events || []), ...(r.record.events || [])], system: [], corrections: [] }) || '');
            return { ready: panel.split('\n').filter((l) => l.includes('QUEST READY FOR TURN-IN')), record: r.record };
        };
        // the story reports the RECOVER objective done and the contract ready, both true now (GPT counter-review R1 rest)
        const first = await step('*I pick up the seal*', 'He pockets it; the miller\'s seal is his to bring back.', [{ scene: null, seq: 1, type: 'quest.progress', quest: q.id, objective: 'RECOVER brass survey seal', status: 'done', depends_on: null },
            { scene: null, seq: 2, type: 'quest.ready', quest: q.id, note: 'the seal is in his pocket', alternative: null, depends_on: null }], [{ type: 'take', object: ref, quote: 'I pick up the seal' }]);
        assert.equal(first.ready.length, 1, 'until 8e94fc35: READY told by the story\'s quest.ready only');
        assert.match(memory(g.state()), /Outcome achieved: the seal is in his pocket/);
        assert.ok(g.state().quests[q.id].notes.includes('RECOVER brass survey seal: done'), 'the progress was accepted while true');
        const quests = (st) => runCommands(st, content, '#quests').panels.join('\n');
        // the seal changes hands: the goal is open again (a test's precondition, as r282_k3 (5))
        const s0 = g.state();
        inject(g, [{ t: 'entity.created', d: { entity: { id: 'npc.pedlar', kind: 'npc', name: 'Pedlar', descriptors: ['pedlar'], traits: '', status: 'alive', location: s0.scene.location, at: s0.scene.at, created: { turn: 0, minute: 0 }, source: { kind: 'narration', msg: 1 }, card: {}, template: 'commoner' } } },
            { t: 'object.moved', d: { id: ref, to: { entity: 'npc.pedlar' } } }]);
        const open = await step('*I look around*', 'He looks at the river and thinks the job is done.', [{ scene: null, seq: 1, type: 'quest.ready', quest: q.id, note: 'the seal is recovered', alternative: null, depends_on: null }]);
        assert.deepEqual(open.ready, []);
        assert.ok((open.record.corrections || []).some((c) => c.startsWith(`"${q.title}" is NOT READY for turn-in yet`)), JSON.stringify(open.record.corrections));
        assert.doesNotMatch(memory(g.state()), /Outcome achieved/, 'until 8e94fc35: the earlier outcome stayed in the memory while open again');
        // the objective done earlier is open again: neither the memory nor #quests tells it done now (until 63c3aaf9 both
        // did: the memory "RECOVER brass survey seal: done", #quests even the earlier outcome); its history stays
        for (const text of [memory(g.state()), quests(g.state())]) {
            assert.doesNotMatch(text, /RECOVER brass survey seal: done|Outcome achieved/);
            assert.match(text, /RECOVER brass survey seal: open again \(done earlier; now brass survey seal is not in his hands\)/);
        }
        inject(g, [{ t: 'object.moved', d: { id: ref, to: { entity: 'pc' } } }]);
        const again = await step('*I look at the seal*', 'The brass seal is back in his hands.', [{ scene: null, seq: 1, type: 'quest.ready', quest: q.id, note: 'the seal is back with Alaric', alternative: null, depends_on: null }]);
        assert.deepEqual(again.ready.length, 1, 'READY told again after it was open again');
        assert.match(again.ready[0], /the seal is back with Alaric/);
        assert.match(memory(g.state()), /Outcome achieved: the seal is back with Alaric/);
        assert.doesNotMatch(memory(g.state()), /open again/, 'met again: the objective is done as it stands');
        assert.match(quests(g.state()), /Outcome achieved: the seal is back with Alaric/);
    } finally { content.rules.pulse.force = was; }
});

// ------------------------------------------------------------------------------------------------ S14 start board
const board = async (answers) => {
    const s = at('m11'), need = boardFor(s, content, R.m11.commands || [{ seq: 1, type: 'board.read' }], { c: true });
    let n = 0; const b = await generateBoard(async () => answers[Math.min(n++, answers.length - 1)], s, content, need);
    return { calls: n, titles: b.listings.map((l) => l.title), failed: b.failed || null };
};
const edited = (fn) => { const v = JSON.parse(R.m11.answers[0]); fn(v); return JSON.stringify(v); };

test('S14: the first answer, refused for its introductory hunt alone, is the board with the engine\'s own in one call', async () => {
    const r = await board(R.m11.answers);
    assert.equal(r.calls, 1, 'until 8e94fc35: a repair call (54.4 s in User23)');
    assert.deepEqual(r.titles, ['Cull the Quarry-Track Wolves', 'Clear the Mossback Warrens, Level 1', 'Cull one wolf at the plots by the public roadside verge outside Ashbridge', 'Check the Verge Boundary Stone']);
});

test('S14 protection: another refusal, or a board still short with the engine\'s hunt, keeps the bounded repair', async () => {
    // a second notice refused for another reason (a habitat window the rank does not have)
    const other = edited((v) => { v.listings[0].habitat.max_level = 40; });
    const a = await board([other, R.m11.answers[1]]);
    assert.equal(a.calls, 2);
    // only the introductory requirement refused, but the board is still short with the engine's hunt (a notice less)
    const short = edited((v) => { v.listings = v.listings.filter((l) => !/Quarry-Track/.test(l.title)); });
    const b = await board([short, R.m11.answers[1]]);
    assert.equal(b.calls, 2);
    assert.ok(!b.titles.includes('Cull one wolf at the plots by the public roadside verge outside Ashbridge') || b.titles.length >= 4);
});
