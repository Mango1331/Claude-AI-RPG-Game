// Forschung .283 (Claude): K2-Gegenproben. Gleiche Annahmemenge wie heute? Läuft dieselben Rücklesefälle gegen das
// Original-Modul und das Prototyp-Modul und vergleicht Annahme/Ablehnung. Aufruf: node k2_annahmemenge.mjs <orig.js> <proto.js>
const [origPath, protoPath] = process.argv.slice(2);
const permute = v => Array.isArray(v) ? v.map(permute) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).reverse().map(k => [k, permute(v[k])])) : v;
const cases = {
    identisch: x => x,
    schluessel_vertauscht: x => permute(x),
    wert_geaendert: x => { x[1].extra.avereth.events[0].n = 2; return x; },
    feld_entfernt: x => { delete x[1].gen_finished; return x; },
    feld_ergaenzt: x => { x[1].extra.neu = true; return x; },
    nachricht_fehlt: x => x.slice(0, -1),
    metadaten_geaendert: x => { x[0].chat_metadata.fremd = 1; return x; },
    metadaten_vertauscht: x => { x[0].chat_metadata = permute(x[0].chat_metadata); return x; },
    zahl_als_text: x => { x[1].extra.avereth.events[0].n = '1'; return x; },
};
async function run(modPath, name, fn) {
    const { createChatPersistence } = await import(modPath + '?' + name);
    const c = { characters: [{ avatar: 'a.png', name: 'A' }], characterId: 0, getCurrentChatId: () => 'f', chatMetadata: { z: 1, a: { y: 2, b: 3 } },
        chat: [{ name: 'A', is_user: false, gen_finished: 'x', mes: 'Text', extra: { avereth: { v: 4, events: [{ n: 1, t: 'go' }], text_hash: 'h' } } }, { name: 'U', is_user: true, mes: 'Ich', extra: {} }] };
    let saved = null;
    const p = createChatPersistence({ active: () => c, headers: () => ({}), request: async (url, o) => {
        if (url.endsWith('/save')) { saved = JSON.parse(o.body).chat; return Response.json({ ok: true }); }
        return Response.json(saved ? fn(structuredClone(saved)) : []);
    } });
    try { await p.save(c); return 'angenommen'; } catch (e) { return 'abgelehnt: ' + e.message; }
}
let same = 0; const rows = [];
for (const [name, fn] of Object.entries(cases)) {
    const a = await run(origPath, name + 'o', fn), b = await run(protoPath, name + 'p', fn);
    rows.push({ fall: name, heute: a, prototyp: b, gleich: a === b }); if (a === b) same++;
}
console.log(JSON.stringify({ faelle: rows.length, gleich: same, rows }, null, 1));
