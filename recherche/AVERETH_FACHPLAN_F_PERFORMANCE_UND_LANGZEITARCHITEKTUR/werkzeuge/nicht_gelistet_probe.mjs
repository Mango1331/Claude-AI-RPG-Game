// Fachplan F · Gegenprobe F5/ENT-267: Was macht der Produktpfad, wenn der Planner einen bekannten, aber nicht in
// PLACES gelisteten Ort nur beim Namen nennt (`go` mit `{new: Name}`)? Ergebnis je Probe: Auflösung auf die bestehende
// ID, Rückfrage/Ablehnung oder ein neu angelegter Ort (Duplikat). Geskriptete Planner-Antwort, keine Modellaufrufe.
//   node nicht_gelistet_probe.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> [--n 12] [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine);
const imp = (p) => import(path.join(ENGINE, p));
const { prepareGenerationAsync } = await imp('src/v4/runtime.js');
const { foldChat, messageEvents } = await imp('src/host.js');
const { catalogPlaces } = await imp('src/v4/catalog.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', n), 'utf8')));
const base = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const s0 = foldChat(base).state;
const listed = new Set(catalogPlaces(s0, []).map((x) => x.id ?? x));
const at = s0.scene.at;
const known = Object.values(s0.places).filter((p) => p.known !== 'unknown' && p.id !== at && p.kind !== 'realm' && p.name);
const unlisted = known.filter((p) => !listed.has(p.id));
// spread the sample over kinds
const byKind = {};
for (const p of unlisted) (byKind[p.kind] ||= []).push(p);
const sample = [];
for (let r = 0; sample.length < Number(args.n || 12) && r < 50; r++) for (const k of Object.keys(byKind)) if (byKind[k][r] && sample.length < Number(args.n || 12)) sample.push(byKind[k][r]);
const rows = [];
for (const p of sample) {
    const chat = structuredClone(base);
    const quote = `I make my way to ${p.name}`;
    chat.push({ name: 'Alaric', is_user: true, is_system: false, mes: `*${quote}.*`, extra: {} });
    const u = chat.length - 1;
    const plan = JSON.stringify({ commands: [{ seq: 1, type: 'go', to: { new: p.name }, quote: quote.toLowerCase() }] });
    let r, err = null;
    try { r = await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm: async ({ purpose }) => (purpose.startsWith('plan') ? plan : null) }); } catch (e) { err = String(e.message).slice(0, 160); }
    const ev = messageEvents(chat[u]);
    const s1 = foldChat(chat).state;
    const created = Object.values(s1.places).filter((q) => !s0.places[q.id]);
    const sameName = created.filter((q) => q.name?.toLowerCase() === p.name.toLowerCase());
    const arrivedAt = s1.scene.at;
    rows.push({ target: p.id, name: p.name, kind: p.kind, action: r?.action ?? null, err,
        resolved_to_existing: arrivedAt === p.id || ev.some((e) => JSON.stringify(e.d || {}).includes(`"${p.id}"`)),
        new_places: created.map((q) => `${q.id} (${q.name})`), duplicate_by_name: sameName.length > 0, scene_at_after: arrivedAt,
        event_types: [...new Set(ev.map((e) => e.t))] });
}
const out = { chat: path.basename(path.dirname(args.chat)) + '/' + path.basename(args.chat), known: known.length, listed: listed.size, unlisted: unlisted.length, probes: rows.length,
    resolved: rows.filter((r) => r.resolved_to_existing).length, duplicates: rows.filter((r) => r.duplicate_by_name).length, rows };
if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
console.log(JSON.stringify({ ...out, rows: undefined }));
for (const r of rows) console.log(JSON.stringify(r).slice(0, 400));
