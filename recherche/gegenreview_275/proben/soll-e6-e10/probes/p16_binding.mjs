// Probe 16 (mixed mode): what the binding refuses beside the chosen contract action.
import { out } from './lib.mjs';
import { reconcileHudPlan } from '../engine/src/action_input.js';
const input = { selection: { id: 'sel', kind: 'quest.turn_in', quest: 'quest.a' }, text: 'x' }, bind = { id: 'sel', decision: 'use', seqs: [1] };
const chosen = { seq: 1, type: 'quest.turn_in', quest: 'quest.a', quote: 'x' };
out('chosen + the SAME contract again', reconcileHudPlan(input, [chosen, { seq: 2, type: 'quest.turn_in', quest: 'quest.a', quote: 'y' }], bind));
out('chosen + ANOTHER contract turned in by his words', reconcileHudPlan(input, [chosen, { seq: 2, type: 'quest.turn_in', quest: 'quest.b', quote: 'y' }], bind));
out('chosen + an abandon of another contract', reconcileHudPlan(input, [chosen, { seq: 2, type: 'quest.abandon', quest: 'quest.b', quote: 'y' }], bind).ok);
out('chosen + board.read', reconcileHudPlan(input, [chosen, { seq: 2, type: 'board.read', rank: null, quote: 'y' }], bind).ok);
const give = { selection: { id: 'sel', kind: 'give', object: 'obj.a', to: 'npc.x' }, text: 'x' };
out('give chosen + a second give of another object', reconcileHudPlan(give, [{ seq: 1, type: 'give', object: 'obj.a', to: 'npc.x', qty: null, quote: 'x' }, { seq: 2, type: 'give', object: 'obj.b', to: 'npc.x', qty: null, quote: 'y' }], bind).ok);
out('give chosen + the same object again', reconcileHudPlan(give, [{ seq: 1, type: 'give', object: 'obj.a', to: 'npc.x', qty: null, quote: 'x' }, { seq: 2, type: 'give', object: 'obj.a', to: 'npc.y', qty: null, quote: 'y' }], bind));
