// F2 verification: two genuinely different contracts, both accepted through the real typed quest.accept path at the
// Ashbridge hall (s01_stadt@67, contract A "Clear Mossback Warrens Level 1" active and ready). Then: typed turn-in of A
// in the mixed mode while the text also hands in / gives up the other contract; free text of the same; same-contract
// restatement (intended refusal); turn-in + abandon of another contract (different types).
import { ROOT, content, SC, foldChat, rec, AI, send, reply } from './vh.mjs';
const { contractReady } = await import(`${ROOT}/src/v4/guild.js`);
const base0 = structuredClone(SC.s01_stadt.chat.slice(0, 67));
const s0 = foldChat(base0).state;
const A = Object.values(s0.quests).find((q) => q.kind === 'guild_contract' && q.status === 'active');
const listed = Object.values(s0.quests).filter((q) => q.status === 'listed').map((q) => q.id);
const out = { A: A.id, A_ready: contractReady(s0, content, A, { c: true }).ok, listed, accept: [] };
// accept up to two different listed contracts through the typed accept (an existing .270 selection type)
const base = structuredClone(base0);
for (const id of listed) {
  const v = AI.validateActionSelection({ id: 'x', kind: 'quest.accept', quest: id }, foldChat(base).state, content);
  if (!v.ok) { out.accept.push({ id, refused: v.reason }); continue; }
  const r = await send(base, { text: `Annehmen: ${id}`, selection: { kind: 'quest.accept', quest: id } });
  reply(base);
  out.accept.push({ id, resolved: r.resolved, calls: r.calls });
  if (Object.values(foldChat(base).state.quests).filter((q) => q.status === 'active').length >= 3) break;
}
const s = foldChat(base).state;
const active = Object.values(s.quests).filter((q) => q.status === 'active').map((q) => q.id);
out.active = active;
const others = active.filter((id) => id !== A.id);
const B = others[0], C = others[1] || null;
out.B = B; out.C = C;
out.check_turnin_A = AI.validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: A.id }, s, content).ok;
const st = (chat) => { const t = foldChat(chat).state; return { A: t.quests[A.id].status, B: t.quests[B].status, C: C ? t.quests[C].status : null, coin: t.entities.pc.sheet.coin_cp }; };
const bind = { id: 'sel-v', decision: 'use', seqs: [1] };
const run = async (name, args) => { const a = structuredClone(base); const r = await send(a, args); out[name] = { action_error: r.action_error, error: r.error, resolved: r.resolved, calls: r.calls, after: st(a) }; };
await run('typed_A_roleplay', { text: 'Abgeben: A', selection: { kind: 'quest.turn_in', quest: A.id } });
await run('mixed_A_plus_turnin_B', { text: 'I hand in the warrens contract, and the boar one as well.', selection: { kind: 'quest.turn_in', quest: A.id }, mode: 'hud_free',
  plan: { commands: [{ seq: 1, type: 'quest.turn_in', quest: A.id }, { seq: 2, type: 'quest.turn_in', quest: B, quote: 'and the boar one as well' }], hud_binding: bind } });
await run('free_A_plus_turnin_B', { text: 'I hand in the warrens contract, and the boar one as well.',
  plan: { commands: [{ seq: 1, type: 'quest.turn_in', quest: A.id, quote: 'I hand in the warrens contract' }, { seq: 2, type: 'quest.turn_in', quest: B, quote: 'and the boar one as well' }] } });
await run('mixed_A_plus_abandon_B', { text: 'I hand in the warrens contract and give up the boar one.', selection: { kind: 'quest.turn_in', quest: A.id }, mode: 'hud_free',
  plan: { commands: [{ seq: 1, type: 'quest.turn_in', quest: A.id }, { seq: 2, type: 'quest.abandon', quest: B, quote: 'give up the boar one' }], hud_binding: bind } });
await run('mixed_A_restated_same', { text: 'I hand in the warrens contract. Yes, the warrens one.', selection: { kind: 'quest.turn_in', quest: A.id }, mode: 'hud_free',
  plan: { commands: [{ seq: 1, type: 'quest.turn_in', quest: A.id }, { seq: 2, type: 'quest.turn_in', quest: A.id, quote: 'Yes, the warrens one' }], hud_binding: bind } });
if (C) {
  await run('mixed_abandon_B_plus_abandon_C', { text: 'I give up this one and the other one too.', selection: { kind: 'quest.abandon', quest: B }, mode: 'hud_free',
    plan: { commands: [{ seq: 1, type: 'quest.abandon', quest: B }, { seq: 2, type: 'quest.abandon', quest: C, quote: 'the other one too' }], hud_binding: bind } });
  await run('free_abandon_B_plus_C', { text: 'I give up this one and the other one too.',
    plan: { commands: [{ seq: 1, type: 'quest.abandon', quest: B, quote: 'I give up this one' }, { seq: 2, type: 'quest.abandon', quest: C, quote: 'the other one too' }] } });
}
// the analogous decided GO rule (UI-R1 point 3), pure function: another destination stays allowed
const goSel = { selection: { id: 'g', kind: 'go', to: 'loc.x' }, text: 't' };
out.pure_go_other_dest = AI.reconcileHudPlan(goSel, [{ seq: 1, type: 'go', to: 'loc.x' }, { seq: 2, type: 'go', to: 'loc.y', quote: 't' }], { id: 'g', decision: 'use', seqs: [1] }).ok;
out.pure_go_same_dest = AI.reconcileHudPlan(goSel, [{ seq: 1, type: 'go', to: 'loc.x' }, { seq: 2, type: 'go', to: 'loc.x', quote: 't' }], { id: 'g', decision: 'use', seqs: [1] }).ok;
const tiSel = { selection: { id: 't', kind: 'quest.turn_in', quest: 'quest.a' }, text: 't' };
out.pure_turnin_other = AI.reconcileHudPlan(tiSel, [{ seq: 1, type: 'quest.turn_in', quest: 'quest.a' }, { seq: 2, type: 'quest.turn_in', quest: 'quest.b', quote: 't' }], { id: 't', decision: 'use', seqs: [1] });
const brSel = { selection: { id: 'b', kind: 'board.read' }, text: 't' };
out.pure_board_other_rank = AI.reconcileHudPlan(brSel, [{ seq: 1, type: 'board.read', rank: null }, { seq: 2, type: 'board.read', rank: 'Iron', quote: 't' }], { id: 'b', decision: 'use', seqs: [1] });
const acSel = { selection: { id: 'q', kind: 'quest.accept', quest: 'quest.a' }, text: 't' };
out.pure_accept_other = AI.reconcileHudPlan(acSel, [{ seq: 1, type: 'quest.accept', quest: 'quest.a' }, { seq: 2, type: 'quest.accept', quest: 'quest.b', quote: 't' }], { id: 'q', decision: 'use', seqs: [1] }).ok;
console.log(JSON.stringify(out, null, 1));
