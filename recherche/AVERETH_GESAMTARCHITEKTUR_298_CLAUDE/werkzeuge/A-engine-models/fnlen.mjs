import fs from 'node:fs';
// top-level function lengths via line scanning of "function name(" at column 0 or "export function"
for (const f of process.argv.slice(2)) {
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  const starts = [];
  lines.forEach((l, i) => { const m = /^(?:export\s+)?(?:async\s+)?function\*?\s+([A-Za-z0-9_$]+)/.exec(l); if (m) starts.push([i, m[1]]); });
  const res = [];
  for (let k = 0; k < starts.length; k++) {
    const [i, name] = starts[k];
    // find end: first line after i that is exactly '}' at col 0
    let j = i; while (j < lines.length && lines[j] !== '}') j++;
    res.push([name, j - i + 1, i + 1]);
  }
  res.sort((a, b) => b[1] - a[1]);
  const long = lines.filter(l => l.length > 200).length, vlong = lines.filter(l => l.length > 400).length;
  console.log(`${f.split('/avereth-engine/')[1]}: functions=${res.length} >100 lines: ${res.filter(r=>r[1]>100).length}; lines>200 chars: ${long}; >400 chars: ${vlong}`);
  for (const r of res.slice(0, 5)) console.log(`   ${r[0]} ${r[1]} lines (L${r[2]})`);
}
