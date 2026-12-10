// .280 R1 – travel, PULSE and who travels with him (Fable code review .279 F1–F7, V4/V5; ENT-311–313, ENT-309).
// One leg decides its window: the step PULSE halted (go.halt) or the first step out on the land, from where the step
// before it ended. The halt's own report is the halt (F1); a stopped or interrupted leg stays a journey he may take up
// (F2); a local step before the leg moves nothing of the window (F3); the window's "unseen" lasts the reply (F4); a
// newcomer's place is the report's (F5); a place is what its name's head noun says (F6); who follows him and is here
// goes with him on every step, unless he goes alone (F7); the cue at a halt asks for no arrival past it (V5).
// Each case was red on eddeb001 (.279) where marked "until .279"; the rest are protection cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, inject, outcomeOf } from './patch8_lib.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { clone } from '../../src/util.js';
import { Dice } from '../../src/rng.js';
import { townExposure } from '../../src/v4/settlement.js';
import { pauseSafety, eventCue } from '../../src/v4/pulse.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs'; // ADAPTED MOCK (Arch-P3/4): awayLines, F1 protection

const content = await loadProductContent();
const ASH = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const DUSK = 'realm.duskreach', AHALL = 'loc.ashbridge.guild_hall', WARRENS = 'loc.mossback_warrens';
// Mechanikrunde T5 (ENT-424): the stop on the way lies in the open area he set out in (the town's Umland), no longer on
// the realm's road; the realm stays the stop only where no area is around the way
const DUSK_LAND = 'loc.ashbridge.umland';
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const OPEN = (kind) => ({ open: true, kind });
const rejected = (r) => r.record.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule);
const created = (r, kind = 'npc') => r.record.events.filter((e) => e.t === 'entity.created' && e.d.entity.kind === kind).map((e) => e.d.entity.id);
const active = (g) => Object.values(g.state().intents || {}).filter((i) => i.status === 'active').map((i) => i.place);
const LEADER = { type: 'person.new', ref: 'leader', name: null, role: 'bandit leader', desc: ['armed man with a notched axe'], present: true, relevant: true, threat: true, at: null, band: 'SHORT' };
// ADAPTED MOCK (Arch-P3/4): the old answers placed a newcomer met before the arrival (or reported with his own at) by
// the order of the deltas; the line contract has no chronology (§13.4.1, §13.8): a person the reply leaves behind is
// here false with away {where}. The adapter reads every present newcomer as here (with him at the end of the reply), so
// the adapted answer is the original's lines with those newcomers away at the place the original put them (and without
// their band: a position is only of one present).
const awayLines = (answer, where) => toJsonLines(answer).split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l))
    .filter((x) => !(x.type === 'position' && where[x.who]))
    .map((x) => JSON.stringify(x.type === 'person' && where[x.ref] ? { ...x, here: false, away: { where: where[x.ref] } } : x)).join('\n');
const PEDDLER = { type: 'person.new', ref: 'peddler', name: null, role: 'peddler', desc: ['peddler with a handcart'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
async function fromHall(kind) {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(OPEN(kind), () => say(g, '*I set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }));
    return g;
}

// ------------------------------------------------------------------------------------------------ F1
test('F1: the halt reported as arrive on the road is the halt: no road_halt, the group stays, no false correction (either order)', async () => {
    for (const order of ['arrive first', 'person first']) {
        const g = await fromHall('danger');
        const deltas = order === 'arrive first' ? [{ seq: 1, type: 'arrive', at: DUSK, with: null, forced_by: null }, { seq: 2, ...LEADER }] : [{ seq: 1, ...LEADER }, { seq: 2, type: 'arrive', at: DUSK, with: null, forced_by: null }];
        const r = await g.reply('On the road an armed man with a notched axe bars his way.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas });
        assert.deepEqual(rejected(r), [], `until .279: road_halt${order === 'arrive first' ? ' and scene_context' : ''} (${order})`);
        assert.deepEqual(r.record.corrections || [], [], 'until .279: "Alaric did not reach Mossback Warrens …"');
        assert.equal(g.state().scene.at, DUSK_LAND);
        assert.ok(g.state().scene.present.includes(created(r)[0]), 'the group that stopped him is with him');
        assert.equal(r.record.events.filter((e) => e.t === 'scene.moved' && e.d.at !== undefined).length, 1, 'one stop');
    }
});

// Arch-P3/4 (§13.7.3, §13.8): "is still refused, with its correction" (road_halt refusal of the arrive delta) → the arrive
// is no line any more; the PULSE halt stands (he stays at the halt with the group) and a place line of the target with
// alaric_here snaps to the halt
test('F1 protection: an arrival at the target past the halt does not move him: he stays at the halt, the target snaps to it', async () => {
    const g = await fromHall('danger');
    const r = await g.reply('On the road an armed man bars his way; later Alaric reaches the Warrens.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...LEADER }, { seq: 2, type: 'arrive', at: WARRENS, with: null, forced_by: null }] });
    assert.deepEqual(rejected(r), []);
    assert.equal(g.state().scene.at, DUSK_LAND);
    assert.equal(r.record.events.find((e) => e.t === 'pulse.outcome')?.d.stop, DUSK_LAND);
    assert.ok(g.state().scene.present.includes(created(r)[0]));
    const h = await fromHall('danger');
    const lines = toJsonLines({ expected: {}, deltas: [{ seq: 1, ...LEADER }] }) + '\n' + JSON.stringify({ type: 'place', ref: WARRENS, name: 'Mossback Warrens', known: 'here', alaric_here: true });
    const q = await h.reply('On the road an armed man bars his way; later Alaric reaches the Warrens.', lines);
    assert.equal(h.state().scene.at, DUSK_LAND);
    assert.deepEqual(q.record.events.find((e) => e.t === 'extract.applied').d.snaps.map((x) => [x.type, x.rule]), [['place.reported', 'halt']]);
});

// ------------------------------------------------------------------------------------------------ F2
test('F2: after a halt, and after a passing event with no arrival, "I continue" takes the leg up again', async () => {
    for (const kind of ['danger', 'trace']) {
        const g = await fromHall(kind);
        await g.reply('On the road something happens.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }] });
        assert.deepEqual(active(g), [WARRENS], `until .279: no goal (${kind})`);
        await withForce({ open: false }, () => say(g, '*I continue on my way*', { type: 'journey.continue', quote: 'I continue on my way' }));
        assert.equal(outcomeOf(g).resolutions[0].status, 'authorized', `until .279: NOTHING TO DEPART ON (${kind})`);
    }
});

test('F2 protection: a passing event with the arrival in the same reply leaves no goal open; another choice is his', async () => {
    const g = await fromHall('trace');
    await g.reply('Fresh tracks cross the road; he walks on and reaches the Warrens.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: WARRENS, with: null, forced_by: null }] });
    assert.deepEqual(active(g), []);
    const h = await fromHall('danger');
    await h.reply('On the road something happens.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }] });
    await withForce({ open: false }, () => say(h, '*I go back to Ashbridge*', { type: 'go', to: AHALL, quote: 'I go back to Ashbridge' }));
    assert.equal(outcomeOf(h).resolutions[0].status, 'authorized', 'the open goal binds him to nothing');
});

// ------------------------------------------------------------------------------------------------ F3
async function localThenLeg(kind, third = null) {
    const g = await campaign(content, { greeting: ASH });
    await withForce(OPEN(kind), () => say(g, '*I step into the Guild hall, then set out for the Mossback Warrens*',
        { type: 'go', to: AHALL, quote: 'I step into the Guild hall' }, { type: 'go', to: WARRENS, quote: 'set out for the Mossback Warrens' }));
    const deltas = [{ seq: 1, type: 'arrive', at: AHALL, with: null, forced_by: null }, { seq: 2, ...LEADER, threat: kind === 'danger' }, ...(third ? [third] : [])];
    const answer = { expected: { 1: { arrived: true, at: AHALL, with: null }, 2: { arrived: !!third, at: third ? WARRENS : null, with: null } }, deltas };
    // Arch-P3/4 (§13.4.1, §13.8): with the arrival (third) the man met on the road is reported away there (ADAPTED MOCK awayLines)
    const r = await g.reply('He looks into the hall, then sets out. On the road an armed man with a notched axe bars his way.', third ? awayLines(answer, { leader: DUSK }) : answer);
    return { g, r };
}
test('F3: a local step before the leg: the halt is out on the road with the bandit, not in the Guild hall', async () => {
    const { g, r } = await localThenLeg('danger');
    assert.equal(g.state().scene.at, DUSK_LAND, 'until .279: in the Guild hall');
    assert.ok(g.state().scene.present.includes(created(r)[0]));
    assert.equal(r.record.events.find((e) => e.t === 'pulse.outcome')?.d.stop, DUSK_LAND, 'until .279: no stop');
});
test('F3: a passing event after a local step happens on the way; the arrival is his', async () => {
    // Arch-P3/4 (§13.4.1, §13.8): the man met on the road placed by the order of the deltas → reported away on the road (localThenLeg, ADAPTED MOCK)
    const { g, r } = await localThenLeg('meeting', { seq: 3, type: 'arrive', at: WARRENS, with: null, forced_by: null });
    assert.equal(g.state().scene.at, WARRENS);
    assert.equal(g.state().entities[created(r)[0]].at, DUSK, 'until .279: met in the Guild hall');
});

// ------------------------------------------------------------------------------------------------ F4
const REALM = 'realm.valedorn_crown';
function turn(s, commands, input) {
    const emit = (e) => applyEvent(s, e);
    emit({ t: 'turn.begun', d: { turn: s.turn + 1, input_hash: `r280.${s.turn}`, input } });
    const ctx = resolveCommands(s, content, commands.map((c, i) => ({ seq: i + 1, ...c })), emit, { c: true, msg: 1, dice: Dice.from(s) });
    s.last.outcome = { c: true, kind: 'v4', actions: ctx.actions, extra: ctx.extra, resolutions: ctx.resolutions, auth: ctx.auth, expected_keys: ctx.expectedKeys };
    return ctx;
}
function reply(s, deltas, prose, expected = {}) {
    const r = applyWorld(s, content, { scene: 'here', expected, deltas: deltas.map((d, i) => ({ seq: i + 1, ...d })) }, { msg: s.turn * 2 + 1, prose });
    for (const e of r.events) applyEvent(s, e);
    return r;
}
async function camp() {
    const s = clone((await campaign(content)).state());
    s.places['loc.camp'] = { id: 'loc.camp', name: 'Birch clearing by the stream', kind: 'wilderness', parent: REALM, realm: REALM, tags: [], by: 'reply' };
    s.scene.at = 'loc.camp'; s.scene.present = ['pc'];
    s.clock.minute = Math.floor(s.clock.minute / 1440) * 1440 + 22 * 60;
    return s;
}
const WOLVES = { type: 'creature.new', ref: 'wolves', species: 'grey wolf', anchor: 'wolf', desc: ['lean grey wolf'], count: 2, present: true, band: 'MEDIUM', cluster: null, stronger: null, threat: true, more: true, population: 'independent', life_stage: 'adult', unseen: true };
test('F4: wolves unseen in the window that cut his sleep short, not attacking in that reply, are no longer hidden afterwards; a later attack is no ambush', async () => {
    const s = await camp();
    const t1 = await withForce(OPEN('danger'), () => turn(s, [{ type: 'activity', kind: 'sleep', what: null, minutes: 120, until: null, quote: 'I sleep' }], 'I sleep'));
    const r1 = reply(s, [WOLVES], 'A twig snaps. Alaric wakes: two grey wolves are creeping in among the birches.', { 1: { done: false, minutes: t1.auth.pulse.interrupt.after_min } });
    const ids = r1.events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id);
    assert.deepEqual(s.scene.concealed, [], 'until .279: concealed for every later turn');
    await withForce({ open: false }, () => turn(s, [{ type: 'other', what: 'shout at the wolves', quote: 'I shout at the wolves' }], 'I shout at the wolves'));
    reply(s, [{ type: 'hostile', by: ids, scope: 'all', evidence: 'rush the camp' }], 'Two grey wolves rush the camp.', {});
    assert.equal(s.encounter?.ambush, false, 'until .279: an Ambush four turns later');
});
test('F4 protection: the unseen group that attacks in the same reply is an ambush (also b278_camp U6)', async () => {
    const s = await camp();
    const t1 = await withForce(OPEN('danger'), () => turn(s, [{ type: 'activity', kind: 'sleep', what: null, minutes: 120, until: null, quote: 'I sleep' }], 'I sleep'));
    reply(s, [{ ...WOLVES, band: 'SHORT' }, { type: 'hostile', by: ['wolves'], scope: 'all', evidence: 'rush the camp' }], 'Two grey wolves creep out of the birches and rush the camp.', { 1: { done: false, minutes: t1.auth.pulse.interrupt.after_min } });
    assert.equal(s.encounter?.ambush, true);
});

// ------------------------------------------------------------------------------------------------ F5
test('F5: a newcomer is placed by the report, not by words of the way: "Halfway there …" and "he reaches for his waterskin" are on the road', async () => {
    for (const prose of ['The morning is cold and bright. Halfway there, a peddler with a handcart hails him; later he reaches the Warrens.',
        'Alaric sets out. Before the first mile is done he reaches for his waterskin. A peddler with a handcart hails him; later he reaches the Warrens.']) {
        const g = await fromHall('meeting');
        // Arch-P3/4 (§13.4.1, §13.8): the peddler met before the arrival → reported away on the road (ADAPTED MOCK awayLines)
        const r = await g.reply(prose, awayLines({ expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...PEDDLER }, { seq: 2, type: 'arrive', at: WARRENS, with: null, forced_by: null }] }, { peddler: DUSK }));
        assert.equal(g.state().entities[created(r)[0]].at, DUSK, `until .279: ${prose.startsWith('The') ? 'in the Guild hall' : 'at the Warrens'}`);
        assert.equal(g.state().scene.at, WARRENS);
    }
});
test('F5: reported at the start (a person\'s own at, until .279 not read as the start: on the road), at the target or on the way: there', async () => {
    const g = await fromHall('meeting');
    // Arch-P3/4 (§13.4.1, §13.7.2, §13.8): the clerk at the hall and the peddler on the road → reported away there (ADAPTED
    // MOCK awayLines); the trapper at the target is here
    const r = await g.reply('A clerk calls to him at the door; on the road a peddler hails him; at the Warrens a trapper waits.', awayLines({ expected: { 1: { arrived: true, at: WARRENS, with: null } },
        deltas: [{ seq: 1, ...PEDDLER, ref: 'clerk', role: 'clerk', desc: ['young clerk'], at: AHALL }, { seq: 2, ...PEDDLER }, { seq: 3, ...PEDDLER, ref: 'trapper', role: 'trapper', desc: ['trapper in a moss-green hood'], at: WARRENS }, { seq: 4, type: 'arrive', at: WARRENS, with: null, forced_by: null }] }, { clerk: AHALL, peddler: DUSK }));
    const [clerk, peddler, trapper] = created(r);
    assert.deepEqual([g.state().entities[clerk].at, g.state().entities[peddler].at, g.state().entities[trapper]?.at ?? (g.state().scene.present.includes(trapper) ? g.state().scene.at : null)], [AHALL, DUSK, WARRENS]);
});

// ------------------------------------------------------------------------------------------------ F6
test('F6: a street, square, lane or yard is open ground by its head noun, never a safe building for a word in its name', async () => {
    const base = (await campaign(content, { greeting: ASH })).state();
    const at = (name, extra = {}) => {
        const s = clone(base);
        s.places['loc.f6'] = { id: 'loc.f6', name, kind: 'site', parent: 'loc.ashbridge', realm: DUSK, tags: [], by: 'story', ...extra };
        return townExposure(s, content, 'loc.f6');
    };
    for (const name of ['Temple Square', 'Chapel Street', 'Mill Lane', 'Keep Gate', 'Stable Yard', 'the Tannery Rows', "Bishop's Square", 'Mushroom Green', "Marshall's Yard"]) assert.equal(at(name), 'open', `until .279: inside (${name})`);
    assert.equal(at('the alley behind the tavern'), null, 'until .279: inside');
    // protection: a building is a building; the story's own mark and the record's kind come first
    for (const name of ['the weapon shop on the market square', "Maren's millhouse", 'the Gilded Carp inn']) assert.equal(at(name), 'inside', name);
    assert.equal(at('Temple Square', { open: false }), 'inside');
    assert.equal(at('the tannery', { open: true }), 'open');
});
test('F6: out in the land, ruins are no roof; a farmhouse or a mill still is', async () => {
    const base = (await campaign(content)).state();
    const safety = (name) => {
        const s = clone(base);
        s.places['loc.f6w'] = { id: 'loc.f6w', name, kind: 'wilderness', parent: REALM, realm: REALM, tags: [], by: 'story' };
        s.scene.at = 'loc.f6w';
        return pauseSafety(s, content, 'loc.f6w');
    };
    assert.notEqual(safety('Old Mill ruins'), 'safe', 'until .279: safe (the word "mill")');
    assert.equal(safety('the old mill'), 'safe');
});

// ------------------------------------------------------------------------------------------------ F7
async function withBren(force, quote, extra = {}) {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    inject(g, [
        { t: 'place.created', d: { place: { id: 'loc.r280_ford', name: 'Greywater ford', kind: 'wilderness', parent: DUSK, realm: DUSK, tags: [], by: 'story' } } },
        { t: 'entity.created', d: { entity: { id: 'npc.bren', kind: 'npc', name: 'Bren', descriptors: ['porter with a pack frame'], traits: '', status: 'alive', at: AHALL, created: { turn: 1, minute: 0 }, card: {} } } },
        { t: 'scene.entered', d: { id: 'npc.bren', band: 'SHORT' } },
        { t: 'party.member', d: { who: 'npc.bren', mode: 'follow', standard: true, combat: false, watch: false, at: AHALL, previous: 0, ...extra } }]);
    await withForce(force, () => say(g, `*${quote}*`, { type: 'go', to: 'loc.r280_ford', quote }));
    return g;
}
test('F7: a following companion goes with him on a leg out of town, quiet, passing or halted, with no "with" in the report', async () => {
    for (const [force, arrived] of [[{ open: false }, true], [OPEN('trace'), false], [OPEN('danger'), false]]) {
        const g = await withBren(force, 'I set out for the Greywater ford');
        await g.reply(arrived ? 'They walk out to the ford.' : 'On the road something happens.', { expected: { 1: { arrived, at: arrived ? 'loc.r280_ford' : null, with: null } }, deltas: arrived ? [{ seq: 1, type: 'arrive', at: 'loc.r280_ford', with: null, forced_by: null }] : [{ seq: 1, type: 'time', minutes: 60 }] });
        assert.ok(g.state().scene.present.includes('npc.bren'), `until .279: left at the Guild hall (${force.open ? force.kind : 'quiet'})`);
    }
});
test('F7 protection: he goes alone, or the companion waits: the companion stays', async () => {
    const alone = await withBren({ open: false }, 'I set out alone for the Greywater ford');
    await alone.reply('He walks out to the ford alone.', { expected: { 1: { arrived: true, at: 'loc.r280_ford', with: null } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.r280_ford', with: null, forced_by: null }] });
    assert.ok(!alone.state().scene.present.includes('npc.bren'));
    const waits = await withBren({ open: false }, 'I set out for the Greywater ford', { mode: 'wait' });
    await waits.reply('He walks out to the ford.', { expected: { 1: { arrived: true, at: 'loc.r280_ford', with: null } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.r280_ford', with: null, forced_by: null }] });
    assert.ok(!waits.state().scene.present.includes('npc.bren'));
});

// ------------------------------------------------------------------------------------------------ V5
test('V5: the cue of a blocking obstacle on a leg asks for a choice, never an arrival past it; a passing cue does not repeat THE ROAD', () => {
    const halt = eventCue({ open: true, kind: 'obstacle', exposure: 'travel', halt: true, passing: false, roll: 0 });
    assert.doesNotMatch(halt, /allow ignoring a clue when the route is clear/, 'until .279');
    assert.match(halt, /without reaching the target in this reply/);
    assert.doesNotMatch(eventCue({ open: true, kind: 'trace', exposure: 'travel', halt: false, passing: true, roll: 0 }), /carry the journey on/);
    assert.match(eventCue({ open: true, kind: 'trace', exposure: 'scene', roll: 0 }), /allow ignoring a clue when the route is clear/, 'a scene keeps its cue');
});
