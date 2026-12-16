// V2: Aufrufer der Fakten-Scans bei k-facher Kopie (orig oder fix)
import fs from 'node:fs';
const which = process.argv[2], k = Number(process.argv[3] || 10);
const ROOT = which === 'fix' ? '/tmp/claude-0/s/736343001774/scratchpad/verify/V2-performance-speicher/a0x/' : '/home/user/a0/avereth-engine/';
const { loadProductContent } = await import(ROOT + 'tests/helpers.js');
const { buildCatalog, extractorCatalog } = await import(ROOT + 'src/v4/catalog.js');
const content = await loadProductContent();
const base = JSON.parse(fs.readFileSync('/tmp/claude-0/s/736343001774/scratchpad/B-world-memory/state288.json', 'utf8'));
const s = structuredClone(base);
for (let c = 1; c < k; c++) {
  for (const e of Object.values(base.entities)) if (e.id !== 'pc') { const id = `${e.id}_x${c}`; s.entities[id] = { ...structuredClone(e), id }; }
  for (const f of Object.values(base.facts)) if (f.s !== 'pc') { const id = `${f.id}_x${c}`; s.facts[id] = { ...structuredClone(f), id, s: s.entities[`${f.s}_x${c}`] ? `${f.s}_x${c}` : f.s }; }
  for (const m of base.memories) s.memories.push({ ...structuredClone(m), id: `${m.id}_x${c}`, about: (m.about || []).map(x => `${x}_x${c}`) });
}
const facts = s.facts, ov = Object.values; const by = {}; let total = 0;
Error.stackTraceLimit = 8;
Object.values = function (o) { if (o === facts) { total++; const fr = new Error().stack.split('\n').slice(2).map(l => l.trim().replace(/^at /, '').replace(/file:\/\/\/[^)]*avereth-engine\/|file:\/\/\/[^)]*a0x\//g, '')).filter(l => !/knowledge\.js/.test(l)).slice(0, 2).join(' <- '); by[fr] = (by[fr] || 0) + 1; } return ov(o); };
buildCatalog(s, content, { c: true, known: true }); try { extractorCatalog(s, content, { c: true }); } catch (e) {}
Object.values = ov;
console.log(which, 'x' + k, 'scans', total);
for (const [kk, v] of Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 8)) console.log(v, kk);
