import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { content, playTurn, PLAN, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { onEditedV4, onSwipedV4, refreshRevisionDisplay } from '../../src/v4/runtime.js';
import { persistView } from '../../src/v4/persist_view.js';

const F = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const base = F.chat.slice(0, 23);
const culvert = 'loc.ashbridge.verge.culvert_where_the_ditch_deepens';
const verge = 'loc.ashbridge.verge';
const hall = 'loc.ashbridge.guild_hall';
const hunt = 'quest.thin_the_ditch_serpents_by_the_verge';
const go = (to) => ({ seq: 1, type: 'go', to, quote: `I walk to ${to === hall ? 'the guild hall' : 'the culvert'}` });
const search = (seq = 1, what = 'ditch serpents') => ({ seq, type: 'activity', kind: 'search', what, quote: `I search for ${what}` });
const commandText = (steps) => steps.map((step) => step.quote).join(' and ');
const arrival = (at, evidence) => ({ seq: 1, type: 'arrive', at, evidence, open: true, forced_by: null, with: null, realizes: null, step: 1 });

async function returnToHall(abandon) {
    const steps = [go(hall)];
    if (abandon) steps.push({ seq: 2, type: 'quest.abandon', quest: hunt, quote: 'I give up my ditch serpent contract at the desk' });
    const evidence = 'Alaric walked back into the guild hall';
    const t = await playTurn(base, commandText(steps), evidence + (abandon ? ' and gave up the contract.' : '.'), {
        plan: [PLAN(steps)], extract: [EXTRACT({ scene: hall, expected: { 1: { arrived: true } }, deltas: [arrival(hall, evidence)] })],
    });
    const state = foldChat(t.chat).state;
    assert.equal(state.scene.at, hall);
    assert.equal(state.quests[hunt].status, abandon ? 'abandoned' : 'active');
    return state;
}
function run(state, steps) {
    return playerTurnV4(state, content, commandText(steps), { c: true, msg: 23, commands: steps }).outcome;
}

test('a search at a later destination never cancels the independent window and matches only the target population', async () => {
    const state = foldChat(base).state;
    assert.equal(state.scene.at, culvert);
    const away = run(state, [go(hall), search(2)]);
    assert.equal(away.search_checks[0].at, hall);
    assert.equal(away.search_checks[0].roll, 6);
    assert.equal(away.auth.pulse.rolled, true);
    assert.deepEqual(away.auth.pulse.sought_at || [], []);
    const local = run(state, [search()]);
    assert.equal(local.auth.pulse.reason, 'sought');
    assert.deepEqual(local.auth.pulse.sought, [{ population: verge }]);
    for (const abandon of [false, true]) {
        const source = await returnToHall(abandon);
        const outcome = run(source, [go(culvert), search(2)]);
        assert.equal(outcome.search_checks[0].at, culvert);
        assert.equal(outcome.search_checks[0].roll, 6);
        assert.ok(outcome.auth.pulse.rolled, 'the way keeps its own window, with or without a contract');
        assert.equal(outcome.auth.pulse.sought, undefined);
        assert.ok(outcome.auth.pulse.sought_at.some((x) => x.search === 2 && x.at === culvert && x.population === verge));
        const visit = run(source, [go(culvert)]);
        assert.ok(visit.auth.pulse.rolled, 'holding the hunt leaves the way independent');
        assert.equal(visit.auth.pulse.sought, undefined);
    }
});

const original = (i) => JSON.parse(F.answers[i].content);
// The unmodified M23 is the strict prebooked hunt in variant D. The alternative below
// deliberately searches for either the live animal or its tracks and still allows both outcomes.
const free = search(1, 'ditch serpents or their tracks');
const playSearch = (report, chat = base, story = F.chat[24].mes) => playTurn(chat, free.quote, story, {
    plan: [PLAN([free])], extract: [EXTRACT(report)],
});
const result = (turn) => rec(turn.chat[turn.x]).events.find((e) => e.t === 'search.outcome')?.d;
const onlyTime = () => ({ ...original(33), deltas: original(33).deltas.filter((d) => d.type === 'time') });

test('a free find needs a playable result; an open success survives reload and can be completed using the same die', async () => {
    const empty = await playSearch(onlyTime());
    const open = result(empty);
    assert.equal(open?.kind, 'open');
    assert.equal(open.at, culvert);
    assert.deepEqual(empty.asked.extract, ['extract']);
    assert.match(rec(empty.chat[empty.x]).panel, /SEARCH RESULT OPEN/);
    const resumed = await playSearch(original(33), JSON.parse(JSON.stringify(empty.chat)));
    const after = result(resumed);
    assert.equal(after?.kind, 'contact');
    assert.ok(foldChat(resumed.chat).state.scene.present.includes(after.ref));
    const check = rec(resumed.chat[resumed.u]).events.find((e) => e.t === 'check.recorded');
    assert.equal(check.d.resumed, open.turn);
    assert.equal(check.d.roll, 6);
    assert.equal(result(await playSearch(original(33))).kind, 'contact');
    assert.equal(foldChat(empty.chat.slice(0, empty.x)).state.searches.at(-1).open, undefined, 'removing the answer removes its pending result');
});

test('a grounded sign and remote sighting can carry the next action without an attackable animal', async () => {
    const sign = original(33).deltas.find((d) => d.type === 'thread');
    const led = await playSearch({ ...onlyTime(), deltas: [onlyTime().deltas[0], { ...sign, seq: 2 }] });
    assert.equal(result(led)?.kind, 'lead');
    const creature = original(33).deltas.find((d) => d.type === 'creature.new');
    const distant = await playSearch({ ...onlyTime(), deltas: [onlyTime().deltas[0], { ...creature, present: false, across: "It lay in the shallows at the pool's edge" }] });
    const sight = result(distant);
    assert.equal(sight?.kind, 'sighting');
    assert.ok(!foldChat(distant.chat).state.scene.present.includes(sight.ref));
    const wronglyBound = await playSearch({ ...onlyTime(), expected: { 1: { minutes: 10, done: true, result_delta: 1 } } });
    assert.equal(result(wronglyBound)?.kind, 'open', 'time alone cannot establish a find even when explicitly referenced');
});

test('no extractor answer leaves only the already executed free success open, without materialising a target', async () => {
    const t = await playTurn(base, free.quote, F.chat[24].mes, { plan: [PLAN([free])], extract: [] });
    const record = rec(t.chat[t.x]);
    assert.equal(record.extraction.status, 'failed');
    assert.equal(result(t)?.kind, 'open');
    assert.equal(foldChat(t.chat).state.searches.at(-1).open.roll, 6);
    assert.equal(record.events.some((e) => e.t === 'entity.created'), false);
});


test('the original one-object hunt has its prebooked result even when extraction fails', async () => {
    const t = await playTurn(base, F.chat[23].mes, F.chat[24].mes, { plan: [F.answers[31]], extract: [] });
    const check = rec(t.chat[t.u]).events.find(e => e.t === 'check.recorded' && e.d.search).d;
    assert.ok(check.contact && check.found === check.contact);
    assert.ok(foldChat(t.chat).state.scene.present.includes(check.contact));
    assert.equal(result(t), undefined);
});

const scout = (seq, name) => ({ seq, type: 'person.new', ref: name.toLowerCase(), name, role: 'scout', desc: ['a scout in grey'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' });
const scouts = [scout(1, 'Ansel'), scout(2, 'Merrin')];
const meeting = 'Two scouts stand at the edge of the pool. The first says, "I am Ansel." The second says, "I am Merrin."';
const lookup = (chat, what, story, deltas, link = {}) => {
    const step = search(1, what);
    return playTurn(chat, step.quote, story, { plan: [PLAN([step])], extract: [EXTRACT({ expected: { 1: { minutes: 0, done: true, ...link } }, deltas })] });
};

test('a search for scouts can find both; an explicit receipt for one can identify just that one', async () => {
    const group = await lookup(base, 'scouts', meeting, scouts);
    assert.deepEqual(result(group), { seq: 1, turn: 12, at: culvert, focus: ['scouts'], kind: 'contact', refs: ['npc.ansel', 'npc.merrin'] });
    assert.deepEqual(foldChat(group.chat).state.searches.at(-1).result, { kind: 'contact', refs: ['npc.ansel', 'npc.merrin'] });
    const one = await lookup(base, 'scouts', meeting, scouts, { result_delta: 2 });
    assert.equal(result(one)?.ref, 'npc.merrin');
});

test('an accepted encounter with a different scout cannot answer a search for a known individual', async () => {
    const group = await playTurn(base, 'I say hello to the scouts.', meeting,
        { plan: [PLAN([])], extract: [EXTRACT({ expected: {}, deltas: scouts })] });
    assert.ok(foldChat(group.chat).state.scene.present.includes('npc.ansel'));
    const wrong = await lookup(group.chat, 'Ansel', 'Merrin looks up and greets Alaric.',
        [{ seq: 1, type: 'aware', who: 'npc.merrin', level: 'aware', evidence: 'Merrin looks up and greets Alaric.' }], { result_delta: 1 });
    assert.ok(rec(wrong.chat[wrong.x]).events.some(e => e.t === 'scene.awareness' && e.d.id === 'npc.merrin'));
    assert.equal(result(wrong)?.kind, 'open');
});

test('a scout met and seen leaving is a historical sighting; the next scene cannot act on her as present', async () => {
    const story = 'Merrin, the scout, stands by the trail and raises her hand. She says her name is Merrin. Merrin leaves for home.';
    const t = await lookup(base, 'Merrin', story, [scout(1, 'Merrin'), { seq: 2, type: 'leave', who: 'npc.merrin', evidence: 'Merrin leaves for home.' }]);
    assert.ok(rec(t.chat[t.x]).events.some(e => e.t === 'scene.left' && e.d.id === 'npc.merrin'));
    assert.ok(!foldChat(t.chat).state.scene.present.includes('npc.merrin'));
    assert.equal(result(t)?.kind, 'sighting');
    assert.equal(result(t)?.ref, 'npc.merrin');
});

test('an open success belongs to its next explicit continuation; another intervening decision does not carry its die forward', async () => {
    const first = await playSearch(onlyTime());
    assert.equal(result(first)?.kind, 'open');
    const other = await lookup(first.chat, 'a bronze button', 'Alaric searches the bank again.', []);
    const resumed = await playSearch(onlyTime(), other.chat);
    const check = rec(resumed.chat[resumed.u]).events.find(e => e.t === 'check.recorded' && e.d.search);
    assert.ok(check);
    assert.equal(check.d.resumed, undefined);
});

const searchCheck = t => rec(t.chat[t.u]).events.find(e => e.t === 'check.recorded' && e.d.search);
const playerOutcome = t => rec(t.chat[t.u]).events.find(e => e.t === 'outcome.recorded').d.outcome;
const blank = (chat, what = 'scouts') => lookup(chat, what, 'Alaric searches along the bank.', []);
const disk = chat => JSON.parse(JSON.stringify(persistView(chat)));
const roundTrip = [
    { ...go(verge), quote: 'I walk to the verge' },
    { ...go(culvert), seq: 2, quote: 'I return to the culvert' },
];
const routeReport = { expected: { 1: { arrived: true, at: verge }, 2: { arrived: true, at: culvert } }, deltas: [
    { ...arrival(verge, 'Alaric arrived at the verge'), seq: 1, step: 1 },
    { ...arrival(culvert, 'Alaric walked back to the culvert'), seq: 2, step: 2 },
] };
const routeProse = 'Alaric arrived at the verge. Alaric walked back to the culvert.';

test('CX03 a static search carries its success once, including a failed second extraction; later repeats cost no time and roll no dice', async () => {
    const first = await blank(base);
    assert.equal(result(first).kind, 'open');
    for (const failed of [false, true]) {
        const second = failed ? await playTurn(disk(first.chat), search(1, 'scouts').quote, 'Alaric looks again.',
            { plan: [PLAN([search(1, 'scouts')])], extract: [] }) : await blank(disk(first.chat));
        if (failed) assert.equal(rec(second.chat[second.x]).extraction.status, 'failed');
        assert.equal(searchCheck(second).d.resumed, result(first).turn);
        assert.equal(searchCheck(second).d.roll, searchCheck(first).d.roll);
        assert.equal(result(second).kind, 'unconfirmed');
        const end = foldChat(disk(second.chat)).state;
        assert.deepEqual(end.searches.at(-1).result, { kind: 'unconfirmed' });
        let chat = second.chat;
        for (let n = 0; n < 3; n++) {
            const retry = await blank(chat);
            assert.equal(searchCheck(retry), undefined);
            assert.match(playerOutcome(retry).actions[0], /no concrete find/i);
            chat = retry.chat;
        }
        const after = foldChat(disk(chat)).state;
        assert.equal(after.clock.minute, end.clock.minute);
        assert.equal(after.rng.n, end.rng.n);
        const changed = await blank(chat, 'boot prints by the water');
        assert.equal(searchCheck(changed).d.resumed, undefined);
        assert.ok(foldChat(changed.chat).state.rng.n > end.rng.n);
    }
});

test('CX03 an open static search does not bypass the ordinary same-place rule after a real round trip or earlier steps this turn', async () => {
    const first = await blank(base);
    const trip = await playTurn(first.chat, commandText(roundTrip), routeProse, { plan: [PLAN(roundTrip)], extract: [EXTRACT(routeReport)] });
    assert.deepEqual(rec(trip.chat[trip.x]).events.filter(e => e.t === 'scene.moved').map(e => e.d.at), [verge, culvert]);
    const next = await blank(disk(trip.chat));
    assert.equal(searchCheck(next), undefined);
    const steps = [...roundTrip, search(3, 'scouts')];
    const sameTurn = await playTurn(first.chat, commandText(steps), routeProse, { plan: [PLAN(steps)], extract: [EXTRACT(routeReport)] });
    assert.deepEqual(rec(sameTurn.chat[sameTurn.x]).events.filter(e => e.t === 'scene.moved').map(e => e.d.at), [verge, culvert]);
    assert.equal(searchCheck(sameTurn), undefined);
    assert.equal(playerOutcome(sameTurn).resolutions.at(-1).reason, 'searched already');
    const changed = await blank(disk(trip.chat), 'boot prints');
    assert.equal(searchCheck(changed).d.resumed, undefined);
});

test('CX03 a different intervening focus gives no free reroll of the old static focus', async () => {
    const first = await blank(base);
    const changed = await blank(first.chat, 'boot prints');
    assert.equal(searchCheck(changed).d.resumed, undefined);
    const repeated = await blank(disk(changed.chat));
    assert.equal(searchCheck(repeated), undefined);
    assert.equal(foldChat(repeated.chat).state.rng.n, foldChat(changed.chat).state.rng.n);
});

test('CX03 a living quarry can be hunted again at normal time and RNG cost after its open result has been continued', async () => {
    const first = await blank(base, free.what);
    const second = await blank(disk(first.chat), free.what);
    assert.equal(searchCheck(second).d.resumed, result(first).turn);
    const next = await blank(disk(second.chat), free.what);
    assert.equal(searchCheck(next).d.resumed, undefined);
    assert.ok(searchCheck(next).rng_to != null);
    const clocks = [base, first.chat, second.chat, next.chat].map(chat => foldChat(chat).state.clock.minute);
    assert.ok(clocks.slice(1).every((minute, i) => minute >= clocks[i] + 15));
});

test('CX03 a later action in the very turn that first searched leaves no immediately reusable die', async () => {
    const steps = [search(1, 'scouts'), { seq: 2, type: 'activity', kind: 'wait', minutes: 15, quote: 'I wait fifteen minutes' }];
    const first = await playTurn(base, commandText(steps), 'Alaric searched and then waited a quarter hour.',
        { plan: [PLAN(steps)], extract: [EXTRACT({ expected: { 1: { done: true }, 2: { done: true } }, deltas: [] })] });
    assert.ok(searchCheck(first).d.success);
    assert.ok(playerOutcome(first).resolutions.some(r => r.seq === 2 && r.status !== 'refused'));
    const next = await blank(disk(first.chat));
    assert.equal(searchCheck(next), undefined);
});

test('CX03 two failed extractions during an actual hunt still allow another timed fresh hunt', async () => {
    const fail = chat => playTurn(chat, free.quote, F.chat[24].mes, { plan: [PLAN([free])], extract: [] });
    const first = await fail(base);
    const second = await fail(disk(first.chat));
    assert.equal(result(first).kind, 'open');
    assert.equal(result(second).kind, 'unconfirmed');
    const next = await blank(disk(second.chat), free.what);
    assert.ok(searchCheck(next), 'a new hunt is still available');
    assert.equal(searchCheck(next).d.resumed, undefined);
    const clocks = [base, first.chat, second.chat, next.chat].map(chat => foldChat(chat).state.clock.minute);
    assert.ok(clocks.slice(1).every((minute, i) => minute >= clocks[i] + 15), clocks.join(', '));
    assert.ok(searchCheck(next).rng_to != null);
});

test('CX03 editing the original player search or switching its narrator swipe drops its open result and successors; restoration recovers the exact fold', async () => {
    const first = await blank(base);
    const continued = await lookup(disk(first.chat), 'scouts', meeting, scouts);
    const original = foldChat(continued.chat).state;
    assert.equal(original.searches.at(-1).result.kind, 'contact');
    for (const id of [first.u, first.x]) {
        let chat = disk(continued.chat);
        const m = chat[id];
        const text = m.mes;
        if (id === first.x) {
            m.swipes = [text, 'Alaric waits quietly.'];
            m.swipe_info = [{ extra: structuredClone(m.extra) }, { extra: structuredClone(m.extra) }];
            m.swipe_id = 0;
        }
        refreshRevisionDisplay(chat);
        const extra = structuredClone(m.extra);
        m.mes = 'Alaric waits quietly.';
        if (id === first.x) { m.swipe_id = 1; onSwipedV4(chat, id); }
        else onEditedV4(chat, id, content);
        assert.ok(chat[continued.u].avereth_inactive);
        const state = foldChat(disk(chat)).state;
        assert.ok(!state.searches?.some(s => s.open || s.result?.refs?.includes('npc.ansel')));
        assert.ok(!state.entities['npc.ansel']);
        chat = disk(chat);
        refreshRevisionDisplay(chat);
        chat[id].mes = text;
        if (id === first.x) { Object.assign(chat[id], { swipe_id: 0, extra }); onSwipedV4(chat, id); }
        else onEditedV4(chat, id, content);
        assert.deepEqual(foldChat(disk(chat)).state, original);
    }
});

test('CX03 a refused rest or an unfulfilled request to travel after the search still allows its immediate completion', async () => {
    const rest = { seq: 2, type: 'activity', kind: 'rest', quote: 'I rest' };
    const away = { ...go(verge), seq: 2, quote: 'I walk to the verge' };
    for (const later of [rest, away]) {
        const steps = [search(1, 'scouts'), later];
        const first = await playTurn(base, commandText(steps), 'Alaric searches along the bank and stays there.',
            { plan: [PLAN(steps)], extract: [EXTRACT({ expected: { 1: { done: true }, 2: { arrived: false } }, deltas: [] })] });
        assert.ok(searchCheck(first).d.success);
        assert.equal(foldChat(first.chat).state.scene.at, culvert);
        assert.equal(result(first).kind, 'open', later.type);
        const next = await lookup(disk(first.chat), 'scouts', meeting, scouts);
        assert.equal(searchCheck(next).d.resumed, result(first).turn);
        assert.equal(result(next).kind, 'contact');
    }
});

test('CX03 failed extraction charges only a hunt that was actually executed and still lacks time', async () => {
    const fail = steps => playTurn(base, commandText(steps), 'Alaric looks along the bank.',
        { plan: [PLAN(steps)], extract: [] });
    const move = { ...go(verge), quote: 'I walk to the verge' };
    const held = await fail([move, search(2, free.what)]);
    assert.ok(playerOutcome(held).conditionals.some(c => c.kind === 'search' && c.seq === 2));
    assert.equal(result(held), undefined);
    assert.deepEqual(rec(held.chat[held.x]).events.filter(e => e.t === 'time.advanced'), []);
    const wait = { seq: 2, type: 'activity', kind: 'wait', minutes: 15, quote: 'I wait fifteen minutes' };
    const already = await fail([free, wait]);
    assert.ok(rec(already.chat[already.u]).events.some(e => e.t === 'time.advanced' && e.d.minutes === 15));
    assert.deepEqual(rec(already.chat[already.x]).events.filter(e => e.t === 'time.advanced'), []);
    const multiple = await fail([free, { ...search(2, 'ditch serpents and tracks in the mud') }]);
    assert.equal(playerOutcome(multiple).search_checks.length, 2);
    assert.deepEqual(rec(multiple.chat[multiple.x]).events.filter(e => e.t === 'time.advanced').map(e => e.d), [{ minutes: 15, why: 'search' }]);
    assert.ok(!rec(multiple.chat[multiple.x]).events.some(e => e.t === 'entity.created' || e.t === 'scene.moved' || e.rng_to != null));
});

test('CX03 a saved legacy reply that reopened a previously resumed check cannot give it a third use', async () => {
    const first = await blank(base);
    const second = await blank(first.chat);
    const chat = disk(second.chat);
    const old = rec(chat[second.x]).events.find(e => e.t === 'search.outcome');
    old.d = { ...old.d, kind: 'open', open: result(first).open }; // the pre-CX03 persisted event
    assert.equal(searchCheck(second).d.resumed, result(first).turn);
    const next = await blank(disk(chat));
    assert.equal(searchCheck(next), undefined);
    assert.deepEqual(foldChat(chat).state.searches.at(-1).result, { kind: 'unconfirmed' });
    assert.equal(foldChat(next.chat).state.rng.n, foldChat(chat).state.rng.n);
});

test('CX03 a clarification before the direct continuation does not consume the old check', async () => {
    const first = await blank(base);
    const rest = { seq: 1, type: 'activity', kind: 'rest', quote: 'I rest' };
    const steps = [rest, search(2, 'scouts')];
    const next = await playTurn(disk(first.chat), commandText(steps), meeting,
        { plan: [PLAN(steps)], extract: [EXTRACT({ expected: { 2: { done: true } }, deltas: scouts })] });
    assert.equal(playerOutcome(next).resolutions[0].status, 'clarify');
    assert.equal(searchCheck(next)?.d.resumed, result(first).turn);
    assert.equal(result(next).kind, 'contact');
});

test('CX03 a real round trip after the original search in the same reply consumes its continuation', async () => {
    const steps = [search(1, 'scouts'), ...roundTrip.map(s => ({ ...s, seq: s.seq + 1 }))];
    const deltas = routeReport.deltas.map(d => ({ ...d, step: d.step + 1 }));
    const first = await playTurn(base, commandText(steps), routeProse, { plan: [PLAN(steps)],
        extract: [EXTRACT({ expected: { 2: routeReport.expected[1], 3: routeReport.expected[2] }, deltas })] });
    assert.deepEqual(rec(first.chat[first.x]).events.filter(e => e.t === 'scene.moved').map(e => e.d.at), [verge, culvert]);
    assert.equal(result(first).kind, 'unconfirmed');
    const next = await blank(disk(first.chat));
    assert.equal(searchCheck(next), undefined);
});
