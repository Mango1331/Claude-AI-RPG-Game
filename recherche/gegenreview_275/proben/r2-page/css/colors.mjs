// r2-page (C): colour literals in the design-system part of style.css (from the line of the "Avereth design system" banner)
// outside the :root token block: what is hard-coded, how often, and whether it equals or approximates a token.
import fs from 'node:fs';
const file = process.argv[2];
const lines = fs.readFileSync(file, 'utf8').split('\n');
const start = lines.findIndex((l) => l.includes('Avereth design system'));
let inRoot = false;
const tokens = {}; const found = [];
const COLOR = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g;
for (let i = start; i < lines.length; i++) {
  const l = lines[i];
  if (/^:root\s*\{/.test(l)) inRoot = true;
  if (inRoot) { for (const m of l.matchAll(/(--av-[\w-]+):\s*([^;]+);/g)) tokens[m[1]] = m[2].trim(); if (/^\}/.test(l)) inRoot = false; continue; }
  for (const m of l.matchAll(COLOR)) found.push({ line: i + 1, value: m[0].replace(/\s+/g, ''), ctx: l.trim().slice(0, 90) });
}
const norm = (v) => v.toLowerCase().replace(/\s+/g, '');
const tokenOf = new Map(Object.entries(tokens).map(([k, v]) => [norm(v), k]));
const by = new Map();
for (const f of found) { const k = norm(f.value); const e = by.get(k) || { n: 0, lines: [], token: tokenOf.get(k) || null }; e.n++; if (e.lines.length < 6) e.lines.push(f.line); by.set(k, e); }
console.log(`design-system part: lines ${start + 1}-${lines.length}; tokens ${Object.keys(tokens).length}; colour literals outside :root: ${found.length} (${by.size} distinct)`);
for (const [v, e] of [...by.entries()].sort((a, b) => b[1].n - a[1].n)) console.log(`${String(e.n).padStart(3)}  ${v.padEnd(28)} ${e.token ? `= ${e.token}` : ''}  lines ${e.lines.join(',')}${e.n > e.lines.length ? ',…' : ''}`);
