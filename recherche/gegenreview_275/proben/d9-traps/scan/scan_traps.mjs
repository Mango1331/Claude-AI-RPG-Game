// Records only: how often do real chats hold hidden hazards (feature.set, kind hazard, hidden true), and spring conditionals?
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const root = process.argv[2];
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const files = [...walk(root)].filter((f) => /(^|\/)(chat(-\d+)?|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f));
let chats = 0, withHidden = 0, hiddenTraps = 0, springs = 0, springTurns = 0, stops = 0; const seenChat = new Set(); const rows = [];
for (const f of files) {
    let text; try { text = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
    const msgs = []; let bad = false;
    for (const line of text.split('\n')) { if (!line.trim()) continue; try { const o = JSON.parse(line); if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } catch { bad = true; break; } }
    if (bad || !msgs.some((m) => m.extra?.avereth?.events?.length)) continue;
    const key = msgs.slice(0, 12).map((m) => String(m.mes).slice(0, 80)).join('|') + '#' + msgs.length;
    if (seenChat.has(key)) continue; seenChat.add(key);
    chats++;
    const ids = new Set(); let sp = 0, st = 0;
    for (const m of msgs) for (const e of m.extra?.avereth?.events || []) {
        if (e.t === 'feature.set' && e.d?.feature?.kind === 'hazard' && e.d.feature.hidden === true && (e.d.feature.history || []).length <= 1) ids.add(e.d.feature.id);
        if (e.t === 'outcome.recorded') { const k = (e.d?.outcome?.conditionals || []).filter((x) => x.kind === 'spring'); if (k.length) { sp += k.length; springTurns++; } if ((e.d?.outcome?.auth?.gos || []).some((g) => g.stop)) st++; }
    }
    if (ids.size) { withHidden++; hiddenTraps += ids.size; rows.push(`${path.relative(root, f).slice(0, 70)}: hidden hazards ${ids.size}, spring conditionals ${sp}, GO stops ${st}`); }
    springs += sp; stops += st;
}
console.log(JSON.stringify({ uniqueChats: chats, chatsWithHiddenHazard: withHidden, hiddenHazards: hiddenTraps, springConditionals: springs, turnsWithSpring: springTurns, goStops: stops }));
console.log(rows.join('\n'));
