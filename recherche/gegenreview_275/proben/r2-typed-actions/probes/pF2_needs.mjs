import { content, foldChat, rec, booked, resolved } from './h.mjs';
import { withPrimer, typedL, ACT } from './hc.mjs';
const a = withPrimer();
const q = Object.values(foldChat(a).state.quests).find((x) => x.status === 'active');
const first = { seq: 1, type: 'quest.turn_in', quest: q.id, quote: 'I turn in my contract' };
const bound = { seq: 2, ...ACT('study', { material: 'obj.primer', minutes: 60 }), needs: 1 };
await typedL(a, { kind: 'study', material: 'obj.primer', minutes: 60 }, { mode: 'hud_free', text: 'I turn in my contract, then I read.', plan: { commands: [first, bound], hud_binding: { id: 'sel-1', decision: 'use', seqs: [2] } } });
const r = rec(a.at(-1));
console.log(JSON.stringify({ action_error: r.action_error || null, interpFailed: r.interp?.failed, err: r.interp?.error || r.plan?.error, ran: (r.events || []).find((e) => e.t === 'cmd.interpreted')?.d.commands?.map((c) => [c.seq, c.type, c.needs ?? null]), resolved: resolved(a), minutes: booked(a).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes) }, null, 1));
