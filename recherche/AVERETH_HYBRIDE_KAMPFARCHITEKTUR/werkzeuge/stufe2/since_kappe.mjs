// Kampfregie, Stufe 2 (Kapitel 09): Größe des Blocks combat_since (Tokens) bei 1–12 lokal beendeten Kämpfen, synthetische Kämpfe wie in kampfregie2.test.js.
const E = '/home/user/hc/avereth-engine';
const { combatSinceBlock } = await import(E + '/src/v4/combat_director.js');
const { estimateTokens } = await import(E + '/src/util.js');
const fightEnd = (n, loot = 6) => [{ index: n, local: { world: n % 2 ? [`GUILD SEAL — Contract ${n}: READY`] : [] }, outcome: { kind: 'combat', board: { labels: { [`w${n}a`]: `Wolf ${n}A`, [`w${n}b`]: `Wolf ${n}B` }, hp: [{ id: 'pc', hp: 90 - n, max: 120 }, { id: `w${n}a`, hp: 0, max: 30, state: 'defeated' }, { id: `w${n}b`, hp: 0, max: 30, state: 'fled' }] },
    records: [1, 2, 3].map((r) => ({ round: r, actor: 'pc', kind: 'attack', skill_name: 'Arcane Wave', strikes: [{ target: `w${n}a`, final: 11 * r, ...(r === 3 ? { defeated: true } : {}) }, { target: `w${n}b`, final: 7 * r }] })),
    ended: { defeated: [`w${n}a`], escaped: [`w${n}b`], xp_awarded: 100 + n, pp: [{ skill: 'mage.arcane_wave', gained: 9, from: { prof: 1 }, to: { prof: 1 } }] }, levelups: n === 2 ? ['Level 3'] : [],
    loot: Array.from({ length: loot }, (_, i) => `Wolf Pelt of a long and curious name number ${i} ×${i + 1}`) } }];
console.log([1,2, 3, 5, 8, 12].map(n => `${n}: ${estimateTokens(combatSinceBlock(Array.from({ length: n }, (_, i) => fightEnd(i + 1)).flat(), { brief: true }))}`).join(' · '));
