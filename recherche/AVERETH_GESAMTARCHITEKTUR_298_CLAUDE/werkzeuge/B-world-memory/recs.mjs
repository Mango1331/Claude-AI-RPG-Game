import fs from 'node:fs';
const f = process.argv[2];
const lines = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean);
const chat = lines.slice(1).map(l => JSON.parse(l));
const sz = (x) => Buffer.byteLength(JSON.stringify(x ?? null));
const keys = {}; let total = 0, mesB=0, swipeB=0, swipeInfoB=0, extraOther=0, fileB = fs.statSync(f).size;
for (const m of chat) {
  mesB += sz(m.mes);
  swipeB += sz(m.swipes || []);
  swipeInfoB += sz(m.swipe_info || []);
  const r = m.extra?.avereth;
  for (const [k,v] of Object.entries(m.extra||{})) if (k!=='avereth') extraOther += sz(v);
  if (!r) continue;
  for (const [k,v] of Object.entries(r)) { (keys[k] ||= {n:0,b:0}); keys[k].n++; keys[k].b += sz(v); total += sz(v); }
}
console.log('file', fileB, 'mes', mesB, 'swipes', swipeB, 'swipe_info', swipeInfoB, 'extra other', extraOther, 'avereth rec', total);
for (const [k,x] of Object.entries(keys).sort((a,b)=>b[1].b-a[1].b)) console.log(k.padEnd(24), String(x.n).padStart(4), String(x.b).padStart(9));
