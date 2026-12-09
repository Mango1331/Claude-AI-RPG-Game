// ADAPTED MOCK (Arch-P4): converted from the recorded JSON envelope – FOR TESTS ONLY, no engine path.
// src/v4/extract.js as it is, with parseExtraction reading an answer of the old contract (one JSON envelope {scene,
// expected, deltas}) as the JSON Lines tools/extract_adapter.mjs converts it to; any other text (lines, garbage, an empty
// answer) is read as it is. Everything else is the engine's own export.
import { parseExtraction as parse } from '../../../src/v4/extract.js';
import { toJsonLines } from '../../../tools/extract_adapter.mjs';
export * from '../../../src/v4/extract.js';

export function parseExtraction(text, ...rest) {
    return parse(toJsonLines(text), ...rest);
}
