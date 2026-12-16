// V2: wie B-Bereich scale.mjs, aber Kopien an fremde Orte verlegt (realistischer: Spieler reist, Entitäten verteilen sich).
// Zählt zusätzlich currentFacts-Aufrufe über einen Proxy auf state.facts (Object.values-Zugriffe).
import fs from 'node:fs';
import { loadProductContent } from '/home/user/a0/avereth-engine/tests/helpers.js';
import { buildCatalog, extractorCatalog } from '/home/user/a0/avereth-engine/src/v4/catalog.js';
const content = await loadProductContent();
const base = JSON.parse(fs.readFileSync('/tmp/claude-0/s/736343001774/scratchpad/B-world-memory/state288.json', 'utf8'));
const med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const mode = process.argv[2] || 'reloc';
for (const k of [1, 5, 10, 20]) {
  const s = structuredClone(base);
  for (let c = 1; c < k; c++) {
    const loc = `loc.elsewhere_${c}`;
    for (const e of Object.values(base.entities)) if (e.id !== 'pc') {
      const id = `${e.id}_x${c}`; const n = { ...structuredClone(e), id };
      if (mode === 'reloc') { if (n.at) n.at = loc; if (n.home) n.home = loc; n.location = 'realm.elsewhere_' + c; }
      s.entities[id] = n;
    }
    for (const f of Object.values(base.facts)) if (f.s !== 'pc') { const id = `${f.id}_x${c}`; s.facts[id] = { ...structuredClone(f), id, s: s.entities[`${f.s}_x${c}`] ? `${f.s}_x${c}` : f.s }; }
    for (const m of base.memories) s.memories.push({ ...structuredClone(m), id: `${m.id}_x${c}`, about: (m.about || []).map(x => `${x}_x${c}`) });
  }
  // count full scans of facts
  let scans = 0; const facts = s.facts;
  const origValues = Object.values;
  Object.values = function (o) { if (o === facts) scans++; return origValues(o); };
  buildCatalog(s, content, { c: true, known: true }); const scansB = scans; scans = 0;
  try { extractorCatalog(s, content, { c: true }); } catch (e) {} const scansX = scans;
  Object.values = origValues;
  const T = [], U = [];
  for (let r = 0; r < 5; r++) { let t0 = performance.now(); buildCatalog(s, content, { c: true, known: true }); T.push(performance.now() - t0); t0 = performance.now(); try { extractorCatalog(s, content, { c: true }); } catch (e) { } U.push(performance.now() - t0); }
  console.log(`${mode} x${k}: E ${Object.keys(s.entities).length} F ${Object.keys(s.facts).length} | buildCatalog ${med(T).toFixed(1)} ms (${scansB} Fakten-Scans) | extractorCatalog ${med(U).toFixed(1)} ms (${scansX} Scans)`);
}
