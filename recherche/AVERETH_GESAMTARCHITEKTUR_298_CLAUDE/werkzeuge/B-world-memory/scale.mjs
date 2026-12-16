// Inflate the real 91-turn state by copying its NPCs/creatures/facts/memories k times (new ids), then time per-turn readers.
import fs from 'node:fs';
import { loadProductContent } from '/home/user/a0/avereth-engine/tests/helpers.js';
import { buildCatalog, extractorCatalog } from '/home/user/a0/avereth-engine/src/v4/catalog.js';
const content = await loadProductContent();
const base = JSON.parse(fs.readFileSync('/tmp/claude-0/s/736343001774/scratchpad/B-world-memory/state288.json', 'utf8'));
const med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
for (const k of [1, 5, 10, 20]) {
  const s = structuredClone(base);
  for (let c = 1; c < k; c++) {
    for (const e of Object.values(base.entities)) if (e.id !== 'pc') { const id = `${e.id}_x${c}`; s.entities[id] = { ...structuredClone(e), id }; }
    for (const f of Object.values(base.facts)) if (f.s !== 'pc') { const id = `${f.id}_x${c}`; s.facts[id] = { ...structuredClone(f), id, s: s.entities[`${f.s}_x${c}`] ? `${f.s}_x${c}` : f.s }; }
    for (const m of base.memories) s.memories.push({ ...structuredClone(m), id: `${m.id}_x${c}`, about: (m.about || []).map(x => `${x}_x${c}`) });
  }
  const T = [], U = [];
  for (let r = 0; r < 5; r++) { let t0 = performance.now(); buildCatalog(s, content, { c: true, known: true }); T.push(performance.now() - t0); t0 = performance.now(); try { extractorCatalog(s, content, { c: true }); } catch (e) { } U.push(performance.now() - t0); }
  console.log(`x${k}: entities ${Object.keys(s.entities).length} facts ${Object.keys(s.facts).length} memories ${s.memories.length} | buildCatalog median ${med(T).toFixed(1)} ms | extractorCatalog median ${med(U).toFixed(1)} ms`);
}
