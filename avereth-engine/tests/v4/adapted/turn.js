// ADAPTED MOCK (Arch-P4): converted from the recorded JSON envelope – FOR TESTS ONLY, no engine path.
// src/v4/turn.js as it is, with replyTurnV4 reading an old-contract answer through tools/extract_adapter.mjs and the one
// parser first (./answer.js); Handel Stufe 3: playerTurnV4 runs scripted commands of the old trade contract translated
// into cmd-2.0 (tools/replay/contract_s3.mjs, on the state they run on). Everything else is the engine's own export.
import { replyTurnV4 as reply, playerTurnV4 as player } from '../../../src/v4/turn.js';
import { adaptAnswer } from './answer.js';
import { tradeCommandsOf } from '../../../tools/replay/contract_s3.mjs';
export * from '../../../src/v4/turn.js';

export function playerTurnV4(state, content, text, opts = {}) {
    return player(state, content, text, opts.commands ? { ...opts, commands: tradeCommandsOf(opts.commands, state, content) } : opts);
}

export function replyTurnV4(state, content, answer, opts = {}) {
    const a = adaptAnswer(state, content, answer);
    return reply(state, content, a.answer, a.adapted ? { ...opts, invalid: [...(opts.invalid || []), ...a.invalid] } : opts);
}
