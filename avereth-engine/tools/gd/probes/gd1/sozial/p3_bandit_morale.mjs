// Probe 3: does a human foe ever yield or flee by itself? Product planner path (c:true) vs legacy temperament path (c:false).
const E = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const { engine } = await import(E + '/tools/sim/balance/engine.mjs');
const X = await engine(E);
const { runCombat, terminal, alive } = await import(E + '/src/combat.js');
function run(sc, seed, cPath) {
  const ctx = X.setup(sc, seed); ctx.c = cPath; const kinds = {}; let steps = 0; let lowestFoeHp = 1;
  while (!terminal(ctx.enc) && ctx.enc.round <= 60 && steps++ < 200) {
    const r = runCombat(ctx, X.policy(ctx, sc));
    for (const rec of r.records) if (rec.actor !== 'pc') kinds[rec.kind + (rec.escaped ? ':escaped' : '')] = (kinds[rec.kind + (rec.escaped ? ':escaped' : '')] || 0) + 1;
    for (const f of Object.values(ctx.enc.combatants)) if (f.side === 'hostile') lowestFoeHp = Math.min(lowestFoeHp, Math.max(0, f.current.hp) / f.fixed.max_hp);
  }
  const foe = Object.values(ctx.enc.combatants).find((x) => x.side === 'hostile');
  const fate = foe.current.surrendered ? 'surrendered' : foe.current.escaped ? 'escaped' : foe.current.defeated || foe.current.hp <= 0 ? 'killed' : 'alive';
  return { fate, pcDead: ctx.enc.combatants.pc.current.defeated, kinds, rounds: ctx.enc.round };
}
for (const foe of [{ npc: 'bandit', level: 3 }, { npc: 'guard', level: 4 }, { npc: 'commoner', level: 1 }]) {
  for (const cPath of [true, false]) {
    const sc = { id: 'p3', cls: 'warrior', level: 4, style: 'balanced', gear: 'starter', foe, band: 'SHORT', tactic: 'skill' };
    const tally = {}; const kinds = {};
    for (let seed = 1; seed <= 200; seed++) { const r = run(sc, seed, cPath); const k = r.pcDead ? 'pc_dead' : r.fate; tally[k] = (tally[k] || 0) + 1; for (const [a, b] of Object.entries(r.kinds)) kinds[a] = (kinds[a] || 0) + b; }
    console.log(`${foe.npc} L${foe.level} vs warrior L4 · ${cPath ? 'PRODUCT planner path (c:true)' : 'legacy temperament path'} · 200 seeds →`, JSON.stringify(tally), '· foe actions', JSON.stringify(kinds));
  }
}
