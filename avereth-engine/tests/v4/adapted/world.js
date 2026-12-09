// ADAPTED MOCK (Arch-P4): converted from the recorded JSON envelope – FOR TESTS ONLY, no engine path.
// src/v4/world.js as it is, with applyWorld reading an old-contract answer through tools/extract_adapter.mjs and the one
// parser first (./answer.js). Everything else is the engine's own export.
import { applyWorld as apply } from '../../../src/v4/world.js';
import { adaptAnswer } from './answer.js';
export * from '../../../src/v4/world.js';

export function applyWorld(state, content, answer, opts = {}) {
    const a = adaptAnswer(state, content, answer);
    return apply(state, content, a.answer, a.adapted ? { ...opts, invalid: [...(opts.invalid || []), ...a.invalid] } : opts);
}
