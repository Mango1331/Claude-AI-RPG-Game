// Survey 4: decision points where a person who has sold goods in this very campaign (an offer with goods lines, engine
// data) is present and alive, and the guard of #take does not take anyone present for a trader.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { content, foldChat } from './lib.mjs';
import { traderHere } from '../src/v4/planner.js';
import { truth } from '../src/knowledge.js';
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
function parse(text) { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; }
const files = [...walk(ROOT)].filter((f) => /(^|\/)(chat|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f)).sort();
let points = 0, sellerPresent = 0, unguarded = 0; const by = {}; const chats = new Set(), chatsAll = new Set();
for (const file of files) {
    const chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8'));
    if (!chat || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    const rel = path.relative(ROOT, file);
    let st = null;
    for (let i = 0; i < chat.length; i++) {
        const f = foldChat(chat, i + 1, st ? { state: st, index: i } : null);
        if (f.failures.length) break;
        st = f.state; const s = st;
        if (!s.meta?.started || s.meta?.runtime !== 'v4' || !s.scene?.at || !s.entities?.pc?.sheet || s.mode !== 'story' || s.encounter || s.pending_combat?.length) continue;
        if (!(chat[i + 1]?.is_user || i === chat.length - 1)) continue;
        points++;
        const sold = new Set(Object.values(s.offers || {}).filter((o) => !o.bid && o.seller && (o.lines || []).some((l) => l.kind === 'goods')).map((o) => o.seller));
        const here = (s.scene.present || []).filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id].status !== 'dead');
        const sellers = here.filter((id) => sold.has(id));
        if (!sellers.length) continue;
        sellerPresent++; chatsAll.add(rel);
        if (here.some((id) => traderHere(s, id))) continue;
        unguarded++; chats.add(rel);
        for (const id of sellers) { const k = `${truth(s, id, 'occupation')[0]?.o || s.entities[id].descriptors?.[0] || '?'} @ ${s.places[s.scene.at]?.name}`; by[k] = (by[k] || 0) + 1; }
    }
}
console.log(`story decision points ${points}; with a goods seller (by offers) present ${sellerPresent} in ${chatsAll.size} chats; of these the guard sees no trader at ${unguarded} points in ${chats.size} chats`);
for (const [k, n] of Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 25)) console.log(String(n).padStart(4), k.slice(0, 130));
