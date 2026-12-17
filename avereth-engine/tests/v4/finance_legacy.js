// Build .142 (finance consolidation §9.3): scripted answers and commands of tests written before the finance contract
// (cmd-1.8 / delta-1.13) get the same disclosed translation as the replay (tools/replay/contract_f.mjs): the old
// contract's meaning (a reported bid/offer was a binding price, a coin.gift a handover now), evidence only where the
// recorded words carry the recorded number. It tests the behaviour around a deal, not the new classification of a
// fresh answer (that is tests/v4/fix142_finance.test.js).
import { financeAnswer, financePlan } from '../../tools/replay/contract_f.mjs';
import { tradeCommandsOf } from '../../tools/replay/contract_s3.mjs';

/** An old extractor answer in the current protocol (state: the fold it is applied to; prose: the reply it reports). */
export const legacyAnswer = (answer, state, content, prose = null) => financeAnswer(answer, state, content, { prose });
/** Old planner commands in the current protocol (with state: also in the Stufe-3 contract cmd-2.0, contract_s3.mjs). */
export const legacyCommands = (commands, content, state = null) => {
    const out = financePlan({ commands }, content).commands;
    return state ? tradeCommandsOf(out, state, content) : out;
};

import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from '../../src/v4/commands.js';
import { loadProductContent } from '../helpers.js';
const product = await loadProductContent();
/** applyWorld with an old scripted answer translated first (the same call otherwise). */
export function applyWorldLegacy(state, content, answer, opts) {
    return applyWorld(state, content, legacyAnswer(answer, state, content?.deltaVocab ? content : product, opts?.prose ?? null), opts);
}
/** resolveCommands with old scripted commands translated first (the same call otherwise). */
export function resolveCommandsLegacy(s, content, commands, emit, envx) {
    const c = content?.rules ? content : product;
    // Handel Stufe 3: danach dieselbe Übersetzung in cmd-2.0 wie Replay und Testantworten (tools/replay/contract_s3.mjs)
    return resolveCommands(s, content, tradeCommandsOf(legacyCommands(commands, c), s, c), emit, envx);
}
