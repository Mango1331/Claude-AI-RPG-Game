// Build .185 – Rogue T41–T43 (testrun_10b/npc-20261113-135417Z/REVIEW.md, recherche/PAYMENT_TIEFENANALYSE_183.md §2.1
// and §6 Z3.4, GPT Gegenreview: GO): three extractor answers in a row lost the envelope – the expected answers "1"/"2"
// at the top level, an offer as an object of its own without type and seq, own field names (price, unit, phase), no
// scene – and the one repair named only the first eight violations, not the form. The batch ZIP is not in the
// repository: the answers are rebuilt in the forms the review documents. The repair now carries the required JSON form
// (this turn's expected keys with their fields) and per violation what is missing, what does not exist and what the
// type has. The schema, the parse and the number of repairs are unchanged: the broken answer is still refused.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { parseExtraction, extractorRequest } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { campaign, say } from './patch8_lib.js';

const content = await loadProductContent();
const vocab = content.deltaVocab;
const KEYS = { 1: 'buy', 2: 'pay' };
// T41/T42 form: the answers on top, the offer without type/seq and with its own price words; T43 form: a delta with no
// type at all and an expected answer in a field the key does not have
const T41 = JSON.stringify({ 1: { bought: false, priced: true }, 2: { paid: false }, deltas: [{ type: 'offer', seller: 'npc.innkeeper', price: 7, unit: 'gold', phase: 'firm' }] });
const T43 = JSON.stringify({ scene: 'here', expected: { 1: { bought: false }, 2: { priced: true, taken_anyway: false } }, deltas: [{ offer: { seller: 'npc.innkeeper', price_gold: 7 } }] });
const FORM = 'Required form: {"scene": <optional place-ref>, "expected": {"1": {"priced": true|false, "taken_anyway": true|false}, "2": {"priced": true|false, "taken_anyway": true|false}}, "deltas": [{"seq": 1, "type": "<one listed delta type>", <only that type\'s fields>}]}.';
const errorsOf = (raw, keys = KEYS) => parseExtraction(raw, vocab, {}, keys, { sceneRequired: true }).errors;
const repairText = (raw, keys = KEYS) => extractorRequest(vocab, { catalog: 'CATALOG: –', actions: 'none', expectedKeys: keys, reply: 'x' }, { previous: raw, errors: errorsOf(raw, keys) }).messages.at(-1).content;




/** A buy that leaves an open decision (expected key 1: buy), with the extractor's answers scripted. */
async function buying(answers) {
    const g = await campaign(content);
    const ask = g.llm, asked = [];
    g.llm = async (req) => {
        if (req.purpose.startsWith('extract')) { asked.push(req); return answers.shift() ?? null; }
        return ask(req);
    };
    // Handel Stufe 3 (R5): a buy asks the extractor no step any more; an activity of his is the asked step of this host path
    await say(g, 'I wait here for half an hour.', { type: 'activity', kind: 'wait', what: 'wait here', minutes: 30, until: null, quote: 'I wait here for half an hour' });
    assert.deepEqual(g.state().last.outcome.expected_keys, { 1: 'activity' });
    const r = await g.reply('The baker wipes his hands and says nothing of a price yet.');
    return { g, r, asked };
}

// Arch-Paket 4 (§13.7.4, §13.8): adapted expectation – the repair round (and its form) is gone from the host path: a T41-form
// answer has no usable line, so the one emergency retry reads the corrected answer, which is applied
test('.185 host path/Arch-P4: a T41-form answer has no usable line; the emergency retry\'s corrected answer is applied (no repair round)', async () => {
    const bad = JSON.stringify({ 1: { bought: false, priced: false }, deltas: [{ type: 'offer', seller: 'baker', price: 2, unit: 'gold' }] });
    const good = JSON.stringify({ scene: 'here', expected: { 1: { minutes: 30, done: true } }, deltas: [] });
    const { r, asked } = await buying([bad, good]);
    assert.deepEqual(asked.map((x) => x.purpose), ['extract', 'extract_emergency']);
    assert.ok(!asked[1].messages.some((m) => m.role === 'assistant'), 'the broken answer is not repeated back');
    assert.equal(r.record.extraction.status, 'applied', JSON.stringify(r.record.extraction));
    assert.equal(r.record.extraction.emergency, true);
});

test('.185 host path against: a valid first answer asks no retry; two broken answers stay a failure (no third call)', async () => {
    const good = JSON.stringify({ scene: 'here', expected: { 1: { minutes: 30, done: true } }, deltas: [] });
    const ok = await buying([good]);
    assert.deepEqual(ok.asked.map((x) => x.purpose), ['extract']);
    const bad = JSON.stringify({ 1: { bought: false }, deltas: [{ offer: { seller: 'baker' } }] });
    const ko = await buying([bad, bad, bad]);
    // Arch-Paket 4: adapted expectation – the second call is the emergency retry; the record is failed + incomplete
    assert.deepEqual(ko.asked.map((x) => x.purpose), ['extract', 'extract_emergency']);
    assert.notEqual(ko.r.record.extraction.status, 'applied');
    assert.equal(ko.r.record.extraction.incomplete, true);
});
