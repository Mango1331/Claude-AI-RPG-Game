// ADAPTED MOCK (Arch-P4): converted from the recorded JSON envelope – FOR TESTS ONLY, no engine path.
//
// Tests that hand an extractor answer of the old contract ({scene, expected, deltas: [...]}) straight to the world
// (replyTurnV4, applyWorld) read it now as the product does: the old envelope becomes JSON Lines of the current contract
// (tools/extract_adapter.mjs toJsonLines) and the one parser reads them (src/v4/extract.js parseExtraction) against the
// state of the turn (its catalog ids, its asked steps). What the parser could not read goes to the world as `invalid`,
// as in src/v4/runtime.js. An answer that is already the parser's (marked `lines: true` by asParsed) passes unchanged.
import { toJsonLines } from '../../../tools/extract_adapter.mjs';
import { parseExtraction, worldVocab } from '../../../src/v4/extract.js';
import { extractorCatalog } from '../../../src/v4/catalog.js';

const parsed = new WeakSet();
if (process.env.P4X_DROPLOG) globalThis.__p4xfs = await import('node:fs');

/** An answer the parser already read (a test that calls parseExtraction itself) passes the adapter unchanged. */
export function asParsed(value) {
    if (value && typeof value === 'object') parsed.add(value);
    return value;
}

/**
 * The ids the parser checks references against: those of the extractor catalog of the turn (as src/v4/runtime.js passes
 * them), widened by every id of the state (a recorded answer may name what a capped catalog did not show).
 */
function idsOf(state, content) {
    const uniq = (...xs) => [...new Set(xs.flat().filter(Boolean))];
    let cat = { places: [], quests: [], objects: [] };
    try {
        const c = !!state?.last?.outcome?.c || !!state?.last?.outcome?.auth?.c;
        cat = extractorCatalog(state, content, { known: c, c, input: state?.last?.input || '', player: state?.last?.input || '', outcome: state?.last?.outcome || null });
    } catch { /* a test state too thin for a catalog: its own ids alone */ }
    return {
        places: uniq(cat.places || [], Object.keys(state?.places || {})),
        quests: uniq(cat.quests || [], Object.keys(state?.quests || {})),
        objects: uniq(cat.objects || [], Object.keys(state?.objects || {})),
    };
}

/** Paket 1C: the currency words of a price or a handover (currency_quote) are gone; a recorded null of them is dropped. */
function withoutObsolete(answer) {
    if (!Array.isArray(answer.deltas)) return answer;
    const strip = (x) => { if (x && typeof x === 'object' && !Array.isArray(x) && Object.hasOwn(x, 'currency_quote')) { const { currency_quote, ...rest } = x; return rest; } return x; };
    const deltas = answer.deltas.map((d) => {
        if (!d || typeof d !== 'object') return d;
        const y = { ...d };
        if (y.pricing) y.pricing = strip(y.pricing);
        if (y.money) y.money = strip(y.money);
        if (Array.isArray(y.lines)) y.lines = y.lines.map((l) => (l && typeof l === 'object' && l.pricing ? { ...l, pricing: strip(l.pricing) } : l));
        return y;
    });
    return { ...answer, deltas };
}

/**
 * The old answer as the parser reads its JSON Lines; `adapted` counts the conversions (a test may assert it).
 * @returns {{answer: object, invalid: object[], adapted: boolean}}
 */
export function adaptAnswer(state, content, answer) {
    if (!answer || typeof answer !== 'object' || parsed.has(answer)) return { answer, invalid: [], adapted: false };
    const text = toJsonLines(withoutObsolete(answer));
    const asked = state?.last?.outcome?.expected_keys || {};
    const r = parseExtraction(text, worldVocab(content.deltaVocab, state), idsOf(state, content), asked, { state });
    // the direct path of these tests handed the world every answer of the envelope: an answer for a step the state's
    // outcome did not ask (a test state built without it) stays the world's to read, as before
    const unasked = Object.entries(answer.expected && typeof answer.expected === 'object' ? answer.expected : {}).filter(([k]) => !Object.hasOwn(asked, k));
    if (unasked.length && r.value) {
        r.value.expected = { ...r.value.expected, ...Object.fromEntries(unasked) };
        r.rejected = (r.rejected || []).filter((x) => !(x.delta?.type === 'answer' && unasked.some(([k]) => String(x.delta.step) === String(k))));
    }
    if (process.env.P4X_DROPLOG && (r.rejected || []).length) {
        const fs = globalThis.__p4xfs;
        if (fs) fs.appendFileSync(process.env.P4X_DROPLOG, (r.rejected || []).map((x) => `${process.env.P4X_FILE || ''}\t${x.why}`).join('\n') + '\n');
    }
    return { answer: asParsed(r.value), invalid: r.rejected || [], adapted: true };
}
