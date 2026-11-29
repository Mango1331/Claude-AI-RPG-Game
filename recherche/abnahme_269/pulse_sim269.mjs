// .269: the final PULSE rule (product code: pulseWindow, PULSE_REGION) against .268, re-simulated on the historical
// eligible-roll sequences of the census (rows.json of pulse_stats.py). Region counts outdoor/settlement/dungeon; the
// Dungeon keeps the multiplied streak with its own count. Monte Carlo with fresh draws, 4000 runs per rule.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, rowsPath] = process.argv.slice(2);
const {pulseWindow, pulseChance} = await import(pathToFileURL(path.join(root, 'src/v4/pulse.js')).href);
const {PULSE_REGION} = await import(pathToFileURL(path.join(root, 'src/v4/domain.js')).href);
const {loadProductContent} = await import(pathToFileURL(path.join(root, 'tests/helpers.js')).href);
const content = await loadProductContent();
const B = content.rules.pulse.base;
const rows = JSON.parse(fs.readFileSync(rowsPath, 'utf8'));
const seqs = {};
for (const r of [...rows].sort((a, b) => String(a.seed).localeCompare(String(b.seed)) || a.src.localeCompare(b.src) || a.turn - b.turn))
  (seqs[`${r.seed}|${r.src.split('::')[0].replace(/\/[^/]*$/, '')}`] ||= []).push(r);
const rules = {
  '.268': (r, st) => ({p: pulseChance(content, B[r.frame][r.phase || 'day'], st.shared), key: 'shared'}),
  '.269': (r, st) => { const reg = PULSE_REGION[r.frame]; return {p: pulseWindow(content, r.frame, r.phase || 'day', B[r.frame][r.phase || 'day'], st[reg]).p, key: reg}; },
};
let seed = 20261129; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const N = 4000, out = {};
for (const [name, rule] of Object.entries(rules)) {
  const tot = {}, open = {}; const per10 = []; const first = []; const gaps = []; const firstTrip = [];
  for (let n = 0; n < N; n++) for (const seq of Object.values(seqs)) {
    const st = {shared: 0, outdoor: 0, settlement: 0, dungeon: 0}; let opened = 0, last = null, firstDone = false;
    seq.forEach((r, k) => {
      const {p, key} = rule(r, st); const hit = rnd() * 100 < p;
      tot[r.frame] = (tot[r.frame] || 0) + 1; open[r.frame] = (open[r.frame] || 0) + hit; opened += hit;
      if (r.frame === 'travel' && r.go_dungeon && !firstDone) { firstDone = true; firstTrip.push(hit); first.push(p); }
      if (hit) { if (last != null) gaps.push(k - last); last = k; st[key] = 0; } else st[key] += 1;
    });
    per10.push(10 * opened / seq.length);
  }
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  gaps.sort((a, b) => a - b);
  out[name] = {open_rate: Object.fromEntries(Object.keys(tot).map(f => [f, +(100 * open[f] / tot[f]).toFixed(1)])),
    windows_per_10: +mean(per10).toFixed(2), median_gap: gaps[Math.floor(gaps.length / 2)],
    first_dungeon_trip_open: +(100 * mean(firstTrip)).toFixed(1), first_dungeon_trip_mean_p: +mean(first).toFixed(1)};
}
console.log(JSON.stringify({sequences: Object.keys(seqs).length, rolls: rows.length, runs: N, ...out}, null, 1));
