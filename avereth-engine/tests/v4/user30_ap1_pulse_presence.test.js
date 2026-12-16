// User30 .289 AP1 (A1; C30-07, C30-09; GPT-Gegenreview A1): PULSE, travel and presence.
// testrun_10b/user-20261213-083903-288 (main): M256 PULSE stopped him on the way from the Hollowbrook orchards (an area of
// the wilds) to the Guild hall; the stop was only a label ("On the way to …"), so the four dead boars and the orchard farmer
// stayed in the scene through the bandit fight; M262 the report halted the way "in the cart queue at Alderwatch's west gate"
// with 0 minutes: 210 minutes on the road were booked, he never moved, the gate warden joined him in the orchards.
// The final export (M199–M264) is not in the repository: the turns are rebuilt on the same campaign at M117, the same way
// (orchards → Guild hall) the user took there without a PULSE window (M118, arrived). The fixture is the chat #0–#198 of
// snapshot_03 (tests/v4/fixtures/user30_288.json.gz). Counter-probes: the recorded replies M16, M24 (PULSE stops from a
// settlement and from a place of the Umland), M118 (closed window, arrival), M120 (back to the orchards).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say } from './patch8_lib.js';
import { foldChat, rec } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user30_288.json.gz', import.meta.url)))).chat;
const HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch', UMLAND = 'loc.alderwatch.umland';
const ORCH = 'loc.alderwatch.umland.the_cider_orchards_and_wood_edge_at_hollowbrook_hamlet_half_a_day_northeast_of_alderwatch';
const BOARS = [1, 2, 3, 4].map((i) => `mon.crehollowbrook_sounder_${i}`), FARMER = 'npc.hollowbrook_orchard_woman';
const TO_HALL = "I head for Adventurers' Guild hall, Alderwatch.";
const GO_HALL = { type: 'go', to: HALL, relation: 'reach', quote: "I head for Adventurers' Guild hall, Alderwatch" };
const moves = (events) => events.filter((e) => e.t === 'scene.moved' && e.d.at !== undefined).map((e) => e.d.at);
const travel = (events) => events.filter((e) => e.t === 'time.advanced').map((e) => `${e.d.minutes} ${e.d.why}`);
const lines = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
const activeGoals = (s) => Object.values(s.intents || {}).filter((x) => x.status === 'active').map((x) => x.place || x.goal);

async function withForce(force, fn) {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = force;
    try { return await fn(); } finally { content.rules.pulse.force = was; }
}
/** the campaign as it stood before message #n, played on with the planner scripted (patch8_lib.say) */
function at(n) {
    const g = new Chat4(content, { planner: true });
    g.chat = chat.slice(0, n).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
/** M117 again: in the orchards after the boar fight (four dead boars, the farmer), off to the Guild hall */
async function setOff(force) {
    const g = at(117);
    const s = g.state();
    assert.equal(s.scene.at, ORCH);
    assert.deepEqual(s.scene.present, ['pc', FARMER, ...BOARS]);
    assert.ok(BOARS.every((id) => s.entities[id].status === 'dead'));
    await withForce(force, () => say(g, TO_HALL, GO_HALL));
    return g;
}
/** PULSE stops him on the way (M256): an open danger window on this leg */
async function stopped(prose = 'Half an hour down the orchard lane a fallen cart blocks the way; two carters argue over it.', answer = lines({ type: 'time', minutes: 30, during: 'travel', evidence: 'half an hour down the lane' })) {
    const g = await setOff({ open: true, kind: 'danger', when: 'Guild' });
    const r = await g.reply(prose, answer);
    return { g, r, events: r.record.events };
}
/** the recorded reply #n played again on the recorded player message (its commands and PULSE decision) */
async function replayed(n) {
    const g = at(n - 1);
    const user = rec(chat[n - 1]);
    const plan = user.events.find((e) => e.t === 'cmd.interpreted').d.commands;
    const p = user.events.find((e) => e.t === 'pulse.rolled')?.d;
    const force = p ? { open: p.open, ...(p.kind ? { kind: p.kind } : {}), ...(p.cue ? { cue: p.cue } : {}) } : null;
    const text = chat[n - 1].mes;
    await withForce(force, () => say(g, text, ...plan.map(({ seq, ...c }) => ({ ...c, quote: text }))));
    const r = await g.reply(chat[n].mes, toJsonLines(JSON.stringify(rec(chat[n]).extraction.raw)));
    return { g, r, events: r.record.events, recorded: foldChat(chat, n + 1).state };
}

test('C30-07 (M256): PULSE stops him on the way out of the orchards: he leaves the boar fight – the dead stay at the orchards, the farmer at her place; the point on the way is the area\'s, no new place', async () => {
    const { g, events } = await stopped();
    const s = g.state();
    assert.equal(s.scene.at, ORCH, 'the area he set out in holds his stop (no new place id)');
    assert.equal(s.scene.place, "On the way to Adventurers' Guild hall, Alderwatch");
    assert.deepEqual(moves(events), [ORCH], 'until .289: [] (a label only, no move, no reset)');
    assert.ok(events.some((e) => e.t === 'scene.moved' && e.d.at === ORCH && e.d.reset_present === true));
    assert.deepEqual(s.scene.present, ['pc'], 'until .289: the farmer and the four dead boars stayed with him');
    assert.ok(BOARS.every((id) => s.entities[id].status === 'dead'), 'the dead are not removed: they lie where he fought');
    assert.equal(s.entities[FARMER].at, ORCH, 'the farmer stays at her orchards');
    assert.deepEqual(travel(events), ['30 travel'], 'the share of the way up to the stop, once');
    assert.deepEqual(activeGoals(s), [HALL], 'the Guild hall is still his goal');
    const folded = foldChat(JSON.parse(JSON.stringify(g.chat))).state;
    assert.deepEqual(folded, s, 'save/reload: the same state');
    assert.deepEqual(validateState(folded, content), []);
});

test('C30-07: the people the stop brings stay at that point when he goes on (no presence carried from the orchards), and he arrives at the Guild hall with nobody of the road', async () => {
    const { g } = await stopped('Half an hour down the lane a carter with a broken axle waves him down.',
        lines({ type: 'time', minutes: 30, during: 'travel', evidence: 'half an hour' }, { type: 'person', ref: 'carter', id: null, name: null, role: 'carter', desc: ['carter with a broken axle'], here: true, relevant: true }));
    const carter = g.state().scene.present.find((id) => id !== 'pc');
    assert.ok(carter, 'the carter met on the way');
    await withForce({ open: false, when: 'go on' }, () => say(g, 'I go on to the guild hall.', { ...GO_HALL, quote: 'I go on to the guild hall' }));
    const r = await g.reply('He leaves the carter to his axle and walks on to Alderwatch and up to the Guild hall.', lines({ type: 'person', ref: null, id: 'npc.clerk_alderwatch', here: true }));
    const s = g.state();
    assert.equal(s.scene.at, HALL);
    assert.ok(!s.scene.present.includes(carter) && !BOARS.some((id) => s.scene.present.includes(id)) && !s.scene.present.includes(FARMER));
    assert.equal(s.entities[carter].at, ORCH, 'the carter stays where he met him');
    assert.deepEqual(travel(r.record.events), ['30 travel']); // only the unpaid half
});

test('C30-09 (M262): the report halts his way to the Guild hall "in the cart queue at Alderwatch\'s west gate" (0 minutes): he reached Alderwatch, not the hall – the town is his place, the hall still his goal, the warden is met at the town', async () => {
    const { g } = await stopped();
    await withForce({ open: false, when: 'go on' }, () => say(g, 'I go on to the guild hall.', { ...GO_HALL, quote: 'I go on to the guild hall' }));
    const r = await g.reply('The road ran on without trouble. Three and a half hours later the walls of Alderwatch rose ahead, and he joined the cart queue at the west gate, where a grey-cloaked warden with a tally board asked his business.', lines(
        { type: 'halt', step: 1, reason: "stopped in the cart queue at Alderwatch's west gate", minutes: 0 },
        { type: 'time', minutes: 210, during: 'travel', evidence: 'three and a half hours on the road' },
        { type: 'person', ref: 'warden', id: null, name: null, role: 'gate warden', desc: ['grey-cloaked warden with a tally board'], here: true, relevant: true }));
    const s = g.state();
    assert.equal(s.scene.at, TOWN, 'until .289: still the orchards ("On the way to …") with 210 minutes booked');
    assert.notEqual(s.scene.at, HALL, 'a town gate reached is not the Guild hall reached');
    assert.deepEqual(activeGoals(s), [HALL]);
    const warden = s.scene.present.find((id) => id !== 'pc');
    assert.ok(warden, 'the warden is with him');
    assert.deepEqual(s.scene.present, ['pc', warden], 'nobody of the orchards or the road');
    assert.deepEqual(travel(r.record.events), ['30 travel'], 'the way\'s time once (the engine\'s arrival time; the told span is that way\'s)');
    // and on to the hall: a walk within the town
    await withForce({ open: false, when: 'hall' }, () => say(g, 'I walk on to the guild hall.', { ...GO_HALL, quote: 'I walk on to the guild hall' }));
    const r2 = await g.reply('Past the warden and up the market street to the Guild hall.', lines({ type: 'person', ref: null, id: 'npc.clerk_alderwatch', here: true }));
    assert.equal(g.state().scene.at, HALL);
    assert.deepEqual(travel(r2.record.events), ['5 travel']); // Atlas street scale
    assert.deepEqual(activeGoals(g.state()), []);
});

test('C30-09 bounds: a halt still short of the town (on the road toward it, in sight of its gate), and a halt before he set out, are no arrival in the town', async () => {
    for (const reason of ['stopped on the road to Alderwatch by a lame horse', "stopped in sight of Alderwatch's west gate", 'stopped at a ford a mile short of the Alderwatch gate']) {
        const { g } = await stopped();
        await withForce({ open: false, when: 'go on' }, () => say(g, 'I go on to the guild hall.', { ...GO_HALL, quote: 'I go on to the guild hall' }));
        await g.reply('He walks on until something stops him.', lines({ type: 'halt', step: 1, reason, minutes: 40 }));
        const s = g.state();
        assert.equal(s.scene.at, ORCH, reason);
        assert.equal(s.scene.place, "On the way to Adventurers' Guild hall, Alderwatch", reason);
    }
    // 0 minutes from the orchards themselves: he never set out – he stays, with the farmer and where he fought
    const g = await setOff({ open: false, when: 'Guild' });
    await g.reply('Before he has gone three rows the farmer calls him back about the boars.', lines({ type: 'halt', step: 1, reason: 'the farmer calls him back before he leaves', minutes: 0 }));
    const s = g.state();
    assert.equal(s.scene.at, ORCH);
    assert.ok(s.scene.present.includes(FARMER) && BOARS.every((id) => s.scene.present.includes(id)));
});

// (a halt held by a living foe stays where it is: fix181_pulse_road_stop.test.js "held threats")
test('A1: a further halt that tells time on the road from a point on the way moves him on (whoever he met there stays)', async () => {
    const { g } = await stopped('Half an hour down the lane a carter with a broken axle waves him down.',
        lines({ type: 'time', minutes: 30, during: 'travel', evidence: 'half an hour' }, { type: 'person', ref: 'carter', id: null, name: null, role: 'carter', desc: ['carter with a broken axle'], here: true, relevant: true }));
    const carter = g.state().scene.present.find((id) => id !== 'pc');
    await withForce({ open: false, when: 'go on' }, () => say(g, 'I go on to the guild hall.', { ...GO_HALL, quote: 'I go on to the guild hall' }));
    const r = await g.reply('Forty minutes on he stops at the ford to let a flock of sheep cross.', lines({ type: 'halt', step: 1, reason: 'a flock of sheep crossing at the ford', minutes: 40 }));
    const s = g.state();
    assert.deepEqual(moves(r.record.events), [ORCH], 'a new point on the way (the same area)');
    assert.deepEqual(s.scene.present, ['pc']);
    assert.equal(s.entities[carter].at, ORCH);
});

test('A1: from a point on the way back to the place itself is a way (until .289: "NOTHING TO DO — he is already at the orchards"); the place\'s people meet him there again', async () => {
    const { g } = await stopped();
    const outbound=g.state().scene.passage;
    assert.equal(outbound.from,ORCH);
    assert.equal(outbound.paid,30);
    await withForce({ open: false, when: 'back' }, () => say(g, 'I go back to the orchards.', { type: 'go', to: ORCH, relation: 'reach', quote: 'I go back to the orchards' }));
    const out = rec(g.chat.findLast((m) => m.is_user)).events.find((e) => e.t === 'cmd.resolved').d;
    assert.equal(out.status, 'authorized');
    const r = await g.reply('He walks back up the lane to the orchard edge, where the farmer is back at her rows.', lines({ type: 'person', ref: null, id: FARMER, here: true }));
    const s = g.state();
    assert.equal(s.scene.at, ORCH);
    assert.equal(s.scene.place, s.places[ORCH].name);
    assert.ok(s.scene.present.includes(FARMER));
    assert.deepEqual(travel(r.record.events), ['30 travel'], 'retraces the paid half-hour even inside the same area');
    assert.equal(s.scene.passage,undefined);
    // standing at the place itself, the same way is nothing to do again
    await say(g, 'I go to the orchards.', { type: 'go', to: ORCH, relation: 'reach', quote: 'I go to the orchards' });
    assert.equal(rec(g.chat.findLast((m) => m.is_user)).events.find((e) => e.t === 'cmd.resolved').d.reason, 'already here');
});

test('counter-probes: the recorded replies M16 (PULSE stop out of Alderwatch), M24 (out of the charcoal-burner\'s hut), M118 (closed window: arrival at the hall) and M120 (back to the orchards) play as recorded', async () => {
    for (const n of [16, 24, 118, 120]) {
        const { g, recorded } = await replayed(n);
        const s = g.state();
        assert.equal(s.scene.at, recorded.scene.at, `M${n}`);
        assert.equal(s.scene.place, recorded.scene.place, `M${n}`);
        assert.deepEqual([...s.scene.present].sort(), [...recorded.scene.present].sort(), `M${n}`);
        assert.equal(s.clock.minute, recorded.clock.minute, `M${n}`);
    }
    // M16 and M24 stop in the Umland (from a settlement, from a place of it), as before
    assert.equal(foldChat(chat, 17).state.scene.at, UMLAND);
    assert.equal(foldChat(chat, 25).state.scene.at, UMLAND);
});
