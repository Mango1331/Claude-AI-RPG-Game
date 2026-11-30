// Survey 2: the ground objects the trader/foes guard blocks in the corpus, and why the person counts as a trader.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { content, foldChat } from './lib.mjs';
import { presentModel } from '../src/ui/model/panes.js';
import { traderHere } from '../src/v4/planner.js';
import { truth } from '../src/knowledge.js';
import { normText } from '../src/util.js';
import { placeName } from '../src/v4/domain.js';
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const TRADER = /\b(?:shop\w*|store\w*|merchant|trader|dealer|buyer|vendor|monger|broker|chandler|furrier|tanner|smith|apothecar\w*|alchemist|herbalist|pawn\w*|fence|outfitter|stall\w*|exchange|peddler|pedlar|haberdasher|leatherworker|clothier|jeweller|jeweler|innkeeper|keeper)\b/;
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
function parse(text) { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; }
const files = [...walk(ROOT)].filter((f) => /(^|\/)(chat|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f)).sort();
const seen = new Set();
for (const file of files) {
    const chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8'));
    if (!chat || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    const rel = path.relative(ROOT, file).replace(/\/chat.*|\/originals.*/, '');
    let st = null;
    for (let i = 0; i < chat.length; i++) {
        const f = foldChat(chat, i + 1, st ? { state: st, index: i } : null);
        if (f.failures.length) break;
        st = f.state; const s = st;
        if (!s.meta?.started || s.meta?.runtime !== 'v4' || !s.scene?.at || !s.entities?.pc?.sheet) continue;
        if (!(chat[i + 1]?.is_user || i === chat.length - 1)) continue;
        const m = presentModel(s, content);
        for (const g of m.ground.filter((x) => x.why === 'trader' || x.sale)) {
            const key = `${rel}|${g.id}|${g.why}|${g.sale}`; if (seen.has(key)) continue; seen.add(key);
            const npcs = (s.scene.present || []).filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id].status !== 'dead');
            const why = npcs.filter((id) => traderHere(s, id)).map((id) => {
                const e = s.entities[id];
                const role = normText([e?.role, e?.occupation, e?.name, ...(e?.descriptors || []), ...Object.values(s.facts || {}).filter((x) => x.s === id && x.p === 'occupation').map((x) => x.o)].filter(Boolean).join(' '));
                return `${e.name || id} [occ ${truth(s, id, 'occupation')[0]?.o}] ${TRADER.test(role) ? 'by role word' : TRADER.test(normText(s.places[s.scene.at]?.name || '')) ? 'by place word' : 'by open offer only'}`;
            });
            console.log(`${rel.slice(0, 42)} @${i} | ${g.name} x${g.qty} | ${g.sale ? 'WARE (handler refuses)' : 'trader guard'} | place: ${placeName(s, s.scene.at)} | ${why.join(' ; ')}`);
        }
    }
}
