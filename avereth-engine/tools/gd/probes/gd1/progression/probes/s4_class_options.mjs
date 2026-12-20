// Experiment S4: is the E class choice a real decision? Current traits vs prototype V2 (GD_TRAITS=v2), engine copy.
const E = '/tmp/claude-0/s/406437854696/scratchpad/gd1/progression/engine_copy';
const { load, character, choose } = await import(`${E}/tools/sim/combat.mjs`);
const { classDrafts, offerClass, acceptClass } = await import(`${E}/src/v4/class_growth.js`);
const { applyEvent } = await import(`${E}/src/state.js`);
const { scaleCreature } = await import(`${E}/src/npcgen.js`);
const { initEncounter, runCombat, terminal, alive } = await import(`${E}/src/combat.js`);
const { Dice } = await import(`${E}/src/rng.js`);
const { deriveCharacter } = await import(`${E}/src/derived.js`);
const c = await load();
const book = (s, evs) => { for (const e of evs) applyEvent(s, e); };
const kits = {
  warrior: { skills: ['warrior.heavy_slash', 'warrior.wake_cut'], stats: { STR: 1, VIT: 1 } },
  mage: { skills: ['mage.flame_lance', 'mage.arcane_bolt'], stats: { INT: 1, VIT: 1 } },
  rogue: { skills: ['rogue.long_lunge', 'rogue.piercing_thrust'], stats: { AGI: 1, VIT: 1 } },
};
const scenarios = [
  { label: 'wolf x3', anchor: 'wolf', count: 3, d: 0 }, { label: 'goblin x2', anchor: 'goblin', count: 2, d: 0 },
  { label: 'bear elite', anchor: 'bear', count: 1, d: 0, type: 'elite' },
];
const RUNS = Number(process.argv[2] || 80), L = Number(process.argv[3] || 15);
function fight(base, sc, seed) {
  const s = structuredClone(base); const ids = []; const a = c.anchors.get(sc.anchor);
  for (let i = 0; i < sc.count; i++) { const id = 'foe' + i; ids.push(id); s.entities[id] = { id, kind: 'creature', name: a.name, anchor: a.id, profile: scaleCreature(a, L + sc.d, sc.type || 'normal', c), status: 'alive', location: s.scene.location }; }
  for (const id of ids) { s.scene.positions[id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[id] = 'aware'; }
  const dice = new Dice(seed); const enc = initEncounter(s, c, dice, { actor: 'pc', target: ids[0], engage: true }, ids.map((id) => ({ id, side: 'hostile' })), 'gd', { c: true });
  const ctx = { state: s, content: c, dice, enc, c: true }; let steps = 0;
  while (!terminal(ctx.enc) && ctx.enc.round <= 100 && steps++ < 300) { const r = runCombat(ctx, choose(ctx, 'skill')); if (r.illegal) break; }
  const pc = ctx.enc.combatants.pc; return { win: !pc.current.defeated && Object.values(ctx.enc.combatants).filter((x) => x.side === 'hostile').every((x) => !alive(x)), lost: (pc.fixed.max_hp - pc.current.hp) / pc.fixed.max_hp, rounds: ctx.enc.round };
}
const out = [];
for (const [cls, k] of Object.entries(kits)) {
  const s0 = character(c, { class: cls, level: L, skills: k.skills, stats: k.stats });
  const style = {}; for (const id of k.skills) for (const t of c.skills.get(id).tags || []) style[t] = (style[t] || 0) + 6; style.offense = 12;
  book(s0, [{ t: 'career.recorded', d: { source: 'probe:career', stats: { fights_won: 12 }, feats: [], style } }]);
  const options = [{ name: '(no class)', s: s0 }];
  for (const d of classDrafts(s0, c)) { const s = structuredClone(s0); book(s, offerClass(s, c, [d]).events); const r = acceptClass(s, c, d.def.id); if (r.refuse) { options.push({ name: d.def.name + ' REFUSED ' + r.refuse, s: null }); continue; } book(s, r.events); options.push({ name: r.booked.text, s }); }
  for (const o of options) {
    if (!o.s) { out.push(`${cls} L${L} | ${o.name}`); continue; }
    const dv = deriveCharacter(o.s.entities.pc.sheet, c); Object.assign(o.s.entities.pc.sheet, { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta });
    const cells = scenarios.map((sc) => { let w = 0, lost = 0, rd = 0; for (let i = 0; i < RUNS; i++) { const r = fight(o.s, sc, 5000 + i); w += r.win; lost += r.lost; rd += r.rounds; } return `${sc.label}: ${(w / RUNS * 100).toFixed(0)}% win, -${(lost / RUNS * 100).toFixed(0)}% HP, ${(rd / RUNS).toFixed(1)}r`; });
    out.push(`${cls} L${L} | ${o.name.padEnd(80).slice(0, 80)} | ${cells.join(' | ')}`);
  }
}
console.log(out.join('\n'));
