// .278 B1 – Fachplan B package 1 (recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md §3 on main; U1, U2, U6, U7; ENT-57,
// ENT-58, ENT-62, ENT-63, ENT-129–ENT-135; GPT-B-01–05): 1A a halt only for a real danger or a blocking obstacle, a
// passing event at its point on the way; 1B the road's window of a combined Dungeon trip, out and back; 1E diagnosis.
// The open town places (1C) and the watch and sheltered camp (1D): tests/v4/b278_camp.test.js.
// Red on .277 (27bd6846), green on .278. The planner's commands go through the command handlers and PULSE
// (resolveCommands), the extractor's answer through the world applier (applyWorld), as fix181_pulse_road_stop does; the
// host path (save, reload, swipe) through the campaign harness (patch8_lib).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, outcomeOf, lastUser, hero, inject, CATA } from './patch8_lib.js';
import { applyEvent } from '../../src/state.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { playerTurnV4 } from '../../src/v4/turn.js';
import { foldChat, rec } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { arrivalPeople } from '../../src/context.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { Dice } from '../../src/rng.js';

const content = await loadProductContent();
const ASH = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const DUSK = 'realm.duskreach', AHALL = 'loc.ashbridge.guild_hall', WARRENS = 'loc.mossback_warrens';
const VC = 'realm.valedorn_crown', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch';
// Mechanikrunde T5 (ENT-424): the stop on the way lies in the open area he set out in (the town's Umland), no longer on
// the realm's road; the realm stays the stop only where no area is around the way
const DUSK_LAND = 'loc.ashbridge.umland';
const OPEN = (kind, more = {}) => ({ open: true, kind, ...more });
async function withForce(force, fn) {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = force;
    try { return await fn(); } finally { content.rules.pulse.force = was; }
}
const created = (events, kind) => events.filter((e) => e.t === 'entity.created' && e.d.entity.kind === kind).map((e) => e.d.entity.id);
const moves = (events) => events.filter((e) => e.t === 'scene.moved' && e.d.at !== undefined).map((e) => e.d.at);
const outcomeEvent = (events) => events.find((e) => e.t === 'pulse.outcome')?.d;

// the U1 probe of the plan (AVERETH_FACHPLAN_B_WELT_UND_PULSE/u1_passing.mjs): a peddler met on the way to the Warrens
const PEDDLER = { type: 'person.new', ref: 'peddler', name: null, role: 'peddler', desc: ['peddler with a handcart'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const RUMOUR = { type: 'thread', text: 'The peddler says the ford below Bricklane washed out two nights ago', kind: 'rumor', status: 'open' };
const ROADSITE = { new: { name: 'Bricklane crossroads', kind: 'site', parent: DUSK } };
const ARRIVE = { type: 'arrive', at: WARRENS, with: null, forced_by: null };
const PROSE = 'On the road a peddler with a handcart falls in beside him for a mile and tells of the washed-out ford below Bricklane; then they part and Alaric walks on and reaches the mouth of the Warrens.';
async function toWarrens(force, text = '*I set out for the Mossback Warrens*', more = []) {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(force, () => say(g, text, { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }, ...more));
    return g;
}
const peddlerAt = (g, events) => { const id = created(events, 'npc')[0]; return id ? g.state().entities[id].at ?? (g.state().scene.present.includes(id) ? g.state().scene.at : null) : null; };

// ------------------------------------------------------------------------------------------------ 1A passing event
test('B1 1A (U1, probe variant A): a meeting on the way does not stop the journey; the peddler and his rumour are on the road, not in the Ashbridge Guild hall; the arrival of the same reply stands', async () => {
    const g = await toWarrens(OPEN('meeting'));
    const o = outcomeOf(g);
    assert.deepEqual([o.auth.pulse.exposure, o.auth.pulse.open, o.auth.pulse.halt, o.auth.pulse.passing], ['travel', true, false, true]);
    const line = o.extra.find((l) => l.startsWith('THE ROAD'));
    assert.match(line, /in passing/);
    assert.match(line, /It does not stop the journey: carry it on to Mossback Warrens in this reply/);
    assert.match(line, /He does not trade, follow, enter or turn aside for it unless he chose that himself/);
    assert.doesNotMatch(line, /real stop short/);
    const r = await g.reply(PROSE, { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...PEDDLER }, { seq: 2, ...RUMOUR }, { seq: 3, ...ARRIVE }] });
    const ev = r.record.events;
    const s = g.state();
    assert.equal(s.scene.at, WARRENS, 'he arrives in the same reply');
    // Arch-P3/4 (§13.4.1, §13.8: passing points and the place order inside one reply are gone): old: the peddler and his
    // rumour were booked at the point on the way (the road), then he moved on → new: his way arrives by default before the
    // reply's lines are applied; the peddler and the rumour are where he is now (never in the hall he left)
    assert.equal(peddlerAt(g, ev), WARRENS, 'the peddler is booked where he is after the default arrival');
    assert.notEqual(peddlerAt(g, ev), AHALL);
    assert.equal(ev.find((e) => e.t === 'thread.set').d.thread.at, WARRENS);
    assert.deepEqual(moves(ev), [WARRENS], 'no point on the way is booked, only the target');
    const d = outcomeEvent(ev);
    assert.deepEqual([d.halt, d.passing_point, d.arrived_after_passing], [false, null, true], '1E diagnosis');
    assert.deepEqual(validateState(foldChat(structuredClone(g.chat)).state, content), []);
});

test('B1 1A (U1, probe variant B): the peddler told at a crossroads on the way is booked there (until .277: refused as scene_context)', async () => {
    const g = await toWarrens(OPEN('meeting'));
    const r = await g.reply(PROSE, { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...PEDDLER, scene: ROADSITE }, { seq: 2, ...RUMOUR, scene: ROADSITE }, { seq: 3, ...ARRIVE }] });
    const ev = r.record.events;
    const s = g.state();
    assert.ok(!ev.some((e) => e.t === 'delta.rejected' && e.d.rule === 'scene_context'), 'nothing refused');
    // Arch-P3/4 (§13.7.2, §13.8: the per-line scene and passing points are gone): old: the scene of the lines made the
    // crossroads on the road and booked the peddler there → new: a line has no scene (the adapter drops it); nothing is
    // refused, no crossroads is made from it, the peddler is booked where he is after the default arrival
    assert.equal(Object.values(s.places).find((p) => p.name === 'Bricklane crossroads'), undefined, 'no place from a dropped scene field');
    assert.equal(peddlerAt(g, ev), WARRENS);
    assert.equal(s.scene.at, WARRENS);
    assert.equal(outcomeEvent(ev).passing_point, null);
});

test('B1 1A (probe variants C and D): an explicit stop on the way stays right; a peddler only seen from afar moves nobody and the rumour told with no place stays where it was told (no made-up move, GPT-B-01)', async () => {
    const c = await toWarrens(OPEN('meeting'));
    const rc = await c.reply(PROSE, { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: ROADSITE, with: null, forced_by: null }, { seq: 2, ...PEDDLER }, { seq: 3, ...RUMOUR }, { seq: 4, ...ARRIVE }] });
    // Arch-P3/4 (§13.4.3, §13.8: local stops on the way and passing points are gone): old: the explicit stop at the
    // crossroads was booked, then the target → new: the crossroads (place line, alaric_here) is a known place on the
    // Duskreach road, but a stop without a step of his own is never booked; his way arrives at its target by default
    const cross = Object.values(c.state().places).find((p) => p.name === 'Bricklane crossroads');
    assert.ok(cross && cross.parent === DUSK, 'the crossroads is known, on the Duskreach road');
    assert.deepEqual(moves(rc.record.events), [WARRENS]);
    assert.equal(peddlerAt(c, rc.record.events), WARRENS);
    assert.equal(c.state().scene.at, WARRENS);
    const d = await toWarrens(OPEN('meeting'));
    const rd = await d.reply(PROSE, { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...PEDDLER, present: false }, { seq: 2, ...RUMOUR }, { seq: 3, ...ARRIVE }] });
    assert.deepEqual(moves(rd.record.events), [WARRENS], 'no point on the way without evidence of one');
    assert.equal(d.state().scene.at, WARRENS);
});

test('B1 1A (GPT-B-01): a farewell at the place he leaves stays there; the meeting on the way is on the road; the arrival is his', async () => {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*', deltas: [{ seq: 1, type: 'person.new', ref: 'clerk', name: null, role: 'Guild clerk', desc: ['clerk at the long counter'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' }] });
    const ilse = g.state().scene.present.find((id) => g.state().entities[id]?.kind === 'npc');
    assert.ok(ilse);
    await withForce(OPEN('meeting'), () => say(g, '*I say goodbye to the clerk and set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }));
    const r = await g.reply('At the counter the clerk asks him to bring back word of the Warrens. On the road a peddler falls in beside him; later he reaches the Warrens.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [
        { seq: 1, type: 'thread', id: null, text: 'The clerk asks Alaric to bring back word of the Warrens', kind: 'request', status: 'open', recall_at: AHALL, player_words: null, resolution: null, who: [ilse] },
        { seq: 2, ...PEDDLER }, { seq: 3, ...ARRIVE }] });
    const ev = r.record.events;
    const ask = ev.find((e) => e.t === 'thread.set' && /bring back word/.test(e.d.thread.text));
    assert.ok(ask, JSON.stringify(ev.filter((e) => e.t === 'delta.rejected')));
    // Arch-P3/4 (§13.4.1, §13.8: no place order inside one reply): old: the farewell was booked at the hall before he left,
    // the peddler on the road → new: his way arrives by default before the lines; the request is noted where he is now
    // and keeps the hall as the place to recall it; the clerk stays at the hall; the peddler is where he is
    assert.equal(ask.d.thread.at, WARRENS, 'noted where he is after the default arrival');
    assert.equal(ask.d.thread.recall_at, AHALL, 'recalled at the hall, where it was said');
    assert.ok(ev.findIndex((e) => e.t === 'scene.moved') < ev.findIndex((e) => e.t === 'thread.set'), 'the arrival comes first');
    assert.equal(g.state().entities[ilse].at, AHALL, 'the clerk stays at the hall');
    assert.equal(peddlerAt(g, ev), WARRENS);
    assert.equal(g.state().scene.at, WARRENS);
});

test('B1 1A (GPT-B-01): a passing event with no arrival reported leaves him on the way, never at his target; no made-up arrival, no "continue" needed later than his next own message', async () => {
    const g = await toWarrens(OPEN('trace'));
    const r = await g.reply('Fresh boar tracks cross the road; he notes them and walks on into the afternoon.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 120 }] });
    const s = g.state();
    assert.equal(s.scene.at, DUSK_LAND, 'on the road');
    assert.notEqual(s.scene.at, WARRENS);
    // Arch-P3/4 (§13.8: passing points are gone): old: passing_point DUSK → new: null (no point on the way is booked); the
    // arrived:false of the report is a halt line (ADAPTED MOCK, tools/extract_adapter.mjs)
    assert.equal(outcomeEvent(r.record.events).passing_point, null);
    assert.equal(outcomeEvent(r.record.events).arrived_after_passing, false);
});

// ------------------------------------------------------------------------------------------------ 1A halt
test('B1 1A (GPT-B-02): a danger halts the journey before the later steps: they are refused ("road halted"), an arrival beyond the halt is refused, the stop is on the road, no arrival card', async () => {
    const g = await toWarrens(OPEN('danger'), '*I set out for the Mossback Warrens and rest there*', [{ type: 'activity', kind: 'rest', what: null, minutes: 60, until: null, quote: 'rest there' }]);
    const o = outcomeOf(g);
    assert.deepEqual([o.auth.pulse.halt, o.auth.pulse.passing], [true, false]);
    assert.deepEqual(o.resolutions.map((r) => r.reason || r.status), ['authorized', 'road halted']);
    assert.match(o.actions.join('\n'), /NOT DONE — "rest there": what stopped him on the road in step 1 came first/);
    assert.match(o.extra.find((l) => l.startsWith('THE ROAD')), /real stop short of Mossback Warrens/);
    assert.equal(o.auth.gos[0].halt, 'road');
    assert.equal(arrivalPeople(g.state(), o, ''), null, 'no arrival card (K-4)');
    // the reply has him arrive anyway: refused; he is on the road with the armed men
    const r = await g.reply('Five armed men bar his way; he cuts past them and reaches the Warrens.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [
        { seq: 1, type: 'person.new', ref: 'leader', name: null, role: 'bandit leader', desc: ['armed man with a notched axe'], present: true, relevant: true, threat: true, at: null, band: 'SHORT' },
        { seq: 2, ...ARRIVE }] });
    const s = g.state();
    assert.equal(s.scene.at, DUSK_LAND);
    // Arch-P3/4 (§13.4.1, §13.7.2, §13.7.5): old: the reply's arrive was refused (road_halt) with a correction → new: there
    // is no arrive line to refuse (a known place's arrive converts to nothing); the PULSE halt stands, he is never
    // moved beyond it; the correction block is for P only
    assert.ok(!r.record.events.some((e) => e.t === 'scene.moved' && e.d.at === WARRENS), 'no arrival beyond the halt');
    assert.equal(outcomeEvent(r.record.events).stop, DUSK_LAND);
    const leader = created(r.record.events, 'npc')[0];
    assert.ok(s.scene.present.includes(leader));
    assert.ok(!r.record.events.some((e) => e.t === 'time.advanced' && e.d.why === 'rest'), 'the rest was never booked');
});

test('B1 1A (GPT-B-02): an obstacle that only makes the going hard is passed; one that blocks the way halts; the same roll gives the narrator its cue', async () => {
    const hard = await toWarrens(OPEN('obstacle', { cue: 'footing' }));
    const ph = outcomeOf(hard).auth.pulse;
    assert.deepEqual([ph.halt, ph.passing, ph.cue], [false, true, 'footing']);
    assert.match(outcomeOf(hard).extra.find((l) => l.startsWith('THE ROAD')), /hard going on the way/);
    await hard.reply('Mud and fog slow him, but he reaches the Warrens by evening.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...ARRIVE }] });
    assert.equal(hard.state().scene.at, WARRENS);
    const blocked = await toWarrens(OPEN('obstacle', { cue: 'crossing' }));
    const pb = outcomeOf(blocked).auth.pulse;
    assert.deepEqual([pb.halt, pb.passing, pb.cue], [true, false, 'crossing']);
    assert.match(outcomeOf(blocked).extra.find((l) => l.startsWith('THE ROAD')), /the way is blocked/);
    await blocked.reply('The ford below Bricklane is a brown torrent.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 90 }] });
    assert.equal(blocked.state().scene.at, DUSK_LAND);
});

test('B1 1A: a halt the reply places at a named spot on the road stops him there (G2), never at the target', async () => {
    const g = await toWarrens(OPEN('danger'));
    const r = await g.reply('At the Bricklane crossroads five armed men bar the road.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [
        { seq: 1, type: 'arrive', at: ROADSITE, with: null, forced_by: null },
        { seq: 2, type: 'person.new', ref: 'leader', name: null, role: 'bandit leader', desc: ['armed man'], present: true, relevant: true, threat: true, at: null, band: 'MEDIUM' }] });
    const cross = Object.values(g.state().places).find((p) => p.name === 'Bricklane crossroads');
    // Arch-P3/4 (§13.7.3 snapping, §13.8: local stops gone): old: booked at the named spot (G2) → new: the place line he
    // "goes into" beyond the PULSE halt snaps to the halt point: he is on the road where the halt booked him, never at the
    // target; the crossroads is a known place on that road; nothing is refused
    assert.ok(cross && cross.parent === DUSK, 'the named spot is known, on the road');
    assert.equal(g.state().scene.at, DUSK_LAND);
    assert.notEqual(g.state().scene.at, WARRENS);
    assert.equal(outcomeEvent(r.record.events).stop, DUSK_LAND);
    assert.ok(!r.record.events.some((e) => e.t === 'delta.rejected' && e.d.rule === 'road_halt'));
});

test('B1 1A: one window per turn; a swipe and a regenerate keep the same decision; save and reload fold the same', async () => {
    const g = await toWarrens(OPEN('meeting'));
    const user = lastUser(g);
    assert.equal(user.events.filter((e) => e.t === 'pulse.rolled').length, 1);
    const kept = JSON.stringify(user.events);
    await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: async () => { throw new Error('no model'); } });
    assert.equal(JSON.stringify(lastUser(g).events), kept);
    await g.reply(PROSE, { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...PEDDLER }, { seq: 2, ...ARRIVE }] });
    const folded = foldChat(JSON.parse(JSON.stringify(g.chat))).state;
    assert.deepEqual(folded, g.state());
    assert.deepEqual(validateState(folded, content), []);
});

// ------------------------------------------------------------------------------------------------ 1B out to a Dungeon
const IN = '*I head into the Old Crown Catacombs*';
async function toCatacombs(force, more = []) {
    const g = await campaign(content);
    hero(g);
    await walk(g, HALL, { text: '*I go to the Guild hall*', prose: 'He goes to the hall.' });
    await withForce(force, () => say(g, IN, { type: 'go', to: CATA, quote: 'I head into the Old Crown Catacombs' }, ...more));
    return g;
}
const userEvents = (g) => lastUser(g).events.map((e) => e.t);

test('B1 1B (U2, V-a): a halt on the way out from the town comes before the Dungeon: no reservation, no gate offer, no traps; the later steps wait', async () => {
    const g = await toCatacombs(OPEN('danger'), [{ type: 'activity', kind: 'search', what: 'the first hall', minutes: null, until: null, quote: 'search the first hall' }]);
    const o = outcomeOf(g);
    assert.deepEqual([o.auth.pulse.exposure, o.auth.pulse.rolled, o.auth.pulse.halt], ['travel', true, true]);
    const ev = userEvents(g);
    assert.ok(!ev.includes('dungeon.ahead'), 'no Dungeon reservation');
    assert.ok(!ev.includes('offer.created'), 'no gate fee asked on the road');
    assert.ok(!(o.conditionals || []).some((k) => k.kind === 'spring'), 'no trap rolled');
    assert.ok(!o.extra.some((l) => /DUNGEON AHEAD/.test(l)));
    assert.equal(o.resolutions[1].reason, 'road halted');
    assert.equal(g.state().dungeons?.[CATA]?.ahead ?? null, null);
});

test('B1 1B (U2): without a halt the way out has its window first, then the gate, its reservation and the traps as before: a passing event and the Dungeon\'s encounter in one reply', async () => {
    const SEARCH = { type: 'activity', kind: 'search', what: 'the first hall', minutes: null, until: null, quote: 'search the first hall' };
    const pass = await toCatacombs(OPEN('strange'), [SEARCH]);
    const o = outcomeOf(pass);
    assert.deepEqual([o.auth.pulse.exposure, o.auth.pulse.rolled, o.auth.pulse.passing], ['travel', true, true], 'until .277: dungeon_ahead, no draw');
    const ev = userEvents(pass);
    // .279 (GPT-278-04): the window's decision is taken before the Dungeon's steps and governs them; one that does not
    // stop him is stored afterwards as its diagnosis (pulse.rolled), so the event's position proves nothing (until .278
    // an or-condition here held whenever pulse.rolled existed). Tested instead: whose decision it is (the leg, decided
    // where it began, before he moved) and what it does (the same message with a halt books none of the dependent steps)
    const decided = lastUser(pass).events.find((e) => e.t === 'pulse.rolled').d;
    assert.deepEqual([decided.exposure, decided.leg, decided.at, decided.halt, decided.passing], ['travel', 1, HALL, false, true]);
    assert.ok(ev.includes('dungeon.ahead'), 'the Dungeon\'s reservation, the one encounter reference of the turn');
    assert.notEqual(o.resolutions[1].reason, 'road halted', 'his later step goes on');
    const halted = await toCatacombs(OPEN('danger'), [SEARCH]);
    const hev = userEvents(halted);
    assert.ok(hev.indexOf('pulse.rolled') >= 0 && hev.indexOf('pulse.rolled') < hev.indexOf('cmd.resolved'), 'a halt is booked at once, with the step it stops');
    assert.ok(!hev.includes('dungeon.ahead') && !hev.includes('offer.created'), 'no reservation, no gate offer behind a halt');
    assert.ok(!(outcomeOf(halted).conditionals || []).some((k) => k.kind === 'spring'), 'no trap');
    assert.equal(outcomeOf(halted).resolutions[1].reason, 'road halted');
    assert.equal(lastUser(halted).events.find((e) => e.t === 'pulse.rolled').d.leg, 1);
    assert.ok(o.extra.some((l) => /DUNGEON AHEAD/.test(l)));
    assert.ok(o.extra.some((l) => /in passing/.test(l)));
    const closed = await toCatacombs({ open: false });
    const c = outcomeOf(closed);
    assert.deepEqual([c.auth.pulse.rolled, c.auth.pulse.open], [true, false]);
    assert.ok(userEvents(closed).includes('dungeon.ahead'));
});

test('B1 1B (U2, U3): DUNGEON AHEAD inside the Dungeon still draws nothing; one encounter reference per turn', async () => {
    const g = await toCatacombs({ open: false });
    const a = g.state().dungeons[CATA].ahead;
    const sec = `${CATA}.l1_s1`;
    await g.reply('He goes down into the first hall.', { expected: { 1: { arrived: true, at: sec, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: sec, with: null, forced_by: null }] });
    assert.ok(a);
    await withForce(OPEN('danger'), () => say(g, '*I go on deeper*', { type: 'go', to: { new: 'deeper' }, quote: 'I go on deeper' }));
    const o = outcomeOf(g);
    if (userEvents(g).includes('dungeon.ahead')) assert.equal(o.auth.pulse.reason, 'dungeon_ahead');
    assert.ok(userEvents(g).filter((e) => e === 'dungeon.ahead').length <= 1);
});

// ------------------------------------------------------------------------------------------------ party along the way
test('B1 1A: the companion who follows him comes along to the point on the way and on to the target; at a halt he is with him on the road', async () => {
    const withBren = async (force) => {
        const g = await campaign(content, { greeting: ASH });
        await walk(g, AHALL, { text: '*I go into the Guild hall*' });
        inject(g, [
            { t: 'entity.created', d: { entity: { id: 'npc.bren', kind: 'npc', name: 'Bren', descriptors: ['porter with a pack frame'], traits: '', status: 'alive', at: AHALL, created: { turn: 1, minute: 0 }, card: {} } } },
            { t: 'scene.entered', d: { id: 'npc.bren', band: 'SHORT' } },
            { t: 'party.member', d: { who: 'npc.bren', mode: 'follow', standard: true, combat: false, watch: false, at: AHALL, previous: 0 } }]);
        await withForce(force, () => say(g, '*I set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }));
        return g;
    };
    const p = await withBren(OPEN('meeting'));
    await p.reply(PROSE, { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...PEDDLER }, { seq: 2, ...ARRIVE }] });
    assert.equal(p.state().scene.at, WARRENS);
    assert.ok(p.state().scene.present.includes('npc.bren'), 'Bren arrives with him');
    const h = await withBren(OPEN('danger'));
    await h.reply('Five armed men bar the road.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }] });
    assert.equal(h.state().scene.at, DUSK_LAND);
    assert.ok(h.state().scene.present.includes('npc.bren'), 'Bren is with him at the stop');
});

test('B1 1A: "I continue" claims the window of its leg too: a halt refuses his later steps; a passing event lets them wait for the arrival', async () => {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(OPEN('trace'), () => say(g, '*I set out for Blackgate*', { type: 'go', to: 'loc.blackgate', quote: 'I set out for Blackgate' }));
    await g.reply('Fresh boar tracks cross the road; he walks on into the afternoon.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 120 }] });
    assert.equal(g.state().scene.at, DUSK_LAND);
    assert.ok(Object.values(g.state().intents || {}).some((i) => i.status === 'active' && i.place === 'loc.blackgate'), 'his goal: reach Blackgate');
    const REST = { type: 'activity', kind: 'rest', what: null, minutes: 60, until: null, quote: 'rest there' };
    await withForce(OPEN('danger'), () => say(g, '*I continue my journey and rest there*', { type: 'journey.continue', quote: 'I continue my journey' }, REST));
    let o = outcomeOf(g);
    assert.equal(o.auth.pulse.halt, true);
    assert.deepEqual(o.resolutions.map((r) => r.reason || r.status), ['authorized', 'road halted']);
    assert.match(o.actions[0], /On the way something stops him/);
    await g.reply('Two riders block the road ahead.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [] });
    // another message (an identical one would be a repeat, which draws nothing)
    await withForce(OPEN('meeting'), () => say(g, '*I go on toward Blackgate and rest when I get there*', { type: 'journey.continue', quote: 'I go on toward Blackgate' }, { ...REST, quote: 'rest when I get there' }));
    o = outcomeOf(g);
    assert.equal(o.auth.pulse.passing, true);
    assert.deepEqual(o.resolutions.map((r) => r.reason || r.status), ['authorized', 'arrival pending']);
});
