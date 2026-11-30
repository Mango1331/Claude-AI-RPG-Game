// F3 frequency: in every archived chat (records only, no fold), player turns that start inside a Dungeon room and
// authorize a GO to ANOTHER Dungeon (its root id), and where the following reply put him (gate or inside).
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const base = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/chat[^/]*\.jsonl(\.gz)?$/i.test(e.name) || /ORIGINAL_CHAT[^/]*\.jsonl$/.test(e.name)) files.push(p); } })(base);
const ROOM = /^(loc\.[a-z0-9_]+)\.l\d+_s\d+$/;
let chats = 0, turnsInside = 0, goOther = 0, endInside = 0, endGate = 0, endElse = 0, goOtherGateFirst = 0, goFromGateOther = 0;
const ex = [];
for (const f of files) {
    let t; try { t = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
    const msgs = t.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && typeof m === 'object' && 'mes' in m);
    if (!msgs.length) continue; chats++;
    let at = null;
    for (let i = 0; i < msgs.length; i++) {
        const m = msgs[i], r = m.extra?.avereth;
        if (m.is_user) {
            const o = r?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
            const room = at && ROOM.exec(at);
            if (room && o) {
                turnsInside++;
                for (const g of o.auth?.gos || []) {
                    const to = typeof g.to === 'string' ? g.to : null;
                    const otherRoot = to && !to.startsWith(room[1]) && (g.enter?.root === to || ROOM.test(to + '.l1_s1')) && g.enter?.root && g.enter.root !== room[1] ? g.enter.root : null;
                    if (!otherRoot) continue;
                    goOther++; if (g.way_in || g.enter?.gate) goOtherGateFirst++;
                    // where the next reply put him
                    let after = at;
                    for (let j = i + 1; j < msgs.length && !msgs[j].is_user; j++) for (const e of msgs[j].extra?.avereth?.events || []) if (e.t === 'scene.moved' && e.d?.at) after = e.d.at;
                    const where = after?.startsWith(otherRoot + '.') ? 'inside' : after === otherRoot ? 'gate' : 'else';
                    if (where === 'inside') endInside++; else if (where === 'gate') endGate++; else endElse++;
                    if (ex.length < 20) ex.push(`${path.relative(base, f)} #${i} from ${at} -> GO ${to} (gate:${!!(g.way_in || g.enter?.gate)}) reply at ${after} [${where}] ${JSON.stringify(String(m.mes).slice(0, 80))}`);
                }
            }
        }
        for (const e of r?.events || []) if (e.t === 'scene.moved' && e.d?.at) at = e.d.at;
    }
}
console.log(JSON.stringify({ files: files.length, chats, turnsInside, goOther, goOtherGateFirst, endInside, endGate, endElse }, null, 1));
for (const e of ex) console.log(e);
