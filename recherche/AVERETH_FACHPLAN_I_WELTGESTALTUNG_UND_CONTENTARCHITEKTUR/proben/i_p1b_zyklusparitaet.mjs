// Fachplan I · Probe P1b – Lesart `hash32 % 2` in living.js floorRun (count [1,2]) über Zyklen.
// Aufruf: node i_p1b_zyklusparitaet.mjs <avereth-engine-checkout>. Liest nur hash32; bildet floorRun-Schlüssel nach (living.js:138,145).
import { pathToFileURL } from 'node:url'; import path from 'node:path';
const { hash32 } = await import(pathToFileURL(path.join(process.argv[2], 'src/util.js')).href);
const between = (key, [a, b]) => (b <= a ? a : a + (parseInt(hash32(String(key)), 16) % (b - a + 1)));
const res = {};
for (const seed of [1, 77, 4242, 987654321]) for (const dungeonKey of [`${seed}|loc.mossback_warrens`, `${seed}|loc.howling_cleft`]) {
  for (const slot of ['scouts', 'pack', 'g1']) {
    const seq = []; for (let c = 1; c <= 12; c++) seq.push(between(`${dungeonKey}|c${c}|l1|${slot}|count`, [1, 2]));
    res[`${dungeonKey} ${slot}`] = seq.join('');
  }
}
// Anteil strikt alternierender Folgen über die ersten 9 Zyklen (c1..c9: eine Ziffer), sonst Zufall ≈ 2/2^8
const alt = Object.values(res).filter((s) => [...s.slice(0, 9)].every((x, i, a) => i === 0 || x !== a[i - 1])).length;
console.log(JSON.stringify({ folgen_c1_bis_c12: res, strikt_alternierend_c1_c9: `${alt}/${Object.keys(res).length}`, erwartung_bei_zufall: '≈ 0,8 %' }, null, 1));
