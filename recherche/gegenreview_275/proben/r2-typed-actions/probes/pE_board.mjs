// Probe E (Q5): board.read in hud_roleplay on a new day (the first look calls the Board generator, no planner), the
// generator failing, and the same through the planned command.
import { ROOT, content, SC, foldChat, rec, AI, RT, booked, resolved, outcome, types } from './h.mjs';
import { inject } from './hc.mjs';
const { progressionBoard, huntBoard } = await import(`${ROOT}/tests/v4/patch8_lib.js`);
const { generatorListing } = await import(`${ROOT}/tests/v4/harness.js`);
const out = {};
const base = structuredClone(SC.s02_gildenbrett.chat.slice(0, 15));
inject(base, [{ t: 'time.advanced', d: { minutes: 1440, why: 'probe: the next day' } }]);
const s = foldChat(base).state;
out.need = RT.boardFor(s, content, [{ seq: 1, type: 'board.read', rank: null }], { c: true });
const good = JSON.stringify({ listings: progressionBoard('Old Crown Catacombs').map(generatorListing) });
function llmFor(answers, calls, plan = null) { const q = [...answers]; return async (r) => { calls.push(r.purpose); if (r.purpose.startsWith('plan') && plan) return plan; if (r.purpose === 'board') return q.shift() ?? 'nothing'; if (r.purpose.startsWith('forge')) return '{}'; throw new Error('unexpected ' + r.purpose); }; }
async function typedB(chat, answers) { const calls = []; chat.push({ mes: 'Gildenbrett lesen', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: AI.actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel-1', kind: 'board.read' }, text: 'Gildenbrett lesen', label: 'Gildenbrett lesen' } } }); const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: llmFor(answers, calls) }); return { r, calls }; }
async function plannedB(chat, answers) { const calls = []; const q = 'I look over the contract board.'; chat.push({ mes: q, is_user: true, is_system: false, extra: {} }); const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: llmFor(answers, calls, JSON.stringify({ commands: [{ seq: 1, type: 'board.read', rank: null, quote: q }] })) }); return { r, calls }; }
for (const [label, answers] of [['ok', [good]], ['fail', ['The board is empty today.', 'still nothing']]]) {
  const a = structuredClone(base), b = structuredClone(base);
  const ra = await typedB(a, answers), rb = await plannedB(b, answers);
  const ta = foldChat(a).state, tb = foldChat(b).state;
  out[label] = { typedCalls: ra.calls, plannedCalls: rb.calls, typedAction: ra.r.action, plannedAction: rb.r.action, panels: ra.r.panels, same: JSON.stringify(booked(a)) === JSON.stringify(booked(b)),
    booked: booked(a).map((e) => e.t), boardRec: rec(a.at(-1)).board, listedToday: Object.values(ta.quests).filter((q) => q.status === 'listed').length, boardsDay: ta.guild.boards, resolvedTyped: resolved(a), resolvedPlanned: resolved(b) };
  // a regenerate / a second send of the same message after a failure: does it ask again?
  if (label === 'fail') {
    const calls = [];
    const r2 = await RT.prepareGenerationAsync(a, content, { type: 'regenerate', llm: llmFor([good], calls) });
    out.fail.regenerate = { action: r2.action, calls, booked: booked(a).map((e) => e.t) };
  }
}
console.log(JSON.stringify(out, null, 1));
