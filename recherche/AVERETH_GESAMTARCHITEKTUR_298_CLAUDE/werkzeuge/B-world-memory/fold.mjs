import fs from 'node:fs';
import { foldChat, messageEvents } from '/home/user/a0/avereth-engine/src/host.js';
const f = process.argv[2];
const lines = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean);
const chat = lines.slice(1).map(l => JSON.parse(l));
const t0 = performance.now();
const fold = foldChat(chat);
const t1 = performance.now();
console.log('fold ms', (t1-t0).toFixed(1), 'failures', fold.failures.length, fold.failures.slice(0,3));
const s = fold.state;
const sz = (x) => Buffer.byteLength(JSON.stringify(x ?? null));
const total = sz(s);
const rows = Object.keys(s).map(k => [k, sz(s[k]), Array.isArray(s[k]) ? s[k].length : (s[k] && typeof s[k]==='object' ? Object.keys(s[k]).length : '')]).sort((a,b)=>b[1]-a[1]);
console.log('state bytes', total, 'turn', s.turn);
for (const [k,b,n] of rows) console.log(k.padEnd(22), String(b).padStart(9), (100*b/total).toFixed(1).padStart(5)+'%', n);
// events
const ev = chat.flatMap(m => messageEvents(m));
const byT = {};
for (const e of ev) { const b = Buffer.byteLength(JSON.stringify(e)); (byT[e.t] ||= {n:0,b:0}); byT[e.t].n++; byT[e.t].b += b; }
const evTotal = Object.values(byT).reduce((a,x)=>a+x.b,0);
console.log('active events', ev.length, 'bytes', evTotal, 'types', Object.keys(byT).length);
for (const [t,x] of Object.entries(byT).sort((a,b)=>b[1].b-a[1].b)) console.log(t.padEnd(26), String(x.n).padStart(5), String(x.b).padStart(9), (100*x.b/evTotal).toFixed(1).padStart(5)+'%', Math.round(x.b/x.n));
fs.writeFileSync(process.argv[3] || '/tmp/claude-0/s/736343001774/scratchpad/B-world-memory/state.json', JSON.stringify(s, null, 1));
