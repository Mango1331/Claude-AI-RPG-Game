// Fachplan F · Gegenprobe F5/ENT-267 für Personen: Was bucht der Produktpfad, wenn der Extractor eine bekannte, gerade
// abwesende Person bei ihrer Rückkehr nur mit dem Vornamen (Kurzname) als `person.new` meldet – und was mit dem vollen
// Namen? Ergebnis je Probe: neue Entität (Dublette), Zuordnung zur bestehenden Person (enter) oder Ablehnung (Regel).
// Geskriptete Antworten, keine Modellaufrufe; prüft die Engine-Auflösung, nicht das Modellverhalten.
//   node personen_kurzname_probe.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> [--n 6] [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine);
const imp = (p) => import(path.join(ENGINE, p));
const { prepareGenerationAsync, processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { foldChat, rec } = await imp('src/host.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', n), 'utf8')));
const base = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const s0 = foldChat(base).state;
const npcs = Object.values(s0.entities).filter((e) => e.kind === 'npc' && e.name && /^\S+ \S+$/.test(e.name));
const firstCount = {}; for (const e of Object.values(s0.entities)) if (e.kind === 'npc' && e.name) { const f = e.name.split(' ')[0]; firstCount[f] = (firstCount[f] || 0) + 1; }
const absent = npcs.filter((e) => !s0.scene.present.includes(e.id) && firstCount[e.name.split(' ')[0]] === 1 && e.status !== 'dead');
const sample = absent.slice(0, Number(args.n || 6));
async function probe(e, nameUsed) {
    const chat = structuredClone(base);
    chat.push({ name: 'Alaric', is_user: true, is_system: false, mes: '*I look up as someone walks over.*', extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm: async ({ purpose }) => (purpose.startsWith('plan') ? '{"commands":[]}' : null) });
    const first = e.name.split(' ')[0];
    const text = `${first} walked over and nodded to Alaric. "Back again," ${first} said.`;
    chat.push({ name: 'Avereth', is_user: false, is_system: false, mes: text, extra: {}, swipes: [text], swipe_id: 0, swipe_info: [{ extra: {} }] });
    const id = chat.length - 1;
    const answer = { expected: {}, deltas: [{ seq: 1, type: 'person.new', ref: 'npc.probe_return', name: nameUsed, role: 'villager', desc: ['returns to greet Alaric'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null }] };
    if (processReplyAny(chat, id, content, {}).extract) await runExtraction(chat, id, content, async ({ purpose }) => (purpose.startsWith('extract') ? JSON.stringify(answer) : null));
    const s1 = foldChat(chat).state, r = rec(chat[id]);
    const created = Object.values(s1.entities).filter((x) => !s0.entities[x.id]);
    return { name_used: nameUsed, existing: e.id, existing_present_after: s1.scene.present.includes(e.id), new_entities: created.map((x) => `${x.id} (${x.name})`), rejected: (r?.rejected || []).map((x) => `${x.type}:${x.rule}`), duplicate: created.some((x) => x.kind === 'npc') };
}
const rows = [];
for (const e of sample) { rows.push(await probe(e, e.name.split(' ')[0])); rows.push(await probe(e, e.name)); }
const out = { chat: path.basename(path.dirname(args.chat)) + '/' + path.basename(args.chat), absent_two_word_unique: absent.length, probes: rows.length,
    short_name: { duplicate: rows.filter((r, i) => i % 2 === 0 && r.duplicate).length, mapped: rows.filter((r, i) => i % 2 === 0 && r.existing_present_after).length, rejected: rows.filter((r, i) => i % 2 === 0 && r.rejected.length).length },
    full_name: { duplicate: rows.filter((r, i) => i % 2 === 1 && r.duplicate).length, mapped: rows.filter((r, i) => i % 2 === 1 && r.existing_present_after).length, rejected: rows.filter((r, i) => i % 2 === 1 && r.rejected.length).length }, rows };
if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
console.log(JSON.stringify({ ...out, rows: undefined }));
for (const r of rows) console.log(JSON.stringify(r));
