// The documented §9 gap (a second learning session of the same goal under the other kind is no duplicate in mixed mode)
// combined with "Bis zum Abend": real state heron-250@99 (d2 08:00, guild hall, goal learn.1 = Primer of Mend open).
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ROOT, content, foldChat, rec, AI, send, hhmm } from './vh.mjs';
const { growthModel, durationFields } = await import(`${ROOT}/src/ui/model/growth.js`);
const load = (f) => { let raw = fs.readFileSync(f); if (f.endsWith('.gz')) raw = gunzipSync(raw); return raw.toString('utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).slice(1); };
const chat = load('/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261127-heron-250/chat.jsonl.gz');
const base = structuredClone(chat.slice(0, 99)); const s = foldChat(base).state; const g = growthModel(s, content);
const out = { clock: hhmm(s.clock.minute), goals: g.learning.goals, manuals: g.learning.manuals };
const goal = g.learning.goals[0].id, primer = g.learning.manuals[0].id;
const sel = { kind: 'train', learn: goal, ...durationFields('until:evening') }; // the pane's "Weiterlernen" with "Bis zum Abend"
const host = { seq: 1, type: 'activity', kind: 'train', what: null, minutes: null, until: 'evening', learn: goal, learn_rank: null, teacher: null, tags: null, aspects: null, material: null };
const extra = { seq: 2, type: 'activity', kind: 'study', what: null, minutes: null, until: 'evening', learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: primer, quote: 'I pore over the primer until evening' };
const fake = async (q) => { if (String(q.purpose).startsWith('forge')) return JSON.stringify({ skills: [] }); throw new Error('x'); };
for (const [k, args] of Object.entries({
  roleplay: { text: 'I pore over the primer until evening.', selection: sel },
  mixed_second_session: { text: 'I pore over the primer until evening.', selection: sel, mode: 'hud_free', plan: { commands: [host, extra], hud_binding: { id: 'sel-v', decision: 'use', seqs: [1] } } },
})) {
  const a = structuredClone(base); const r = await send(a, args); const ev = rec(a.at(-1))?.events || [];
  out[k] = { action_error: r.action_error, resolved: r.resolved, calls: r.calls, booked_min: ev.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), clock_after: hhmm(foldChat(a).state.clock.minute) };
}
console.log(JSON.stringify(out, null, 1));
