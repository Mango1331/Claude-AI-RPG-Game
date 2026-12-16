const { hash32 } = await import('/home/user/a0/avereth-engine/src/util.js');
const roll = (k) => parseInt(hash32(k), 16);
for (const [a, b] of [['fang', 'venom'], ['bone', 'dust'], ['gel', 'core']]) {
  const m = [[0, 0], [0, 0]]; const N = 20000;
  for (let i = 0; i < N; i++) { const seed = `${(i * 2654435761) >>> 0}|mon.c${i}`; m[roll(`${seed}|${a}`) % 2][roll(`${seed}|${b}`) % 2]++; }
  console.log(a, b, JSON.stringify(m.map(r => r.map(v => (100 * v / N).toFixed(1)))));
}
