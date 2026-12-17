// .216: the archived User12–14 replies put the ordered world deltas beside the
// numbered step receipts, one level too deep; the emitted list itself is complete.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { parseExtraction } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { parseExtraction as parseLines } from '../../src/v4/extract.js';

const { deltaVocab } = await loadProductContent();
const parse = (text, keys = {}) => parseExtraction(text, deltaVocab, { places: ['loc.hall'] }, keys, { sceneRequired: true, startScene: 'loc.hall' });
// Arch-P3/4 (§13.7.1): the engine reads JSON Lines only; a text a model sends today goes to the engine's own reader, unconverted
const read = (text, keys = {}) => parseLines(text, deltaVocab, { places: ['loc.hall'] }, keys, { sceneRequired: true, startScene: 'loc.hall' });
const lines = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');

test('move only the misplaced list, before the existing receipt, delta and scene checks', () => {
    // Arch-P3/4 (§13.7.1, §13.8): the envelope and its lossless move of a misplaced list → JSON Lines: each world line and each
    // step's answer line stands on its own (nothing can be one level too deep); an envelope, canonical or misplaced, sent today
    // is one line without "type", dropped by its line number, and nothing is moved out of it
    const expected = { 1: { handled_by: { who: 'npc.clerk', evidence: 'She stamps the slip.' } }, 2: { priced: false, taken_anyway: false } };
    const deltas = [
        { seq: 1, type: 'fact', s: 'npc.clerk', p: 'work', o: 'The old seal says "deltas": [}].' },
        { seq: 2, type: 'memory', text: 'He keeps the receipt.', who: ['pc'], imp: 6 },
    ];
    const keys = { 1: 'desk', 2: 'pay' }; // Handel Stufe 3: buy is gone (R5); pay has the same answer shape
    const answer = lines({ type: 'fact', s: 'npc.clerk', p: 'work', o: 'The old seal says "deltas": [}].' }, { type: 'memory', text: 'He keeps the receipt.', who: ['pc'], imp: 6 },
        { type: 'answer', step: 1, ...expected[1] }, { type: 'answer', step: 2, ...expected[2] });
    const canonical = read(answer, keys);
    assert(canonical.valid && canonical.complete, JSON.stringify(canonical));
    assert.deepEqual(canonical.errors, []);
    assert.deepEqual(canonical.value.deltas.map((d) => [d.seq, d.type]), [[1, 'fact'], [2, 'memory']]);
    assert.equal(canonical.value.deltas[0].o, 'The old seal says "deltas": [}].');
    // a recorded answer of the old contract, converted (ADAPTED MOCK), reads as the same lines
    assert.deepEqual(parse(JSON.stringify({ scene: 'here', expected, deltas }), keys).value, canonical.value);
    const nested = JSON.stringify({ scene: 'here', expected: { ...expected, deltas } });
    for (const old of [JSON.stringify({ scene: 'here', expected, deltas }), nested, nested.slice(0, -1), '```json\n' + nested + '\n```']) {
        const r = read(old, keys);
        assert.equal(r.usable, 1, old); // only the desk step, which an answer may leave out (handled_by null)
        assert.equal(r.dropped, 1, old);
        assert.deepEqual(r.value.deltas, [], old);
        assert.equal(r.complete, false, old);
        assert.deepEqual(r.missing, ['2'], old);
    }
    const empty = read('{"scene":"here","expected":{"deltas":[]}}', { 1: 'buy' });
    assert(!empty.valid && !empty.complete);
    assert.deepEqual(empty.missing, ['1']);
    assert.deepEqual(empty.value.deltas, []);
});

test('do not invent, concatenate or choose between delta sources', () => {
    for (const answer of [
        '{"scene":"here","expected":{"1":{"deltas":[]}}}',
        '{"scene":"here","expected":{"deltas":{}}}',
        '{"scene":"here","deltas":[],"expected":{"deltas":[]}}',
        '{"scene":"here","deltas":null,"expected":{"deltas":[]}}',
        '{"scene":"here","expected":{"deltas":[],"other":[]}}',
        '{"scene":"here","expected":{"1":{"deltas":[]},"deltas":[]}}',
        '{"scene":"here","expected":{"deltas":[],"deltas":[]}}',
        '{"scene":"here","expected":{},"expected":{"deltas":[]}}',
        '{"scene":"here","expected":{"deltas":[]},"expected":{},"deltas":[]}',
        String.raw`{"scene":"here","expected":{"deltas":[{"type":"time","seq":1,"minutes":5,"m\u0069nutes":8}]}}`,
        '{"scene":"here","expected":{"deltas":[{"seq":1,"type":"time","minutes":5}',
        '```json\n{"scene":"here","expected":{"deltas":[]}}\n```\n```json\n{"scene":"here","deltas":[]}\n```',
        '```json\n{"scene":"here","deltas":[]}\n```\n```json\n{"scene":"here","expected":{"deltas":[]}}\n```',
    ]) {
        // Arch-P3/4 (§13.7.1, §13.8): the envelope reader's refusal → the line reader: no envelope is a line answer; each object
        // without "type" (or broken off) is dropped by its line number, no delta is invented, joined or chosen from it
        const r = read(answer);
        assert.equal(r.valid, false, answer);
        assert.equal(r.usable, 0, answer);
        assert.deepEqual(r.value.deltas, [], answer);
        assert.ok(r.errors.length && r.errors.every((e) => /^line \d+: /.test(e)), answer);
    }
});

test('evidence remains literal, even when its punctuation looks like JSON or a smart quote', () => {
    // Arch-P3/4 (§13.7.1, §13.8): the envelope's lossless move is gone → the line reader takes a line's strings as they are.
    // (A <think>…</think> block is removed by the reader before the lines are split, as the shared reader extractJsonObject
    // always did for an ordinary answer; only the removed .216 move read it losslessly – so the quote here carries none.)
    const quote = 'The clerk says “done”. She points to the words "expected" and "deltas" beside {"type":"fact"} and [the old seal].';
    const value = read(lines({ type: 'fact', s: 'pc', p: 'mark', o: quote }, { type: 'memory', text: 'He reads "deltas": [}].', who: ['pc'], imp: 6 }));
    assert(value.valid, JSON.stringify(value.errors));
    assert.deepEqual(value.errors, []);
    assert.equal(value.value.deltas[0].o, quote);
    assert.equal(value.value.deltas[1].text, 'He reads "deltas": [}].');
});

test('normal and misplaced lists produce the same remaining errors and semantic repair requests', () => {
    // Arch-P3/4 (§13.7.1, §13.7.2, §13.8): no envelope, no misplaced list, no answer scene (the scene field is gone) → an unknown
    // line type is dropped by its own line number wherever it stands, and the other line of the answer stays usable
    const time = { type: 'time', minutes: 5 };
    const first = read(lines({ type: 'unlisted' }, time));
    const last = read(lines(time, { type: 'unlisted' }));
    assert.deepEqual(first.errors, ['line 1: unknown line type "unlisted"']);
    assert.deepEqual(last.errors, ['line 2: unknown line type "unlisted"']);
    for (const r of [first, last]) {
        assert.equal(r.valid, true);
        assert.equal(r.usable, 1);
        assert.equal(r.dropped, 1);
        assert.deepEqual(r.value.deltas.map((d) => [d.type, d.minutes]), [['time', 5]]);
        assert.deepEqual(r.issues, []);
    }
    const alone = read(lines({ type: 'unlisted' }));
    assert.equal(alone.valid, false);
    assert.deepEqual(alone.errors, ['line 1: unknown line type "unlisted"']);
});

test('the receipt for an arrival still needs an arrival delta in story order', () => {
    // Arch-P3/4 (§13.4.1, §13.7.2): no arrival evidence and no arrive line any more → the GO step's answer line {with, met} is
    // complete by itself (the engine books his arrival); an old receipt's arrived/at is read as that answer, no issue asked
    const receipt = read(lines({ type: 'answer', step: 1, with: null, met: null }), { 1: 'go' });
    assert(receipt.valid && receipt.complete, JSON.stringify(receipt));
    assert.deepEqual(receipt.issues, []);
    assert.deepEqual(receipt.value.expected, { 1: { with: null, met: null } });
    const old = read(lines({ type: 'answer', step: 1, arrived: true, at: 'loc.hall', with: null, met: null }), { 1: 'go' });
    assert.deepEqual(old.issues, []);
    assert.deepEqual(old.value, receipt.value);
    // the recorded answer of the old contract (ADAPTED MOCK), normal or with its list nested, reads the same
    const at = 'loc.hall';
    const legacy = { arrived: true, at, with: null, met: null };
    for (const answer of [{ scene: at, expected: { 1: legacy }, deltas: [] }, { scene: at, expected: { 1: legacy, deltas: [] } }])
        assert.deepEqual(parse(JSON.stringify(answer), { 1: 'go' }).value, receipt.value);
});
