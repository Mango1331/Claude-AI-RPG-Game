// Five saved search turns. Keep their player prefix, narration, and extractor answer;
// the old batch uses the same transparent population/age conversion as its replay.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { engineAt, loadRun } from '../../tools/replay/replay.mjs';
import { contractText } from '../../tools/replay/contract_c.mjs';
import { arrivedSearch, searchWitnesses } from '../../src/v4/search_result.js';

const E = await engineAt();
const modern = (name) => JSON.parse(gunzipSync(readFileSync(new URL('../replay/modern/' + name + '.json.gz', import.meta.url))));
const messages = modern('messages');
function fixture(label, i) {
    if (label.startsWith('b')) {
        const run = loadRun(label);
        return { chat: run.chat.slice(0, i + 1), answer: run.answers[i][0].content };
    }
    const run = modern('openrouter-20261127-' + label);
    return { chat: run.messages.slice(0, i + 1).map(k => messages[k]), answer: run.cases[i][0].content };
}
async function replay(label, i, select = () => true) {
    const { chat, answer } = fixture(label, i);
    chat[i] = structuredClone(chat[i]);
    delete chat[i].extra.avereth;
    const before = E.host.foldChat(chat.slice(0, i)).state;
    const report = JSON.parse(contractText(answer, before, E.content, { prose: chat[i].mes }));
    report.deltas = report.deltas.filter(select);
    E.runtime.processReplyAny(chat, i, E.content, {});
    await E.runtime.runExtraction(chat, i, E.content, async () => JSON.stringify(report));
    const { state, errors } = E.host.foldChat(JSON.parse(JSON.stringify(chat)));
    assert.deepEqual(errors, []);
    const result = E.host.rec(chat[i]).events.find(e => e.t === 'search.outcome').d;
    const saved = state.searches.findLast(x => x.at === result.at && x.turn === result.turn);
    assert.deepEqual(result.kind === 'open' ? saved.open : saved.result,
        result.kind === 'open' ? result.open : { kind: result.kind, ref: result.ref });
    return { before, result, state };
}

test('B17 #196: a new account of scraping here and the public warm-hole fact about the named log corroborate one another', async () => {
    const { result, state } = await replay('b17-warrior', 196);
    assert.equal(result.kind, 'lead');
    assert.match(state.threads[result.ref].text, /middle warm hole/);
    assert.equal(state.threads[result.ref].at, state.scene.at);
    for (const keep of [d => d.type !== 'thread', d => d.type !== 'fact'])
        assert.equal((await replay('b17-warrior', 196, keep)).result.kind, 'open');
});

test('B19 #72: search reaches the hummock and reveals the third attackable otterhound; refusing its introduction leaves the success open', async () => {
    const { result, state, before } = await replay('b19-mage', 72);
    assert.equal(result.kind, 'contact');
    assert.equal(state.entities[result.ref].species, 'otterhound');
    assert.ok(state.scene.present.includes(result.ref));
    assert.equal(state.scene.at, 'loc.reed_island_hummock');
    assert.equal((await replay('b19-mage', 72, d => d.type !== 'creature.new')).result.kind, 'open');
    // Historical roam is never evidence for a forced move or another independently chosen way.
    const trace = searchWitnesses(before);
    const auth = before.last.outcome.auth;
    assert.equal(arrivedSearch(trace, state, E.content, before.scene.at, null, auth, { forced_by: 'the current' }), null);
    assert.equal(arrivedSearch(trace, state, E.content, before.scene.at, null, { ...auth, gos: [{ seq: 1 }] }, {}), null);
    assert.equal(arrivedSearch(trace, state, E.content, before.scene.at, null, { ...auth, local: [] }, {}), null);
});

test('B19 #268: the reached hollow stores a followable property and the sounder’s lane', async () => {
    const { result, state } = await replay('b19-warrior', 268);
    assert.equal(result.kind, 'lead');
    assert.equal(state.facts[result.ref].s, state.scene.at);
    assert.equal(state.facts[result.ref].p, 'wallow');
    assert.match(state.threads['thread.t115.1'].text, /fresh and followable/);
    assert.equal((await replay('b19-warrior', 268, d => d.type !== 'arrive')).result.kind, 'open');
});

for (const label of ['martin-251', 'rook-250'])
    test(label + ' #14: the asked-for boot prints at the crossing are the lead; the fisherman, fire ring and time cannot replace them', async () => {
        const { result, state } = await replay(label, 14);
        assert.equal(result.kind, 'lead');
        assert.equal(state.facts[result.ref].s, state.scene.at);
        assert.match(state.facts[result.ref].p, /^boot_prints/);
        assert.equal((await replay(label, 14, d => !(d.type === 'fact' && d.p.startsWith('boot prints')))).result.kind, 'open');
    });

test('B19 #368: the full chosen focus separates the boar’s wallow from an unattributed sound in the same orchard', async () => {
    const { result, state, before } = await replay('b19-warrior', 368);
    const check = before.last.outcome.search_checks[0];
    assert.ok(check.focus.includes('boar') && !check.what.includes('boar'), 'only the displayed check is truncated');
    assert.equal(result.kind, 'lead');
    assert.match(state.threads[result.ref].text, /big boar bedded/);
    const branch = Object.values(state.threads).find(t => t.text.includes('downslope a branch cracked'));
    assert.equal(branch.status, 'open', 'the surrounding world keeps the separately heard sound');
    assert.equal((await replay('b19-warrior', 368, d => d.type === 'time' || d.seq === 5)).result.kind, 'open');
});
