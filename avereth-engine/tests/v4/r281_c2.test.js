// .281 Etappe 11 Teil B – Fachplan C stage C-2 (§4.6, §4.7, §5, §6, §8, §9.3, §10, §11 P-01–P-06, I-01–I-07, X-01, X-02;
// ENT-91, ENT-92, ENT-139, ENT-142, ENT-147, ENT-309) and Fable .279 F12:
//   - an intention people say they have at a known place is a thread of kind plan in the one catalog (no second store):
//     its people, its place, its time in the record's minutes, how firm it is, their words; never presence or movement
//   - plansAt: the open plans for a place at a minute (a preference, never presence); a plan whose time is over is history
//   - the C sources at the shared hint slot of Etappe 10: one hint a turn, the one lock by evidence version, never presence
//   - the arrival card names the plan that brings a person to mind (NOT YET SHOWN)
//   - F12: a change of a request's or plan's place, time or terms is the report's typed changed with its source checked,
//     no longer a list of words in the update (red on 502b4c76: the words decided)
// The file imports the new functions by namespace, so that the F12 test runs on 502b4c76 as well (and fails there).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, GO } from './patch8_lib.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';
import { foldChat } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { buildContext } from '../../src/context.js';
import { runCommands } from '../../src/commands.js';
import { clone } from '../../src/util.js';
import * as K from '../../src/knowledge.js';
import * as T from '../../src/threads.js';
import * as H from '../../src/v4/hint_slot.js';
import * as C from '../../src/context.js';
import * as CAT from '../../src/v4/catalog.js';

const content = await loadProductContent();
const planned = (await campaign(content)).state();
const TOWN = 'loc.alderwatch', HALL = 'loc.alderwatch.guild_hall', STOOLS = 'loc.alderwatch.two_stools', MILL = 'loc.alderwatch.mill';
const EVENING = 18 * 60 + 30; // Day 1, 18:30
const npc = (id, name, role, at) => ({ id, kind: 'npc', name, descriptors: [role], traits: '', status: 'alive', location: planned.scene.location, at, card: {}, template: 'commoner', created: { turn: 1, minute: 0 } });
const DANN = npc('npc.dann', 'Dann', 'adventurer', HALL), SERA = npc('npc.sera', 'Sera', 'adventurer', HALL);
// (a name of three letters or fewer is no speaker of the shared speaker model: Teil A, open point)
const BOY = npc('npc.boy', 'Tobin', 'errand boy', HALL), BREN = npc('npc.bren', 'Bren', 'barkeep', STOOLS);
/** The town with the Two Stools and the mill; Alaric at `at`, these people here (noticed him), the rest of the record elsewhere. */
function town({ at = HALL, here = [], away = [], minute = planned.clock.minute } = {}) {
    const s = clone(planned);
    s.places[STOOLS] = { id: STOOLS, name: 'the Two Stools', kind: 'site', parent: TOWN, realm: s.places[TOWN].realm, tags: [] };
    s.places[MILL] = { id: MILL, name: 'the mill', kind: 'site', parent: TOWN, realm: s.places[TOWN].realm, tags: [] };
    s.scene.at = at;
    s.clock.minute = minute;
    for (const a of [...here, ...away]) s.entities[a.id] = clone(a);
    for (const a of here) { s.scene.present.push(a.id); s.scene.positions[a.id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[a.id] = 'aware'; (s.scene.since ||= {})[a.id] = s.turn; }
    return s;
}
function after(state, input = 'x') {
    const s = clone(state);
    s.last = { ...s.last, input, outcome: { kind: 'v4', c: true, actions: [], extra: [], resolutions: [], expected_keys: {}, conditionals: [], booked: { registration: false, grants: [], turnIns: [], accepted: [], sellers: [] }, search_checks: [], check_die: null,
        auth: { c: true, go: null, gos: [], roam: false, take: [], gather: false, rest: false, timeCap: 120 } } };
    return s;
}
const world = (s, deltas, prose, input = 'x') => applyWorld(after(s, input), content, { expected: {}, deltas }, { msg: 9, prose });
const rules = (r) => r.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule);
const threadsOf = (r) => r.events.filter((e) => e.t === 'thread.set').map((e) => e.d.thread);
const moves = (r) => r.events.filter((e) => /^scene\.(entered|left|moved)$|^entity\.moved$|^party\./.test(e.t));
const PLAN = { seq: 1, type: 'thread', id: null, text: 'Dann and Sera plan to be at the Two Stools this evening', kind: 'plan', status: 'open', who: ['npc.dann', 'npc.sera'],
    recall_at: STOOLS, window: { day: 0, part: 'evening' }, mode: 'concrete', said: 'Sera and I will be at the Two Stools by evening' };
const SAID = 'Dann shouldered his pack. "Sera and I will be at the Two Stools by evening if you want in on the sheep job," Dann said.';
/** A plan of Dann and Sera for the Two Stools this evening, booked by the world applier from Dann's own words at the Guild hall. */
function withPlan(opts = {}) {
    const r = world(town({ here: [DANN], away: [SERA], ...opts }), [PLAN], SAID);
    assert.deepEqual(rules(r), []);
    return { r, s: r.state, plan: threadsOf(r)[0] };
}

// ------------------------------------------------------------------------------------------------ F12 (red on 502b4c76)
test('C-2 F12 (ENT-309): a changed meeting point is the report\'s typed changed with its source checked, never the words of the update', () => {
    const at = { turn: 30, minute: 1700 };
    const state = { turn: 30, clock: { minute: 1700 }, scene: { at: STOOLS }, threads: { 'thread.t20.1': { id: 'thread.t20.1', text: 'Mira asked Alaric to meet her at the Two Stools by evening to hear about the courier job', kind: 'request', status: 'open', since: { turn: 20, minute: 1200 }, updated: { turn: 20, minute: 1200 }, at: STOOLS, recall_at: STOOLS, who: ['pc', 'npc.mira'] } } };
    const upd = (text, recall_at, extra = {}) => T.threadEvents(state, { id: 't20.1', text, kind: 'request', status: 'open', recall_at, ...extra }, { at, src: { kind: 'narration' } }).events[0].d.thread;
    // the probe of the Fable review (namen/p6_role_request.mjs): until .280 these words replaced the meeting point
    for (const [text, where] of [['Mira still waits for Alaric at the Two Stools; he has not moved from the Guild hall', HALL], ['Alaric has not changed his mind: he will meet Mira this evening', HALL],
        ['Mira reminded Alaric of the courier job, not at all pleased he is late', MILL]]) {
        const t = upd(text, where);
        assert.deepEqual([t.recall_at, t.text, t.report?.kind], [STOOLS, state.threads['thread.t20.1'].text, 'update'], `kept: ${text}`);
    }
    // and a real change without a word of the list was passed over: now the typed report changes it
    const moved = upd('Mira wants to meet at the mill at midnight', MILL, { changed: true });
    assert.deepEqual([moved.recall_at, moved.text], [MILL, 'Mira wants to meet at the mill at midnight']);
    // the world applier: the change must be said by a party of the matter (or passed on by the reporter) in this reply
    const MIRA = npc('npc.mira', 'Mira', 'courier', STOOLS);
    const s = town({ at: STOOLS, here: [MIRA] });
    s.threads['thread.t20.1'] = clone(state.threads['thread.t20.1']);
    const CHANGE = { seq: 1, type: 'thread', id: 'thread.t20.1', text: 'Mira wants to meet at the mill at midnight instead', kind: 'request', status: 'open', recall_at: MILL, changed: true };
    const hers = world(s, [{ ...CHANGE, said: 'Meet me at the mill at midnight instead' }], '"Meet me at the mill at midnight instead," Mira said, and pulled her hood up.');
    assert.deepEqual([rules(hers), threadsOf(hers)[0]?.recall_at], [[], MILL], 'her own words change it');
    const his = world(s, [{ ...CHANGE, said: 'meet at the mill at midnight instead' }], 'Alaric said, "Let us meet at the mill at midnight instead." Mira only shrugged.');
    assert.deepEqual(rules(his), ['thread_change'], 'Alaric\'s words are no change of hers');
    assert.equal(threadsOf(his)[0]?.recall_at ?? STOOLS, STOOLS, 'the meeting point stays');
});

// ------------------------------------------------------------------------------------------------ the plan thread
test('C-2 Absicht als Thread (P-01–P-04, P-06; ENT-91, ENT-139): kind plan in the one catalog, its people, place, time and words; never presence or movement', () => {
    // P-01: Dann's own words at the Guild hall: a plan of Dann and Sera for the Two Stools this evening
    const { r, s, plan } = withPlan();
    assert.deepEqual([plan.kind, plan.status, plan.recall_at, plan.who, plan.mode, plan.quote], ['plan', 'open', STOOLS, ['npc.dann', 'npc.sera'], 'concrete', PLAN.said]);
    assert.deepEqual(plan.window, { day: 1, part: 'evening', from: 18 * 60, to: 21 * 60 });
    assert.deepEqual(moves(r), [], 'no presence, no movement');
    assert.deepEqual([s.scene.at, s.scene.present.includes('npc.sera'), s.entities['npc.sera'].at], [HALL, false, HALL], 'Sera is where she was');
    assert.equal(Object.keys(s.threads).length, Object.keys(planned.threads).length + 1, 'one thread, no other store');
    // P-02: "we might come by sometime" without a place is no plan; nor one without its people, nor Alaric's own words
    const base = town({ here: [DANN], away: [SERA] });
    const vague = world(base, [{ ...PLAN, text: 'Dann might come by sometime', recall_at: null, window: null, mode: 'possibility', said: 'We might come by sometime' }], '"We might come by sometime," Dann said.');
    assert.deepEqual([rules(vague), threadsOf(vague)], [['plan_place'], []]);
    assert.deepEqual(rules(world(base, [{ ...PLAN, who: ['pc'] }], SAID)), ['plan_people']);
    assert.deepEqual(rules(world(base, [{ ...PLAN, said: 'Sera and I will be at the Two Stools by evening' }], 'Alaric said, "Sera and I will be at the Two Stools by evening." Dann nodded.')), ['plan_evidence']);
    // a habit has no window; a plan said without its mode is only a possibility
    const habit = threadsOf(world(base, [{ ...PLAN, text: 'Dann drinks at the Two Stools most evenings', mode: 'habit', said: 'Sera and I will be at the Two Stools by evening' }], SAID))[0];
    assert.deepEqual([habit.mode, habit.window], ['habit', undefined]);
    assert.equal(threadsOf(world(base, [{ ...PLAN, mode: null }], SAID))[0].mode, 'possibility');
    // P-03: its window over: history, nothing follows (no event); the extractor's THREADS and plansAt leave it out
    const late = clone(s);
    late.clock.minute = 21 * 60 + 5;
    assert.equal(late.threads[plan.id].status, 'open', 'no event closes it');
    assert.deepEqual([T.threadCurrent(late, late.threads[plan.id]), K.plansAt(late, STOOLS, late.clock.minute)], [false, []]);
    assert.match(runCommands(late, content, '#journal').panels.join('\n'), /NO LONGER CURRENT \(signs and dangers of places he has left; intentions whose time is over\):\n {2}\(plan\) Dann and Sera plan to be at the Two Stools this evening/);
    // P-04: called off by Dann himself: resolved (its words and how it ended stay)
    const off = world(s, [{ seq: 1, type: 'thread', id: plan.id, text: plan.text, kind: 'plan', status: 'resolved', resolution: 'Dann called it off: the sheep job is gone' }], '"Forget tonight, the sheep job is gone," Dann said.');
    assert.deepEqual([threadsOf(off)[0].status, threadsOf(off)[0].resolution], ['resolved', 'Dann called it off: the sheep job is gone']);
    // P-06: changed through a messenger while its people are away: the plan as it was settled as changed, the new one of
    // the same people at the mill tomorrow evening through the boy; nobody comes or goes
    const gone = clone(s);
    gone.scene.present = gone.scene.present.filter((x) => x !== 'npc.dann');
    gone.entities[BOY.id] = clone(BOY);
    gone.scene.present.push(BOY.id);
    gone.scene.awareness[BOY.id] = 'aware';
    const msg = world(gone, [{ seq: 1, type: 'thread', id: plan.id, text: 'Dann and Sera will be at the mill tomorrow evening instead', kind: 'plan', status: 'open', reporter: BOY.id, changed: true,
        recall_at: MILL, window: { day: 1, part: 'evening' }, said: 'Dann says not tonight, tomorrow evening at the mill' }], 'The boy ran up, out of breath. "Dann says not tonight, tomorrow evening at the mill," Tobin said.');
    assert.deepEqual(rules(msg), []);
    const [was, now] = threadsOf(msg);
    assert.deepEqual([was.id, was.status, was.resolution.startsWith('changed:'), was.recall_at], [plan.id, 'resolved', true, STOOLS]);
    assert.deepEqual([now.kind, now.status, now.recall_at, now.window.day, now.window.part, now.who, now.changed_from, now.report.by], ['plan', 'open', MILL, 2, 'evening', ['npc.dann', 'npc.sera'], plan.id, BOY.id]);
    assert.deepEqual(moves(msg), []);
    // an update of the plan's wording without a typed change keeps its place and time beside it (as a request's does)
    const reword = threadsOf(world(s, [{ seq: 1, type: 'thread', id: plan.id, text: 'Dann and Sera might drop by the mill instead', kind: 'plan', status: 'open', recall_at: MILL }], '"Maybe the mill instead," Dann said.'))[0];
    assert.deepEqual([reword.recall_at, reword.window.part, reword.text, reword.report.kind], [STOOLS, 'evening', plan.text, 'update']);
});

// ------------------------------------------------------------------------------------------------ the projection
test('C-2 Projektion (plansAt; ENT-91): the open plans for a place and a minute, firmest first; a preference, never presence', () => {
    const s = town({ away: [DANN, SERA, BREN] });
    const t = (id, extra) => ({ id, text: id, kind: 'plan', status: 'open', since: { turn: 1, minute: 0 }, updated: { turn: 1, minute: 0 }, who: ['npc.dann'], ...extra });
    s.threads['thread.p1'] = t('thread.p1', { recall_at: STOOLS, mode: 'concrete', window: T.planWindow({ day: 0, part: 'evening' }, 600) });
    s.threads['thread.p2'] = t('thread.p2', { recall_at: TOWN, mode: 'habit', who: ['npc.sera'] });
    s.threads['thread.p3'] = t('thread.p3', { recall_at: MILL, mode: 'possibility', window: T.planWindow({ day: 0, part: 'evening' }, 600) });
    s.threads['thread.p4'] = t('thread.p4', { recall_at: STOOLS, mode: 'concrete', who: ['npc.bren'], window: T.planWindow({ day: 0, part: 'evening' }, 600) });
    s.entities['npc.bren'].status = 'dead';
    const ids = (place, minute) => K.plansAt(s, place, minute).map((p) => p.id);
    assert.deepEqual(ids(STOOLS, EVENING), ['thread.p1', 'thread.p2'], 'the place and the town it lies in; concrete first; the dead keep no plan');
    assert.deepEqual(ids(STOOLS, 12 * 60), ['thread.p2'], 'before its window only the habit');
    assert.deepEqual(ids(MILL, EVENING), ['thread.p2', 'thread.p3']);
    assert.deepEqual(ids(HALL, 21 * 60 + 1), ['thread.p2'], 'after its window: history');
    assert.deepEqual(T.planWindow({ day: 1, part: 'night' }, 600), { day: 2, part: 'night', from: 1440 + 21 * 60, to: 1440 + 29 * 60 });
    assert.equal(T.planWindow({ day: -1, part: 'evening' }, 600), null);
    assert.deepEqual(s.scene.present, ['pc'], 'nobody is here by it');
});

// ------------------------------------------------------------------------------------------------ the C hints
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const LOOK = (n = '') => ({ type: 'other', what: 'look around', quote: `I look around${n}` });
const story = (s, text, commands = [LOOK()]) => playerTurnV4(s, content, text, { commands: commands.map((c, i) => ({ seq: i + 1, ...c })), c: true, msg: 1 });
const fold = (s, t) => { const x = clone(s); for (const e of t.events) applyEvent(x, e); return x; };
/** The Two Stools at 18:30 with Dann here as he said: an open promise of his to Alaric, a note of gratitude, a concern of his own. */
function stools() {
    const { s } = withPlan({ minute: EVENING - 10 });
    const x = clone(s);
    x.scene.present = x.scene.present.filter((id) => id !== 'npc.dann');
    applyEvent(x, { t: 'scene.moved', d: { at: STOOLS, location: x.scene.location, place: x.scene.place } });
    x.scene.present.push('npc.dann');
    x.scene.awareness['npc.dann'] = 'aware';
    x.scene.since['npc.dann'] = x.turn;
    x.clock.minute = EVENING;
    x.threads['thread.t0.9'] = { id: 'thread.t0.9', text: 'Dann promised Alaric a ride to Ashbridge', kind: 'promise', status: 'open', since: { turn: 1, minute: 0 }, updated: { turn: 1, minute: 0 }, at: HALL, who: ['pc', 'npc.dann'] };
    x.memories.push({ id: 'm.c2.1', turn: 0, minute: 300, text: '{pc} pulled Dann out of the ford', who: ['pc', 'npc.dann'], witnesses: ['pc', 'npc.dann'], seen: ['npc.dann'], importance: 8, kind: 'narrated',
        regard: { holder: 'npc.dann', toward: 'pc', facet: 'gratitude', note: 'owes {pc} for the ford rescue', evidence: 'x' } });
    applyEvent(x, { t: 'fact.asserted', d: { fact: { id: 'f.c2.1', s: 'npc.dann', p: 'agenda', o: 'wants a second opinion on the bite on his arm', since: { turn: 1, minute: 0 } } } });
    return x;
}
test('C-2 C-Hinweise am gemeinsamen Platz (I-01–I-04, I-07, X-01; ENT-92, ENT-142): one hint a turn, the plan\'s rank, the one lock; never presence', async () => {
    await withForce({ open: false }, async () => {
        let s = stools();
        const got = [];
        // I-01/I-02, X-01: no window: one C hint a turn by its rank, each unchanged occasion offered once (the lock of Etappe 10)
        for (let n = 1; n <= 6; n++) {
            const t = story(s, `*I look around the room (${n})*`, [LOOK(` the room (${n})`)]);
            const h = t.outcome.auth.hint;
            got.push(h ? `${h.src}:${h.type}` : null);
            assert.ok(!t.events.some((e) => /^scene\.(entered|left)$/.test(e.t)), 'a hint is never presence');
            if (h) assert.equal(t.outcome.occasions.filter((o) => o.kind === 'hint').length, 1);
            s = fold(s, t);
        }
        assert.deepEqual(got, ['C:agreement', 'C:intent', 'C:person', 'C:regard', 'C:agenda', null]);
        assert.deepEqual(s.scene.present, ['pc', 'npc.dann']);
        const line = stools();
        const first = story(line, '*I look around*');
        assert.match(first.outcome.occasions[0].line, /^IF IT FITS \(optional engine hint; ignoring it is fine\): open between Alaric and Dann, adventurer \[npc\.dann\]: Dann promised Alaric a ride to Ashbridge\. It is no task and changes nothing\.$/);
        // the intent line: he came as he said, its time with it
        const intent = H.hintSlot(fold(line, first), content, { presentIds: ['npc.dann'] });
        assert.match(intent.line, /Dann, adventurer \[npc\.dann\] is here as they said \(Day 1, evening\): Dann and Sera plan to be at the Two Stools this evening\. It is no task/);
        assert.match(intent.key, /^intent:thread\.t\d+\.1@[0-9a-z]+$/); // .282 K12a: the content version
    });
    // I-03: an open window with a B candidate: B first (the agreement is also a matter of the area for B)
    const s = stools();
    const meeting = { open: true, kind: 'meeting', exposure: 'scene', frame: 'town', at: STOOLS, roll: 0.01 };
    assert.equal(H.hintSlot(s, content, { window: meeting, presentIds: ['npc.dann'] }).src, 'B');
    // I-04: in a conversation with Bren, Dann's occasions wait
    const two = stools();
    two.entities[BREN.id] = clone(BREN);
    two.scene.present.push(BREN.id);
    two.scene.awareness[BREN.id] = 'aware';
    assert.equal(H.hintSlot(two, content, { presentIds: ['npc.dann', BREN.id], interlocutor: [BREN.id] }), null);
    assert.deepEqual(H.talkingWith(two, { auth: {}, resolutions: [] }, ['npc.dann', BREN.id]), null);
    two.last = { ...two.last, input: '*I ask Bren for an ale*' };
    assert.deepEqual(H.talkingWith(two, { auth: {}, resolutions: [] }, ['npc.dann', BREN.id]), [BREN.id]);
    // unaware of him: no hint about them
    const blind = stools();
    blind.scene.awareness['npc.dann'] = 'unaware';
    assert.equal(H.hintSlot(blind, content, { presentIds: ['npc.dann'] }), null);
    // I-07: a person hint shown, then on into the next room with him: the same key, no second offer
    const p = stools();
    const offered = H.hintSlot(p, content, { presentIds: ['npc.dann'] }, { B: [], C: [H.HINT_SOURCES.C[2]] });
    assert.match(offered.key, /^person:npc\.dann@0$/);
    applyEvent(p, { t: 'outcome.recorded', d: { outcome: { kind: 'v4', auth: { hint: { src: 'C', type: 'person', key: offered.key, id: 'npc.dann' } } }, situations: [] } });
    applyEvent(p, { t: 'scene.moved', d: { at: p.scene.at, location: p.scene.location, place: p.scene.place, reset_present: true } });
    applyEvent(p, { t: 'scene.entered', d: { id: 'npc.dann', band: 'SHORT' } });
    p.scene.awareness['npc.dann'] = 'aware';
    assert.equal(H.hintSlot(p, content, { presentIds: ['npc.dann'] }, { B: [], C: [H.HINT_SOURCES.C[2]] }), null, 'a room change is no new occasion');
});

test('C-2 X-02 (§8.3 Nr. 4): a concrete plan for this place and window prefers ONE person among those who may come by; NOT YET SHOWN, never presence', () => {
    const { s: booked } = withPlan({ minute: EVENING - 10 });
    const s = clone(booked);
    s.scene.present = ['pc'];
    s.scene.at = STOOLS;
    s.clock.minute = EVENING;
    s.entities[BREN.id] = clone(BREN);
    for (const id of ['npc.dann', 'npc.sera', BREN.id]) s.memories.push({ id: `m.x2.${id}`, turn: 1, minute: 300, text: `{pc} shared a drink with ${id}`, who: ['pc', id], witnesses: ['pc', id], importance: 6, kind: 'narrated' });
    const persons = H.HINT_SOURCES.B[2];
    const q = { window: { open: true, kind: 'meeting', frame: 'town' }, exposure: 'scene', presentIds: [], place: STOOLS, minute: EVENING };
    const without = clone(s);
    delete without.threads[Object.values(s.threads).find((t) => t.kind === 'plan').id];
    assert.deepEqual(persons(without, content, q).map((h) => h.id), [BREN.id, 'npc.dann', 'npc.sera'], 'without the plan: everyone who may come by');
    const preferred = persons(s, content, q);
    assert.deepEqual(preferred.map((h) => h.id), ['npc.dann'], 'one person of the plan: the others give way');
    assert.match(preferred[0].line, /NOT YET SHOWN — if a person fits, it may be Dann, adventurer, last known at .*; they said: Dann and Sera plan to be at the Two Stools this evening \(Day 1, evening\); only if the story shows them here\./);
    assert.deepEqual(s.scene.present, ['pc']);
    // before its window the plan prefers nobody
    assert.equal(persons(s, content, { ...q, minute: 12 * 60 }).length, 3);
});

// ------------------------------------------------------------------------------------------------ the arrival (PEOPLE OF)
test('C-2 Ankunft (P-05; §4.6 (1); Arch-Paket 2: a PEOPLE OF line in place of the card): going where people said they would be now, their line names the plan; one person a plan; never presence', () => {
    const { s: booked } = withPlan({ minute: EVENING - 10 });
    const s = clone(booked);
    s.scene.present = ['pc'];
    s.clock.minute = EVENING;
    const lines = CAT.peopleOf(s, content, STOOLS);
    const dann = lines.find((x) => x.id === 'npc.dann');
    assert.ok(dann?.protected, 'a plan for this place now is a protected entry');
    assert.match(dann.line, /^npc\.dann — Dann, [^\n]*; said they would be here \(Day 1, evening\): Dann and Sera plan to be at the Two Stools this evening; [^\n]*may or may not be here now$/);
    assert.ok(!lines.some((x) => x.id !== 'npc.dann' && x.line.includes('said they would be here')), 'one person a plan (Dann, not also Sera)');
    const outcome = { kind: 'v4', actions: ['1. GOES — to the Two Stools'], extra: [CAT.peopleOfText('the Two Stools', lines)], resolutions: [{ seq: 1, type: 'go', status: 'authorized' }], auth: { gos: [{ seq: 1, to: STOOLS, name: 'the Two Stools' }] }, known_at: { 1: lines.map((x) => x.id) } };
    const a = C.arrivalPeople(s, outcome, '*I walk over to the Two Stools*');
    assert.deepEqual(Object.keys(a.plans), ['npc.dann']);
    const ctx = buildContext(s, content, { input: '*I walk over to the Two Stools*', outcome, budget: 2400 });
    const text = ctx.text;
    assert.deepEqual(ctx.diagnostics.arrivalPlans, ['npc.dann'], 'T-04: the diagnosis names the arrival with a plan');
    assert.ok(text.includes(outcome.extra[0]) && !text.includes('ARRIVING AT') && !text.includes('NOT YET SHOWN'), 'the narrator reads the line, no card');
    // the narrator's other line of it is an intention, not presence
    assert.match(text, /Said intention \(plan; Day 1, evening; not presence\): Dann and Sera plan to be at the Two Stools this evening/);
    assert.deepEqual(s.scene.present, ['pc']);
    // too early: no plan in the lines (it holds only in its window)
    const early = clone(s);
    early.clock.minute = 12 * 60;
    assert.ok(!CAT.peopleOf(early, content, STOOLS).some((x) => x.line.includes('said they would be here')));
    assert.equal(C.arrivalPeople(early, { ...outcome, known_at: undefined }, ''), null);
});

// ------------------------------------------------------------------------------------------------ the host path and revision
test('C-2 Revision (R-01): a plan goes through the parser into the record; regenerate, swipe and reload keep it once; the reply taken back takes it along', async () => {
    const g = await campaign(content);
    await say(g, '*I walk to the Guild hall*', GO(HALL, 'I walk to the Guild hall'));
    await g.reply('He walked into the Guild hall. Hessa, a grey-haired clerk, looked up from her ledger.', { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null, met: null } },
        deltas: [{ seq: 1, type: 'arrive', at: HALL, forced_by: null, with: null }, { seq: 2, type: 'person.new', ref: 'hall_clerk', name: 'Hessa', role: 'clerk', desc: ['grey-haired clerk'], armed: null, present: true, relevant: true, threat: false, at: HALL, band: 'SHORT', distinct_from: null }] });
    const id = Object.values(g.state().entities).find((e) => e.name === 'Hessa').id;
    await say(g, '*I ask Hessa when the map room is open*');
    const PROSE = '"I am back at this desk by midday, after the courier run," Hessa said, and closed her ledger.';
    const answer = { scene: HALL, expected: {}, deltas: [{ seq: 1, type: 'thread', id: null, text: 'Hessa will be back at the Guild hall desk by midday', kind: 'plan', status: 'open', who: [id],
        recall_at: HALL, window: { day: 0, part: 'midday' }, mode: 'concrete', said: 'I am back at this desk by midday' }] };
    await g.reply(PROSE, answer);
    const plans = (st) => Object.values(st.threads).filter((t) => t.kind === 'plan').map((t) => [t.recall_at, t.window?.part, t.who.join(), t.status]);
    assert.deepEqual(plans(g.state()), [[HALL, 'midday', id, 'open']]);
    assert.deepEqual(g.state().scene.present.includes(id), true, 'she was here already; the plan moves nobody');
    const s1 = clone(g.state());
    for (const type of ['regenerate', 'swipe']) {
        g.chat.pop();
        await prepareGenerationAsync(g.chat, g.content, { type, settings: { planner: true }, llm: g.llm });
        await g.reply(PROSE, answer);
        assert.equal(plans(g.state()).length, 1, type);
    }
    assert.deepEqual(g.state(), s1);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, s1, 'saved and loaded');
    const back = clone(g.chat);
    back.splice(back.findLastIndex((m) => !m.is_user && m.mes === PROSE));
    assert.deepEqual(plans(foldChat(back).state), []);
});

// ------------------------------------------------------------------------------------------------ the extractor's side
test('C-2 Extractor (extract-5.31/delta-1.20 notes): kind plan with window and mode, the typed changed; a window out of form is none, the thread stays', async () => {
    const { parseExtraction, extractorSystem, worldVocab } = await import('../../src/v4/extract.js');
    const system = extractorSystem(worldVocab(content.deltaVocab, planned));
    // Arch-P3/4 (§13.7.1): "recall_at:string|null, window:{…}|null, mode:…|null, changed:boolean|null" → the line
    // contract's optional fields recall_at?, window?, mode?, changed? (same kinds, window form and modes)
    assert.match(system, /- thread \{[^}]*kind:"mystery"\|"threat"\|"sign"\|"request"\|"promise"\|"debt"\|"rumor"\|"plan"\|"other", status:"open"\|"resolved", recall_at\?:string, window\?:\{day:integer>=0,part:morning\|midday\|afternoon\|evening\|night\}, mode\?:"concrete"\|"habit"\|"possibility", changed\?:boolean/);
    assert.match(system, /plan: people here say they will be at a known place[^.]*; never presence\. changed: true when a party or reporter changes a listed request\/plan's place, time or terms\./);
    const s = town({ here: [DANN] });
    const ids = { places: [s.scene.at, STOOLS], quests: [], objects: [] };
    const raw = { expected: {}, deltas: [{ seq: 1, type: 'thread', text: 'Dann plans to be at the Two Stools', kind: 'plan', status: 'open', recall_at: STOOLS, who: ['npc.dann'], window: { day: 'today', part: 'evening' }, mode: 'concrete', said: 'x' },
        { seq: 2, type: 'thread', id: 'thread.t1.1', text: 'Dann moved it', kind: 'plan', status: 'open', mode: 'firm', changed: 'yes' }] };
    // Arch-P3/4 (§13.7.1): ADAPTED MOCK (Arch-P3/4): the old envelope answer as the JSON Lines the parser reads (tools/extract_adapter.mjs)
    const { toJsonLines } = await import('../../tools/extract_adapter.mjs');
    const p = parseExtraction(toJsonLines(raw), content.deltaVocab, ids, {}, { state: s, content });
    assert.equal(p.valid, true, p.errors.join('; '));
    assert.deepEqual([p.value.deltas[0].kind, p.value.deltas[0].window, p.value.deltas[0].changed], ['plan', undefined, undefined]);
    assert.deepEqual([p.value.deltas[1].mode, p.value.deltas[1].changed], [undefined, undefined], 'a mode or change out of form is none (no repair)');
});

// ------------------------------------------------------------------------------------------------ the linear Prüfer (F4a)
test('C-2 Invariante: the linear checker accepts the engine\'s plans and C hints, refuses a plan without its place or people and a C hint about someone not here', async () => {
    const { engineAt } = await import('../../tools/replay/replay.mjs');
    const Pruefer = await import('../../tools/replay/mechanical_invariants.mjs');
    const E = await engineAt();
    const { r } = withPlan();
    const s = town({ here: [DANN], away: [SERA] });
    assert.doesNotThrow(() => Pruefer.checkRecord(E, clone(s), r.events, 'own'));
    const plan = r.events.find((e) => e.t === 'thread.set');
    const bad = (mut) => { const ev = clone(plan); mut(ev.d.thread); return [ev]; };
    assert.throws(() => Pruefer.checkRecord(E, clone(s), bad((t) => { t.recall_at = 'loc.nowhere'; }), 'x'), /plan without its place or people/);
    assert.throws(() => Pruefer.checkRecord(E, clone(s), bad((t) => { t.who = ['pc']; }), 'x'), /plan without its place or people/);
    const hint = (id) => [{ t: 'outcome.recorded', d: { outcome: { kind: 'v4', auth: { hint: { src: 'C', type: 'regard', key: `regard:${id}@1`, id } } }, situations: [] } }];
    assert.doesNotThrow(() => Pruefer.checkRecord(E, clone(s), hint('npc.dann'), 'here'));
    assert.throws(() => Pruefer.checkRecord(E, clone(s), hint('npc.sera'), 'away'), /C hint about someone not here/);
});
