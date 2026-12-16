// Static: exported/local names of given modules and how often they are referenced across src/ and index.js (excluding own definition).
import fs from 'node:fs'; import path from 'node:path';
const root = '/home/user/a0/avereth-engine';
const files = []; (function walk(d){ for (const f of fs.readdirSync(d)) { const p = path.join(d,f); const st = fs.statSync(p); if (st.isDirectory()) walk(p); else if (p.endsWith('.js')) files.push(p); } })(root+'/src');
files.push(root+'/index.js');
const text = Object.fromEntries(files.map(f=>[f, fs.readFileSync(f,'utf8')]));
for (const mod of process.argv.slice(2)) {
  const src = text[path.join(root, mod)];
  const names = [...src.matchAll(/^(?:export )?(?:async )?(?:function\s+(\w+)|const\s+(\w+)\s*=)/gm)].map(m=>m[1]||m[2]);
  const out = [];
  for (const n of names) {
    const re = new RegExp(`\\b${n}\\b`, 'g');
    let own = (src.match(re)||[]).length - 1; let other = 0;
    for (const [f,t] of Object.entries(text)) if (f !== path.join(root,mod)) { const m = t.match(re); if (m) other += m.length; }
    if (own === 0 && other === 0) out.push(n);
    else if (own === 0) { /* only external */ }
  }
  console.log(mod, 'unreferenced:', out.join(', ') || '-');
}
