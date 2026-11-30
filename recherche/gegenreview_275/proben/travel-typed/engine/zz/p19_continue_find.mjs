import { content, SC, U20, foldChat } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
import { journeyReady } from '../src/v4/catalog.js';
import { continueOptions } from '../src/v4/intents.js';
import fs from 'node:fs'; import path from 'node:path';
// more chats: every chat.jsonl(.gz) below testrun_10b (bounded)
const extra = [];
const walk = (d, depth = 0) => { if (depth > 4) return; for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p, depth + 1); else if (/chat\.jsonl(\.gz)?$/.test(f.name)) extra.push(p); } };
walk('/home/user/Claude-AI-RPG-Game/testrun_10b');
const all = [...new Set([...CHATS.map((c) => '/home/user/Claude-AI-RPG-Game/testrun_10b/' + c), ...extra])].slice(0, 400);
let found = 0, scanned = 0;
for (const c of all) {
    let chat; try { chat = loadChat(c); } catch { continue; }
    scanned++;
    for (let i = chat.length - 1; i >= 0 && found < 12; i -= 2) {
        if (chat[i].is_user) continue;
        let s; try { s = foldChat(chat.slice(0, i + 1)).state; } catch { break; }
        if (!s?.entities?.pc?.sheet || s.mode !== 'story') continue;
        const r = journeyReady(s, { c: true });
        if (r) { found++; console.log(c.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', ''), '@' + i, 'at', s.scene.at, JSON.stringify(r), '| continueOptions', continueOptions(s, { c: true }).length); break; }
    }
}
console.log({ scanned, found });
