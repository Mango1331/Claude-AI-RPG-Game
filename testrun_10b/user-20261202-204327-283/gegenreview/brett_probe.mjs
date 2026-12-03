// User24 Gegenreview (Claude): M11 Startbrett. Die zweite Brettanfrage (74 s) entfernte nur zwei vom Schema nicht
// vorgesehene Felder (habitat.species_id = null, habitat.where). Probe: M11 noch einmal durch den Produktpfad,
// (a) mit beiden Originalantworten, (b) mit der ersten Antwort ohne diese zwei Felder als einziger Antwort.
// Aufruf: node brett_probe.mjs <avereth-engine 606540fb> <board_tape.json> <Runordner>
import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict'; import {pathToFileURL} from 'node:url';
const [product, tapePath, runDir] = process.argv.slice(2);
const load = n => import(pathToFileURL(path.resolve(product, n)));
const {rec} = await load('src/host.js');
const {prepareGenerationAsync} = await load('src/v4/runtime.js');
const {loadProductContent} = await load('tests/helpers.js');
const content = await loadProductContent();
const chat = fs.readFileSync(path.join(runDir, 'originals/chat.jsonl'), 'utf8').trim().split(/\r?\n/).slice(1).map(l => JSON.parse(l));
const tape = JSON.parse(fs.readFileSync(tapePath, 'utf8'));
const r11 = rec(chat[11]);
const plan = r11.plan?.raw?.[0] ?? null;
const strip = (text) => { const j = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
    for (const l of j.listings) if (l.habitat) { delete l.habitat.species_id; delete l.habitat.where; } return JSON.stringify(j); };
const strictEvents = r => JSON.parse(JSON.stringify(r.events.filter(e => !['turn.begun'].includes(e.t))
    .map(e => e.t === 'cmd.interpreted' ? {...e, d: {...e.d, ms: 0}} : e)));
const out = {plan_im_original: !!plan, original_brettaufrufe: r11.board?.llm?.length, original_ms: r11.board?.ms};
for (const [name, boards] of Object.entries({a_original: [tape.board1, tape.board2], b_erste_ohne_zwei_felder: [strip(tape.board1)], c_original_zweite_leer: [tape.board1, '{}']})) {
    const base = structuredClone(chat.slice(0, 12)); delete base[11].extra.avereth;
    const calls = []; let b = 0;
    const llm = async (req) => { calls.push(req.purpose); if (req.purpose === "board" && b > 0) out[name+"_reparaturtext"] = String(req.messages.at(-1).content).slice(0, 600); if (req.purpose === "board") { if (b >= boards.length) { b++; throw new Error('keine weitere Antwort'); } return boards[b++]; }
        assert.ok(plan, 'kein Planner im Original'); return plan; };
    await prepareGenerationAsync(base, content, {llm});
    const r = rec(base[11]);
    const listings = r.events.filter(e => e.t === 'board.listed' || e.t === 'quest.listed' || e.t === 'board.generated').length;
    out[name] = {aufrufe: calls, brett_fehlgeschlagen: !!r.board?.failed, events_wie_original: JSON.stringify(strictEvents(r)) === JSON.stringify(strictEvents(r11)),
        eventtypen: [...new Set(r.events.map(e => e.t))]};
}
console.log(JSON.stringify(out, null, 2));
