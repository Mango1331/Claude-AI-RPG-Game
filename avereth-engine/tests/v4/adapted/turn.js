// ADAPTED MOCK (Arch-P4): converted from the recorded JSON envelope – FOR TESTS ONLY, no engine path.
// src/v4/turn.js as it is, with replyTurnV4 reading an old-contract answer through tools/extract_adapter.mjs and the one
// parser first (./answer.js). Everything else is the engine's own export.
import { replyTurnV4 as reply } from '../../../src/v4/turn.js';
import { adaptAnswer } from './answer.js';
export * from '../../../src/v4/turn.js';

export function replyTurnV4(state, content, answer, opts = {}) {
    const a = adaptAnswer(state, content, answer);
    return reply(state, content, a.answer, a.adapted ? { ...opts, invalid: [...(opts.invalid || []), ...a.invalid] } : opts);
}
