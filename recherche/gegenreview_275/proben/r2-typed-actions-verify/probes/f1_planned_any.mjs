// The planner's own command "until evening" (free text) at the same real evening states: minutes booked on this build.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ROOT, content, SC, foldChat, rec, send, hhmm } from './vh.mjs';
const load = (f) => { let raw = fs.readFileSync(f); if (f.endsWith('.gz')) raw = gunzipSync(raw); return raw.toString('utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).slice(1); };
const T = '/home/user/Claude-AI-RPG-Game/testrun_10b/';
const heron = load(T + 'openrouter-20261127-heron-250/chat.jsonl.gz');
const out = {};
for (const [name, chat, i, cmd] of [
  ['heron@91 study until evening', heron, 91, { kind: 'study', material: 'obj.t87.primer_of_mend' }],
  ['s01@73 train STR until evening', SC.s01_stadt.chat, 73, { kind: 'train', learn: 'STR' }],
]) {
  const b = structuredClone(chat.slice(0, i)); const s = foldChat(b).state;
  const full = { type: 'activity', kind: cmd.kind, what: null, minutes: null, until: 'evening', learn: cmd.learn ?? null, learn_rank: null, teacher: null, tags: null, aspects: null, material: cmd.material ?? null, quote: 'until evening' };
  const r = await send(b, { text: `I ${cmd.kind} until evening.`, plan: { commands: [{ seq: 1, ...full }] } });
  const ev = rec(b.at(-1))?.events || [];
  out[name] = { clock: hhmm(s.clock.minute), error: r.error, resolved: r.resolved, booked_min: ev.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), clock_after: hhmm(foldChat(b).state.clock.minute) };
}
console.log(ROOT.includes('p270') ? 'BUILD .270' : 'BUILD .275', JSON.stringify(out, null, 1));
