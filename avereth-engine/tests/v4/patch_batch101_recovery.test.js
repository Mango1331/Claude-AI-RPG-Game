import test from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { loadContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { rec } from '../../src/host.js';
import { processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
const content = await loadContent();
const valid = toJsonLines(JSON.stringify({ expected: {1:{arrived:false}}, deltas: [] })); // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
const invalid = JSON.stringify({ expected: {}, deltas: [], thread: 'wrong root field' });
async function run(answers) {
    const g = new Chat4(content);
    await g.player('Mage'); await g.player('Flame Lance and Arcane Ward'); await g.player('I walk to the Guild hall.', [{seq:1,type:'go',to:{new:'Guild hall'},quote:'I walk to the Guild hall.'}]);
    const id = g.chat.push({ mes: 'A quiet morning.', is_user: false, extra: {} }) - 1;
    processReplyAny(g.chat, id, content);
    const calls = [];
    await runExtraction(g.chat, id, content, async req => {
        calls.push(req); const a = answers.shift(); if (a instanceof Error) throw a; return a;
    });
    return { calls, record: rec(g.chat[id]) };
}
// Arch-Paket 4 (§13.7.4, §13.8): adapted expectation – the repair round that kept the candidate is gone.
// Arch-P3/4 (§13.7.1, §13.7.4): the candidate "applied as it is" → the candidate (an old envelope object with an unknown root
// field, its step left open) holds no line of the contract (no "type"): it is no usable answer. Wherever it comes, the
// extraction is retried once with the emergency contract and then given up (status failed, the standard results stand);
// never a repair, never a third call (the valid answer behind them is never asked)
for (const [name, first, second] of [['empty then invalid', '', invalid], ['invalid then empty', invalid, ''],
    ['transport then invalid', new Error('network failure'), invalid], ['invalid then transport', invalid, new Error('network failure')]]) {
    test(`101 recovery/Arch-P4: ${name}: an old-envelope candidate is no usable answer; one emergency retry, no repair round, no third call`, async () => {
        const { calls, record } = await run([first, second, valid]);
        assert.deepEqual(calls.map((c) => c.purpose), ['extract', 'extract_emergency']);
        assert.ok(!calls.some((c) => c.messages.some(m => m.role === 'assistant')), 'no earlier answer is repeated back');
        assert.equal(record.extraction.status, 'failed');
        assert.equal(record.extraction.emergency, true);
        assert.equal(record.events.filter(e => e.t === 'extract.applied').length, 0);
    });
}
for (const [name, props] of [['cancel', { code: 'LLM_CANCELLED' }], ['authentication', { code: 'LLM_PROVIDER', status: 401 }],
    ['bad request', { code: 'LLM_PROVIDER', status: 400 }]]) {
    test(`101 recovery: ${name} does not spend a retry`, async () => {
        const { calls, record } = await run([Object.assign(new Error(name), props), valid]);
        assert.equal(calls.length, 1); assert.equal(record.extraction.status, 'failed');
        assert.ok(!record.events.some(e => e.t === 'extract.applied'));
    });
}
test('101 recovery: rate limit retries once, two transport failures stop', async () => {
    const err = () => Object.assign(new Error('rate limit'), { code: 'LLM_PROVIDER', status: 429 });
    assert.equal((await run([err(), valid])).record.extraction.status, 'applied');
    const r = await run([err(), err(), valid]); assert.equal(r.calls.length, 2); assert.equal(r.record.extraction.status, 'failed');
});

const originals = JSON.parse(fs.readFileSync(new URL('./fixtures/batch1_extractor_answers.json', import.meta.url))).runs;
// Arch-Paket 4: adapted expectation – a recorded mixed failure (an empty and a JSON answer) is read in at most two calls:
// the JSON answer is applied where it comes first or as the emergency answer; there is no third (repair) call
for (const original of originals.filter(x => x.run.startsWith('001') || x.run.startsWith('003') || x.run.startsWith('005'))) {
    test(`101 original ${original.run} T${original.turn}/Arch-P4: mixed failure is read in at most two calls, never a third`, async () => {
        // ADAPTED MOCK (Arch-P3/4): the recorded answers are old JSON envelopes (no usable line of the contract); converted with
        // toJsonLines as recorded answers are everywhere else (an empty answer stays empty). Arch-P3/4 (§13.7.1): input only (D)
        const { calls, record } = await run([...original.calls.map(x => toJsonLines(x.text)), valid]);
        assert.ok(calls.length <= 2);
        assert.ok(!calls.some((c) => /_repair$|_recovery$/.test(c.purpose)));
        assert.equal(record.extraction.status, 'applied');
        assert.equal(record.events.filter(e => e.t === 'extract.applied').length, 1);
    });
}
