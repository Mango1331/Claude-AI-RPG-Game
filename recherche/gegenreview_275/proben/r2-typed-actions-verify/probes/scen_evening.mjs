// Which UI scenario prefixes (player turns) lie at 18:00-05:59 with a calm hero on ruleset >= 2 (learning possible)?
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const ROOT = process.env.ROOT || '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine';
const { foldChat } = await import(`${ROOT}/src/host.js`);
const SC = JSON.parse(gunzipSync(fs.readFileSync(`${ROOT}/tests/ui/fixtures/scenarios.json.gz`))).scenarios;
const hhmm = (m) => `d${Math.floor(m / 1440) + 1} ${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
for (const [name, sc] of Object.entries(SC)) {
  const chat = sc.chat; const hits = [];
  for (let i = 1; i <= chat.length; i++) {
    if (i < chat.length && !chat[i]?.is_user) continue; // prefixes that end before a player message
    const s = foldChat(chat.slice(0, i)).state;
    if (!s?.clock) continue;
    const h = Math.floor((s.clock.minute % 1440) / 60);
    if ((h >= 18 || h < 6) && s.mode === 'story' && (s.meta?.ruleset ?? 0) >= 2 && !s.encounter && !s.pending_combat?.length) hits.push(`${i}@${hhmm(s.clock.minute)}@${s.scene.at}`);
  }
  console.log(name, 'len', chat.length, 'evening/night calm prefixes:', hits.length, hits.slice(0, 6).join(' | '));
}
