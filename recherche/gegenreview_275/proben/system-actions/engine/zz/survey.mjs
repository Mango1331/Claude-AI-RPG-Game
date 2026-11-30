// Corpus survey (read-only): over the archived chats, at every state between messages:
//  - ground objects that the pane would offer "Aufheben" for (presentModel ground.take) while a living NPC is present
//  - sellers by engine data (offers) and whether the TRADER word list would know them by role/name alone
//  - carried items that #use accepts (restorative or food) and are bound to a quest
// Usage: node zz/survey.mjs <out.json> [maxFiles]
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { content, foldChat } from './lib.mjs';
import { presentModel, inventoryModel } from '../src/ui/model/panes.js';
import { takeBlocked } from '../src/v4/native_actions.js';
import { traderHere } from '../src/v4/planner.js';
import { truth } from '../src/knowledge.js';
import { wareOnSale, carriedObjects } from '../src/v4/trade.js';
import { groundAccess } from '../src/v4/features.js';
import { restoreOf, useOf } from '../src/v4/items.js';
import { normText } from '../src/util.js';
import { placeName } from '../src/v4/domain.js';

const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const [out, maxFiles] = process.argv.slice(2);
const TRADER = /\b(?:shop\w*|store\w*|merchant|trader|dealer|buyer|vendor|monger|broker|chandler|furrier|tanner|smith|apothecar\w*|alchemist|herbalist|pawn\w*|fence|outfitter|stall\w*|exchange|peddler|pedlar|haberdasher|leatherworker|clothier|jeweller|jeweler|innkeeper|keeper)\b/;
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
function parse(text) { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; }
const files = [...walk(ROOT)].filter((f) => /(^|\/)(chat|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f)).sort();
const roleOf = (s, id) => { const e = s.entities[id]; return { id, name: e?.name || null, occ: truth(s, id, 'occupation')[0]?.o || null, role: e?.role || null, desc: (e?.descriptors || []).slice(0, 3) }; };
const roleText = (s, id) => { const e = s.entities?.[id]; return normText([e?.role, e?.occupation, e?.name, ...(e?.descriptors || []), ...Object.values(s.facts || {}).filter((f) => f.s === id && f.p === 'occupation').map((f) => f.o)].filter(Boolean).join(' ')); };

const res = { files: 0, states: 0, takeable: [], sellers: {}, occupations: {}, questPlain: [], groundStats: { offered: 0, tradersBlocked: 0, foesBlocked: 0, sale: 0 }, errors: [] };
const seenTake = new Set(), seenBlocked = new Set(), seenQP = new Set();
let n = 0;
for (const file of files) {
    if (maxFiles && n >= Number(maxFiles)) break;
    let chat;
    try { chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8')); } catch (e) { res.errors.push(`${file}: ${e.message}`); continue; }
    if (!chat || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    n++; res.files++;
    const rel = path.relative(ROOT, file);
    let st = null;
    for (let i = 0; i < chat.length; i++) {
        let f;
        try { f = foldChat(chat, i + 1, st ? { state: st, index: i } : null); } catch (e) { res.errors.push(`${rel}@${i}: ${e.message}`); break; }
        if (f.failures.length) { res.errors.push(`${rel}@${i}: fold failure ${f.failures[0].type}`); break; }
        st = f.state;
        const s = st;
        if (!s.meta?.started || s.meta?.runtime !== 'v4' || !s.scene?.at || !s.entities?.pc?.sheet) continue;
        if (!(chat[i + 1]?.is_user || i === chat.length - 1)) continue; // a decision point: before a player message, or the end
        res.states++;
        // sellers by engine data
        for (const o of Object.values(s.offers || {})) {
            if (!o.seller || o.seller === 'pc' || !s.entities[o.seller] || s.entities[o.seller].kind !== 'npc') continue;
            const goods = (o.lines || []).some((l) => l.kind === 'goods');
            if (!goods) continue;
            const key = `${rel}|${o.seller}`;
            if (!res.sellers[key]) res.sellers[key] = { ...roleOf(s, o.seller), byRole: TRADER.test(roleText(s, o.seller)), place: s.places[o.at]?.name || null, byPlace: TRADER.test(normText(s.places[o.at]?.name || '')), bid: !!o.bid };
        }
        for (const [id, e] of Object.entries(s.entities)) {
            if (e.kind !== 'npc') continue;
            const occ = truth(s, id, 'occupation')[0]?.o;
            if (occ) { const k = normText(occ); res.occupations[k] ||= { n: 0, trader: TRADER.test(k) }; res.occupations[k].n++; }
        }
        let m;
        try { m = presentModel(s, content); } catch (e) { res.errors.push(`${rel}@${i}: presentModel ${e.message}`); continue; }
        const npcs = (s.scene.present || []).filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id].status !== 'dead');
        for (const g of m.ground) {
            const o = s.objects[g.id];
            if (g.sale) { res.groundStats.sale++; continue; }
            if (g.why === 'trader') { if (!seenBlocked.has(`${rel}|${g.id}`)) { seenBlocked.add(`${rel}|${g.id}`); res.groundStats.tradersBlocked++; } continue; }
            if (g.why === 'foes') { res.groundStats.foesBlocked++; continue; }
            if (!g.take) continue;
            const key = `${rel}|${g.id}|${npcs.join(',')}`;
            if (seenTake.has(key)) continue;
            seenTake.add(key);
            res.groundStats.offered++;
            res.takeable.push({ file: rel, at: i, obj: g.id, name: g.name, qty: g.qty, laid: !!o.laid_by_pc, had: !!o.had_pc, how: o.source?.how || null, in: o.in || o.in_name || null, quests: o.for_quests || [], place: placeName(s, s.scene.at), placeKind: s.places[s.scene.at]?.kind || null,
                npcs: npcs.map((id) => ({ ...roleOf(s, id), party: !!(s.party?.members?.[id] && s.party.members[id].mode !== 'left'), trader: traderHere(s, id) })) });
        }
        // quest-bound plain consumables in the pack
        for (const o of carriedObjects(s, content)) {
            if (!(o.for_quests || []).length) continue;
            if (!restoreOf(content, o) && useOf(content, o) !== 'food') continue;
            const key = `${rel}|${o.id}`;
            if (seenQP.has(key)) continue; seenQP.add(key);
            res.questPlain.push({ file: rel, at: i, obj: o.id, name: o.name, qty: o.qty ?? 1, quests: o.for_quests, use: useOf(content, o), restore: !!restoreOf(content, o) });
        }
    }
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
console.log('files', res.files, 'states', res.states, 'takeable-with-or-without-npc', res.takeable.length, 'sellers', Object.keys(res.sellers).length, 'occupations', Object.keys(res.occupations).length, 'questPlain', res.questPlain.length, 'errors', res.errors.length, JSON.stringify(res.groundStats));
