const E = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const { engine } = await import(E + '/tools/sim/balance/engine.mjs');
const X = await engine(E); const c = X.c;
const { materialise } = await import(E + '/src/engine.js');
const { applyEvent } = await import(E + '/src/state.js');
const { Dice } = await import(E + '/src/rng.js');
const { deriveCharacter } = await import(E + '/src/derived.js');
const s = X.pcSheet('warrior', 5, 'balanced', 'starter', 1);
const pc = s.entities.pc.sheet; const dp = deriveCharacter(pc, c);
console.log('PC', pc.level, pc.class, JSON.stringify(pc.stats), 'HP', dp.maxHp, 'eq', Object.values(pc.equipment).map(g => g?.name || g).join(','), 'skills', Object.keys(pc.skills).join(','));
for (const t of ['bandit', 'guard']) {
  s.entities.f = { id: 'f', kind: 'npc', name: t, template: t, level: 3, status: 'alive', location: s.scene.location };
  materialise(s, c, new Dice(3), (e) => applyEvent(s, e), 'f');
  const sh = s.entities.f.sheet; const d = deriveCharacter(sh, c);
  console.log(t, 'L' + sh.level, sh.class, JSON.stringify(sh.stats), 'HP', d.maxHp, 'eq', Object.values(sh.equipment).map(g => (g?.name || g) + (g?.atk ? ' atk' + g.atk : '')).join(','), 'skills', Object.keys(sh.skills).join(','), 'inv', JSON.stringify(sh.inventory));
  delete s.entities.f;
}
