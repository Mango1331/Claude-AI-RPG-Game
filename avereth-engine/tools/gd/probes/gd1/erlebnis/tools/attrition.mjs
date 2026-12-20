// Probe: wie viel HP kostet ein gewoehnlicher Kampf auf F, und wie viele Kaempfe bis zur Rast?
// Nutzt die Produkt-Engine (read-only Import), offene Begegnung ohne Hinterhalt, einfache PC-Politik.
const R = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const fs = await import('node:fs');
const { loadContentPack, skillOf } = await import(R + '/src/content.js');
const { startCampaign } = await import(R + '/src/engine.js');
const { fold, applyEvent } = await import(R + '/src/state.js');
const { selectClass, selectSkills } = await import(R + '/src/creation.js');
const { awardXp, assignStat } = await import(R + '/src/progression.js');
const { deriveCharacter } = await import(R + '/src/derived.js');
const { scaleCreature } = await import(R + '/src/npcgen.js');
const { Dice } = await import(R + '/src/rng.js');
const { initEncounter, runCombat, terminal, attackAction, skillAction, alive } = await import(R + '/src/combat.js');
const c = await loadContentPack(async n => JSON.parse(fs.readFileSync(R + '/content/' + n, 'utf8')));
const book = (s, ev) => ev.forEach(e => applyEvent(s, e));
function character(cls, style, skills, level, weights) {
  const s = fold(startCampaign(c, { seed: 1, ruleset: 2 }));
  let r = selectClass(s, c, cls); if (r.errors) throw Error(r.errors.join(';')); book(s, r.events);
  r = selectSkills(s, c, skills, style); if (r.errors) throw Error(r.errors.join(';')); book(s, r.events);
  const xp = Array.from({ length: level - 1 }, (_, i) => (i + 1) * c.rules.progression.xp_to_next_per_level).reduce((a, b) => a + b, 0);
  book(s, awardXp(s.entities.pc.sheet, xp, c, 'probe'));
  const sh = s.entities.pc.sheet; const tot = Object.values(weights).reduce((a, b) => a + b, 0); const free = sh.free_points; let left = free;
  Object.entries(weights).forEach(([st, w], i, arr) => { const n = i === arr.length - 1 ? left : Math.floor(free * w / tot); if (n) { const rr = assignStat(sh, st, n, c); if (rr.errors) throw Error(rr.errors.join(';')); book(s, rr.events); left -= n; } });
  const dv = deriveCharacter(sh, c); Object.assign(sh, { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta }); return s;
}
function choose(ctx, order) {
  const me = ctx.enc.combatants.pc; const target = Object.values(ctx.enc.combatants).filter(x => x.side === 'hostile' && alive(x)).sort((a, b) => a.current.hp - b.current.hp)[0]; if (!target) return null;
  for (const sk of order) for (const mv of [null, 'closer']) { const trial = { ...ctx, enc: structuredClone(ctx.enc), state: structuredClone(ctx.state), dice: new Dice(ctx.dice.seed, ctx.dice.n) }; const r = attackAction(trial, 'pc', target.id, sk, mv ? { move: mv } : {}); if (!r.illegal) return { kind: 'attack', skill: sk, target: target.id, ...(mv ? { move: mv } : {}) }; if (process.env.DBG2) console.log('why', sk, mv, r.illegal); }
  return { kind: 'move', dir: 'closer', target: target.id };
}
function fight(pcState, opp, seed, order, band = 'MEDIUM') {
  const s = structuredClone(pcState); const ids = [];
  const a = c.anchors.get(opp.anchor);
  for (let i = 0; i < opp.count; i++) { const id = 'foe' + i; s.entities[id] = { id, kind: 'creature', name: a.name, anchor: a.id, profile: scaleCreature(a, opp.level + (i % 3) - 1 < 1 ? 1 : opp.level + (i % 3) - 1, opp.type || 'normal', c), status: 'alive', location: s.scene.location }; ids.push(id); }
  for (const id of ids) { s.scene.positions[id] = { band, cover: 'none' }; s.scene.awareness[id] = 'aware'; }
  const dice = new Dice(seed); const enc = initEncounter(s, c, dice, { actor: 'pc', target: ids[0], engage: true }, ids.map(id => ({ id, side: 'hostile' })), 'probe', { c: true });
  const ctx = { state: s, content: c, dice, enc, c: true }; let steps = 0;
  while (!terminal(ctx.enc) && ctx.enc.round <= 60 && steps++ < 180) { const ch = choose(ctx, order); const r = runCombat(ctx, ch); if (r.illegal) { if (process.env.DBG) console.log('ILLEGAL', JSON.stringify(ch), JSON.stringify(r.illegal)); break; } }
  const pc = ctx.enc.combatants.pc;
  return { win: !pc.current.defeated && Object.values(ctx.enc.combatants).filter(x => x.side === 'hostile').every(x => !alive(x)), hp: pc.current.hp, max: pc.fixed.max_hp, rounds: ctx.enc.round, sta: pc.current.sta, mp: pc.current.mp };
}
const builds = [
  { tag: 'Rogue Dolch', cls: 'rogue', style: null, style: 'rogue.dagger', skills: ['rogue.long_lunge', 'rogue.twin_fang'], order: ['rogue.twin_fang', 'rogue.long_lunge', 'rogue.basic_attack'], w: { AGI: 3, PER: 1 } },
  { tag: 'Warrior LongMeasure', cls: 'warrior', style: 'warrior.longsword', skills: ['warrior.heavy_slash', 'warrior.cleave'], order: ['warrior.cleave', 'warrior.heavy_slash', 'warrior.basic_attack'], w: { STR: 3, VIT: 1 }, band: 'ENGAGED' },
  { tag: 'Mage', cls: 'mage', style: null, skills: ['mage.flame_lance', 'mage.arcane_wave'], order: ['mage.arcane_wave', 'mage.flame_lance', 'mage.basic_attack'], w: { INT: 3, WIL: 1 } },
];
const levels = [3, 8, 13];
const out = [];
for (const b of builds) for (const L of levels) {
  let pc; try { pc = character(b.cls, b.style, b.skills, L, b.w); } catch (e) { console.log('build error', b.tag, e.message); continue; }
  const opps = [
    { tag: '2 Goblins ~L', anchor: 'goblin', level: L, count: 2 },
    { tag: '3 Woelfe ~L', anchor: 'wolf', level: L, count: 3 },
    { tag: 'Goblin-Elite L+2', anchor: 'goblin', level: L + 2, count: 1, type: 'elite' },
    { tag: 'REAL: 2 Dungeon-Minions L4', anchor: 'goblin', level: 4, count: 2 },
    { tag: 'REAL: 3 Woelfe L2 (Wildnis)', anchor: 'wolf', level: 2, count: 3 },
  ];
  for (const o of opps) {
    const N = 60; let wins = 0, lost = 0, rounds = 0, minHp = 1;
    for (let k = 0; k < N; k++) { const r = fight(pc, o, 5000 + k, b.order, b.band || 'MEDIUM'); if (r.win) wins++; lost += (r.max - Math.max(0, r.hp)) / r.max; rounds += r.rounds; }
    const row = { build: b.tag, L, gegner: o.tag, siegquote: (wins / N * 100).toFixed(0) + '%', hpVerlustProKampf: (lost / N * 100).toFixed(0) + '%', kaempfeBisLeer: (1 / (lost / N)).toFixed(1), runden: (rounds / N).toFixed(1) };
    out.push(row); console.log(JSON.stringify(row));
  }
}
fs.writeFileSync('/tmp/claude-0/s/406437854696/scratchpad/gd1/erlebnis/sim/attrition.json', JSON.stringify(out, null, 1));
