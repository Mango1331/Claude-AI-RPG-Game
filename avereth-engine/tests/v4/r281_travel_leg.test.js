// .281 Etappe 2 – travel: one authoritative leg to the end (GPT-Diffreview .280 GPT-280-01/02; Fable .279 V4, W7;
// ENT-311, ENT-313; Kanon §2 Ankunft/Reise "Seit .280" and "Halt oder Unterwegs-Ereignis").
// The leg of a reply is one value, derived once (src/v4/world.js leg): the step PULSE halted, else the first step out on
// the land, where it begins, its target, the extractor's "with" of that step and its window. The halt and the point of a
// passing event are booked by one function from it (bookLegPoint, W7), and only where the leg begins: a step told before
// the local step ahead of the leg was confirmed keeps the halt for the leg and moves nobody. The group at a point on the
// way, its evidence, the correction and the goal read the leg, never the message's last step. A named halt confirms only
// itself (its id, or the very reference that made it), never an arrival beyond it (GPT-280-02). Who follows him and is
// here goes with him on every step he walks, the way back, a continued journey, the walk to a Dungeon's gate and the
// leg's own arrival at a new place included, unless he goes alone (ENT-313; src/v4/commands.js stepCompany).
// "until .280" marks a case red on 502b4c76; the others are protection cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, inject, outcomeOf } from './patch8_lib.js';
import { foldChat } from '../../src/host.js';
import { playerTurnV4, replyTurnV4 } from './adapted/turn.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
import * as Validate from '../../src/validate.js';

const content = await loadProductContent();
const ASH = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const DUSK = 'realm.duskreach', VERGE = 'loc.ashbridge.verge', AHALL = 'loc.ashbridge.guild_hall', WARRENS = 'loc.mossback_warrens';
// Mechanikrunde T5 (ENT-424): the stop on the way lies in the open area he set out in (the town's Umland), no longer on
// the realm's road; the realm stays the stop only where no area is around the way
const DUSK_LAND = 'loc.ashbridge.umland';
const BG = 'loc.blackgate', BGHALL = 'loc.blackgate.guild_hall', FORD_ID = 'loc.r281_ford';
const CROOKED = { new: { kind: 'wilderness', name: 'Crooked Ford', parent: null } };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const OPEN = (kind) => ({ open: true, kind });
const QUIET = { open: false };
const rejected = (r) => r.record.events.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}#${e.d.item?.seq}`);
const moves = (r) => r.record.events.filter((e) => e.t === 'scene.moved' && e.d.at !== undefined).map((e) => e.d.at);
const onTheWay = (r) => r.record.events.filter((e) => e.t === 'scene.moved' && e.d.at === undefined).map((e) => e.d.place);
const outcome = (r) => r.record.events.find((e) => e.t === 'pulse.outcome')?.d || {};
const created = (r) => r.record.events.filter((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc').map((e) => e.d.entity.id);
const here = (g) => g.state().scene.present;
const arrive = (at, seq) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const LEADER = (at = null) => ({ type: 'person.new', ref: 'leader', name: null, role: 'bandit leader', desc: ['armed man with a notched axe'], present: true, relevant: true, threat: true, at, band: 'SHORT' });
const PEDDLER = (at = null) => ({ type: 'person.new', ref: 'peddler', name: null, role: 'peddler', desc: ['peddler with a handcart'], present: true, relevant: true, threat: false, at, band: 'SHORT' });
const BREN = (extra = {}) => [
    { t: 'entity.created', d: { entity: { id: 'npc.bren', kind: 'npc', name: 'Bren', descriptors: ['porter with a pack frame'], traits: '', status: 'alive', at: AHALL, created: { turn: 1, minute: 0 }, card: {} } } },
    { t: 'scene.entered', d: { id: 'npc.bren', band: 'SHORT' } },
    { t: 'party.member', d: { who: 'npc.bren', mode: 'follow', standard: true, combat: false, watch: false, at: AHALL, previous: 0, ...extra } }];
const FORD = { t: 'place.created', d: { place: { id: FORD_ID, name: 'Greywater ford', kind: 'wilderness', parent: DUSK, realm: DUSK, tags: [], by: 'story' } } };
/** In the Ashbridge Guild hall (Bren following when bren is given), then one message of the given steps under force. */
async function fromHall(force, steps, { bren = null, ford = false, away = false } = {}) {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    inject(g, [...(bren ? BREN(bren).filter((e) => !(away && e.t === 'scene.entered')) : []), ...(ford ? [FORD] : [])]);
    await withForce(force, () => say(g, `*${steps.map((x) => x.quote).join(', ')}*`, ...steps));
    return g;
}
const GO = (to, quote, extra = {}) => ({ type: 'go', to, quote, ...extra });
const ON_ROAD = { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }] };

// ------------------------------------------------------------------------------------------------ GPT-280-02
test('GPT-280-02: a named halt confirms only itself: the target beyond it is refused with its correction, the local step after it is not done, one stop', async () => {
    for (const [label, stopAt, ford] of [['new reference', CROOKED, false], ['known place by id', FORD_ID, true]]) {
        const g = await fromHall(OPEN('danger'), [GO(WARRENS, 'I set out for the Mossback Warrens')], { ford });
        const told = { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...LEADER(stopAt) }, arrive(WARRENS, 2), { seq: 3, ...PEDDLER() }] };
        // ADAPTED MOCK (Arch-P3/4): a person line has no place (§13.7.2): the halt's named place (the leader's `at`) is a place
        // line he is at (alaric_here), before the converted answer
        const named = typeof stopAt === 'string' ? { type: 'place', ref: stopAt, name: 'Greywater ford', known: 'here', alaric_here: true }
            : { type: 'place', ref: stopAt.new.name, name: stopAt.new.name, kind: stopAt.new.kind, known: 'here', alaric_here: true };
        const r = await g.reply('At the ford an armed man bars his way. Later Alaric reaches the Mossback Warrens, where a peddler waits.',
            [JSON.stringify(named), toJsonLines(g.wireAnswer({ scene: 'here', ...told }))].join('\n'));
        const stop = g.state().scene.at;
        // Arch-P3/4 (§13.7.3, §13.7.2, §13.8 road_halt/scene_context): the halt is the named place, the arrival beyond it and
        // the step after it refused with a correction → the named place snaps to the PULSE halt point on the road (known by
        // report); arrive is no line, so nothing beyond the halt is booked and nothing is refused; the peddler the reply
        // shows is with him at the halt
        assert.equal(stop, DUSK_LAND, label); assert.equal(g.state().scene.place, 'On the way to Mossback Warrens');
        assert.equal(outcome(r).stop, stop);
        assert.ok((r.record.events.find((e) => e.t === 'extract.applied')?.d?.snaps || []).some((x) => x.type === 'place.reported' && x.rule === 'halt'), label);
        assert.ok(Object.values(g.state().places).some((p) => p.name === (named.name) || p.id === stopAt), label);
        assert.deepEqual(rejected(r), [], label);
        assert.deepEqual(moves(r), [stop], 'the halt booked once, nothing beyond it');
        assert.deepEqual(here(g).sort(), ['npc.leader', 'npc.peddler', 'pc']);
    }
});

test('GPT-280-02 protection: the halt reported again by the same reference (its alias) or by its id stands: no refusal, no correction', async () => {
    for (const [label, stopAt, again, ford] of [['alias', CROOKED, CROOKED, false], ['id', FORD_ID, FORD_ID, true], ['road', null, DUSK, false]]) {
        const g = await fromHall(OPEN('danger'), [GO(WARRENS, 'I set out for the Mossback Warrens')], { ford });
        const r = await g.reply('At the ford an armed man bars his way; Alaric stands there, a peddler beside the road.',
            { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, ...LEADER(stopAt) }, arrive(again, 2), { seq: 3, ...PEDDLER() }] });
        assert.deepEqual(rejected(r), [], label);
        assert.deepEqual(r.record.corrections || [], [], label);
        assert.equal(moves(r).length, 1, label);
        assert.equal(here(g).length, 3, `${label}: the peddler is met at the halt`);
    }
});

// ------------------------------------------------------------------------------------------------ GPT-280-01: the start
test('GPT-280-01: a halt told before the local step ahead of the leg is confirmed waits for the leg; with that step never confirmed nobody moves', async () => {
    const message = async (deltas, arrivedHall) => {
        const g = await campaign(content, { greeting: ASH });
        await withForce(OPEN('danger'), () => say(g, '*I step into the Guild hall, then set out for the Mossback Warrens*',
            GO(AHALL, 'I step into the Guild hall'), GO(WARRENS, 'set out for the Mossback Warrens')));
        const r = await g.reply('He sets out. On the road an armed man bars his way.', { expected: { 1: { arrived: arrivedHall, at: arrivedHall ? AHALL : null, with: null }, 2: { arrived: false, at: null, with: null } }, deltas });
        return { g, r };
    };
    // the extractor tells the man before the step into the hall: the halt is not lost, it is booked once he set out
    const late = await message([{ seq: 1, ...LEADER() }, arrive(AHALL, 2)], true);
    assert.equal(late.g.state().scene.at, DUSK_LAND, 'until .280: left in the Guild hall, the halt lost');
    assert.deepEqual(moves(late.r), [AHALL, DUSK_LAND]);
    assert.equal(outcome(late.r).stop, DUSK_LAND);
    // the step into the hall never confirmed: no halt without a leg begun, no movement nobody asked for
    const never = await message([{ seq: 1, ...LEADER() }], false);
    assert.equal(never.g.state().scene.at, VERGE);
    assert.deepEqual(moves(never.r), []);
    assert.equal(outcome(never.r).stop, null);
    // protection (.280 F3): the hall first, then the man: on the road with him
    const first = await message([arrive(AHALL, 1), { seq: 2, ...LEADER() }], true);
    assert.equal(first.g.state().scene.at, DUSK_LAND);
    assert.ok(here(first.g).includes(created(first.r)[0]));
});

// ------------------------------------------------------------------------------------------------ GPT-280-01: the leg, not the last step
test('GPT-280-01: an overland leg with a further or local step after it: the window, its evidence, its name and its group are the leg\'s', async () => {
    // a passing event on the leg to Blackgate, a further GO to the Warrens after it: a step told at Blackgate is there
    const further = await fromHall(OPEN('meeting'), [GO(BG, 'I set out for Blackgate'), GO(WARRENS, 'then on to the Mossback Warrens')]);
    const atBlackgate = { expected: { 1: { arrived: true, at: BG, with: null }, 2: { arrived: false, at: null, with: null } },
        deltas: [{ seq: 1, ...PEDDLER(BG) }, { seq: 2, type: 'time', minutes: 20 }, arrive(BG, 3)] };
    // ADAPTED MOCK (Arch-P3/4): step 2's arrived:false beside step 1's arrival is a halt line of step 2 (the adapter writes a
    // halt only for an answer without any arrival)
    let r = await further.reply('At Blackgate a peddler hails him; he lingers, then walks into town.',
        [toJsonLines(further.wireAnswer({ scene: 'here', ...atBlackgate })), JSON.stringify({ type: 'halt', step: 2, reason: 'he lingers in Blackgate' })].join('\n'));
    assert.equal(outcome(r).passing_point, null, 'until .280: a point on the way (the last step\'s target was the Warrens)');
    // Arch-P3/4 (§13.4.1): step 2 unconfirmed leaves him at Blackgate (moves [BG]) → the report's halt of step 2: Blackgate
    // reached, then on the way to the Warrens
    assert.deepEqual(moves(r), [BG, 'loc.blackgate.umland']); /* Mechanikrunde T5: the halt after Blackgate lies in its Umland */ assert.deepEqual(onTheWay(r), ['On the way to Mossback Warrens']);
    // the leg's group: he set out alone, the step after it is not alone; and the road is told by the leg's name
    const alone = await fromHall(OPEN('trace'), [GO(BG, 'I set out alone for Blackgate'), GO(BGHALL, 'then into its Guild hall')], { bren: {} });
    r = await alone.reply('On the road fresh tracks cross the way; he goes on.', { expected: { 1: { arrived: false, at: null, with: null }, 2: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }] });
    assert.equal(alone.state().scene.at, DUSK_LAND);
    assert.ok(!here(alone).includes('npc.bren'), 'until .280: Bren on the way (the last step was not alone)');
    assert.deepEqual(onTheWay(r), ['On the way to Blackgate'], 'until .280: "On the way to Adventurers\' Guild hall, Blackgate"');
    // protection: he sets out with Bren and goes alone only into the hall: Bren is with him on the way
    const together = await fromHall(OPEN('trace'), [GO(BG, 'I set out for Blackgate'), GO(BGHALL, 'then alone into its Guild hall')], { bren: {} });
    await together.reply('On the road fresh tracks cross the way; they go on.', { expected: { 1: { arrived: false, at: null, with: null }, 2: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }] });
    assert.ok(here(together).includes('npc.bren'));
    // protection: a halt on the leg with a local step after it: that step is not done, nothing past the halt
    const halted = await fromHall(OPEN('danger'), [GO(BG, 'I set out for Blackgate'), GO(BGHALL, 'then go into its Guild hall')]);
    assert.deepEqual(outcomeOf(halted).resolutions.map((x) => x.status), ['authorized', 'refused']);
    r = await halted.reply('On the road an armed man bars his way. Later he enters the Guild hall of Blackgate.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, ...LEADER() }, arrive(BGHALL, 2)] });
    assert.equal(halted.state().scene.at, DUSK_LAND);
    // Arch-P3/4 (§13.7.2, §13.8 road_halt): the told arrival in the hall past the halt is refused (road_halt#2) → arrive is
    // no line: nothing past the PULSE halt is booked, so there is nothing to refuse
    assert.deepEqual(rejected(r), []); assert.deepEqual(moves(r), [DUSK_LAND]);
    assert.deepEqual(onTheWay(r), ['On the way to Blackgate']);
});

// ------------------------------------------------------------------------------------------------ ENT-313 on the leg
test('ENT-313 on the leg: alone, the follower stays at a halt or passing point even where the report\'s "with" names him; a waiting or absent one stays, a following one comes', async () => {
    for (const kind of ['danger', 'trace']) {
        const g = await fromHall(OPEN(kind), [GO(WARRENS, 'I set out alone for the Mossback Warrens')], { bren: {} });
        await g.reply('On the road something happens.', { ...ON_ROAD, expected: { 1: { arrived: false, at: null, with: ['npc.bren'] } } });
        assert.equal(g.state().scene.at, DUSK_LAND);
        assert.ok(!here(g).includes('npc.bren'), `until .280: Bren came along (${kind})`);
        // protection: alone and no halt: he arrives without Bren
        const quiet = await fromHall(QUIET, [GO(WARRENS, 'I set out alone for the Mossback Warrens')], { bren: {} });
        await quiet.reply('He walks out to the Warrens alone.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [arrive(WARRENS, 1)] });
        assert.deepEqual([quiet.state().scene.at, here(quiet).includes('npc.bren')], [WARRENS, false]);
        // protection: waiting, he stays (the report's "with" naming him is refused); following, he comes with no "with"
        const waits = await fromHall(OPEN(kind), [GO(WARRENS, 'I set out for the Mossback Warrens')], { bren: { mode: 'wait' } });
        const r = await waits.reply('On the road something happens.', { ...ON_ROAD, expected: { 1: { arrived: false, at: null, with: ['npc.bren'] } } });
        assert.ok(!here(waits).includes('npc.bren'));
        assert.ok(rejected(r).includes('party_wait#1'));
        // protection: following but not here (away at another place): not taken along, the report's "with" refused
        const absent = await fromHall(OPEN(kind), [GO(WARRENS, 'I set out for the Mossback Warrens')], { bren: {}, away: true });
        const ra = await absent.reply('On the road something happens.', { ...ON_ROAD, expected: { 1: { arrived: false, at: null, with: ['npc.bren'] } } });
        assert.deepEqual([absent.state().scene.at, here(absent).includes('npc.bren'), rejected(ra).includes('world_rule#1')], [DUSK_LAND, false, true]);
        const follows = await fromHall(OPEN(kind), [GO(WARRENS, 'I set out for the Mossback Warrens')], { bren: {} });
        await follows.reply('On the road something happens.', ON_ROAD);
        assert.ok(here(follows).includes('npc.bren'));
    }
});

// ------------------------------------------------------------------------------------------------ continue, back, gate, a new place
test('ENT-313 every step he walks: going on alone leaves the follower; the way back, the walk to a Dungeon\'s gate and the leg\'s arrival at a new place take him along', async () => {
    // continue after a passing event: alone, Bren stays on the road; not alone (protection, .280 F2) he comes
    for (const [quote, along] of [['I continue on alone', false], ['I continue on my way', true]]) {
        const g = await fromHall(OPEN('trace'), [GO(WARRENS, 'I set out for the Mossback Warrens')], { bren: {} });
        await g.reply('On the road something happens.', ON_ROAD);
        assert.ok(here(g).includes('npc.bren'));
        await withForce(QUIET, () => say(g, `*${quote}*`, { type: 'journey.continue', quote }));
        assert.equal(outcomeOf(g).resolutions[0].status, 'authorized');
        await g.reply('He walks on and reaches the Warrens.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [arrive(WARRENS, 1)] });
        assert.equal(g.state().scene.at, WARRENS);
        assert.equal(here(g).includes('npc.bren'), along, along ? quote : `until .280: Bren came along (${quote})`);
    }
    // the way back: into the hall and back out to the verge; Bren follows on both steps
    const back = await fromHall(QUIET, [GO(VERGE, 'We go out to the verge')], { bren: {} });
    await back.reply('They step out.', { expected: { 1: { arrived: true, at: VERGE, with: null } }, deltas: [arrive(VERGE, 1)] });
    await withForce(QUIET, () => say(back, '*I step into the Guild hall, then go back out to the verge*', GO(AHALL, 'I step into the Guild hall'), GO(VERGE, 'then go back out to the verge')));
    assert.equal(outcomeOf(back).auth.gos[1].back, true);
    await back.reply('He looks into the hall and goes back out.', { expected: { 1: { arrived: true, at: AHALL, with: null }, 2: { arrived: true, at: VERGE, with: null } }, deltas: [arrive(AHALL, 1), arrive(VERGE, 2)] });
    assert.equal(back.state().scene.at, VERGE);
    assert.ok(here(back).includes('npc.bren'), 'until .280: left in the Guild hall on the way back');
    // the leg's own arrival at a place its words named only (a new place): Bren comes, alone he stays
    for (const [quote, along] of [['I set out to find the old mill', true], ['I set out alone to find the old mill', false]]) {
        const g = await fromHall(QUIET, [GO({ new: 'the old mill' }, quote)], { bren: {} });
        const mill = { new: { kind: 'site', name: 'the old mill', parent: DUSK } };
        await g.reply('He walks out and finds the old mill.', { expected: { 1: { arrived: true, at: mill, with: null } }, deltas: [arrive(mill, 1)] });
        assert.equal(g.state().places[g.state().scene.at]?.name, 'the old mill');
        assert.equal(here(g).includes('npc.bren'), along, along ? `until .280: left behind (${quote})` : quote);
    }
    // the walk to a Dungeon's gate (.186 Mage on the Grotto road, fixture of .190 movement): Bren comes, alone he stays
    const mage = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch186_mage_grotto.json.gz', import.meta.url))));
    const GROTTO = 'loc.glimmerdeep_grotto';
    for (const [quote, along] of [['I walk the last quarter mile to the Grotto mouth', true], ['I walk alone the last quarter mile to the Grotto mouth', false]]) {
        const s = foldChat(structuredClone(mage.chat), 63).state;
        for (const e of BREN()) applyEvent(s, e.t === 'party.member' ? { ...e, d: { ...e.d, at: s.scene.at } } : e);
        const t = playerTurnV4(s, content, quote, { c: true, commands: [{ seq: 1, type: 'go', to: { new: 'the Grotto mouth' }, quote }] });
        const r = replyTurnV4(t.state, content, { scene: GROTTO, expected: { 1: { arrived: true, at: GROTTO, with: null } }, deltas: [{ ...arrive(GROTTO, 1), scene: GROTTO }] }, { prose: 'They walk to the mouth.' });
        assert.equal(r.state.scene.at, GROTTO);
        assert.equal(r.state.scene.present.includes('npc.bren'), along, along ? `until .280: left on the road (${quote})` : quote);
    }
});

// ------------------------------------------------------------------------------------------------ the invariant
test('Reise-Invariante (src/validate.js): one window, one leg per message: one PULSE outcome, never a halt and a passing point, one point on the way', () => {
    const scan = Validate.createLogScan();
    const point = { t: 'scene.moved', d: { place: 'On the way to Blackgate' } };
    scan.events([{ t: 'scene.moved', d: { at: DUSK } }, point, { t: 'pulse.outcome', d: { stop: DUSK } }], 'message 1');
    assert.deepEqual(scan.problems, [], 'one halt in one message');
    scan.events([point], 'message 2');
    assert.deepEqual(scan.problems, [], 'one more in the next message');
    scan.events([point, point, { t: 'pulse.outcome', d: { stop: DUSK, passing_point: DUSK } }, { t: 'pulse.outcome', d: {} }], 'message 3');
    assert.deepEqual(scan.problems, ['message 3: the window was a halt at realm.duskreach and a passing event at realm.duskreach',
        'message 3: 2 PULSE outcomes in one message', 'message 3: 2 points on the way booked in one message (one leg, one window)'], 'until .280: not checked');
});
