// .281 Etappe 7 – Lernen und Attributverteilung (Wirtschaftsreview B9–B12, S8; ENT-356, ENT-357; Fachplan E und G,
// Ergänzungen 01.12.2026; Kanon §5 Proficiency/Evolution, §8 Lernen). One test per cause, played through the product's
// host path with scripted planner and extractor answers (tests/v4/patch8_lib.js):
//   LERNPFAD_FORM_UND_BINDUNG
//     (1) B9: the actual parts of a learning session count for his style, once per goal and game day (feats.js).
//     (2) B11: a train or study that names no target goes on with the one open goal; several are a question before any
//         time passes; with none open it stays the ordinary activity.
//     (3) B10/ENT-356: an equal source takes the place of a bound manual he no longer holds: an equal manual (study and
//         grant), or a teacher of lessons booked for the goal. A name, a presence or a promise is none; Rank, the
//         day's claim and the need stay.
//     (4) B10/ENT-356: an open goal, active or ready, is given up by the System's #abandon: its place is free, the work
//         stays history, no Skill comes of it, its progress and a paid lesson count for nothing else.
//   ASSIGN_OHNE_KAMPFGRENZE
//     (5) B12/ENT-357: no Stat Point distribution in a running or beginning fight, on any path; after it as before.
//   Revision: (3) and (4) end with the representative revision (a regenerate books nothing twice; the fold without a
//     message has its state) and the whole chat through the Prüfer (tools/replay/mechanical_invariants.mjs).
//   Invariants of the region: src/validate.js (a goal given up has no Skill, its LP within its need), the Prüfer (a new
//     binding only to an equal source that is there, while the bound manual is not his; no stat.assigned in a fight).
// "until .280" marks a case red on 502b4c76; the rest are protection cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, inject, outcomeOf, lastUser } from './patch8_lib.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { foldChat, rec } from '../../src/host.js';
import { runCommands } from '../../src/commands.js';
import { validateState } from '../../src/validate.js';
import { itemTraits } from '../../src/v4/items.js';
import { scaleCreature } from '../../src/npcgen.js';
import { awardXp } from '../../src/progression.js';
import { growthModel } from '../../src/ui/model/growth.js';
import { sheetModel } from '../../src/ui/model/panes.js';
import { sheetHtml } from '../../src/ui/view/hub.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';

const content = await loadProductContent();
const E = await engineAt();

const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const words = (t) => t.replace(/\*/g, '').trim();
const act = (g, text, kind, args) => say(g, text, ACT(kind, { quote: words(text), ...args }));
const reply = (g, prose = 'Time passes.') => g.reply(prose, { expected: {}, deltas: [] });
const goal = (g, id = 'learn.1') => g.state().growth?.goals?.[id];
const clock = (g) => g.state().clock.minute;
const sheet = (g) => g.state().entities.pc.sheet;
const actions = (g) => (outcomeOf(g)?.actions || []).join(' ');
const own = (g) => lastUser(g).events;
const of = (g, t) => own(g).filter((e) => e.t === t);
const dyn = (g) => Object.keys(sheet(g).skills).filter((k) => k.startsWith('dyn.'));
const panel = (g) => g.chat.at(-1).mes;
const GUARD = { source: 'manual', fn: 'guard', tags: ['Defense'], aspects: null };

function thing(g, id, name, teaches, { holder = { entity: 'pc' }, kind = 'document' } = {}) {
    inject(g, [{ t: 'object.created', d: { object: { id, name, kind, stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind, teaches }, 0), holder, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } }]);
}
const away = (g, id) => inject(g, [{ t: 'object.moved', d: { id, to: { loc: g.state().scene.at } } }]);
/** A guard of the story here who committed to teach him (their fact), or a training service bought from them. */
function teacher(g, id, name, consent = 'fact') {
    const s = g.state();
    inject(g, [
        { t: 'entity.created', d: { entity: { id, kind: 'npc', name, descriptors: ['guard'], status: 'alive', location: s.scene.location, at: s.scene.at, template: 'guard' } } },
        { t: 'scene.entered', d: { id, band: 'SHORT', cover: 'none' } },
        consent === 'fact'
            ? { t: 'fact.asserted', d: { fact: { id: `f.${id}.teaches`, s: id, p: 'teaches', o: 'Alaric', since: { turn: s.turn, minute: s.clock.minute }, until: null, visibility: 'public', importance: 0.5, hard: false, source: { kind: 'narration' } } } }
            : { t: 'service.granted', d: { service: 'training', what: 'lessons', by: id, at: s.scene.at, turn: s.turn } },
    ]);
}
async function sleepTillMorning(g) {
    await act(g, '*i sleep until morning*', 'sleep', { until: 'morning' });
    await reply(g, 'Night passes.');
}
/** A regular planned turn that books nothing of its own (the finalization of ready goals runs after it). */
async function look(g) {
    await say(g, '*i look around*');
    await reply(g, 'Nothing stirs.');
}
/** The whole chat: one linear pass of the Prüfer is the product's fold, every state valid. */
function whole(g, label) {
    Pruefer.checkChat(E, g.chat, label);
    assert.deepEqual(validateState(g.state(), content), []);
}

// ------------------------------------------------------------------------------------------------ (1) B9
test('B9: the actual parts of a learning session count for his style, once per goal and game day', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    thing(g, 'obj.primer', 'Primer of the Steady Guard', GUARD);
    await act(g, '*i study the primer for two hours*', 'study', { minutes: 120, learn: 'guard', material: 'obj.primer' });
    // until .280: no career record of a session (its parts were read as minutes/day), style null
    assert.deepEqual(of(g, 'career.recorded').map((e) => e.d), [{ source: 'training:learn.1:0', stats: {}, feats: [], style: { Defense: 1 } }]);
    assert.deepEqual(g.state().career?.style, { Defense: 1 });
    await reply(g);
    // the same goal on the same day counts once
    await act(g, '*i study the primer for another hour*', 'study', { minutes: 60, learn: 'learn.1', material: 'obj.primer' });
    assert.equal(of(g, 'growth.session').length, 1);
    assert.deepEqual(of(g, 'career.recorded'), []);
    await reply(g);
    // a session over midnight: two parts, the new day counts (the first one was counted already)
    inject(g, [{ t: 'time.advanced', d: { minutes: 23 * 60 - clock(g), why: 'test: late evening' } }]);
    await act(g, '*i study the primer late into the night for two hours*', 'study', { minutes: 120, learn: 'learn.1', material: 'obj.primer' });
    assert.deepEqual(of(g, 'growth.session').map((e) => e.d.parts), [[{ day: 0, minutes: 60 }], [{ day: 1, minutes: 60 }]]);
    assert.deepEqual(of(g, 'career.recorded').map((e) => e.d.source), ['training:learn.1:1']);
    assert.deepEqual(g.state().career.style, { Defense: 2 });
    await reply(g);
    whole(g, 'r281_learning_b9');
});

// ------------------------------------------------------------------------------------------------ (2) B11
test('B11: "I keep training" goes on with the one open goal; with several it asks before any time passes; with none it is the ordinary activity', async () => {
    // no goal open: the ordinary activity, as before (no question, no learning)
    let g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    let t0 = clock(g);
    await act(g, '*i train for an hour*', 'train', { minutes: 60 });
    assert.equal(clock(g), t0 + 60);
    assert.match(actions(g), /^1\. TRAINS for 60 minutes — resolved by the engine/);
    assert.equal(own(g).some((e) => e.t.startsWith('growth.')), false);
    await reply(g);

    g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    thing(g, 'obj.primer', 'Primer of the Steady Guard', GUARD);
    await act(g, '*i study the primer for two hours*', 'study', { minutes: 120, learn: 'guard', material: 'obj.primer' });
    assert.equal(goal(g).lp, 20);
    await reply(g);
    // until .280: two hours passed without learning (20/100), no question
    t0 = clock(g);
    await act(g, '*i keep training for two hours*', 'train', { minutes: 120 });
    assert.equal(clock(g), t0 + 120);
    assert.deepEqual(of(g, 'growth.session').map((e) => e.d.goal), ['learn.1']);
    assert.equal(goal(g).lp, 40, 'the day\'s own claim of the one goal (40), no more');
    assert.match(actions(g), /LEARNS — guard \(Defense\) from Primer of the Steady Guard for 120 minutes/);
    await reply(g);
    // a second goal open: the same words are a question, before any time passes
    thing(g, 'obj.strike', 'Primer of the Iron Strike', { source: 'manual', fn: 'strike', tags: ['Martial'], aspects: null });
    await act(g, '*i study the strike primer for an hour*', 'study', { minutes: 60, learn: 'strike', material: 'obj.strike' });
    assert.ok(goal(g, 'learn.2'));
    await reply(g);
    t0 = clock(g);
    const lp = [goal(g).lp, goal(g, 'learn.2').lp];
    const r = await act(g, '*i keep training for an hour*', 'train', { minutes: 60 });
    assert.equal(r.action, 'panels', 'a question of the System, no story turn');
    assert.match(panel(g), /\[SYSTEM \/\/ CLARIFY\]\nWhat does he train or study: guard \(Defense\) or strike \(Martial\)\? Name the Skill or the technique\.\nNothing was booked/);
    assert.equal(clock(g), t0, 'no time passes before the answer');
    assert.deepEqual(own(g), []);
    assert.deepEqual([goal(g).lp, goal(g, 'learn.2').lp], lp);
    await reply(g);
    whole(g, 'r281_learning_b11');
});

// ------------------------------------------------------------------------------------------------ (3) ENT-356
test('ENT-356 (B10): an equal manual he holds takes the bound one\'s place, in study and at the grant; a name, a Rank or another technique is none; the day\'s claim stays', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    thing(g, 'obj.primer', 'Primer of the Steady Guard', GUARD);
    await act(g, '*i study the primer for two hours*', 'study', { minutes: 120, learn: 'guard', material: 'obj.primer' });
    await reply(g);
    away(g, 'obj.primer');
    // another name, the same technique, Rank and disciplines: an equal copy. Until .280: refused ("does not hold it")
    thing(g, 'obj.notes', 'Guard Drill Notes', GUARD);
    await act(g, '*i study the drill notes for two hours*', 'study', { minutes: 120, learn: 'learn.1', material: 'obj.notes' });
    assert.deepEqual(of(g, 'growth.bound').map((e) => [e.d.goal, e.d.source.kind, e.d.source.object, e.d.why]), [['learn.1', 'material', 'obj.notes', 'equal manual']]);
    assert.deepEqual([goal(g).source.object, goal(g).former.map((x) => x.object), goal(g).lp], ['obj.notes', ['obj.primer'], 40], 'the day\'s own claim (40), the progress goes on, nothing twice');
    assert.match(actions(g), /LEARNS — guard \(Defense\) from Guard Drill Notes for 120 minutes/);
    await reply(g);
    // the representative revision: a regenerate of that turn books nothing twice; the fold before it has the old binding
    g.chat.pop();
    const before = structuredClone(g.state());
    await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
    assert.deepEqual(g.state(), before);
    const at = g.chat.findIndex((m) => (rec(m)?.events || []).some((e) => e.t === 'growth.bound'));
    assert.equal(at, g.chat.length - 1);
    assert.equal(foldChat(structuredClone(g.chat), at).state.growth.goals['learn.1'].source.object, 'obj.primer');
    await reply(g);
    // the same day once more: the claim is spent, nothing more from the new copy either
    await act(g, '*i keep studying the notes for an hour*', 'study', { minutes: 60, learn: 'learn.1', material: 'obj.notes' });
    assert.deepEqual([goal(g).lp, of(g, 'growth.bound').length], [40, 0]);
    await reply(g);
    // the Prüfer refuses a binding while the bound manual is his, or to a manual he does not hold
    const bind = (st, object) => Pruefer.checkRecord(E, structuredClone(st), [{ t: 'growth.bound', d: { goal: 'learn.1', source: { kind: 'material', object, name: 'x', basis: 'material', key: `mat:${object}`, turn: 1, minute: 0 }, why: 'equal manual' } }], 'mutation');
    assert.throws(() => bind(g.state(), 'obj.notes'), /a goal bound anew while its manual is his/);
    // the same name and another technique, or the same technique at another Rank: no equal copy, nothing booked
    away(g, 'obj.notes');
    thing(g, 'obj.namesake', 'Guard Drill Notes', { source: 'manual', fn: 'ward', tags: ['Arcane'], aspects: null });
    thing(g, 'obj.ranked', 'E-Rank Primer of the Steady Guard', GUARD);
    const t0 = clock(g);
    assert.throws(() => bind(g.state(), 'obj.primer'), /a goal bound to a source that is not there/);
    for (const id of ['obj.namesake', 'obj.ranked']) {
        await act(g, '*i study the other notes for two hours*', 'study', { minutes: 120, learn: 'learn.1', material: id });
        assert.match(actions(g), /NOT LEARNING — .* is no equal copy of Guard Drill Notes: it teaches the [EF]-Rank technique .*, his goal is the F-Rank technique guard \(Defense\)/, id);
        assert.deepEqual([clock(g), goal(g).source.object, goal(g).lp], [t0, 'obj.notes', 40]);
        await reply(g);
    }

    // at the grant: a ready goal whose manual is gone waits; an equal manual in his hands completes it
    away(g, 'obj.notes');
    inject(g, [{ t: 'growth.progress', d: { goal: 'learn.1', lp: 60, total: 100, need: 100 } }]);
    await look(g);
    assert.equal(lastUser(g).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.learned, undefined);
    assert.match(outcomeOf(g).learn_failed[0].errors[0], /he needs Guard Drill Notes in hand to finish learning it/);
    assert.deepEqual(dyn(g), []);
    thing(g, 'obj.copy', 'Field Copy of the Steady Guard', GUARD);
    await look(g);
    // until .280: learn_failed in every turn, the goal kept one of his three places
    assert.equal(outcomeOf(g).learned?.length, 1);
    assert.deepEqual(of(g, 'growth.bound').map((e) => [e.d.source.object, e.d.why]), [['obj.copy', 'equal manual']]);
    const skill = g.state().skill_defs[outcomeOf(g).learned[0].skill];
    assert.deepEqual([skill.origin.kind, skill.origin.note], ['material', 'studied from Field Copy of the Steady Guard']);
    assert.equal(goal(g), undefined);
    assert.equal(g.state().objects['obj.copy'].holder.entity, 'pc', 'a manual is a source, never used up');
    await reply(g);
    whole(g, 'r281_learning_equal_manual');
});

test('ENT-356 (B10): booked lessons with a qualified, consenting teacher take the bound manual\'s place at the grant; his presence and promise alone do not', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    thing(g, 'obj.primer', 'Primer of the Steady Guard', GUARD);
    await act(g, '*i study the primer for two hours*', 'study', { minutes: 120, learn: 'guard', material: 'obj.primer' });
    await reply(g);
    away(g, 'obj.primer');
    teacher(g, 'npc.holt', 'Holt');
    inject(g, [{ t: 'growth.progress', d: { goal: 'learn.1', lp: 80, total: 100, need: 100 } }]);
    // present and committed to teach him, no lesson booked: no grant (the goal stays ready, nothing is lost)
    await look(g);
    assert.match(outcomeOf(g).learn_failed[0].errors[0], /he needs Primer of the Steady Guard in hand/);
    assert.deepEqual([goal(g).status, goal(g).lp, dyn(g)], ['ready', 100, []]);
    await sleepTillMorning(g);
    // a lesson booked with him for this goal: his lessons complete it. Until .280: learn_failed in every turn
    const t0 = clock(g);
    await act(g, '*i train the guard with Holt for an hour*', 'train', { minutes: 60, learn: 'learn.1', teacher: 'npc.holt' });
    assert.equal(clock(g), t0 + 60);
    assert.deepEqual(of(g, 'growth.session').map((e) => [e.d.kind, e.d.by, e.d.source?.who]), [['teacher', 'npc.holt', 'npc.holt']]);
    assert.deepEqual(of(g, 'growth.progress'), [], 'the need is met already: no LP beyond it');
    assert.deepEqual(of(g, 'growth.bound').map((e) => [e.d.source.kind, e.d.source.who, e.d.why]), [['teacher', 'npc.holt', 'booked lessons']]);
    assert.equal(outcomeOf(g).learned?.length, 1);
    const skill = g.state().skill_defs[outcomeOf(g).learned[0].skill];
    assert.deepEqual([skill.origin.kind, skill.origin.note], ['teacher', 'taught by Holt']);
    const done = g.state().growth.done.at(-1);
    assert.deepEqual([done.id, done.who, done.keys.includes('mat:obj.primer')], ['learn.1', 'npc.holt', true]);
    // a regenerate of that turn books nothing twice (no second binding, Skill or close)
    const before = structuredClone(g.state());
    await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
    assert.deepEqual(g.state(), before);
    assert.equal(dyn(g).length, 1);
    await reply(g);
    whole(g, 'r281_learning_teacher');
});

// ------------------------------------------------------------------------------------------------ (4) give up
test('ENT-356 (B10): #abandon gives up an active or ready goal: its place is free, the work stays history, no Skill, no LP or paid lesson used twice', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    thing(g, 'obj.primer', 'Primer of the Steady Guard', GUARD);
    thing(g, 'obj.strike', 'Primer of the Iron Strike', { source: 'manual', fn: 'strike', tags: ['Martial'], aspects: null });
    thing(g, 'obj.frost', 'Primer of the Frost Bolt', { source: 'manual', fn: 'bolt', tags: ['Arcane'], aspects: ['Ice'] });
    await act(g, '*i study the guard primer for two hours*', 'study', { minutes: 120, learn: 'guard', material: 'obj.primer' });
    await reply(g);
    await act(g, '*i study the strike primer for two hours*', 'study', { minutes: 120, learn: 'strike', material: 'obj.strike' });
    await reply(g);
    await act(g, '*i build my strength for an hour*', 'train', { minutes: 60, learn: 'STR' });
    await reply(g);
    assert.deepEqual(Object.keys(g.state().growth.goals), ['learn.1', 'learn.2', 'learn.3']);
    const strikeLp = goal(g, 'learn.2').lp;
    assert.ok(strikeLp > 0);
    // three are the most: a fourth is refused, and he is told how to make room
    const t0 = clock(g);
    await act(g, '*i study the frost primer for an hour*', 'study', { minutes: 60, learn: 'bolt', material: 'obj.frost' });
    const full = actions(g);
    assert.match(full, /NOT LEARNING — he already works on 3 techniques/);
    assert.equal(clock(g), t0);
    await reply(g);
    // a goal that is none of his: nothing changes
    await say(g, '#abandon learn.9');
    assert.match(panel(g), /NOT GIVEN UP — "learn\.9" is none of his learning goals \(his learning goals: learn\.1 guard \(Defense\); learn\.2 strike \(Martial\); learn\.3 /);
    assert.deepEqual(Object.keys(g.state().growth.goals), ['learn.1', 'learn.2', 'learn.3']);
    // the Charakter pane offers it per goal, asked again before the System command is sent (src/ui/view/hub.js)
    const pane = (ui = {}) => sheetHtml(sheetModel(g.state(), content), growthModel(g.state(), content), { learnOpen: true, ...ui });
    assert.match(pane(), /data-av-goal-abandon="learn\.2"/);
    // .282 K10 (E7-06): the goal by technique, discipline, Rank, source and LP (until .282: "Lernziel strike")
    assert.match(pane({ confirm: { kind: 'goal-abandon', id: 'learn.2' } }), /Lernziel Strike \(Martial\) · Rang F · Primer of the Iron Strike · \d+\/100 LP endgültig aufgeben\? Der Fortschritt verfällt, der Platz wird frei\..*data-av-goal-abandon-yes="learn\.2"/s);
    // until .280: "Unknown command #abandon", the goal kept its place for good
    await say(g, '#abandon learn.2');
    assert.match(panel(g), new RegExp(`GIVEN UP — learn\\.2: strike \\(Martial\\) from Primer of the Iron Strike at ${strikeLp}/100 LP\\. Its place among his 3 learning goals is free`));
    assert.deepEqual(Object.keys(g.state().growth.goals), ['learn.1', 'learn.3']);
    assert.match(full, /finish one first or give one up \(the System command #abandon <id>\)/, 'the refusal named the way out');
    assert.deepEqual(g.state().growth.done.at(-1), { id: 'learn.2', abandoned: true, lp: strikeLp, need: 100, name: 'strike (Martial)', fn: 'strike', who: undefined, key: 'mat:obj.strike', keys: ['mat:obj.strike'], turn: g.state().turn, minute: clock(g) });
    assert.match(runCommands(g.state(), content, '#skills').panels[0], /\(to give a goal up for good: #abandon <id>\)/);
    const forged = structuredClone(g.state());
    forged.growth.done.at(-1).skill = 'dyn.forged';
    assert.match(validateState(forged, content).join('\n'), /learning goal learn\.2 given up with dyn\.forged/);
    // its place is free; begun again the same day, the technique starts at 0 (the given-up LP count for nothing)
    await act(g, '*i study the strike primer for two hours*', 'study', { minutes: 120, learn: 'strike', material: 'obj.strike' });
    assert.deepEqual([goal(g, 'learn.4')?.target.fn, goal(g, 'learn.4')?.lp], ['strike', strikeLp], 'one session\'s claim, not the given-up LP on top');
    await reply(g);
    // a ready goal is given up the same way: no Skill comes of it at the next turn
    inject(g, [{ t: 'growth.progress', d: { goal: 'learn.1', lp: 80, total: 100, need: 100 } }]);
    await say(g, '#abandon learn.1');
    assert.match(panel(g), /GIVEN UP — learn\.1: guard \(Defense\) from Primer of the Steady Guard at 100\/100 LP/);
    await look(g);
    assert.deepEqual([outcomeOf(g).learned, dyn(g), goal(g)], [undefined, [], undefined]);
    // a paid lesson used by a goal he gave up stays used: no second goal from it
    teacher(g, 'npc.mira', 'Mira', 'service');
    await act(g, '*i train the guard with Mira for an hour*', 'train', { minutes: 60, learn: 'guard', teacher: 'npc.mira' });
    assert.equal(goal(g, 'learn.5')?.source.basis, 'service');
    const lessonLp = goal(g, 'learn.5').lp;
    await reply(g);
    await say(g, '#abandon learn.5');
    const t1 = clock(g);
    await act(g, '*i train the guard with Mira for an hour*', 'train', { minutes: 60, learn: 'guard', teacher: 'npc.mira' });
    assert.match(actions(g), /NOT LEARNING — Mira has not agreed to teach him \(no training paid for, no promise to teach him on record\)/);
    assert.equal(clock(g), t1);
    await reply(g);
    // the representative revision: the fold without the message that gave learn.5 up still has it open
    const at = g.chat.findLastIndex((m) => m.is_user && m.mes === '#abandon learn.5');
    assert.equal(foldChat(structuredClone(g.chat), at).state.growth.goals['learn.5']?.lp, lessonLp);
    whole(g, 'r281_learning_abandon');
});

// ------------------------------------------------------------------------------------------------ (5) ENT-357
test('ENT-357 (B12): no Stat Point distribution in a running or beginning fight, by #assign or by words; points and values stay; after it as before', async () => {
    const g = await campaign(content, { cls: 'Warrior', skills: 'Heavy Slash + Charge' });
    inject(g, awardXp(structuredClone(sheet(g)), 230, content, 'test: a level'));
    const p = scaleCreature(content.anchors.get('wolf'), 1, 'normal', content);
    inject(g, [
        { t: 'entity.created', d: { entity: { id: 'mon.wolf', kind: 'creature', name: null, descriptors: ['wolf'], anchor: 'wolf', species: 'wolf', status: 'alive', location: g.state().scene.location, profile: { ...p, max_hp: 40, hp: 40 } } } },
        { t: 'scene.entered', d: { id: 'mon.wolf', band: 'ENGAGED', cover: 'none' } },
        { t: 'scene.awareness', d: { id: 'mon.wolf', level: 'aware' } },
    ]);
    const stats = structuredClone(sheet(g).stats);
    assert.equal(sheet(g).free_points, 5);
    await say(g, '*i slash at the wolf*', { type: 'use_skill', skill: 'warrior.heavy_slash', target: 'mon.wolf', quote: 'i slash at the wolf' });
    await g.reply('The wolf snarls and circles.');
    assert.ok(g.state().encounter, 'the fight runs');
    const fixed = structuredClone(g.state().encounter.combatants.pc.fixed);
    // until .280: VIT +3 / STR +2 booked on the sheet while the fight went on with its snapshot, no word of it
    await say(g, '#assign VIT 3 STR 2');
    assert.match(panel(g), /NOT APPLIED — not during a fight\. Stat Points are assigned once the fight is over, with #assign as usual\. Nothing was assigned; his stats and his 5 Free Stat Points stay as they are\./);
    assert.deepEqual([sheet(g).stats, sheet(g).free_points], [stats, 5]);
    assert.deepEqual(g.state().encounter.combatants.pc.fixed, fixed);
    assert.equal(own(g).some((e) => e.t === 'stat.assigned'), false);
    assert.throws(() => Pruefer.checkRecord(E, structuredClone(g.state()), [{ t: 'stat.assigned', d: { id: 'pc', stat: 'VIT', amount: 3 } }], 'mutation'), /Stat Points assigned in a fight/);
    // words in the fight: not taken, and the note says it waits for the fight's end
    await say(g, '*I put two points into VIT before I strike*', { type: 'other', what: 'puts two points into VIT', quote: 'I put two points into VIT' });
    assert.ok((outcomeOf(g)?.plan_notes || []).some((x) => /#assign <STAT> <n>, and only once the fight is over \(not during it\).*Free Stat Points: 5/.test(x)), JSON.stringify(outcomeOf(g)?.plan_notes));
    assert.deepEqual([sheet(g).stats, sheet(g).free_points], [stats, 5]);
    // the Charakter pane says the same (the HUD has no distribution of its own: the command is typed)
    assert.match(sheetHtml(sheetModel(g.state(), content), growthModel(g.state(), content)), /5 freie Attributpunkte – nach dem Kampf verteilen mit #assign/);
    // a fight that is about to begin (a commitment the reply reported) is a fight too
    const pending = structuredClone(g.state());
    pending.encounter = null;
    pending.pending_combat = [{ by: 'mon.wolf', target: 'pc', what: 'lunges' }];
    const r = runCommands(pending, content, '#assign VIT 1');
    assert.deepEqual(r.events, []);
    assert.match(r.panels[0], /NOT APPLIED — not during a fight/);
    // after the fight: distributed as before (five free points, no refill of current HP)
    for (let i = 0; i < 12 && g.state().encounter; i++) {
        await say(g, '*i slash at the wolf*', { type: 'use_skill', skill: 'warrior.heavy_slash', target: 'mon.wolf', quote: 'i slash at the wolf' });
        await g.reply('Steel meets fur.');
    }
    assert.equal(g.state().encounter, null, 'the fight is over');
    const [hp, free] = [sheet(g).hp, sheet(g).free_points];
    assert.ok(free >= 5);
    await say(g, '#assign VIT 3 STR 2');
    assert.match(panel(g), new RegExp(`VIT \\+3 -> ${stats.VIT + 3}\\nSTR \\+2 -> ${stats.STR + 2}\\nFree Stat Points left: ${free - 5} \\(current HP/MP/STA are not refilled\\)`));
    assert.deepEqual([sheet(g).stats.VIT, sheet(g).stats.STR, sheet(g).free_points, sheet(g).hp], [stats.VIT + 3, stats.STR + 2, free - 5, hp]);
    whole(g, 'r281_learning_assign');
});
