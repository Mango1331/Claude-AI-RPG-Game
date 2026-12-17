// ADAPTED MOCK (Arch-P4): converted from the recorded JSON envelope – FOR TESTS ONLY, no engine path.
// src/v4/runtime.js as it is, with runExtraction handing the engine an old-contract extractor answer ({scene, expected,
// deltas}) of a test's scripted model as the JSON Lines tools/extract_adapter.mjs converts it to; JSON Lines, garbage and
// empty answers pass unchanged. Everything else is the engine's own export.
import { runExtraction as run, prepareGenerationAsync as prepare } from '../../../src/v4/runtime.js';
import { toJsonLines } from '../../../tools/extract_adapter.mjs';
import { tradeText } from '../../../tools/replay/contract_s3.mjs';
import { foldChat } from '../../../src/host.js';
export * from '../../../src/v4/runtime.js';

/** A scripted model whose extractor answers are read as JSON Lines (string or {content} responses). */
export function linesModel(llm) {
    if (typeof llm !== 'function') return llm;
    return async (req, ...rest) => {
        const r = await llm(req, ...rest);
        if (!String(req?.purpose || '').startsWith('extract')) return r;
        if (typeof r === 'string') return toJsonLines(r);
        if (r && typeof r === 'object' && typeof r.content === 'string') return { ...r, content: toJsonLines(r.content) };
        return r;
    };
}

export function runExtraction(chat, id, content, llm, ...rest) {
    return run(chat, id, content, linesModel(llm), ...rest);
}

/**
 * Handel Stufe 3: ein geskripteter Plan aus der Zeit vor cmd-2.0 erhält die offengelegte Übersetzung auf das Angebotsbuch
 * des Zustands vor der Nachricht (tools/replay/contract_s3.mjs); ein Plan im neuen Vertrag bleibt, wie er ist.
 */
export function prepareGenerationAsync(chat, content, opts = {}, ...rest) {
    const llm = opts?.llm;
    if (typeof llm !== 'function') return prepare(chat, content, opts, ...rest);
    const at = chat.findLastIndex((m) => m.is_user);
    let state;
    const translated = async (req, ...more) => {
        const r = await llm(req, ...more);
        if (!/^(?:plan|interpret)/.test(String(req?.purpose || ''))) return r;
        state ??= foldChat(chat.slice(0, Math.max(0, at))).state;
        if (typeof r === 'string') return tradeText(r, state, content);
        if (r && typeof r === 'object' && typeof r.content === 'string') return { ...r, content: tradeText(r.content, state, content) };
        return r;
    };
    return prepare(chat, content, { ...opts, llm: translated }, ...rest);
}
