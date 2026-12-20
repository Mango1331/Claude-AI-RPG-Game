// Read-only check: realistic level-up (1:1 main/VIT build -> ~2.5 main points) vs Ascendant, and PER value for rogue.
import { load, character } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
import { deriveCharacter, rawPower } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/derived.js';
import { effectiveStats } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/passives.js';
import { developSkill } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/skill_composer.js';
import { defineSkill } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/skills.js';
const c = await load();
const rt = (s, def) => { const r = defineSkill(s, c, def); return r.skill || { ...def, attack: { ...def.attack, share: 1, uses: def.attack.damage_type === 'physical' ? 'ATK' : 'MATK' } }; };
const kits = { warrior: ['warrior.heavy_slash', 'STR', {STR:1,VIT:1}, ['warrior.heavy_slash','warrior.wake_cut']], mage: ['mage.flame_lance', 'INT', {INT:1,VIT:1}, ['mage.flame_lance','mage.arcane_bolt']], rogue: ['rogue.piercing_thrust', 'AGI', {AGI:1,VIT:1}, ['rogue.long_lunge','rogue.piercing_thrust']] };
for (const L of [15, 29]) for (const [cls, [sid, stat, w, kit]] of Object.entries(kits)) {
  const s = character(c, { class: cls, level: L, skills: kit, stats: w });
  const sh = s.entities.pc.sheet, sk = c.skills.get(sid), st = effectiveStats(sh, c), dv = deriveCharacter(sh, c);
  const base = rawPower(sk, st, dv);
  const pct = (v) => ((v / base - 1) * 100).toFixed(1) + '%';
  const asc = developSkill(s, c, sk, 'rank', { origin: { kind: 'probe' } });
  const out = [`${cls} L${L}`, `asc ${pct(rawPower(rt(s, asc.def), st, dv))}`, `lvl all-main ${pct(rawPower(sk, { ...st, [stat]: st[stat] + 5 }, dv))}`, `lvl 1:1 ${pct(rawPower(sk, { ...st, [stat]: st[stat] + 2.5 }, dv))}`];
  if (cls === 'rogue') out.push(`lvl all-PER ${pct(rawPower(sk, { ...st, PER: st.PER + 5 }, dv))}`);
  console.log(out.join(' | '));
}
