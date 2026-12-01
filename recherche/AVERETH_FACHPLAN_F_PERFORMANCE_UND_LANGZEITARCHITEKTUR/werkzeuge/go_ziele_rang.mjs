// Fachplan F · Gegenprobe F5: Wo standen die Ziele natürlicher `go`-Befehle im heutigen PLACES-Katalog?
// Für jeden archivierten Planner-Befehl `go` mit bestehender Orts-ID: Zustand vor dem Spielerzug falten, die Orts-
// liste des Produkts (`catalogPlaces`) bilden und Rang, Listenlänge und Beziehung des Ziels zum aktuellen Ort
// bestimmen. Nur lesend, keine Modellaufrufe.
//   node go_ziele_rang.mjs --engine <checkout>/avereth-engine --repo <repo> [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine);
const { foldChat } = await import(path.join(ENGINE, 'src/host.js'));
const { catalogPlaces } = await import(path.join(ENGINE, 'src/v4/catalog.js'));
const files = [];
const walk = (d) => { for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else if (/^chat.*\.jsonl$/.test(n)) files.push(p); } };
walk(path.join(args.repo, 'testrun_10b'));
const rel = (s, at, id) => {
    const P = s.places || {}; const here = P[at]; const t = P[id];
    if (!t) return 'unbekannt im Zustand';
    if (t.parent === at) return 'Kind';
    if (here?.parent === id) return 'Elternort';
    if (here?.parent && t.parent === here.parent) return 'Geschwister';
    let a = at, depth = 0; const up = new Set(); while (a && P[a] && depth++ < 12) { up.add(a); a = P[a].parent; }
    let b = id; depth = 0; while (b && P[b] && depth++ < 12) { if (up.has(b)) return 'gleicher Vorfahr (weiter entfernt)'; b = P[b].parent; }
    return 'anderer Zweig';
};
const rows = [], skipped = [];
for (const f of files.sort()) {
    let chat;
    try { chat = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l)); } catch { continue; }
    let whole;
    try { whole = foldChat(chat); } catch (e) { skipped.push([f, 'fold error ' + String(e.message).slice(0, 80)]); continue; }
    if (whole.failures.length) { skipped.push([f, `fold failures ${whole.failures.length}`]); continue; }
    for (let i = 0; i < chat.length; i++) {
        const pl = chat[i].extra?.avereth?.plan;
        if (!pl?.raw) continue;
        for (const raw of pl.raw) {
            let cmds = [];
            try { cmds = JSON.parse(raw).commands || []; } catch { continue; }
            for (const c of cmds) {
                if (c.type !== 'go' || typeof c.to !== 'string') continue;
                const s = foldChat(chat, i).state;
                const at = s.scene?.at;
                const ids = catalogPlaces(s, []).map((x) => x.id ?? x);
                const rank = ids.indexOf(c.to);
                rows.push({ chat: path.relative(args.repo, f), msg: i, build: chat[i].extra?.avereth?.build, at, to: c.to, listed: rank >= 0, rank: rank >= 0 ? rank + 1 : null, list_len: ids.length, relation: c.to === at ? 'aktueller Ort' : rel(s, at, c.to), known_places: Object.values(s.places || {}).filter((p) => p.known !== 'unknown').length });
            }
        }
    }
}
const listed = rows.filter((r) => r.listed);
const out = { go_with_id: rows.length, listed: listed.length, max_rank: Math.max(0, ...listed.map((r) => r.rank)), rank_le_5: listed.filter((r) => r.rank <= 5).length, rank_le_10: listed.filter((r) => r.rank <= 10).length,
    relations: rows.reduce((a, r) => ((a[r.relation] = (a[r.relation] || 0) + 1), a), {}), list_len_max: Math.max(0, ...rows.map((r) => r.list_len)), skipped, rows };
if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
console.log(JSON.stringify({ ...out, rows: undefined, skipped: skipped.length }));
for (const r of rows.filter((x) => !x.listed || x.rank > 8)) console.log(JSON.stringify(r));
