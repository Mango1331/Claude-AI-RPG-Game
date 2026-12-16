// Measures coupling of FNV-1a low-bit reads (loot.js draw/chance) for keys that differ only at their end.
const { hash32 } = await import('/home/user/a0/avereth-engine/src/util.js');
const roll = (k) => parseInt(hash32(k), 16);
function joint(a, b, n, N = 20000) {
  const m = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < N; i++) { const seed = `mon.x${i}|c${i * 7}`; m[roll(`${seed}|${a}`) % n][roll(`${seed}|${b}`) % n]++; }
  return m.map(r => r.map(v => (v / N * 100).toFixed(1)));
}
console.log('hide vs pelt %2', JSON.stringify(joint('hide', 'pelt', 2)));
console.log('fang vs claw %2', JSON.stringify(joint('fang', 'claw', 2)));
console.log('hide vs meat %3', JSON.stringify(joint('hide', 'meat', 3)));
// chance keys: gear|<name> with %1000 < 500
let both = 0, one = 0, N = 20000;
for (let i = 0; i < N; i++) { const s = `mon.y${i}`; const a = roll(`${s}|gear|dagger`) % 1000 < 500, b = roll(`${s}|gear|buckler`) % 1000 < 500; if (a && b) both++; if (a) one++; }
console.log('P(dagger)=', (one / N).toFixed(3), 'P(both)=', (both / N).toFixed(3), 'independent would be', ((one / N) ** 2).toFixed(3));
