// ADAPTED MOCK (Handel Stufe 3): scripted commands of the old trade contract (cmd-1.x: buy, sell, offer.accept, pay with
// amount_gold) translated into cmd-2.0 by tools/replay/contract_s3.mjs on the state they run on – FOR TESTS ONLY, no
// engine path. Commands that already speak cmd-2.0 pass unchanged. Everything else is the engine's own export.
import { resolveCommands as resolve } from '../../../src/v4/commands.js';
import { tradeCommandsOf } from '../../../tools/replay/contract_s3.mjs';
export * from '../../../src/v4/commands.js';

export function resolveCommands(s, content, commands, ...rest) {
    return resolve(s, content, tradeCommandsOf(commands, s, content), ...rest);
}
