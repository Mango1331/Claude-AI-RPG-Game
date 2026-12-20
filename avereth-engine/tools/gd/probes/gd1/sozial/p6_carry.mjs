// Probe 6: the "carry": PC L1 with ONE strong adventurer (L12, still F-rank, equal share) vs fights a L1 cannot do alone.
process.env.QUIET = '1';
const { fight } = await import('./p5lib.mjs');
const N = 120;
for (const [label, foe] of [['goblin x4 L4', { anchor: 'goblin', level: 4, count: 4 }], ['ogre L6 elite', { anchor: 'ogre', level: 6, count: 1, type: 'elite' }], ['wolf x2 L16 (E)', { anchor: 'wolf', level: 16, count: 2 }]]) {
  for (const [n, comp] of [[0, 1], [1, 12]]) {
    let w = 0, xp = 0, lost = 0, d = 0;
    for (let seed = 1; seed <= N; seed++) { const r = fight(n, foe, seed, { pc: 1, comp }); w += r.win; xp += r.xpPc; lost += r.pcLost; d += r.pcDead; }
    console.log(`${label.padEnd(16)} PC L1 ${n ? '+ 1 adventurer L' + comp : 'solo'} · win ${(100 * w / N).toFixed(0)}% · PC dead ${(100 * d / N).toFixed(0)}% · PC HP lost ${(100 * lost / N).toFixed(0)}% · PC XP/fight ${(xp / N).toFixed(0)} (L1 needs 100, L2 200 ...)`);
  }
}
