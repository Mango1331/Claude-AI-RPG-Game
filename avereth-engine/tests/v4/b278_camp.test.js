// .278 B1 – Fachplan B package 1, parts 1C (open town places, U7, D1-A, D5-A, ENT-129/133) and 1D (the watch and the
// sheltered camp, U6, D2-A, D3-B, ENT-62/130/131, GPT-B-03). Red on .277 (27bd6846), green on .278. The planner's
// commands through the command handlers and PULSE (resolveCommands), the extractor's answer through the world applier
// (applyWorld), on copies of a fresh campaign's state (as tests/v4/pulse_c.test.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { pauseSafety, sceneFrame, shelterOf, watchersOf } from '../../src/v4/pulse.js';
import { townExposure, crowdCount, settlementLife } from '../../src/v4/settlement.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { clone } from '../../src/util.js';
import { Dice } from '../../src/rng.js';

const content = await loadProductContent();
const REALM = 'realm.valedorn_crown', TOWN = 'loc.alderwatch', HALL = 'loc.alderwatch.guild_hall', VERGE = 'loc.alderwatch.verge';
// .281 (Fable review .279 V1, ENT-309, cmd-1.10): the planner's typed fields of his camp (watch, shelter) beside his words
const ACT = (kind, minutes, quote = `I ${kind}`, fields = {}) => ({ type: 'activity', kind, what: null, minutes, until: null, quote, ...fields });
const minutes = (events) => events.filter((e) => e.t === 'time.advanced').reduce((a, e) => a + e.d.minutes, 0);
async function withForce(force, fn) {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = force;
    try { return await fn(); } finally { content.rules.pulse.force = was; }
}
async function withScore(moderate, fn) {
    const was = content.rules.checks.difficulty_scores.moderate;
    content.rules.checks.difficulty_scores.moderate = moderate;
    try { return await fn(); } finally { content.rules.checks.difficulty_scores.moderate = was; }
}
/** A turn resolved on a copy of the state, as playerTurnV4 runs it; its outcome stored for the reply. */
function turn(s0, commands, { input = 'I rest' } = {}) {
    const s = clone(s0);
    const events = [];
    const emit = (e) => { applyEvent(s, e); events.push(e); };
    emit({ t: 'turn.begun', d: { turn: s.turn + 1, input_hash: `b278.${s.turn}`, input } });
    const ctx = resolveCommands(s, content, commands.map((c, i) => ({ seq: i + 1, ...c })), emit, { c: true, msg: 1, dice: Dice.from(s) });
    s.last.outcome = { c: true, kind: 'v4', actions: ctx.actions, extra: ctx.extra, resolutions: ctx.resolutions, auth: ctx.auth, expected_keys: ctx.expectedKeys };
    return { s, ctx, events, pulse: ctx.auth.pulse, extra: ctx.extra, res: ctx.resolutions };
}
function reply(s, deltas, prose, expected = {}) {
    const r = applyWorld(s, content, { scene: 'here', expected, deltas: deltas.map((d, i) => ({ seq: i + 1, ...d })) }, { msg: s.turn * 2 + 1, prose });
    for (const e of r.events) applyEvent(s, e);
    return r;
}
const place = (s, id, name, kind, parent, more = {}) => { s.places[id] = { id, name, kind, parent, realm: s.places[parent]?.realm ?? REALM, tags: [], by: 'reply', ...more }; return id; };
async function start() { return clone((await campaign(content)).state()); }
async function wild(name = null, { wounded = true } = {}) {
    const s = await start();
    s.scene.at = name ? place(s, 'loc.camp', name, 'wilderness', REALM) : REALM;
    s.scene.present = ['pc'];
    s.clock.minute = Math.floor(s.clock.minute / 1440) * 1440 + 22 * 60;
    const sh = s.entities.pc.sheet;
    // wounded: the recovery of a rest shows; a fight needs him whole (an opening blow would end it at once)
    if (wounded) { sh.hp = 1; sh.mp = 0; sh.sta = 0; }
    return s;
}
function companion(s, id = 'npc.doran', { watch = false } = {}) {
    s.entities[id] = { id, kind: 'npc', name: 'Doran', descriptors: ['young mage'], traits: '', status: 'alive', at: s.scene.at, created: { turn: 1, minute: 0 }, card: {} };
    s.scene.present = [...new Set([...s.scene.present, id])];
    s.party ||= { members: {}, agreements: {}, claims: {} };
    s.party.members[id] = { who: id, mode: 'follow', standard: true, combat: true, watch, priority: watch ? 'watch' : null, at: s.scene.at };
    return id;
}

// ------------------------------------------------------------------------------------------------ 1C open town places
test('B1 1C (U7, D5-A): kind, tags and the story\'s own mark before words: the verge and the market square are open, the weapon shop on the market square and the Guild hall are inside, a place nothing marks is unknown', async () => {
    const s = await start();
    assert.ok(s.places[VERGE].tags.includes('open'), 'the start verge is marked open in a new campaign');
    const square = place(s, 'loc.alderwatch.market_square', 'Market square', 'site', TOWN);
    const shop = place(s, 'loc.alderwatch.weapon_shop', 'Weapon shop on the market square', 'site', TOWN);
    const lantern = place(s, 'loc.alderwatch.lantern', 'The Rusty Lantern', 'site', TOWN);
    const yard = place(s, 'loc.alderwatch.yard_b', 'Old Brennan\'s', 'site', TOWN, { open: true });
    const hut = place(s, 'loc.alderwatch.lodge_b', 'Old Tam\'s', 'site', TOWN, { open: false });
    const room = place(s, 'loc.alderwatch.lantern.room', 'Back room', 'interior', lantern);
    // a building word at the end of a compound name (replay b18-warrior#183/#189: a rest at Maren's millhouse stays safe)
    const mill = place(s, 'loc.alderwatch.marens_millhouse', 'Maren\'s millhouse', 'site', TOWN);
    const gate = place(s, 'loc.alderwatch.gatehouse', 'The north gatehouse', 'site', TOWN);
    const want = { [VERGE]: 'open', [square]: 'open', [shop]: 'inside', [HALL]: 'inside', [lantern]: null, [yard]: 'open', [hut]: 'inside', [room]: 'inside', [mill]: 'inside', [gate]: 'inside', [TOWN]: 'street' };
    for (const [id, x] of Object.entries(want)) assert.equal(townExposure(s, content, id), x, id);
    assert.equal(townExposure(s, content, REALM), null, 'outside a settlement: the wild rules');
    // the frame of the chance: an open place is the street's, a building or an unmarked place keeps the inside frame
    assert.deepEqual([VERGE, square, shop, HALL, lantern].map((id) => sceneFrame(s, content, id)), ['street', 'street', 'inside', 'inside', 'inside']);
    // the safety of a rest: only a marked building, room or granted lodging is safe; an unknown place is not
    assert.deepEqual([VERGE, square, shop, HALL, lantern, hut, room].map((id) => pauseSafety(s, content, id)), ['street', 'street', 'safe', 'safe', 'street', 'safe', 'safe']);
    // Arch-Paket 2 (§13.3.3): a granted lodging is a status at its place (the fold of service.granted)
    s.services = [{ service: 'lodging', at: lantern, minute: s.clock.minute, turn: s.turn }];
    s.lodging = { at: lantern, until: s.clock.minute + 1440, by: null };
    assert.equal(pauseSafety(s, content, lantern), 'safe', 'a lodging granted there');
});

test('B1 1C (D1-A): bystanders only where an open place is plausibly busy: the market square like the street, a quiet verge half, a deserted square nobody; a room nobody; the night nobody', async () => {
    const s = await start();
    s.clock.minute = Math.floor(s.clock.minute / 1440) * 1440 + 12 * 60;
    const square = place(s, 'loc.alderwatch.market_square', 'Market square', 'site', TOWN);
    const deserted = place(s, 'loc.alderwatch.old_square', 'Deserted square by the east wall', 'site', TOWN);
    const shop = place(s, 'loc.alderwatch.weapon_shop', 'Weapon shop on the market square', 'site', TOWN);
    const at = (id) => crowdCount({ ...s, scene: { ...s.scene, at: id } }, content);
    const street = at(TOWN);
    assert.ok(street > 0, 'by day the street has people');
    assert.equal(at(square), street);
    assert.equal(at(VERGE), Math.floor(street / 2));
    assert.equal(at(deserted), 0, 'no crowd at a deserted place');
    assert.equal(at(shop), 0);
    assert.equal(at(HALL), 0);
    s.clock.minute += 12 * 60;
    assert.equal(at(square), 0, 'night');
    // the narrator hears the quiet place as quiet, never a made-up crowd
    const life = settlementLife({ ...s, clock: { minute: s.clock.minute - 12 * 60 }, scene: { ...s.scene, at: deserted } }, content);
    assert.match(life, /This open place is quiet now/);
    // the quiet verge (half the street's people) is told as quieter than the streets, the market square as busy as they
    const lifeAt = (id) => settlementLife({ ...s, clock: { minute: s.clock.minute - 12 * 60 }, scene: { ...s.scene, at: id } }, content);
    assert.match(lifeAt(VERGE), /This open place is quieter than the streets: people pass now and then/);
    assert.doesNotMatch(lifeAt(VERGE), /as busy as the streets/);
    assert.match(lifeAt(square), /This open place is about as busy as the streets: /);
});

test('B1 1C (D5-A): the extractor\'s open mark (arrive.open) of a new site of a settlement is kept with the place and read first', async () => {
    const s = await start();
    s.scene.at = TOWN;
    const t = turn(s, [{ type: 'go', to: { new: 'Wool market' }, quote: 'I walk over to the wool market' }], { input: 'I walk over to the wool market' });
    const r = reply(t.s, [{ type: 'arrive', at: { new: { name: 'Wool market', kind: 'site', parent: TOWN } }, with: null, forced_by: null, open: true }], 'He reaches the wool market.', { 1: { arrived: true, at: null, with: null } });
    const made = r.events.find((e) => e.t === 'place.created');
    assert.ok(made, JSON.stringify(r.rejected));
    // Arch-P3/4 (§13.7.2, §13.8): the open mark was a field of the removed arrive delta; the place line has none.
    // old: arrive.open wrote place.open (true/false) and was read first → new: the new site is made and he is in it
    // (place line alaric_here after his walk in the town, §13.4.3); no mark is written, its exposure is read from its name
    assert.equal(t.s.scene.at, made.d.place.id, 'he is at the new site of the town');
    assert.ok(!r.events.some((e) => e.t === 'place.updated' && e.d.id === made.d.place.id && 'open' in (e.d.set || {})), 'no open mark any more');
    assert.equal(t.s.places[made.d.place.id].open, undefined);
    assert.equal(townExposure(t.s, content, made.d.place.id), 'open', 'the market is open by its name');
    // a building told as such: with no word for it in its name there is nothing left to read (unknown, no longer 'inside')
    const u = turn(t.s, [{ type: 'go', to: { new: 'Hennig\'s' }, quote: 'I go into Hennig\'s' }], { input: 'I go into Hennig\'s' });
    const r2 = reply(u.s, [{ type: 'arrive', at: { new: { name: 'Hennig\'s', kind: 'site', parent: TOWN } }, with: null, forced_by: null, open: false }], 'He steps into Hennig\'s.', { 1: { arrived: true, at: null, with: null } });
    const made2 = r2.events.find((e) => e.t === 'place.created');
    assert.equal(u.s.scene.at, made2.d.place.id);
    assert.equal(townExposure(u.s, content, made2.d.place.id), null);
});

test('B1 1C: a rest on the open verge can be disturbed (street), the Guild hall stays safe', async () => {
    const s = await start();
    s.scene.at = VERGE;
    s.scene.present = ['pc'];
    const t = await withForce({ open: true, kind: 'trouble' }, () => turn(s, [ACT('rest', 60)]));
    assert.equal(t.pulse.safety, 'street');
    assert.ok(t.pulse.interrupt, 'a trouble window cuts a rest on the verge short (until .277: a safe lodging)');
    s.scene.at = HALL;
    const h = await withForce({ open: true, kind: 'trouble' }, () => turn(s, [ACT('rest', 60)]));
    assert.equal(h.pulse.safety, 'safe');
    assert.equal(h.pulse.interrupt, undefined);
});

// ------------------------------------------------------------------------------------------------ 1D sheltered camp
test('B1 1D (D3-B): under a rock overhang the weather an obstacle window brings passes outside: the rest runs in full with its recovery; the ground and a danger still cut it short', async () => {
    const s = await wild('Rock overhang above the ford');
    assert.equal(pauseSafety(s, content), 'sheltered');
    const dry = await withForce({ open: true, kind: 'obstacle', cue: 'weather' }, () => turn(s, [ACT('sleep', 120)]));
    assert.deepEqual([dry.pulse.open, dry.pulse.kind, dry.pulse.cue, dry.pulse.halt], [true, 'obstacle', 'weather', false]);
    assert.equal(dry.pulse.interrupt, undefined);
    assert.equal(minutes(dry.events), 120, 'the whole rest');
    assert.ok(dry.events.some((e) => e.t === 'resource.changed' && e.d.id === 'pc' && e.d.resource === 'hp'), 'with its recovery');
    assert.ok(dry.extra.some((l) => /His shelter \(Rock overhang above the ford\) keeps it off/.test(l)), dry.extra.join('\n'));
    const ground = await withForce({ open: true, kind: 'obstacle', cue: 'ground' }, () => turn(s, [ACT('sleep', 120)]));
    assert.equal(ground.pulse.interrupt?.cue, 'ground');
    assert.ok(ground.extra.some((l) => /REST INTERRUPTED .*rising water, smoke or a slipping slope/.test(l)));
    const danger = await withForce({ open: true, kind: 'danger' }, () => turn(s, [ACT('sleep', 120)]));
    assert.ok(danger.pulse.interrupt);
    // out in the open the same weather cuts the rest short as before
    const open = await wild();
    const wet = await withForce({ open: true, kind: 'obstacle', cue: 'weather' }, () => turn(open, [ACT('sleep', 120)]));
    assert.equal(wet.pulse.safety, 'exposed');
    assert.ok(wet.pulse.interrupt);
});

// .281 (Fable review .279 V1, ENT-309): the use of his tent is the planner's typed field activity.shelter (cmd-1.10), no
// more a reading of his words; the protections of .278 stay as they were: no tent held, holding it alone, not used.
// tests/v4/r281_share_watch.test.js has the phrasings of the probe p8_words.
test('B1 1D (D3-B): a tent shelters only when it is put up or slept under (the planner\'s shelter field) and his company holds one; holding it alone, or no tent, is no shelter', async () => {
    const s = await wild();
    const tent = { id: 'obj.tent', name: 'canvas tent', kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { how: 'bought' } };
    const pitch = ACT('sleep', 120, 'I pitch my tent and sleep till dawn', { shelter: 'obj.tent' });
    assert.equal(shelterOf(s, content, s.scene.at, pitch), null, 'no tent held: the field alone shelters nothing');
    s.objects['obj.tent'] = tent;
    assert.equal(shelterOf(s, content, s.scene.at, ACT('sleep', 120, 'I sleep by the fire', { shelter: null })), null, 'holding it is no use of it');
    assert.equal(shelterOf(s, content, s.scene.at, ACT('sleep', 120, 'I sleep without my tent tonight', { shelter: null })), null, 'not used');
    // .281: his words without the field (an older answer) are no use of it
    assert.equal(shelterOf(s, content, s.scene.at, ACT('sleep', 120, 'I pitch my tent and sleep till dawn')), null, 'no field: no shelter of his');
    assert.equal(shelterOf(s, content, s.scene.at, pitch)?.object, 'obj.tent');
    const t = await withForce({ open: true, kind: 'obstacle', cue: 'weather' }, () => turn(s, [pitch]));
    assert.equal(t.pulse.safety, 'sheltered');
    assert.equal(t.pulse.interrupt, undefined, 'putting it up is part of the same rest');
    // a roof out in the land stays the safe lodging it was
    const roof = await wild('Abandoned shepherd\'s hut');
    assert.equal(pauseSafety(roof, content), 'safe');
});

// ------------------------------------------------------------------------------------------------ 1D the watch
const WOLVES = { type: 'creature.new', life:'alive', ref: 'wolves', species: 'grey wolf', anchor: 'wolf', desc: ['lean grey wolf'], count: 2, present: true, band: 'SHORT', cluster: null, stronger: null, threat: true, more: true, population: 'independent', life_stage: 'adult' };
const STALK = { ...WOLVES, unseen: true };
const ATTACK = { type: 'hostile', by: ['wolves'], scope: 'all', evidence: 'rush the camp' };
async function nightCamp({ watch = false, pcWatch = false, alone = false } = {}) {
    const s = await wild('Birch clearing by the stream', { wounded: false });
    const doran = alone ? null : companion(s, 'npc.doran', { watch });
    return { s, doran, rest: pcWatch ? ACT('wait', 120, 'I keep watch over the camp', { watch: true }) : ACT('sleep', 120) };
}

test('B1 1D (D2-A): who keeps watch: a companion whose tactic is watch, Alaric only when he chose to keep watch himself; an ordinary wait is no watch', async () => {
    const { s } = await nightCamp({ watch: true });
    assert.deepEqual(watchersOf(s, content, ACT('sleep', 120)).map((w) => w.id), ['npc.doran']);
    const plain = await nightCamp();
    assert.deepEqual(watchersOf(plain.s, content, ACT('wait', 120, 'I wait for the dawn')).map((w) => w.id), [], 'waiting alone is no watch');
    // .281 (Fable review .279 V1, ENT-130/309): his own watch is the planner's typed field activity.watch on his wait
    // (cmd-1.10); his words without it (an older answer) keep no watch, a sleep marked as a watch is still none
    assert.deepEqual(watchersOf(plain.s, content, ACT('wait', 120, 'I keep watch over the camp', { watch: true })).map((w) => w.id), ['pc']);
    assert.deepEqual(watchersOf(plain.s, content, ACT('wait', 120, 'I keep watch over the camp')).map((w) => w.id), [], 'no field: no watch of his');
    assert.deepEqual(watchersOf(plain.s, content, ACT('sleep', 120, 'I sleep while Doran keeps watch')).map((w) => w.id), [], 'his sleep is no watch of his');
    assert.deepEqual(watchersOf(plain.s, content, ACT('sleep', 120, 'I sleep while Doran keeps watch', { watch: true })).map((w) => w.id), [], 'his sleep is no watch of his, also when marked as one');
});

test('B1 1D (U6, GPT-B-03): the watch changes neither the chance nor the kind of the window; the watcher gets no rest; a danger meets the watch\'s check before the story', async () => {
    const a = await nightCamp({ watch: true });
    const b = await nightCamp({ watch: false });
    const wa = await withForce({ open: true, kind: 'danger' }, () => turn(a.s, [a.rest]));
    const wb = await withForce({ open: true, kind: 'danger' }, () => turn(b.s, [b.rest]));
    assert.equal(wa.pulse.p, wb.pulse.p, 'the same chance');
    assert.deepEqual(wa.pulse.watch, ['npc.doran']);
    const x = wa.pulse.interrupt;
    assert.deepEqual([x.watch.who, x.watch.by, typeof x.watch.seen], [['npc.doran'], 'npc.doran', 'boolean']);
    assert.ok(wa.events.some((e) => e.t === 'check.recorded' && e.d.watch === true), 'one check of the existing kind, recorded');
    assert.ok(!wa.events.some((e) => e.t === 'resource.changed' && e.d.id === 'npc.doran'), 'the watcher recovers nothing');
    assert.ok(wa.extra.some((l) => /Doran was keeping watch/.test(l)), wa.extra.join('\n'));
    assert.equal(wb.pulse.interrupt.watch, undefined);
    const closed = await withForce({ open: false }, () => turn(a.s, [a.rest]));
    assert.deepEqual([closed.pulse.open, closed.pulse.watch], [false, ['npc.doran']], 'the watch is noted with a quiet night too');
});

test('B1 1D (U6, GPT-B-03): wolves stealing up on the camp: seen in time by the watch, no Ambush; missed by the watch or with no watch at all, their attack is an Ambush; no distance is set for them', async () => {
    // Alaric's own watch (a wait he keeps as a watch), alone at the camp: the fight opens without a party
    const fight = async ({ watch, moderate }) => {
        const c = await nightCamp({ pcWatch: watch, alone: true });
        const t = await withScore(moderate, () => withForce({ open: true, kind: 'danger' }, () => turn(c.s, [c.rest])));
        const r = reply(t.s, [STALK, ATTACK], 'Two grey wolves creep out of the birches and rush the camp.', { 1: { done: false, minutes: t.pulse.interrupt.after_min } });
        assert.ok(t.s.encounter, JSON.stringify(r.rejected) + JSON.stringify(t.s.pending_combat));
        return { t, r, s: t.s };
    };
    const seen = await fight({ watch: true, moderate: 1e-9 });
    assert.deepEqual([seen.t.pulse.interrupt.watch.who, seen.t.pulse.interrupt.watch.seen], [['pc'], true]);
    assert.ok(seen.t.extra.some((l) => /Alaric was keeping watch .*sees them coming in time/.test(l)), seen.t.extra.join('\n'));
    assert.ok(seen.s.encounter, JSON.stringify(seen.r.rejected));
    assert.equal(seen.s.encounter.ambush, false, 'seen in time: no Ambush');
    assert.deepEqual(seen.r.events.find((e) => e.t === 'pulse.outcome').d.watch.ambush, false);
    const missed = await fight({ watch: true, moderate: 1e9 });
    assert.equal(missed.t.pulse.interrupt.watch.seen, false);
    assert.equal(missed.s.encounter.ambush, true, 'missed: their attack from concealment is an Ambush');
    const none = await fight({ watch: false, moderate: 6 });
    assert.equal(none.s.encounter.ambush, true, 'no watch: an Ambush');
    // the same wolves reported in plain sight: no Ambush either way; their band is the reply's
    const c = await nightCamp({ alone: true });
    const t = await withForce({ open: true, kind: 'danger' }, () => turn(c.s, [c.rest]));
    reply(t.s, [WOLVES, ATTACK], 'Two grey wolves trot out of the birches and rush the camp.', {});
    assert.equal(t.s.encounter.ambush, false);
    // they came in at the distance the reply gave them (SHORT), the watch set none
    // Arch-P3/4 (§13.4.6, §13.7.2): old: the band came with the creature's scene.entered → new: the creature line carries
    // no band; the reply's distance is its position line (scene.position), and the fight opens from it
    assert.deepEqual([...new Set(seen.r.events.filter((e) => e.t === 'scene.entered').map((e) => e.d.band))], [null]);
    assert.deepEqual([...new Set(seen.r.events.filter((e) => e.t === 'scene.position').map((e) => e.d.band))], ['SHORT'], 'the reply\'s distance, not a watch\'s minimum');
    assert.ok(seen.s.encounter.log.filter((l) => l.move).every((l) => l.move.from === 1 && l.move.to === 0 && l.band === 'ENGAGED'), 'the fight opens at that distance');
});

test('B1 1D: "unseen" counts only for the danger that cuts a pause short; on a road or in a scene it hides nobody', async () => {
    const s = await wild(null, { wounded: false });
    const t = await withForce({ open: true, kind: 'danger' }, () => turn(s, [{ type: 'other', what: 'look around', quote: 'I look around' }], { input: 'I look around' }));
    const r = reply(t.s, [STALK, ATTACK], 'Two grey wolves creep out of the dark and rush the camp.', {});
    assert.ok(t.s.encounter, JSON.stringify(r.rejected) + JSON.stringify(t.pulse));
    assert.equal(t.s.encounter.ambush, false);
});
