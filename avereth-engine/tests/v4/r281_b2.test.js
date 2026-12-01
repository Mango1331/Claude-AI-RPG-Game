// .281 Etappe 10 Teil B – Fachplan B Paket 2: 2B play kinds and place motifs, 2C motif memory, 2D open matter and
// plausible meeting again, 2E soft protection of a conversation; and the stage's acceptance scenarios (Fachplan B §10:
// "alle", 2A–2F): one pulse.rolled per eligible turn, a stable revision, booked hints. §2.2, §2.4–§2.6, §4.2–§4.5, §12;
// ENT-60, ENT-61, ENT-68, ENT-134, ENT-135, ENT-142, ENT-148, ENT-324.
//   - 2B: the play kind and the place's motif come from the window's own roll and booked place data; chance, kind and
//     roll are the same without them (no second die); obstacle and danger keep their cues; about 1 in 20 open trace or
//     strange windows out in the wild is the rare kind (never a valuable thing)
//   - 2D: an open matter only from the same area, never a faded local one, an agreement only socially and with a party
//     here or living here; a person only alive, absent, not of his party, last known here (on a leg: at its target) and
//     with a shared moment: NOT YET SHOWN, never presence; the lock (ENT-142) holds for both, a new version opens it
//   - 2C: the last two actual incidents only with an open window the story shapes, none when this window's evidence or
//     hint is the same thread or population; at most two optional occasion lines, the switch takes them out
//   - 2E: in a conversation an ordinary event keeps to the edge of the scene; a danger is as it was
// New mechanics: no red probe of their own on 502b4c76 (play kinds, motifs and sources do not exist there).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, inject, walk, outcomeOf, lastUser } from './patch8_lib.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { playOf, placeMotif, eventCue, travelObstacle } from '../../src/v4/pulse.js';
import { hintIdentity, motifLine, occasionLines, HINT_SOURCES } from '../../src/v4/hint_slot.js';
import { applyEvent } from '../../src/state.js';
import { foldChat, rec, turnBlock, messageEvents } from '../../src/host.js';
import { buildContext } from '../../src/context.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { createLogScan, validateState, scanChat } from '../../src/validate.js';
import { hasFinanceContract, financeText } from '../../tools/replay/contract_f.mjs';
import { estimateTokens, clone } from '../../src/util.js';

const content = await loadProductContent();
const REALM = 'realm.valedorn_crown';
const WOOD = 'loc.r281_wood', GLADE = 'loc.r281_wood.glade', BEND = 'loc.r281_wood.bend', MOOR = 'loc.r281_moor', FORD = 'loc.r281_ford';
const TOWN = 'loc.alderwatch', VERGE = 'loc.alderwatch.verge';
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
/** The rules' play kinds and motifs taken away for a comparison (the content of .280 had none). */
async function withoutPlay(fn) {
    const R = content.rules.pulse, keep = { cues: R.cues, rare_cue: R.rare_cue, place_motifs: R.place_motifs };
    delete R.cues; delete R.rare_cue; delete R.place_motifs;
    try { return await fn(); } finally { Object.assign(R, keep); }
}
const LOOK = (n = '') => ({ type: 'other', what: 'look around', quote: `I look around${n}` });
const story = (s, commands, text) => playerTurnV4(s, content, text, { commands: commands.map((c, i) => ({ seq: i + 1, ...c })), c: true, msg: 1 });
const rolled = (events) => events.filter((e) => e.t === 'pulse.rolled');
const at = (turn, minute) => ({ turn, minute });
function wood(s) {
    s.places[WOOD] = { id: WOOD, name: 'Hartwood', kind: 'wilderness', parent: REALM, realm: REALM, tags: [], population: { species: 'wild boar', anchor: 'boar', levels: [4, 7] } };
    s.places[GLADE] = { id: GLADE, name: 'Oak glade', kind: 'site', parent: WOOD, realm: REALM, tags: [] };
    s.places[BEND] = { id: BEND, name: 'Brook bend', kind: 'site', parent: WOOD, realm: REALM, tags: [] };
    s.places[MOOR] = { id: MOOR, name: 'Grey moor', kind: 'wilderness', parent: REALM, realm: REALM, tags: [] };
    s.places[FORD] = { id: FORD, name: 'Greywater ford', kind: 'site', parent: MOOR, realm: REALM, tags: [] };
    s.scene.at = GLADE;
    return s;
}
const thread = (id, kind, text, where, updated, more = {}) => ({ id, kind, text, status: 'open', since: updated, updated, source: null, at: where, ...more });
const person = (id, name, where, more = {}) => ({ id, kind: 'npc', name, descriptors: ['miller'], traits: '', status: 'alive', created: at(1, 0), template: 'commoner', card: {}, at: where, ...more });
const shared = (id, who, turn, text = 'shared a hard moment') => ({ id, text: `{pc} and ${who} ${text}`, who: ['pc', who], importance: 7, turn, minute: turn * 10 });

// ------------------------------------------------------------------------------------------------ 2B
test('2B: the play kind and the place motif come from the window\'s own roll and booked place data; chance, kind and roll as without them; obstacle and danger keep theirs', async () => {
    const g = await campaign(content);
    const s0 = wood(clone(g.state()));
    const seen = new Set();
    for (const kind of ['trace', 'strange', 'meeting']) {
        let s = s0;
        await withForce({ open: true, kind }, () => {
            for (let n = 1; n <= 10; n++) {
                const t = story(s, [LOOK(` (${kind} ${n})`)], `*I look around the glade (${kind} ${n})*`);
                s = t.state;
                assert.equal(rolled(t.events).length, 1);
                const d = rolled(t.events)[0].d, auth = t.outcome.auth.pulse;
                // its key is the pick of its own roll among the entries of its kind and frame (or the rare one)
                const r = Math.round(d.roll * 100);
                const list = content.rules.pulse.cues[kind].filter((x) => !x.frames || x.frames.includes('wild'));
                const rare = ['trace', 'strange'].includes(kind) && r % content.rules.pulse.rare_cue.every === 0;
                assert.equal(d.cue, rare ? 'remarkable' : list[r % list.length].key, `${kind} ${n}`);
                assert.equal(playOf(content, d).key, d.cue);
                assert.equal(auth.cue, d.cue);
                // the glade is a place of the trees (its head noun), recorded with the window
                assert.equal(d.place_motif, 'forest');
                assert.equal(auth.place_motif, 'forest');
                const line = eventCue(auth, { content });
                assert.ok(line.includes(playOf(content, d).text), line);
                assert.match(line, /\(in keeping with the place: trees: the wood and its undergrowth\)/);
                assert.match(line, /He may ignore it, watch it or follow it up: give the player a concrete choice and allow ignoring a clue when the route is clear\./);
                seen.add(`${kind}:${d.cue}`);
            }
        });
    }
    assert.ok(seen.size >= 6, `several play kinds: ${[...seen]}`);
    // no second die: the window of the same turns, unforced, is the same with and without play kinds in the rules
    const plain = [], withPlay = [];
    await withForce(null, async () => {
        for (let n = 1; n <= 12; n++) {
            const d = rolled(story(s0, [LOOK()], `*I look around ${n}*`).events)[0].d;
            withPlay.push([d.p, d.roll, d.open, d.kind]);
        }
        await withoutPlay(() => {
            for (let n = 1; n <= 12; n++) {
                const d = rolled(story(s0, [LOOK()], `*I look around ${n}*`).events)[0].d;
                plain.push([d.p, d.roll, d.open, d.kind]);
                assert.ok(!d.place_motif && (!d.cue || d.kind === 'obstacle'), 'without the rules no play kind');
            }
        });
    });
    assert.deepEqual(withPlay, plain);
    // the rare kind: exactly 1 in 20 of the rolls an open window can have, out in the wild and in a Dungeon; never in town
    const rolls = Array.from({ length: 4000 }, (_, i) => i / 100);
    const rare = (frame, kind = 'trace') => rolls.filter((roll) => playOf(content, { open: true, kind, frame, roll })?.key === 'remarkable').length;
    assert.deepEqual([rare('wild'), rare('dungeon'), rare('wild', 'strange'), rare('street'), rare('wild', 'meeting')], [200, 200, 200, 0, 0]);
    assert.match(content.rules.pulse.rare_cue.text, /nothing of value to take or use/);
    // a frame-bound play kind stays in its frames (an animal meeting only out in the land)
    for (let r = 0; r < 200; r++) assert.notEqual(playOf(content, { open: true, kind: 'meeting', frame: 'inside', roll: r / 100 })?.key, 'animal');
    // obstacle keeps its three cues (their order decides a leg's halt) and danger its rule
    const obstacle = { open: true, kind: 'obstacle', exposure: 'travel', halt: true, passing: false, roll: 0.01 };
    assert.equal(playOf(content, obstacle), null);
    assert.equal(eventCue(obstacle, { content }), eventCue(obstacle));
    assert.equal(travelObstacle(obstacle).key, 'disruption');
    const danger = { open: true, kind: 'danger', exposure: 'scene', roll: 0.3 };
    assert.equal(eventCue(danger, { content, talk: true }), eventCue(danger));
    // place motifs: a leg to the ford is water; a leg out of town elsewhere the road near the town; a story village
    const s = clone(s0);
    s.scene.at = VERGE;
    const leg = (to) => placeMotif(s, content, { open: true, frame: 'travel', exposure: 'travel', at: VERGE }, { leg: { go: { to } } });
    assert.deepEqual([leg(FORD), leg('loc.ashbridge')], ['water', 'town_road']);
    s.places['loc.r281_hamlet'] = { id: 'loc.r281_hamlet', name: 'Thornbury', kind: 'settlement', parent: REALM, realm: REALM, tags: [] };
    s.places['loc.r281_hamlet.lane'] = { id: 'loc.r281_hamlet.lane', name: 'the lane behind the smithy', kind: 'site', parent: 'loc.r281_hamlet', realm: REALM, tags: [] };
    assert.equal(placeMotif(s, content, { open: true, frame: 'street', exposure: 'scene', at: 'loc.r281_hamlet.lane' }), 'village');
    assert.equal(placeMotif(s, content, { open: true, frame: 'dungeon', exposure: 'scene', at: GLADE }), null, 'a Dungeon keeps its own text');
    assert.equal(placeMotif(s, content, { open: true, frame: 'wild', exposure: 'scene', at: BEND }), null, '"Brook bend" is a bend, no motif');
});

// ------------------------------------------------------------------------------------------------ 2D: open matters
test('2D Anschluss: an open matter only from the same area; a faded local one never; an agreement only socially with a party here; locked once offered, a new version offers it again', async () => {
    const g = await campaign(content);
    let s = wood(clone(g.state()));
    delete s.places[WOOD].population; // only the threads compete
    const now = s.clock.minute;
    s.threads = {
        'thread.t1.1': thread('thread.t1.1', 'mystery', 'Snapped snares along the brook, and no sign of the trapper', BEND, at(1, now - 60)),
        'thread.t1.2': thread('thread.t1.2', 'mystery', 'Lights over the Grey moor at night', FORD, at(1, now - 60)),
        'thread.t1.3': thread('thread.t1.3', 'sign', 'Fresh claw marks on the oaks', GLADE, at(1, now - 4 * 1440)),
        'thread.t1.4': thread('thread.t1.4', 'promise', 'Alaric promised the trapper to bring back his snares', GLADE, at(1, now - 60), { who: ['pc', 'npc.r281_trapper'] }),
        'thread.t1.5': thread('thread.t1.5', 'request', 'The trapper asked him to look for his lost dog', MOOR, at(1, now - 60), { recall_at: BEND }),
    };
    s.entities['npc.r281_trapper'] = person('npc.r281_trapper', 'Wulf', TOWN);
    const q = (kind, more = {}) => ({ window: { open: true, kind, frame: 'wild', roll: 1 }, exposure: 'scene', presentIds: [], place: GLADE, to: null, ...more });
    // .282 K12a (E10-01): a thread's version is its content (a hash), not its booking turn: read here as "@v"
    const keys = (kind, more) => HINT_SOURCES.B[1](s, content, q(kind, more)).map((h) => (h.key.startsWith('agreement:') ? h.key : h.key.replace(/@[0-9a-z]+$/, '@v')));
    // trace: the matter of this wood (the bend is in the Hartwood), never the moor's, never the faded sign, never an
    // agreement in a trace window
    assert.deepEqual(keys('trace'), ['thread:thread.t1.1@v']);
    // meeting: the request that matters again here (recall_at); the promise only with its party here or living here.
    // .281 Gegenreview 2 (Nr. 8; ENT-142, C-F7-B, Fachplan B §2.4 "Absprache"): an agreement keeps the agreement's key
    // (agreement:<id>@<status>, the C source's), one lock for the matter in B and C; until then thread:thread.t1.4@1
    assert.deepEqual(keys('meeting'), ['thread:thread.t1.1@v', 'thread:thread.t1.5@v']);
    assert.deepEqual(keys('meeting', { presentIds: ['npc.r281_trapper'] }), ['thread:thread.t1.1@v', 'agreement:thread.t1.4@open', 'thread:thread.t1.5@v']);
    s.entities['npc.r281_trapper'].at = BEND;
    assert.ok(keys('meeting').includes('agreement:thread.t1.4@open'), 'a party living in this area');
    s.entities['npc.r281_trapper'].at = TOWN;
    // a leg: the area of its target counts as well (the moor's lights on the way to the ford)
    assert.ok(keys('trace', { exposure: 'travel', to: FORD }).includes('thread:thread.t1.2@v'));
    const line = HINT_SOURCES.B[1](s, content, q('trace'))[0].line;
    assert.match(line, /^IF IT FITS \(optional engine hint.*\): this can grow from an open matter he knows of \(mystery\): Snapped snares.*; else something new\. The hint brings nothing and nobody here\.$/);
    // through the turn: offered once (the lock), never presence or a booking; an update of the matter offers it again
    const offered = [];
    await withForce({ open: true, kind: 'trace' }, () => {
        for (let n = 1; n <= 8; n++) {
            const before = clone(s);
            const t = story(s, [LOOK(` (${n})`)], `*I look around the glade (${n})*`);
            assert.equal(rolled(t.events).length, 1);
            if (t.outcome.auth.hint) offered.push(t.outcome.auth.hint.key);
            assert.deepEqual(t.state.scene.present, before.scene.present);
            assert.ok(!t.events.some((e) => ['thread.set', 'scene.entered', 'entity.created'].includes(e.t)));
            s = t.state;
        }
        assert.deepEqual(offered.map(hintIdentity), ['thread:thread.t1.1']);
        applyEvent(s, { t: 'thread.set', d: { thread: { ...s.threads['thread.t1.1'], text: 'Snapped snares along the brook; the trapper was seen heading upstream', updated: at(s.turn, s.clock.minute) } } });
        for (let n = 1; n <= 6; n++) {
            const t = story(s, [LOOK(` again (${n})`)], `*I look around again (${n})*`);
            if (t.outcome.auth.hint) offered.push(t.outcome.auth.hint.key);
            s = t.state;
        }
    });
    assert.deepEqual(offered.map(hintIdentity), ['thread:thread.t1.1', 'thread:thread.t1.1'], 'the new version once more');
    assert.notEqual(offered[0], offered[1]);
});

// ------------------------------------------------------------------------------------------------ 2D: persons
test('2D Wiederbegegnung: a person only alive, absent, not of his party, last known here (on a leg at its target), with a shared moment; NOT YET SHOWN, never presence', async () => {
    const g = await campaign(content);
    let s = clone(g.state());
    s.scene.at = VERGE;
    const mk = (id, name, where, more) => { s.entities[id] = person(id, name, where, more); };
    mk('npc.r281_miller', 'Hobb', TOWN);
    mk('npc.r281_dead', 'Corin', TOWN, { status: 'dead' });
    mk('npc.r281_here', 'Ada', TOWN);
    mk('npc.r281_member', 'Doran', TOWN);
    mk('npc.r281_stranger', 'Ilse', TOWN);
    mk('npc.r281_far', 'Mott', 'loc.ashbridge');
    mk('npc.r281_held', 'Rusk', TOWN, { surrendered_to: 'pc' });
    mk('npc.r281_unnamed', 'Berta', TOWN, { known_name: '', descriptors: ['ferrywoman'] });
    s.scene.present = ['pc', 'npc.r281_here'];
    s.party = { ...(s.party || {}), members: { 'npc.r281_member': { who: 'npc.r281_member', mode: 'wait' } } };
    s.memories.push(...['npc.r281_miller', 'npc.r281_dead', 'npc.r281_here', 'npc.r281_member', 'npc.r281_far', 'npc.r281_held', 'npc.r281_unnamed'].map((id, i) => shared(`m.r281.${i}`, id, 1)));
    s.memories.push({ id: 'm.r281.small', text: '{pc} nodded to Ilse', who: ['pc', 'npc.r281_stranger'], importance: 3, turn: 1, minute: 5 });
    const q = (kind, more = {}) => ({ window: { open: true, kind, frame: 'street', roll: 1 }, exposure: 'scene', presentIds: ['npc.r281_here'], place: VERGE, to: null, ...more });
    const ids = (kind, more) => HINT_SOURCES.B[2](s, content, q(kind, more)).map((h) => h.id);
    assert.deepEqual(ids('meeting'), ['npc.r281_miller', 'npc.r281_unnamed']);
    assert.deepEqual(ids('trace'), [], 'only a social window');
    assert.deepEqual(ids('meeting', { window: { open: true, kind: 'meeting', frame: 'dungeon', roll: 1 } }), [], 'a Dungeon meeting is a company inside');
    // a leg: only at the place he goes to (Mott of Ashbridge on the way to Ashbridge, nobody of Alderwatch)
    assert.deepEqual(ids('meeting', { exposure: 'travel', window: { open: true, kind: 'meeting', frame: 'travel', roll: 1 }, to: 'loc.ashbridge' }), ['npc.r281_far']);
    const [hobb, berta] = HINT_SOURCES.B[2](s, content, q('meeting'));
    assert.equal(hobb.key, 'person:npc.r281_miller@1');
    assert.match(hobb.line, /NOT YET SHOWN — if a person fits, it may be Hobb, miller, last known at Alderwatch; only if the story shows them here\./);
    assert.match(berta.line, /it may be the ferrywoman \(whose name he does not know\)/, 'never a name he has not heard');
    assert.doesNotMatch(berta.line, /Berta/);
    // through the turn: one hint, never presence; the lock; a new shared moment is a new occasion
    const offered = [];
    await withForce({ open: true, kind: 'meeting' }, () => {
        for (let n = 1; n <= 8; n++) {
            const before = clone(s);
            const t = story(s, [LOOK(` (${n})`)], `*I wait by the road (${n})*`);
            assert.equal(rolled(t.events).length, 1);
            const h = t.outcome.auth.hint;
            if (h) offered.push(h.key);
            assert.deepEqual(t.state.scene.present, before.scene.present, 'a hint is never presence');
            assert.ok(!t.events.some((e) => e.t === 'scene.entered'));
            s = t.state;
        }
        assert.deepEqual([...offered].sort(), ['person:npc.r281_miller@1', 'person:npc.r281_unnamed@1']);
        applyEvent(s, { t: 'memory.recorded', d: { memory: shared('m.r281.new', 'npc.r281_miller', s.turn, 'shook hands over the mended wheel') } });
        for (let n = 1; n <= 6; n++) {
            const t = story(s, [LOOK(` later (${n})`)], `*I wait by the road later (${n})*`);
            if (t.outcome.auth.hint) offered.push(t.outcome.auth.hint.key);
            s = t.state;
        }
    });
    assert.equal(offered.length, 3);
    assert.equal(offered[2], `person:npc.r281_miller@${s.memories.at(-1).turn}`);
});

// ------------------------------------------------------------------------------------------------ 2C
test('2C: the last two actual incidents only with an open window the story shapes; none when this window\'s evidence or hint is the same thread or population; the switch takes the line out', async () => {
    const g = await campaign(content);
    const s = wood(clone(g.state()));
    s.pulse = { ...(s.pulse || { v: 1, misses: 0 }), recent: [
        { turn: s.turn - 5, frame: 'wild', kind: 'trace', motif: 'an old cairn', motif_ref: 'place:loc.x' },
        { turn: s.turn - 3, frame: 'wild', kind: 'trace', motif: 'wild boar', motif_ref: `population:${WOOD}` },
        { turn: s.turn - 1, frame: 'travel', kind: 'meeting', motif: 'Snapped snares along the brook', motif_ref: 'thread:thread.t1.1' },
        { turn: s.turn, frame: 'wild', kind: 'trace' },
    ] };
    const open = { open: true, kind: 'trace', frame: 'wild', exposure: 'scene' };
    assert.equal(motifLine(s, open), 'Recent incidents (do not repeat an unrelated motif): wild boar; Snapped snares along the brook.');
    // related: the window points to the boar again, or its hint is the snares matter
    assert.equal(motifLine(s, { ...open, anchor: { type: 'population', ref: WOOD } }), null);
    assert.equal(motifLine(s, open, { type: 'thread', id: 'thread.t1.1' }), null);
    assert.ok(motifLine(s, open, { type: 'thread', id: 'thread.t9.9' }), 'another matter: the line stays');
    // no window the story shapes: none
    for (const w of [null, { open: false }, { ...open, halt: true }, { ...open, sheltered: true }, { ...open, frame: 'dungeon', kind: 'danger' }]) assert.equal(motifLine(s, w), null);
    assert.equal(motifLine({ ...s, pulse: { recent: [{ turn: s.turn, kind: 'trace', motif: 'x' }] } }, open), null, 'only earlier windows');
    // through the turn: the hint first, then the motif line, both optional (K), at most two; the switch: neither
    const turn = (on) => withForce({ open: true, kind: 'trace' }, () => playerTurnV4(s, content, '*I look around the glade*', { commands: [{ seq: 1, ...LOOK() }], c: true, msg: 1, hintSlot: on }));
    const a = await turn(true), b = await turn(false);
    const kinds = (a.outcome.occasions || []).map((x) => x.kind);
    assert.ok(kinds.length <= 2 && kinds.at(-1) === (a.outcome.auth.pulse.anchor?.type === 'population' ? 'hint' : 'motif'), JSON.stringify(a.outcome.occasions));
    if (a.outcome.auth.hint) assert.equal(kinds[0], 'hint');
    assert.equal(b.outcome.occasions, undefined, 'switch off: no optional occasion line');
    assert.deepEqual(rolled(a.events).map((e) => e.d), rolled(b.events).map((e) => e.d), 'the same window');
    assert.deepEqual(occasionLines(a.outcome, { on: false }), [], 'a recorded line left out with the switch off');
    // a typed #rest with an open window is narrated: the switch reaches it as well (here without the boar, whose evidence
    // would be the related repetition of the boar incident: no line)
    const sr = clone(s); delete sr.places[WOOD].population;
    const rest = (on) => withForce({ open: true, kind: 'trace' }, () => nativeAction(sr, content, '#rest 30', 1, { hintSlot: on }));
    const [r1, r0] = [await rest(true), await rest(false)];
    assert.equal(r1.outcome.auth.pulse.exposure, 'pause');
    assert.ok(r1.outcome.occasions?.some((x) => x.kind === 'motif'), 'the motif line of a pause window');
    assert.equal(r0.outcome.occasions, undefined);
    assert.equal(r0.outcome.auth.hint, undefined);
});

// ------------------------------------------------------------------------------------------------ 2E
test('2E: in a conversation an ordinary event of the scene\'s window keeps to the edge of the scene; a danger, a leg or no one to talk with leave the cue as it was', async () => {
    const g = await campaign(content);
    const s = clone(g.state());
    s.entities['npc.r281_marta'] = { ...person('npc.r281_marta', 'Marta', VERGE), descriptors: ['carter'] };
    s.scene.present = ['pc', 'npc.r281_marta'];
    const block = (pulse, input, lastReply = '') => buildContext(s, content, { input, lastReply, outcome: { kind: 'v4', actions: ['1. SAYS — a question'], extra: [], resolutions: [], auth: { pulse } } }).text;
    const KEEP = 'Keep the conversation first: this happens at the edge of the scene or is noticed in passing; it does not take the conversation over.';
    const life = { rolled: true, open: true, exposure: 'scene', kind: 'life', frame: 'street', roll: 2.5, cue: 'crier' };
    assert.ok(block(life, 'I ask Marta about the road north').includes(KEEP), 'named in his message');
    assert.ok(block(life, 'I nod.', 'Marta laughs and says the road is clear.').includes(KEEP), 'speaking in the last reply');
    assert.ok(!block(life, 'I look at the sky.').includes(KEEP), 'nobody he is talking with');
    assert.ok(!block({ ...life, kind: 'danger' }, 'I ask Marta about the road north').includes(KEEP), 'a danger may interrupt');
    assert.ok(!block({ ...life, exposure: 'travel', passing: true }, 'I ask Marta about the road north').includes(KEEP), 'a leg');
    assert.ok(!block({ ...life, exposure: 'pause' }, 'I ask Marta about the road north').includes(KEEP), 'a pause');
    // the window itself is unchanged: its cue and the rest of the block are the same but for the one sentence
    const withTalk = block(life, 'I ask Marta about the road north'), alone = block(life, 'I ask Marta about the road north', '').replace(` ${KEEP}`, '');
    assert.equal(withTalk.replace(` ${KEEP}`, ''), alone);
    assert.ok(withTalk.includes(content.rules.pulse.cues.life.find((x) => x.key === 'crier').text));
});

// ------------------------------------------------------------------------------------------------ acceptance (§10)
const ASK = (g, settings, text, ...commands) => {
    g.chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const plan = JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, ...c, quote: c.quote && text.includes(c.quote) ? c.quote : text.replace(/\*/g, '').trim() })) });
    g.plans = [hasFinanceContract(g.content.deltaVocab) ? financeText(plan, 'plan', null, g.content) : plan];
    return prepareGenerationAsync(g.chat, g.content, { type: 'normal', settings: { planner: true, ...settings }, llm: g.llm });
};
const WOOD_EVENTS = (minute) => [
    { t: 'place.created', d: { place: { id: WOOD, name: 'Hartwood', kind: 'wilderness', parent: REALM, realm: REALM, tags: [], by: 'story' } } },
    { t: 'place.created', d: { place: { id: GLADE, name: 'Oak glade', kind: 'site', parent: WOOD, realm: REALM, tags: [], by: 'story' } } },
    { t: 'thread.set', d: { thread: thread('thread.t1.1', 'mystery', 'Snapped snares along the brook, and no sign of the trapper', GLADE, at(1, minute)) } },
];

test('acceptance (§10 alle, 2A–2F): one pulse.rolled per eligible turn; booked hints and occasion lines stable under swipe and regenerate; the fold equals the live state; the log is clean; the switch changes only the optional lines', async () => {
    const run = async (settings = {}) => {
        const g = await campaign(content);
        inject(g, WOOD_EVENTS(g.state().clock.minute));
        await withForce({ open: false }, () => walk(g, GLADE, { text: '*I walk into the Hartwood to the oak glade*', prose: 'He walks into the wood.' }));
        const turns = [];
        for (let i = 1; i <= 5; i++) {
            await withForce({ open: true, kind: 'trace' }, () => ASK(g, settings, `*I look around the glade (${i})*`, LOOK(` (${i})`)));
            const r = lastUser(g);
            assert.equal(rolled(r.events).length, 1, `turn ${i}: one window`);
            turns.push({ hint: outcomeOf(g).auth.hint ?? null, occasions: outcomeOf(g).occasions ?? null, cue: outcomeOf(g).auth.pulse.cue, rolled: rolled(r.events)[0].d });
            // the reply books the matter the hint pointed to (first turn) or a new trace (the motif of later windows)
            await g.reply(i === 1 ? 'He finds another snapped snare by the brook.' : 'Old hoofprints cross the glade.', { expected: {}, deltas: i === 1
                ? [{ seq: 1, type: 'thread', id: 'thread.t1.1', text: 'Snapped snares along the brook; another one by the glade', kind: 'mystery', status: 'open', reporter: null, said: null, recall_at: null, player_words: null, resolution: null, who: null }]
                : [] });
            if (i === 1) turns[0].recent = clone(g.state().pulse.recent.at(-1));
        }
        return { g, turns };
    };
    const on = await run();
    const offered = on.turns.map((t) => t.hint?.key).filter(Boolean);
    assert.ok(offered.length >= 1, 'a hint was booked');
    assert.equal(new Set(offered).size, offered.length, 'never the same key twice');
    // the matter the first reply updated has a new version and the motif of that window is it
    assert.deepEqual([on.turns[0].recent.motif, on.turns[0].recent.motif_ref], ['Snapped snares along the brook; another one by the glade', 'thread:thread.t1.1']);
    for (const t of on.turns) if (t.occasions) assert.ok(t.occasions.length <= 2);
    // swipe and regenerate of the last turn: the same record, the same hint and lines, one window
    const last = outcomeOf(on.g);
    on.g.chat.pop(); // the last reply: the next generation is that of the last message again
    for (const type of ['swipe', 'regenerate']) {
        await prepareGenerationAsync(on.g.chat, on.g.content, { type, settings: { planner: true }, llm: on.g.llm });
        assert.deepEqual(outcomeOf(on.g).auth.hint, last.auth.hint, type);
        assert.deepEqual(outcomeOf(on.g).occasions, last.occasions, type);
        assert.equal(rolled(lastUser(on.g).events).length, 1, type);
    }
    // the fold of the stored chat equals the live state, the state is valid, the log has no problem
    const folded = foldChat(structuredClone(on.g.chat)).state;
    assert.deepEqual(folded.hint_recent, on.g.state().hint_recent);
    assert.deepEqual(folded.pulse, on.g.state().pulse);
    assert.deepEqual(validateState(folded, content), []);
    assert.deepEqual(scanChat(on.g.chat, { eventsOf: messageEvents, recordOf: rec }), []);
    // the narrator's block: the booked PULSE fact and its cue in PLAYER ACTIONS (P), the optional lines after it (K)
    const u = on.g.chat.length - 1;
    const ctx = turnBlock(on.g.chat, u, content, {}).context;
    const res = ctx.diagnostics.delivered.find((x) => x.name === 'resolved');
    assert.equal(res.klasse, 'P');
    assert.ok(ctx.text.includes(eventCue(last.auth.pulse, { content })), 'the cue with its play kind in the booked fact');
    const occ = ctx.diagnostics.delivered.find((x) => x.name === 'occasions');
    if (last.occasions?.length) assert.equal(occ.klasse, 'K');
    // the switch off: the same windows and cues, no optional occasion line
    const off = await run({ hintSlot: false });
    assert.deepEqual(off.turns.map((t) => [t.rolled.roll, t.rolled.kind, t.cue]), on.turns.map((t) => [t.rolled.roll, t.rolled.kind, t.cue]));
    assert.ok(off.turns.every((t) => !t.hint && !t.occasions));
    // costs (Fachplan B §2.6): an optional line is within the slot's register cap; two together stay within it as well
    for (const t of on.turns) for (const x of t.occasions || []) assert.ok(estimateTokens(x.line) <= 90, `${estimateTokens(x.line)}: ${x.line}`);
});

test('log scan: at most two optional occasion lines in a turn', () => {
    const scan = createLogScan();
    const out = (n) => ({ t: 'outcome.recorded', d: { outcome: { auth: {}, occasions: Array.from({ length: n }, (_, i) => ({ kind: i ? 'motif' : 'hint', line: `l${i}` })) } } });
    scan.events([out(2)], 'message 1');
    scan.events([out(3)], 'message 3');
    assert.deepEqual(scan.problems, ['message 3: 3 optional occasion lines in one turn']);
});
