// 30 extraction situations of the II-B recordings, stratified by campaign and by booked event kinds (deterministic).
import fs from 'node:fs';
const rows = JSON.parse(fs.readFileSync('../x3/rows_base.json')).filter((r) => !['ivo:51', 'linn:1'].includes(r.key));
const quota = { ivo: 16, linn: 6, mara: 4, pilot: 4 };
const common = new Set(['memory.recorded', 'pulse.outcome', 'delta.rejected', 'time.advanced']);
const chosen = [];
for (const [k, n] of Object.entries(quota)) {
  const pool = rows.filter((r) => r.k === k);
  const pick = new Set();
  // one without bookings if there is one
  const empty = pool.find((r) => r.events === 0); if (empty) pick.add(empty.key);
  // greedy: the reply adding the most event kinds not yet covered
  const covered = new Set();
  while (pick.size < Math.ceil(n * 0.6)) {
    const best = pool.filter((r) => !pick.has(r.key)).map((r) => [r, r.types.filter((t) => !common.has(t) && !covered.has(t)).length]).sort((a, b) => b[1] - a[1] || a[0].i - b[0].i)[0];
    if (!best || !best[1]) break;
    pick.add(best[0].key); best[0].types.forEach((t) => covered.add(t));
  }
  // the rest evenly over the campaign
  const rest = pool.filter((r) => !pick.has(r.key));
  for (let j = 0; pick.size < n && j < rest.length; j++) { const r = rest[Math.floor((j + 0.5) * rest.length / (n - pick.size + j))]; if (r) pick.add(r.key); }
  for (const r of rest) { if (pick.size >= n) break; pick.add(r.key); }
  chosen.push(...pool.filter((r) => pick.has(r.key)));
}
const types = {}; for (const r of chosen) for (const t of r.types) types[t] = (types[t] || 0) + 1;
console.log(chosen.length, chosen.map((r) => r.key).join(' '));
console.log('without bookings', chosen.filter((r) => !r.events).length, 'kinds', Object.keys(types).length, 'of', new Set(rows.flatMap((r) => r.types)).size);
fs.writeFileSync('situations.json', JSON.stringify(chosen.map((r) => r.key)));
