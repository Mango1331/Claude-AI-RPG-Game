// E1 sheet 11 (migration): stored events fold unchanged; booked turns do not change. The same archived chats folded by
// the engine named in ENGINE; prints one hash line per chat prefix (run on p270 and p275, then diff the outputs).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { foldChat, FX, SC, loadChatJsonl, ENGINE } from './lib.mjs';
const canon = (x) => JSON.stringify(x, (_k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, v[k]])) : v));
const chats = [['user20', FX.chat], ...Object.entries(SC).map(([k, v]) => [k, v.chat])];
const root = '/home/user/Claude-AI-RPG-Game/testrun_10b';
for (const d of fs.readdirSync(root).sort()) for (const f of ['chat.jsonl.gz', 'chat.jsonl']) { const p = path.join(root, d, f); if (fs.existsSync(p)) { try { chats.push([d, loadChatJsonl(p)]); } catch {} break; } }
const long = path.join(root, 'archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz');
if (fs.existsSync(long)) chats.push(['guild-warrior-843', loadChatJsonl(long)]);
let lines = 0;
for (const [name, chat] of chats) {
    const step = Math.max(1, Math.floor(chat.length / 12));
    for (let n = chat.length; n > 1; n -= step) {
        let line;
        try { const f = foldChat(chat.slice(0, n)); line = `${crypto.createHash('sha1').update(canon(f.state)).digest('hex').slice(0, 16)} errors=${(f.errors || []).length} failures=${(f.failures || []).length}`; }
        catch (e) { line = 'THROW ' + String(e.message).slice(0, 80); }
        console.log(`${name}#${n} ${line}`); lines++;
    }
}
console.error(`engine ${ENGINE}: ${chats.length} chats, ${lines} prefixes`);
