// Probe 5: what a companion buys and what it costs. PC (warrior L3) + 0..3 companions (adventurer L3) vs a pack.
// Measures win rate, PC HP lost, rounds, and the XP each head gets from the shared pool (product rules, c:true path).
const E = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const { engine } = await import(E + '/tools/sim/balance/engine.mjs');
const X = await engine(E);
const c = X.c;
const { runCombat, terminal, alive, initEncounter, endEncounterEvents } = await import(E + '/src/combat.js');
const { materialise } = await import(E + '/src/engine.js');
const { applyEvent } = await import(E + '/src/state.js');
const { Dice } = await import(E + '/src/rng.js');
const { scaleCreature } = await import(E + '/src/npcgen.js');
const CLASSES = ['warrior', 'mage', 'rogue'];
function setup(nComp, foe, seed, pcLevel = 3, compLevel = 3) {
  const s = X.pcSheet('warrior', pcLevel, 'balanced', 'starter', 1);
  s.rng.seed = seed;
  s.party = { members: {}, agreements: {}, claims: {} };
  for (let i = 0; i < nComp; i++) {
    const id = 'npc.comp' + i;
    s.entities[id] = { id, kind: 'npc', name: 'Comp' + i, template: 'adventurer', class: CLASSES[i % 3], level: compLevel, status: 'alive', location: s.scene.location, descriptors: ['adventurer'] };
    materialise(s, c, new Dice(seed + 1000 * i), (e) => applyEvent(s, e), id);
    s.party.members[id] = { who: id, mode: 'follow', combat: true, revision: 1 };
    s.scene.present.push(id); s.scene.positions[id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[id] = 'aware';
  }
  const a = c.anchors.get(foe.anchor); const ids = [];
  for (let i = 0; i < foe.count; i++) { const id = 'foe' + i; ids.push(id); s.entities[id] = { id, kind: 'creature', name: a.name, anchor: a.id, profile: scaleCreature(a, foe.level, foe.type || 'normal', c), status: 'alive', location: s.scene.location }; s.scene.positions[id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[id] = 'aware'; s.scene.present.push(id); }
  const dice = new Dice(seed);
  const enc = initEncounter(s, c, dice, { actor: 'pc', target: ids[0], engage: true }, ids.map((id) => ({ id, side: 'hostile' })), 'p5', { c: true });
  return { state: s, content: c, dice, enc, c: true };
}
function fight(nComp, foe, seed, lv) {
  const ctx = setup(nComp, foe, seed, lv?.pc, lv?.comp); let steps = 0;
  const sc = { tactic: 'skill' };
  while (!terminal(ctx.enc) && ctx.enc.round <= 60 && steps++ < 300) { const act = X.policy(ctx, sc); const r = runCombat(ctx, act); if (r.illegal) { if (process.env.DBG) console.log('ILLEGAL', JSON.stringify(r.illegal).slice(0,200), JSON.stringify(act)); break; } }
  const pc = ctx.enc.combatants.pc; const foes = Object.values(ctx.enc.combatants).filter((x) => x.side === 'hostile');
  const allies = Object.values(ctx.enc.combatants).filter((x) => x.side === 'ally');
  const ev = endEncounterEvents(ctx.state, c, ctx.enc);
  const sum = ev.find?.((e) => e.t === 'encounter.ended')?.d?.summary || ev.summary || null;
  const xpPc = (Array.isArray(ev) ? ev : ev.events || []).filter((e) => e.t === 'xp.changed' && e.d.id === 'pc').reduce((n, e) => n + e.d.amount, 0);
  return { win: !pc.current.defeated && foes.every((f) => !alive(f)), pcDead: pc.current.defeated, pcLost: (pc.fixed.max_hp - Math.max(0, pc.current.hp)) / pc.fixed.max_hp, rounds: ctx.enc.round, pool: ctx.enc.pending_xp, xpPc, alliesDown: allies.filter((a) => a.current.defeated).length };
}
const scen = [
  { label: '3 wolves L3 (F)', foe: { anchor: 'wolf', level: 3, count: 3 } },
  { label: 'goblin x4 L4', foe: { anchor: 'goblin', level: 4, count: 4 } },
  { label: 'ogre L6 elite', foe: { anchor: 'ogre', level: 6, count: 1, type: 'elite' } },
  { label: 'wolf x2 L16 (E)', foe: { anchor: 'wolf', level: 16, count: 2 } },
];
const N = 120;
for (const sc of scen) {
  for (const n of [0, 1, 2, 3]) {
    let w = 0, d = 0, lost = 0, rounds = 0, xp = 0, pool = 0, down = 0;
    for (let seed = 1; seed <= N; seed++) { const r = fight(n, sc.foe, seed); w += r.win; d += r.pcDead; lost += r.pcLost; rounds += r.rounds; xp += r.xpPc; pool += r.pool; down += r.alliesDown; }
    console.log(`${sc.label.padEnd(18)} companions=${n} · win ${(100 * w / N).toFixed(0)}% · PC dead ${(100 * d / N).toFixed(0)}% · PC HP lost ${(100 * lost / N).toFixed(0)}% · rounds ${(rounds / N).toFixed(1)} · pool ${(pool / N).toFixed(0)} · PC XP ${(xp / N).toFixed(0)} · allies down/fight ${(down / N).toFixed(2)}`);
  }
}
