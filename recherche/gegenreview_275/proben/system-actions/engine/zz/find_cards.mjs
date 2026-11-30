// Find archived states with an open free payment card (for the payment-card probe) and with rank-barred gear in the pack.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { content, foldChat, SC, U20 } from './lib.mjs';
import { paymentsModel, inventoryModel } from '../src/ui/model/panes.js';
import { systemPreview } from '../src/ui/model/system_actions.js';
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
function parse(text) { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; }
const sets = [...Object.entries(SC).map(([k, v]) => [`SC.${k}`, v.chat]), ['U20', U20]];
const files = [...walk(ROOT)].filter((f) => /(^|\/)(chat|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f)).sort();
for (const f of files) { const chat = parse(/\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8')); if (chat?.some((m) => m.extra?.avereth?.events?.length)) sets.push([path.relative(ROOT, f), chat]); }
let cards = 0, barred = 0;
const seenB = new Set();
for (const [name, chat] of sets) {
    let st = null;
    for (let i = 0; i < chat.length; i++) {
        const f = foldChat(chat, i + 1, st ? { state: st, index: i } : null);
        if (f.failures.length) break;
        st = f.state; const s = st;
        if (!s.meta?.started || s.meta?.runtime !== 'v4' || !s.scene?.at || !s.entities?.pc?.sheet || s.mode !== 'story') continue;
        if (!(chat[i + 1]?.is_user || i === chat.length - 1)) continue;
        const pm = paymentsModel(s, content);
        if (pm.length && cards < 12) { cards++; console.log(`CARD ${name} @${i}: ${pm.map((p) => `${p.id} ${p.amountText} → ${p.payee} enough=${p.enough}`).join(' ; ')} | next: ${JSON.stringify(String(chat[i + 1]?.mes || '').slice(0, 60))}`); }
        if (s.encounter || s.pending_combat?.length) continue;
        let m; try { m = inventoryModel(s, content); } catch { continue; }
        for (const it of m.groups.flatMap((g) => g.items).filter((x) => x.equippable)) {
            const p = systemPreview(s, content, { type: 'equip', object: it.id });
            if (!p.ok && !seenB.has(`${name}|${it.id}`)) { seenB.add(`${name}|${it.id}`); barred++; if (barred <= 25) console.log(`EQUIP-REFUSED ${name} @${i}: ${it.id} "${it.name}" → ${p.reason}`); }
        }
    }
}
console.log('cards found', cards, 'equippable-but-refused', barred);
