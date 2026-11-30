import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ROOT, content, SC, U20, foldChat } from './h.mjs';
const { hallOf } = await import(`${ROOT}/src/v4/domain.js`);
const { contractReady } = await import(`${ROOT}/src/v4/guild.js`);
const files = process.argv.slice(2);
const chats = [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['u20', U20.chat]];
for (const f of files) { const raw = f.endsWith('.gz') ? gunzipSync(fs.readFileSync(f)).toString() : fs.readFileSync(f, 'utf8'); chats.push([f.split('/').slice(-3).join('/'), raw.split('\n').filter(Boolean).map((l) => JSON.parse(l)).slice(1)]); }
for (const [name, chat] of chats) {
  let hits = 0;
  for (let i = 1; i <= chat.length && hits < 3; i++) {
    if (!chat[i - 1]?.is_user === false) continue;
    let s; try { s = foldChat(chat, i).state; } catch { continue; }
    if (!s?.quests) continue;
    const act = Object.values(s.quests).filter((q) => q.kind === 'guild_contract' && q.status === 'active');
    if (act.length >= 2 && hallOf(s, s.scene?.at)) { const ready = act.filter((q) => contractReady(s, content, q, { c: true }).ok).length; console.log(name, i, 'active', act.length, 'ready', ready, s.scene.at); hits++; }
  }
}
