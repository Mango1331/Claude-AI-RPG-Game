// Probe 8 (prototype, scratch only): "Bruchpunkt" – a deterministic yield rule without a morale number, tried on the
// product combat (c:true). A sapient foe (person sheet or sapient creature, never elite/boss) yields at its own turn when
// it is at <= 25 % HP AND (its side has lost at least half of those who started, OR it is the last one standing).
// Compared: rounds, PC HP lost, how many foes yield, XP pool today (yield = 0 XP) vs "overcome" (yield = its defeat XP).
const E = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const { engine } = await import(E + '/tools/sim/balance/engine.mjs');
const X = await engine(E); const c = X.c;
const { runCombat, terminal, alive, initEncounter } = await import(E + '/src/combat.js');
const { materialise } = await import(E + '/src/engine.js');
const { applyEvent } = await import(E + '/src/state.js');
const { Dice } = await import(E + '/src/rng.js');
const { scaleCreature } = await import(E + '/src/npcgen.js');
function setup(foe, seed, pcLevel) {
  const s = X.pcSheet('warrior', pcLevel, 'balanced', 'starter', 1); s.rng.seed = seed; const ids = [];
  for (let i = 0; i < foe.count; i++) {
    const id = 'foe' + i; ids.push(id);
    if (foe.npc) {
      s.entities[id] = { id, kind: 'npc', name: foe.npc + i, template: foe.npc, level: foe.level, status: 'alive', location: s.scene.location };
      materialise(s, c, new Dice(seed + 77 * i), (e) => applyEvent(s, e), id);
      s.relations[`rel.${id}.attitude.pc`] = { value: -100 };
    } else {
      const a = c.anchors.get(foe.anchor);
      s.entities[id] = { id, kind: 'creature', name: a.name, anchor: a.id, profile: scaleCreature(a, foe.level, 'normal', c), status: 'alive', location: s.scene.location };
    }
    s.scene.positions[id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[id] = 'aware'; s.scene.present.push(id);
  }
  const dice = new Dice(seed);
  const enc = initEncounter(s, c, dice, { actor: 'pc', target: ids[0], engage: true }, ids.map((id) => ({ id, side: 'hostile' })), 'p8', { c: true });
  return { state: s, content: c, dice, enc, c: true };
}
const minded = (f) => f.model === 'character' || !!f.fixed?.sapient;
function fight(foe, seed, rule, pcLevel) {
  const ctx = setup(foe, seed, pcLevel); let steps = 0; const start = Object.values(ctx.enc.combatants).filter((x) => x.side === 'hostile').length;
  let yielded = 0, yieldXp = 0;
  while (!terminal(ctx.enc) && ctx.enc.round <= 60 && steps++ < 300) {
    if (rule) for (const f of Object.values(ctx.enc.combatants)) {
      if (f.side !== 'hostile' || !alive(f) || f.current.surrendered || !minded(f) || ['elite', 'boss'].includes(f.fixed.type)) continue;
      const standing = Object.values(ctx.enc.combatants).filter((x) => x.side === 'hostile' && alive(x) && !x.current.surrendered).length;
      const lostHalf = start - standing >= Math.ceil(start / 2);
      if (f.current.hp / f.fixed.max_hp <= 0.25 && (lostHalf || standing === 1)) { f.current.surrendered = true; yielded++; yieldXp += f.fixed.defeat_xp || 0; }
    }
    if (terminal(ctx.enc)) break;
    const r = runCombat(ctx, X.policy(ctx, { tactic: 'skill' })); if (r.illegal) break;
  }
  const pc = ctx.enc.combatants.pc;
  return { rounds: ctx.enc.round, lost: (pc.fixed.max_hp - Math.max(0, pc.current.hp)) / pc.fixed.max_hp, dead: pc.current.defeated, yielded, poolToday: ctx.enc.pending_xp, poolOvercome: ctx.enc.pending_xp + yieldXp, sapient: Object.values(ctx.enc.combatants).filter((x) => x.side === 'hostile').every(minded) };
}
const N = 150;
for (const [label, foe, lv] of [['3 bandits L3', { npc: 'bandit', level: 3, count: 3 }, 9], ['2 bandits L3', { npc: 'bandit', level: 3, count: 2 }, 6], ['2 guards L4', { npc: 'guard', level: 4, count: 2 }, 6], ['4 goblins L3', { anchor: 'goblin', level: 3, count: 4 }, 5], ['1 bandit L4', { npc: 'bandit', level: 4, count: 1 }, 4]]) {
  for (const rule of [false, true]) {
    let R = 0, L = 0, D = 0, Y = 0, P0 = 0, P1 = 0, sap = true;
    for (let seed = 1; seed <= N; seed++) { const r = fight(foe, seed, rule, lv); R += r.rounds; L += r.lost; D += r.dead; Y += r.yielded; P0 += r.poolToday; P1 += r.poolOvercome; sap = sap && r.sapient; }
    console.log(`${label.padEnd(13)} vs warrior L${lv} · ${rule ? 'Bruchpunkt ' : 'heute     '} · rounds ${(R / N).toFixed(2)} · PC HP lost ${(100 * L / N).toFixed(1)}% · PC dead ${(100 * D / N).toFixed(1)}% · foes yielding/fight ${(Y / N).toFixed(2)} · XP pool today-rule ${(P0 / N).toFixed(0)} · with overcome-XP ${(P1 / N).toFixed(0)}${sap ? '' : ' (not sapient: rule n/a)'}`);
  }
}
