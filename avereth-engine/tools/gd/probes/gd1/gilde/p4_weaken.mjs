// Probe P4 (prototype rule "Lebendfang nach Zustand"): can a player bring a creature into a catch window (HP <= T of max)
// without killing it, using the engine's own combat (tools/sim/combat.mjs setup/choose, src/combat.js runCombat)?
// Policy: attack with the given tactic until the target's HP fraction is <= T, then stop (would attempt the catch).
// Records: overshoot (target died before the stop), PC HP lost, rounds. Read-only; no engine change.
import { load, setup, choose } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
import { runCombat, terminal, alive } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/combat.js';
const c = await load();
const scen = [
  { id: 'warrior12-basic-armored12', pc: { class: 'warrior', skills: ['warrior.heavy_slash', 'warrior.quick_slash'], level: 12 }, opponent: { anchor: 'armored_beast', level: 12 }, band: 'ENGAGED', tactic: 'basic' },
  { id: 'warrior12-skill-armored12', pc: { class: 'warrior', skills: ['warrior.heavy_slash', 'warrior.quick_slash'], level: 12 }, opponent: { anchor: 'armored_beast', level: 12 }, band: 'ENGAGED', tactic: 'skill' },
  { id: 'mage12-skill-wolf12', pc: { class: 'mage', skills: ['mage.flame_lance', 'mage.arcane_bolt'], level: 12 }, opponent: { anchor: 'wolf', level: 12 }, band: 'MEDIUM', tactic: 'skill' },
  { id: 'mage12-basic-wolf12', pc: { class: 'mage', skills: ['mage.flame_lance', 'mage.arcane_bolt'], level: 12 }, opponent: { anchor: 'wolf', level: 12 }, band: 'MEDIUM', tactic: 'basic' },
  { id: 'rogue5-basic-wolf4', pc: { class: 'rogue', skills: ['rogue.razor_cut', 'rogue.piercing_thrust'], level: 5 }, opponent: { anchor: 'wolf', level: 4 }, band: 'ENGAGED', tactic: 'basic' },
];
const runs = 300;
for (const T of [0.5, 0.25]) for (const s0 of scen) {
  let ok = 0, over = 0, lost = 0, rounds = 0, pcDown = 0, fled = 0, errs = 0;
  for (let seed = 1; seed <= runs; seed++) {
    let ctx;
    try { ctx = setup(c, s0, seed); } catch (e) { errs++; if (seed === 1) console.log(s0.id, 'setup error', e.message); break; }
    const pc = ctx.enc.combatants.pc;
    const foe = Object.values(ctx.enc.combatants).find(x => x.side === 'hostile');
    const hp0 = pc.current.hp;
    let steps = 0, stopped = false;
    while (!terminal(ctx.enc) && steps++ < 120) {
      if (alive(foe) && foe.current.hp / foe.fixed.max_hp <= T) { stopped = true; break; }
      const r = runCombat(ctx, choose(ctx, s0.tactic));
      if (r.illegal) { errs++; break; }
    }
    if (!stopped && alive(foe) && foe.current.hp / foe.fixed.max_hp <= T) stopped = true;
    if (stopped) ok++;
    else if (!alive(foe) && !foe.current.escaped && !foe.current.surrendered) over++;
    else if (foe.current.escaped || foe.current.surrendered) fled++;
    if (pc.current.defeated) pcDown++;
    lost += (hp0 - pc.current.hp) / pc.fixed.max_hp; rounds += ctx.enc.round;
  }
  if (errs && !ok && !over) continue;
  console.log(`T<=${T * 100}% ${s0.id.padEnd(28)} catch window reached ${(100 * ok / runs).toFixed(0)}% · overshoot (killed) ${(100 * over / runs).toFixed(0)}% · fled/surrendered ${(100 * fled / runs).toFixed(0)}% · PC down ${(100 * pcDown / runs).toFixed(0)}% · PC HP lost avg ${(100 * lost / runs).toFixed(0)}% · rounds avg ${(rounds / runs).toFixed(1)}${errs ? ' · errors ' + errs : ''}`);
}
