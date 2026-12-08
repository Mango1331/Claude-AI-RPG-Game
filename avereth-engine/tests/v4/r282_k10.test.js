// .282 K10 – learning and source binding (Patchplan .282 §4 K10; GPT-281-E7-01/03, E7-02 rest, E7-06; S12/S15 kept).
// - E7-01: an equal source is the same technique by its leading discipline too (sameTechnique): an Arcane/Control Ward
//   (scales by INT) and a Control/Arcane Ward (WIL) are two techniques; the Skill dedup signature stays as it is.
// - E7-03: a teacher's lesson bought of another technique (a Fire Bolt lesson) is no commitment for this goal; free
//   training (lessons of no named technique) still is.
// - E7-02 rest: another manual he chooses for a goal while he still holds its own is asked about, never ignored.
// - E7-06: two goals of one kind are told apart in the HUD (technique, discipline, Rank, source, LP).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, inject, outcomeOf, lastUser } from './patch8_lib.js';
import { itemTraits } from '../../src/v4/items.js';
import { growthModel, goalLabel } from '../../src/ui/model/growth.js';
import { sameTechnique, techniqueSignature } from '../../src/skill_composer.js';
import { teachingCommitment } from '../../src/v4/growth.js';

const content = await loadProductContent();
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const words = (t) => t.replace(/\*/g, '').trim();
const act = (g, text, kind, args) => say(g, text, ACT(kind, { quote: words(text), ...args }));
const reply = (g, prose = 'Time passes.') => g.reply(prose, { expected: {}, deltas: [] });
const goal = (g, id = 'learn.1') => g.state().growth?.goals?.[id];
const clock = (g) => g.state().clock.minute;
const actions = (g) => (outcomeOf(g)?.actions || []).join(' ');
const of = (g, t) => lastUser(g).events.filter((e) => e.t === t);
const WARD_INT = { source: 'manual', fn: 'ward', tags: ['Arcane', 'Control'], aspects: null };
const WARD_WIL = { source: 'manual', fn: 'ward', tags: ['Control', 'Arcane'], aspects: null };
const GUARD = { source: 'manual', fn: 'guard', tags: ['Defense'], aspects: null };

function thing(g, id, name, teaches) {
    inject(g, [{ t: 'object.created', d: { object: { id, name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind: 'document', teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } }]);
}
const away = (g, id) => inject(g, [{ t: 'object.moved', d: { id, to: { loc: g.state().scene.at } } }]);
/** A guard here; a lesson bought from them under an offer line (its words name what it teaches). */
function teacherSold(g, id, name, what) {
    const s = g.state();
    const offer = `offer.r282.${id.split('.').pop()}`;
    inject(g, [
        { t: 'entity.created', d: { entity: { id, kind: 'npc', name, descriptors: ['guard'], status: 'alive', location: s.scene.location, at: s.scene.at, template: 'guard' } } },
        { t: 'scene.entered', d: { id, band: 'SHORT', cover: 'none' } },
        { t: 'offer.created', d: { offer: { id: offer, seller: id, at: s.scene.at, status: 'open', turn: s.turn, lines: [{ id: 'l1', what, kind: 'service', service: 'training', qty: 1, price_gold: 10 }] } } },
        { t: 'service.granted', d: { service: 'training', what, by: id, at: s.scene.at, turn: s.turn, offer, line: 'l1' } },
    ]);
}

test('E7-01: Ward by INT and Ward by WIL are two techniques for learning; the dedup signature stays one', async () => {
    const t = (tags) => ({ fn: 'ward', tags, aspects: [], rank: 'F' });
    assert.equal(techniqueSignature(t(['Arcane', 'Control'])), techniqueSignature(t(['Control', 'Arcane'])), 'dedup: unchanged');
    assert.equal(sameTechnique(t(['Arcane', 'Control'])), false);
    assert.equal(sameTechnique(t(['Arcane', 'Control']), t(['Control', 'Arcane'])), false);
    assert.equal(sameTechnique(t(['Arcane', 'Control']), t(['Arcane', 'Control'])), true);
    // in play: the bound Ward (INT) manual gone, a Control/Arcane Ward manual is no equal copy (until .282: bound, +LP)
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    thing(g, 'obj.int', 'Primer of the Inner Ward', WARD_INT);
    await act(g, '*i study the primer for two hours*', 'study', { minutes: 120, learn: 'ward', material: 'obj.int' });
    await reply(g);
    assert.deepEqual(goal(g).target.tags, ['Arcane', 'Control']);
    away(g, 'obj.int');
    thing(g, 'obj.wil', 'Primer of the Willed Ward', WARD_WIL);
    const t0 = clock(g), lp = goal(g).lp;
    await act(g, '*i study the other primer for two hours*', 'study', { minutes: 120, learn: 'learn.1', material: 'obj.wil' });
    assert.match(actions(g), /NOT LEARNING — Primer of the Willed Ward is no equal copy of Primer of the Inner Ward/, 'until .282: an equal copy');
    assert.deepEqual([clock(g), goal(g).lp, goal(g).source.object, of(g, 'growth.bound')], [t0, lp, 'obj.int', []]);
    await reply(g);
    // protection (ENT-356): an equal copy of the same leading discipline still takes its place
    thing(g, 'obj.copy', 'Copy of the Inner Ward', WARD_INT);
    await act(g, '*i study the copy for two hours*', 'study', { minutes: 120, learn: 'learn.1', material: 'obj.copy' });
    assert.deepEqual(of(g, 'growth.bound').map((e) => e.d.source.object), ['obj.copy']);
    await reply(g);
});

test('E7-03: a lesson bought of another technique (Fire Bolt) is no teaching commitment for a guard goal; free training is', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    thing(g, 'obj.primer', 'Primer of the Steady Guard', GUARD);
    await act(g, '*i study the primer for two hours*', 'study', { minutes: 120, learn: 'guard', material: 'obj.primer' });
    await reply(g);
    teacherSold(g, 'npc.holt', 'Holt', 'Fire Bolt lessons');
    const target = goal(g).target;
    assert.ok(teachingCommitment(g.state(), 'npc.holt'), 'the bought lesson is a commitment in general');
    assert.equal(teachingCommitment(g.state(), 'npc.holt', target, content), null, 'until .282: the Fire Bolt lesson served the guard');
    const t0 = clock(g);
    await act(g, '*i train the guard with Holt for an hour*', 'train', { minutes: 60, learn: 'learn.1', teacher: 'npc.holt' });
    assert.match(actions(g), /NOT LEARNING — Holt has not agreed to teach him/, 'until .282: a teacher session (+LP), later the teacher replaced the manual');
    assert.deepEqual([clock(g), of(g, 'growth.session')], [t0, []]);
    await reply(g);
    // protection: lessons of no named technique (free training) and a guard lesson are commitments for it
    teacherSold(g, 'npc.bram', 'Bram', 'lessons');
    assert.ok(teachingCommitment(g.state(), 'npc.bram', target, content));
    teacherSold(g, 'npc.wen', 'Wen', 'Steady Guard drill');
    assert.ok(teachingCommitment(g.state(), 'npc.wen', target, content));
});

test('E7-02 rest: another manual he chooses for his goal while he holds its own is asked about, no time passes; the equal copy and the own manual go on', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    thing(g, 'obj.primer', 'Primer of the Steady Guard', GUARD);
    await act(g, '*i study the primer for two hours*', 'study', { minutes: 120, learn: 'guard', material: 'obj.primer' });
    await reply(g);
    thing(g, 'obj.ward', 'Primer of the Inner Ward', WARD_INT);
    const t0 = clock(g), lp = goal(g).lp;
    await act(g, '*i study the ward primer for my guard for two hours*', 'study', { minutes: 120, learn: 'learn.1', material: 'obj.ward' });
    // the engine's question (a panel), nothing booked
    assert.match(g.chat.at(-1).mes, /CLARIFY\]\nPrimer of the Inner Ward teaches ward \(Arcane, Control\); his goal learn\.1 \(guard \(Defense\)\) is learned from Primer of the Steady Guard/, 'until .282: learned on from the Steady Guard primer, silently');
    assert.deepEqual([clock(g), goal(g).lp], [t0, lp]);
    // protection: the own manual named, or none named: goes on
    await act(g, '*i sleep until morning*', 'sleep', { until: 'morning' });
    await reply(g, 'Night passes.');
    await act(g, '*i study the primer for two hours*', 'study', { minutes: 120, learn: 'learn.1', material: 'obj.primer' });
    assert.ok(goal(g).lp > lp, actions(g));
    await reply(g);
});

test('E7-06: two ward goals are told apart in the learning pane (discipline, Rank, source, LP)', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    thing(g, 'obj.int', 'Primer of the Inner Ward', WARD_INT);
    thing(g, 'obj.wil', 'Primer of the Willed Ward', WARD_WIL);
    await act(g, '*i study the inner ward primer for two hours*', 'study', { minutes: 120, learn: 'ward', material: 'obj.int' });
    await reply(g);
    await act(g, '*i study the willed ward primer for two hours*', 'study', { minutes: 120, learn: 'ward', material: 'obj.wil' });
    await reply(g);
    const labels = growthModel(g.state(), content).learning.goals.map((x) => x.label);
    assert.equal(labels.length, 2, `two goals (until .282 one: the same signature): ${labels}`);
    assert.notEqual(labels[0], labels[1], `until .282: "ward" twice: ${labels}`);
    assert.match(labels[0], /^Ward \(Arcane, Control\) · Rang F · Primer of the Inner Ward · \d+\/\d+ LP$/);
    assert.match(labels[1], /^Ward \(Control, Arcane\) · Rang F · Primer of the Willed Ward · \d+\/\d+ LP$/);
    assert.match(goalLabel({ id: 'learn.9', target: { passive: true, stat: 'STR' }, lp: 3, need: 10 }), /3\/10 LP/);
});

test('Gegenprobe b16-rogue-sale#71: bought and read in one message (the planner names the manual {new}): the bought manual is the source; the open duration is asked, no false NOT LEARNING', async () => {
    const { loadRun, engineAt, replayRun } = await import('../../tools/replay/replay.mjs');
    const out = await replayRun(await engineAt(), loadRun('b16-rogue-sale'));
    const c = out.cases['b16-rogue-sale#71'];
    const resolved = c.events.filter((e) => e.t === 'cmd.resolved').map((e) => [e.d.seq, e.d.type, e.d.status, e.d.reason || null]);
    assert.deepEqual(resolved, [[1, 'offer.accept', 'resolved', null], [2, 'activity', 'clarify', 'how long?']], 'until .282: activity refused, "he holds no \\"the Primer of Mend\\" the engine knows"');
    // protection: a {new} name he holds no manual of (or several of) stays refused
});
