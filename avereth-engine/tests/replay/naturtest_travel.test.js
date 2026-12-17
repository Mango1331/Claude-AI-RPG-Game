// Mechanikrunde nach dem Naturtest, Paket 4 (Fachplan §3.5, §12.6 N7 A, N8 A, T4, T5, T6; ENT-423/424): travel. Originals of
// the natural test, reproduced without a provider from tests/replay/naturtest/ with the recorded planner and extractor answers:
//   N7 A  R-53-T1 #43, #44, #57 (KR2-14: finds nearby out on the land that never arrived), W-41 #3, W-49 #43, W-57-T1 #9,
//         K13-W #66, K13-R #77, W-57-T1 #17: a way to a place not known yet whose reply puts him at no place and halts
//         nothing arrives by default at the ordinary place the engine makes, with the flat time (N8 A: 15 local, 60 else)
//   K1-04 R-53-T1 #56: the report's halt before he set out (0 minutes) leaves him where he is, no time
//   T5    K14-M #29 (the PULSE halt booked 0), R-53-T1 #79 (it booked the whole 60 on the realm): the share of the way, in
//         the area he set out in
//   T6    M-51-T1 #19, #59: the paid passage had no way; with the plan the corrected rule asks for (offer.accept + go with
//         needs) he pays and goes, and without a valid payment he does neither
//   T4    arrivalFloor: different areas (two Umlands, an Umland and a Dungeon) are no local way (K14 booked 15)
// KR2-10 (a way out on the land from the realm road, P1-H-31017: not in the corpus) is rebuilt on a campaign.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { loadNaturtest, replayTurn, userIndex } from '../../tools/replay/naturtest.mjs';
import { arrivalFloor } from '../../src/v4/arrival.js';
import { applyEvent } from '../../src/state.js';
import { newCampaign, content, act, answer, QUIET, withForce } from '../v4/chain_lib.js';
import { GO } from '../v4/patch8_lib.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const plan = (commands) => [{ purpose: 'plan', content: JSON.stringify({ commands }) }];
const outcome = (r) => r.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome || {};
const travel = (r) => [...r.events, ...(r.replyEvents || [])].filter((e) => e.t === 'time.advanced' && e.d.why === 'travel').map((e) => e.d.minutes);
const T = content.rules.time.engine_clock;

// ------------------------------------------------------------------------------------------------ N7 A
const DEFAULT = [
    // [run, turn, the place made, minutes, the parent (a place of the area, the town, or its Umland)]
    ['R-53-T1', 43, 'east over the meadows toward the old river channel and the ferry path', T.go_min_same_settlement],
    ['R-53-T1', 44, 'the northern fork along the old channel', T.go_min_same_settlement],
    ['R-53-T1', 57, 'the west drove track', T.go_min_same_settlement],
    ['W-41', 3, "Alderwatch's gate", T.go_min_same_settlement],
    ['W-49', 43, 'the east gate', T.go_min_same_settlement],
    ['K13-W', 66, "Wilkins' coop", T.go_min_same_settlement],
    ['K13-R', 77, 'the market', T.go_min_same_settlement],
    ['W-57-T1', 17, 'the Blackgate road', T.go_min_same_settlement],
    // the reply tells his way beyond the turn's frame (180 minutes): out of the town into its Umland, a way elsewhere
    ['W-57-T1', 9, 'the second ford on the river road', T.go_min_elsewhere],
];
for (const [run, turn, name, minutes] of DEFAULT) {
    test(`N7 A ${run} #${turn}: his way to "${name}" arrives by default at the place the engine makes, ${minutes} minutes (K14: he stayed, the clock still)`, async () => {
        const r = await replayTurn(E, run, turn);
        assert.deepEqual(r.errors, []);
        const at = r.after.scene.at;
        assert.notEqual(at, r.before.scene.at, 'he is no longer where he set out');
        assert.equal(r.after.places[at].name, name);
        assert.equal(r.after.places[at].by, 'reply', 'an ordinary place, made as a reported one is');
        assert.ok(!r.before.places[at], 'made in this turn');
        assert.deepEqual(travel(r), [minutes], 'the flat time once (N8 A)');
        assert.match(outcome(r).actions.join('\n'), new RegExp(`GOES — to ${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}, a place not known yet: he arrives there unless the story shows something stop him on the way`));
    });
}

test('N7 A W-57-T1 #9: out of the town into its Umland (his way told beyond the turn\'s frame), never "here in the town"', async () => {
    const r = await replayTurn(E, 'W-57-T1', 9);
    const made = r.after.places[r.after.scene.at];
    assert.ok(r.after.places[made.parent]?.umland_of, `the Umland (${made.parent})`);
    // a walk inside the town stays a place of the town (W-49 #43: the east gate of Glassmere)
    const gate = await replayTurn(E, 'W-49', 43);
    assert.equal(gate.after.places[gate.after.scene.at].parent, 'loc.glassmere');
});

test('N7 A protections: the report\'s halt before he set out (R-53-T1 #56, K1-04: 0 minutes) leaves him where he is; the made place needs a silent report', async () => {
    const r = await replayTurn(E, 'R-53-T1', 56);
    assert.deepEqual(r.errors, []);
    assert.equal(r.after.scene.at, r.before.scene.at);
    assert.deepEqual(travel(r), []);
    assert.equal(Object.keys(r.after.places).length, Object.keys(r.before.places).length, 'no place made');
    // a reply whose report puts him at a place keeps its place (M-51-T1 #7: the place line of Reedlow Ford): one place, his
    // way's time once, no place of the engine beside it
    const told = await replayTurn(E, 'M-51-T1', 7);
    assert.deepEqual(told.errors, []);
    const made = Object.keys(told.after.places).filter((id) => !told.before.places[id]);
    assert.deepEqual(made, [told.after.scene.at]);
    assert.equal(told.after.places[told.after.scene.at].name, 'Reedlow Ford on the mill stream');
    // GPT-MECH-04 (Mechanik-Naturtest 10.12.2026): his words leave Ashbridge ("set off east along the mill stream road"), so
    // the ford lies in its Umland and his way is one elsewhere (until af18150d: a place of the town, 15 minutes)
    assert.ok(told.after.places[told.after.places[told.after.scene.at].parent]?.umland_of, 'in the Umland');
    assert.deepEqual(travel(told), [T.go_min_elsewhere]);
});

test('N7 A KR2-10 rebuilt: a way to a place not known yet out on the land from the realm road arrives by default on the land, 60 minutes', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        const inject = g.chat.findLast((m) => m.extra?.avereth?.events).extra.avereth.events;
        inject.push({ t: 'scene.moved', d: { at: 'realm.valedorn_crown', location: 'realm.valedorn_crown', place: 'Valedorn Crown', reset_present: true } });
        const minute = g.state().clock.minute;
        await act(g, 'I take the right fork toward the wooded hills.', GO({ new: 'the wooded hills' }, 'I take the right fork toward the wooded hills'));
        await answer(g, 'He walks on under the trees.');
        const s = g.state();
        assert.equal(s.places[s.scene.at].name, 'the wooded hills');
        assert.equal(s.places[s.scene.at].parent, 'realm.valedorn_crown', 'on the land he set out on');
        assert.equal(s.clock.minute - minute, T.go_min_elsewhere);
    });
});

// ------------------------------------------------------------------------------------------------ T5
test('T5 K14-M #29: PULSE\'s stop books the share of the way (30 of 60, K14: 0) and he stays in the area he set out in, labelled on his way', async () => {
    const r = await replayTurn(E, 'K14-M', 29);
    assert.deepEqual(r.errors, []);
    assert.equal(outcome(r).auth.gos[0].halt, 'road');
    assert.deepEqual(travel(r), [Math.floor(T.go_min_elsewhere / 2)]);
    assert.equal(r.after.scene.at, r.before.scene.at, 'the willow dam is itself the area');
    assert.match(r.after.scene.place, /^On the way to /);
});

test('T5 R-53-T1 #79: PULSE\'s stop books the share of the way (30, K14: the whole 60) and lies in the area he set out in (K14: the realm)', async () => {
    const r = await replayTurn(E, 'R-53-T1', 79);
    assert.deepEqual(r.errors, []);
    assert.deepEqual(travel(r), [Math.floor(T.go_min_elsewhere / 2)]);
    assert.equal(r.after.scene.at, 'loc.alderwatch.umland');
    assert.notEqual(r.after.places[r.after.scene.at].kind, 'realm');
});

// ------------------------------------------------------------------------------------------------ T6
const ACCEPT19 = (gold = 2, quote = 'pay the two gold to the ferryman') => ({ seq: 1, type: 'offer.accept', offer: 'offer.t36.4', lines: ['l1'], qty: null, party_words: null, agreed_gold: gold, price_evidence: { basis: 'total', quote }, quote: `I agree to the crossing and ${quote}` });
const ROAD19 = { seq: 2, type: 'go', to: { new: 'the Ashbridge road' }, needs: 1, quote: 'asking him to pole me up to the Ashbridge road' };

test('T6 M-51-T1 #19: the paid passage is the payment and his way (offer.accept + go with needs): he pays two gold once and is poled up to the Ashbridge road (K14: paid, stayed at the ford)', async () => {
    const original = await replayTurn(E, 'M-51-T1', 19);
    assert.deepEqual(outcome(original).resolutions.map((x) => x.type), ['trade'], 'the recorded plan had no way'); // Handel Stufe 3: offer.accept → trade
    assert.equal(original.after.scene.at, original.before.scene.at);
    const r = await replayTurn(E, 'M-51-T1', 19, { answers: plan([ACCEPT19(), ROAD19]) });
    assert.deepEqual(r.errors, []);
    assert.deepEqual(outcome(r).resolutions.map((x) => [x.type, x.status]), [['trade', 'resolved'], ['go', 'resolved']]);
    assert.equal(r.before.entities.pc.sheet.gold - r.after.entities.pc.sheet.gold, 2, 'paid once');
    assert.equal(r.after.places[r.after.scene.at].name, 'the Ashbridge road');
    assert.deepEqual(travel(r), [T.go_min_same_settlement]);
});

test('T6 M-51-T1 #59: the poled ride back across the ford is paid and taken', async () => {
    const r = await replayTurn(E, 'M-51-T1', 59, { answers: plan([
        { seq: 1, type: 'offer.accept', offer: 'offer.t116.9', lines: ['l1'], qty: null, party_words: null, agreed_gold: 2, price_evidence: { basis: 'total', quote: 'pay him two gold for the poled ride back across the ford' }, quote: "I accept the net-mender's confirmed offer and pay him two gold" },
        { seq: 2, type: 'go', to: { new: 'the far side of the ford' }, needs: 1, quote: 'for the poled ride back across the ford with Tam, the kid' }]) });
    assert.deepEqual(r.errors, []);
    assert.deepEqual(outcome(r).resolutions.map((x) => [x.type, x.status]), [['trade', 'resolved'], ['go', 'resolved']]);
    assert.equal(r.before.entities.pc.sheet.gold - r.after.entities.pc.sheet.gold, 2);
    assert.equal(r.after.places[r.after.scene.at].name, 'the far side of the ford');
});

test('T6 counter-cases: no valid payment, no way – too little coin refuses both; a price his words do not carry books nothing and asks', async () => {
    const run = loadNaturtest('M-51-T1');
    const chat = structuredClone(run.messages);
    chat[userIndex(run, 19) - 1].extra.avereth.events.push({ t: 'coin.changed', d: { id: 'pc', value: 1, delta: -27, why: 'test: a purse of one gold' } });
    const poor = await replayTurn(E, 'M-51-T1', 19, { reply: false, chat, answers: plan([ACCEPT19(), ROAD19]) });
    // Handel Stufe 3: consentOf Z1 names the reason purse (formerly "not enough coin")
    assert.deepEqual(outcome(poor).resolutions.map((x) => [x.type, x.status, x.reason]), [['trade', 'refused', 'purse'], ['go', 'refused', 'needs step 1']]);
    assert.equal(poor.after.scene.at, poor.before.scene.at);
    assert.equal(poor.after.entities.pc.sheet.gold, 1);
    const text = 'I agree to the crossing and pay the forty gold to the ferryman, asking him to pole me up to the Ashbridge road.';
    const odd = await replayTurn(E, 'M-51-T1', 19, { reply: false, text, answers: plan([ACCEPT19(40, 'pay the forty gold to the ferryman'), ROAD19]) });
    // Handel Stufe 3: no planner check of agreed_gold any more; consentOf gives the 2 gold crossing its price tag (Z6), the story
    // goes on and the way waits for the payment (formerly a planner question panel)
    assert.equal(odd.action, 'context');
    assert.deepEqual(outcome(odd).resolutions.map((x) => [x.type, x.status]), [['trade', 'pending'], ['go', 'refused']]);
    assert.equal(odd.after.scene.at, odd.before.scene.at);
    assert.equal(odd.after.entities.pc.sheet.gold, odd.before.entities.pc.sheet.gold);
});

test('T6 the planner rule: the passage he pays for and takes now is his go, with needs on the payment (Ruleset 2 only)', async () => {
    const { plannerSystem } = await import('../../src/v4/planner.js');
    const vocab = (await import('../../content/commands.json', { with: { type: 'json' } })).default;
    const rule = 'A passage he pays for and takes now (a ferry, boat, cart or ride) is his go too: to where it carries him, with needs on that offer.accept or pay.';
    assert.ok(plannerSystem(vocab, { ruleset: 2 }).includes(rule));
    assert.ok(!plannerSystem(vocab, { ruleset: 1 }).includes(rule), 'plan-c0.5 unchanged');
});

// ------------------------------------------------------------------------------------------------ T4
test('T4 arrivalFloor: local only within the same settlement, area or Dungeon; two Umlands or an Umland and a Dungeon are a way elsewhere (K14: 15)', async () => {
    const s = structuredClone((await newCampaign()).state());
    applyEvent(s, { t: 'place.created', d: { place: { id: 'loc.alderwatch.umland.mill_pond', name: 'mill pond', kind: 'site', parent: 'loc.alderwatch.umland', realm: 'realm.valedorn_crown', tags: [], by: 'reply' } } });
    assert.equal(arrivalFloor(s, content, 'loc.alderwatch.umland', 'loc.thornheart.umland'), T.go_min_elsewhere);
    assert.equal(arrivalFloor(s, content, 'loc.alderwatch.umland', 'loc.asterhall.umland'), T.go_min_elsewhere);
    assert.equal(arrivalFloor(s, content, 'loc.alderwatch.umland', 'loc.old_crown_catacombs'), T.go_min_elsewhere);
    assert.equal(arrivalFloor(s, content, 'loc.alderwatch.umland', 'loc.alderwatch.umland.mill_pond'), T.go_min_same_settlement, 'within one area');
    assert.equal(arrivalFloor(s, content, 'loc.alderwatch.guild_hall', 'loc.alderwatch'), T.go_min_same_settlement, 'within one town');
    assert.equal(arrivalFloor(s, content, 'loc.alderwatch.guild_hall', 'loc.alderwatch.umland'), T.go_min_elsewhere, 'out of the town');
});
