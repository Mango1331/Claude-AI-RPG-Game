// Records only: GO turns whose target is a room id of a dungeon (loc.<dungeon>.<room>, mode 'dungeon'): how did the
// extractor report the arrival: by the id, or "in other words" as a new place object?
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const root = process.argv[2];
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const files = [...walk(root)].filter((f) => /(^|\/)(chat(-\d+)?|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f));
const seen = new Set(); const T = { roomGoTurns: 0, arriveById: 0, arriveByWords: 0, noArrive: 0, sectionGo: 0, sectionByWords: 0, sectionById: 0 }; const ex = [];
for (const f of files) {
    let text; try { text = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
    const msgs = []; let bad = false;
    for (const line of text.split('\n')) { if (!line.trim()) continue; try { const o = JSON.parse(line); if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } catch { bad = true; break; } }
    if (bad) continue;
    for (let i = 0; i < msgs.length - 1; i++) {
        const p = msgs[i], a = msgs[i + 1];
        if (!p.is_user || a.is_user) continue;
        const o = p.extra?.avereth?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const gos = o?.auth?.gos || []; const raw = a.extra?.avereth?.extraction?.raw;
        if (!gos.length || !raw?.deltas) continue;
        const key = crypto.createHash('md5').update(String(p.mes) + '|' + String(a.mes).slice(0, 400)).digest('hex');
        if (seen.has(key)) continue; seen.add(key);
        const arr = raw.deltas.filter((d) => d?.type === 'arrive' && !d.forced_by);
        if (gos.some((g) => g.section)) { T.sectionGo++; if (arr.some((d) => typeof d.at === 'object')) T.sectionByWords++; else if (arr.length) T.sectionById++; continue; }
        const g = gos.find((x) => x.mode === 'dungeon' && typeof x.to === 'string' && x.to.split('.').length >= 3);
        if (!g) continue;
        T.roomGoTurns++;
        if (!arr.length) T.noArrive++;
        else if (arr.some((d) => d.at && typeof d.at === 'object')) { T.arriveByWords++; if (ex.length < 8) ex.push({ f: path.relative(root, f).slice(0, 60), i, to: g.to, at: arr.map((d) => typeof d.at === 'string' ? d.at : JSON.stringify(d.at).slice(0, 120)) }); }
        else T.arriveById++;
    }
}
console.log(JSON.stringify(T)); console.log(JSON.stringify(ex, null, 1));
