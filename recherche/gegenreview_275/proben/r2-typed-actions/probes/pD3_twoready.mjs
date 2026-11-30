// Probe D3 (Q4): two ready contracts at the Guild hall (s01_stadt@67 and a second contract made from the first); the
// typed turn-in of A in the mixed mode with the text also turning in B, versus free text and the typed turn-in alone.
import { ROOT, content, SC, foldChat, rec, AI, booked, resolved, mixed, typed, planned } from './h.mjs';
import { inject } from './hc.mjs';
const { contractReady } = await import(`${ROOT}/src/v4/guild.js`);
const base0 = structuredClone(SC.s01_stadt.chat.slice(0, 67));
const s0 = foldChat(base0).state;
const A = Object.values(s0.quests).find((q) => q.kind === 'guild_contract' && q.status === 'active');
console.log('A', A.id, A.title, 'count_rule', A.count_rule, 'objectives', JSON.stringify(A.objectives), 'ready', contractReady(s0, content, A, { c: true }).ok);
const ev = rec(base0.findLast((m) => (m.extra?.avereth?.events || []).some((e) => e.t === 'quest.created' && e.d.quest?.id === A.id)) || base0[0])?.events?.find((e) => e.t === 'quest.created' && e.d.quest?.id === A.id);
console.log('A created event found:', !!ev, ev ? Object.keys(ev.d.quest).join(',') : '');
const statusEvents = []; for (const m of base0) for (const e of rec(m)?.events || []) if ((e.t === 'quest.status' || e.t === 'quest.accepted') && (e.d.id === A.id || e.d.quest === A.id)) statusEvents.push(e);
console.log('A status events', JSON.stringify(statusEvents).slice(0, 400));
const B = structuredClone(ev.d.quest); B.id = A.id + '_b'; B.title = A.title + ' (second)';
const base = structuredClone(base0);
inject(base, [{ t: 'quest.created', d: { ...ev.d, quest: B } }, ...statusEvents.map((e) => ({ ...structuredClone(e), d: { ...structuredClone(e.d), ...(e.d.id ? { id: B.id } : {}), ...(e.d.quest ? { quest: B.id } : {}) } }))]);
const s = foldChat(base).state;
const qb = s.quests[B.id];
console.log('B status', qb?.status, 'ready', qb && contractReady(s, content, qb, { c: true }).ok, 'A ready', contractReady(s, content, s.quests[A.id], { c: true }).ok, 'coin', s.entities.pc.sheet.coin_cp);
const out = {};
// 1) typed turn-in of A alone (hud_roleplay)
{ const a = structuredClone(base); await typed(a, { kind: 'quest.turn_in', quest: A.id }, { text: `Abgeben: ${A.title}` }); const t = foldChat(a).state; out.typedA = { resolved: resolved(a), A: t.quests[A.id].status, B: t.quests[B.id].status, coin: t.entities.pc.sheet.coin_cp }; }
// 2) typed turn-in of A, mixed mode, the text turns in B as well
{ const a = structuredClone(base); const text = `I hand in both contracts.`;
  await mixed(a, { kind: 'quest.turn_in', quest: A.id }, { commands: [{ seq: 1, type: 'quest.turn_in', quest: A.id }, { seq: 2, type: 'quest.turn_in', quest: B.id, quote: 'I hand in both contracts' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, { text });
  const t = foldChat(a).state; out.mixedAplusB = { action_error: rec(a.at(-1)).action_error || null, resolved: resolved(a), A: t.quests[A.id].status, B: t.quests[B.id].status, coin: t.entities.pc.sheet.coin_cp }; }
// 3) the same as free text
{ const a = structuredClone(base); await planned(a, [{ type: 'quest.turn_in', quest: A.id }, { type: 'quest.turn_in', quest: B.id }], 'I hand in both contracts.');
  const t = foldChat(a).state; out.freeAplusB = { resolved: resolved(a), A: t.quests[A.id].status, B: t.quests[B.id].status, coin: t.entities.pc.sheet.coin_cp }; }
// 4) typed board.read in mixed mode + the text turns in A (different types)
{ const a = structuredClone(base); await mixed(a, { kind: 'board.read' }, { commands: [{ seq: 1, type: 'board.read', rank: null }, { seq: 2, type: 'quest.turn_in', quest: A.id, quote: 'hand in my contract' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, { text: 'I read the board and hand in my contract.' });
  const t = foldChat(a).state; out.mixedBoardPlusTurnIn = { action_error: rec(a.at(-1)).action_error || null, resolved: resolved(a), A: t.quests[A.id].status, coin: t.entities.pc.sheet.coin_cp }; }
// 5) typed abandon of B, mixed, the text also gives up A
{ const a = structuredClone(base); await mixed(a, { kind: 'quest.abandon', quest: B.id }, { commands: [{ seq: 1, type: 'quest.abandon', quest: B.id }, { seq: 2, type: 'quest.abandon', quest: A.id, quote: 'that one too' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, { text: 'I give it up, and that one too.' });
  out.mixedAbandonBoth = { action_error: rec(a.at(-1)).action_error || null, resolved: resolved(a) }; }
console.log(JSON.stringify(out, null, 1));
