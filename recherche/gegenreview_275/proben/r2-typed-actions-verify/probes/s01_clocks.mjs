import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const ROOT = process.env.ROOT || '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine';
const { foldChat } = await import(`${ROOT}/src/host.js`);
const SC = JSON.parse(gunzipSync(fs.readFileSync(`${ROOT}/tests/ui/fixtures/scenarios.json.gz`))).scenarios;
const chat = SC.s01_stadt.chat;
const hhmm = (m) => `d${Math.floor(m / 1440) + 1} ${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const rows = [];
for (let i = 40; i <= 80; i++) { if (!chat[i]?.is_user) continue; const s = foldChat(chat.slice(0, i)).state; rows.push(`${i}:${hhmm(s.clock.minute)}:${s.scene.at.replace('loc.ashbridge.','')}:${String(chat[i].mes).slice(0,50)}`); }
console.log(rows.join('\n'));
const s = foldChat(chat.slice(0, 73)).state;
console.log('ruleset', s.meta?.ruleset, 'skills', Object.keys(s.entities.pc.sheet.skills || {}), 'quests', Object.entries(s.quests||{}).map(([k,q])=>k+':'+q.status).join(','));
