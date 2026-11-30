// The archived free-text learning turns (study/train): clock before, the planner's duration, the minutes booked.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { execSync } from 'node:child_process';
const ROOT = process.env.ROOT || '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine';
const { rec, foldChat } = await import(`${ROOT}/src/host.js`);
const files = execSync(`find /home/user/Claude-AI-RPG-Game/testrun_10b \\( -name 'chat.jsonl' -o -name '*.chat.jsonl.gz' -o -name 'chat.jsonl.gz' \\)`).toString().trim().split('\n');
const hhmm = (m) => `d${Math.floor(m / 1440) + 1} ${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const rows = [];
for (const f of files) {
  let raw = fs.readFileSync(f); if (f.endsWith('.gz')) raw = gunzipSync(raw);
  const chat = raw.toString('utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).slice(1);
  for (let i = 0; i < chat.length; i++) {
    const r = rec(chat[i]); if (!r) continue;
    const ci = r.events.find((e) => e.t === 'cmd.interpreted'); if (!ci) continue;
    const learn = (ci.d.commands || []).filter((c) => c.type === 'activity' && ['study', 'train'].includes(c.kind));
    if (!learn.length) continue;
    const before = foldChat(chat.slice(0, i)).state?.clock?.minute;
    for (const c of learn) rows.push({ file: f.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', ''), i, kind: c.kind, minutes: c.minutes ?? null, until: c.until ?? null, learn: c.learn ?? null, before: before != null ? hhmm(before) : null,
      booked: r.events.filter((e) => e.t === 'time.advanced').map((e) => `${e.d.minutes}:${e.d.why}`).join(','), mes: String(chat[i].mes || '').slice(0, 120), quote: String(c.quote || '').slice(0, 100) });
  }
}
console.log(JSON.stringify(rows, null, 1));
