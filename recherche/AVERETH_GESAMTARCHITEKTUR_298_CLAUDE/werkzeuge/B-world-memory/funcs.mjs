// crude top-level function size analysis: lines from a top-level "function"/"export function"/"const x = (" to next top-level decl
import fs from 'node:fs';
const f = process.argv[2];
const L = fs.readFileSync(f,'utf8').split('\n');
const starts = [];
L.forEach((l,i) => { const m = /^(?:export\s+)?(?:async\s+)?function\s*\*?\s*([A-Za-z0-9_$]+)|^(?:export\s+)?const\s+([A-Za-z0-9_$]+)\s*=\s*(?:async\s*)?(?:\(|[a-zA-Z_$]+\s*=>|function)/.exec(l); if (m) starts.push([i, m[1]||m[2]]); });
const out = starts.map(([i,n],k) => [n, i+1, (k+1<starts.length? starts[k+1][0]: L.length) - i]);
out.sort((a,b)=>b[2]-a[2]);
console.log('top-level decls', out.length, 'bytes', fs.statSync(f).size, 'lines', L.length);
const longLines = L.filter(l=>l.length>300).length; console.log('lines >300 chars', longLines, 'max line', Math.max(...L.map(l=>l.length)));
for (const r of out.slice(0, Number(process.argv[3]||30))) console.log(r[0].padEnd(36), 'L'+r[1], r[2]);
