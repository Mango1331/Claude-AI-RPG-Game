// Independent scan (r2-typed-actions-verify): in every archived real chat, the planner's activity commands with an
// `until` (free text), the clock before the turn, and the minutes the record booked. Also the share of player turns
// whose clock lies 18:00-05:59 (how often a player acts at that hour at all).
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { execSync } from 'node:child_process';
const ROOT = process.env.ROOT || '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine';
const { rec, foldChat } = await import(`${ROOT}/src/host.js`);
const files = execSync(`find /home/user/Claude-AI-RPG-Game/testrun_10b \\( -name 'chat.jsonl' -o -name '*.chat.jsonl.gz' -o -name 'chat.jsonl.gz' \\)`).toString().trim().split('\n');
const out = { files: files.length, until_acts: [], learn_acts: 0, learn_acts_by_hour: {}, player_turns: 0, turns_by_band: { '06-17': 0, '18-18': 0, '19-21': 0, '22-05': 0 } };
const hhmm = (m) => `d${Math.floor(m / 1440) + 1} ${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
for (const f of files) {
  let raw = fs.readFileSync(f); if (f.endsWith('.gz')) raw = gunzipSync(raw);
  const chat = raw.toString('utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).slice(1);
  // clock per message: fold incrementally only where needed (cheap approach: fold prefix at player turns sampled)
  let lastClock = null;
  for (let i = 0; i < chat.length; i++) {
    const r = rec(chat[i]);
    if (!r) continue;
    const ci = r.events.find((e) => e.t === 'cmd.interpreted');
    if (!ci) continue;
    out.player_turns++;
    const acts = (ci.d.commands || []).filter((c) => c.type === 'activity');
    const learn = acts.filter((c) => ['study', 'train'].includes(c.kind));
    const withUntil = acts.filter((c) => c.until);
    let before = null;
    // fold the prefix before this message for the clock (only every message with a cmd record: ok for size)
    try { before = foldChat(chat.slice(0, i)).state?.clock?.minute ?? null; } catch { before = null; }
    if (before != null) {
      const h = Math.floor((before % 1440) / 60);
      out.turns_by_band[h >= 6 && h < 18 ? '06-17' : h === 18 ? '18-18' : h >= 19 && h < 22 ? '19-21' : '22-05']++;
    }
    if (learn.length) { out.learn_acts++; if (before != null) { const h = Math.floor((before % 1440) / 60); out.learn_acts_by_hour[h] = (out.learn_acts_by_hour[h] || 0) + 1; } }
    for (const c of withUntil) {
      const mins = r.events.filter((e) => e.t === 'time.advanced').map((e) => `${e.d.minutes}:${e.d.why}`);
      out.until_acts.push({ file: f.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', ''), i, kind: c.kind, until: c.until, learn: c.learn ?? null, before: before != null ? hhmm(before) : null, booked: mins.join(','), quote: String(c.quote || '').slice(0, 90) });
    }
  }
}
console.log(JSON.stringify(out, null, 1));
