// Probe E2 (Q5): reading the board in a hall while a contract is ready: what the narrator is told about the contract.
import { content, SC, foldChat, rec, typed, booked, resolved, outcome } from './h.mjs';
const a = structuredClone(SC.s01_stadt.chat.slice(0, 67));
const s = foldChat(a).state, A = Object.values(s.quests).find((q) => q.kind === 'guild_contract' && q.status === 'active');
const { r } = await typed(a, { kind: 'board.read' }, { text: 'Gildenbrett lesen' });
const ctx = r.context?.text || JSON.stringify(r.context || {});
const lines = ctx.split('\n').filter((l) => l.includes(A.title) || /ready|turn(s|ed)? in|desk/i.test(l));
console.log('action', r.action, 'resolved', resolved(a), 'booked', booked(a).map((e) => e.t));
console.log(lines.map((l) => l.slice(0, 300)).join('\n'));
