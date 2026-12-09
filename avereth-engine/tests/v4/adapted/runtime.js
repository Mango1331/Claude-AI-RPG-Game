// ADAPTED MOCK (Arch-P4): converted from the recorded JSON envelope – FOR TESTS ONLY, no engine path.
// src/v4/runtime.js as it is, with runExtraction handing the engine an old-contract extractor answer ({scene, expected,
// deltas}) of a test's scripted model as the JSON Lines tools/extract_adapter.mjs converts it to; JSON Lines, garbage and
// empty answers pass unchanged. Everything else is the engine's own export.
import { runExtraction as run } from '../../../src/v4/runtime.js';
import { toJsonLines } from '../../../tools/extract_adapter.mjs';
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
