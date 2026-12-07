import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { content, playTurn, PLAN, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { playerTurnV4 } from '../../src/v4/turn.js';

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
