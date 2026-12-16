import fs from 'node:fs'; import path from 'node:path';
const root = '/home/user/a0/avereth-engine/src';
const files = []; const walk = d => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!p.includes('/ui')) walk(p); } else if (p.endsWith('.js')) files.push(p); } }; walk(root);
const g = new Map();
for (const f of files) { const t = fs.readFileSync(f, 'utf8'); const deps = [...t.matchAll(/from\s+'(\.[^']+)'/g)].map(m => path.resolve(path.dirname(f), m[1])).filter(x => files.includes(x)); g.set(f, [...new Set(deps)]); }
// Tarjan
let idx = 0; const st = [], on = new Set(), I = new Map(), L = new Map(), sccs = [];
const sc = v => { I.set(v, idx); L.set(v, idx); idx++; st.push(v); on.add(v); for (const w of g.get(v)) { if (!I.has(w)) { sc(w); L.set(v, Math.min(L.get(v), L.get(w))); } else if (on.has(w)) L.set(v, Math.min(L.get(v), I.get(w))); } if (L.get(v) === I.get(v)) { const c = []; let w; do { w = st.pop(); on.delete(w); c.push(w); } while (w !== v); sccs.push(c); } };
for (const v of g.keys()) if (!I.has(v)) sc(v);
const big = sccs.filter(c => c.length > 1).sort((a, b) => b.length - a.length);
console.log('files', files.length, 'cyclic components', big.length);
for (const c of big) console.log(c.length, c.map(x => path.relative(root, x)).sort().join(' '));
const fan = [...g.entries()].map(([k, v]) => [path.relative(root, k), v.length]).sort((a, b) => b[1] - a[1]).slice(0, 8); console.log('fan-out', fan);
const fanIn = new Map(); for (const v of g.values()) for (const w of v) fanIn.set(w, (fanIn.get(w) || 0) + 1);
console.log('fan-in', [...fanIn.entries()].map(([k, v]) => [path.relative(root, k), v]).sort((a, b) => b[1] - a[1]).slice(0, 10));
