import fs from 'node:fs';
const f = process.argv[2]; const key = process.argv[3];
const lines = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean);
const chat = lines.slice(1).map(l => JSON.parse(l));
const sz = (x) => Buffer.byteLength(JSON.stringify(x ?? null));
const sub = {};
let shown = 0;
for (const m of chat) { const r = m.extra?.avereth?.[key]; if (!r) continue;
  if (typeof r === 'object') for (const [k,v] of Object.entries(r)) { (sub[k] ||= {n:0,b:0}); sub[k].n++; sub[k].b += sz(v); }
  if (shown++ === 5) console.log(JSON.stringify(r).slice(0, 1500));
}
for (const [k,x] of Object.entries(sub).sort((a,b)=>b[1].b-a[1].b)) console.log(k.padEnd(24), String(x.n).padStart(4), String(x.b).padStart(9));
