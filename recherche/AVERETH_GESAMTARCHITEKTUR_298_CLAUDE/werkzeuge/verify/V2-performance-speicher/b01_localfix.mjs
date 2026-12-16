// V2: Original vs. Kopie mit lokaler Status-Map in guild.js (nur Messung). Gleiche Katalogausgabe wird geprüft.
import fs from 'node:fs';
const which = process.argv[2]; // 'orig' | 'fix'
const ROOT = which === 'fix' ? '/tmp/claude-0/s/736343001774/scratchpad/verify/V2-performance-speicher/a0x/' : '/home/user/a0/avereth-engine/';
const { loadProductContent } = await import(ROOT + 'tests/helpers.js');
const { buildCatalog, extractorCatalog } = await import(ROOT + 'src/v4/catalog.js');
const content = await loadProductContent();
const base = JSON.parse(fs.readFileSync('/tmp/claude-0/s/736343001774/scratchpad/B-world-memory/state288.json', 'utf8'));
const med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const out = {};
for (const k of [1, 5, 10, 20]) {
  const s = structuredClone(base);
  for (let c = 1; c < k; c++) {
    for (const e of Object.values(base.entities)) if (e.id !== 'pc') { const id = `${e.id}_x${c}`; s.entities[id] = { ...structuredClone(e), id }; }
    for (const f of Object.values(base.facts)) if (f.s !== 'pc') { const id = `${f.id}_x${c}`; s.facts[id] = { ...structuredClone(f), id, s: s.entities[`${f.s}_x${c}`] ? `${f.s}_x${c}` : f.s }; }
    for (const m of base.memories) s.memories.push({ ...structuredClone(m), id: `${m.id}_x${c}`, about: (m.about || []).map(x => `${x}_x${c}`) });
  }
  const T = [], U = []; let cat, ext;
  for (let r = 0; r < 5; r++) { let t0 = performance.now(); cat = buildCatalog(s, content, { c: true, known: true }); T.push(performance.now() - t0); t0 = performance.now(); try { ext = extractorCatalog(s, content, { c: true }); } catch (e) { ext = String(e); } U.push(performance.now() - t0); }
  const h = (x) => { let a = 0; const j = JSON.stringify(x) || ''; for (let i = 0; i < j.length; i++) a = (a * 31 + j.charCodeAt(i)) | 0; return a; };
  console.log(`${which} x${k}: buildCatalog ${med(T).toFixed(1)} ms | extractorCatalog ${med(U).toFixed(1)} ms | hash ${h(cat)}/${h(ext)}`);
}
