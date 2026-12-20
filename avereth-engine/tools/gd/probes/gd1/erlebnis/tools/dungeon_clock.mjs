// Probe: Dungeonebene F (3 Begegnungen) mit heutiger freier Rast vs. Varianten einer "Unruhe-Uhr".
// Produkt-Engine nur gelesen/importiert; Varianten sind reine Probe-Logik (keine Produktaenderung).
const R = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const fs = await import('node:fs');
const { loadContentPack } = await import(R + '/src/content.js');
const { startCampaign } = await import(R + '/src/engine.js');
const { fold, applyEvent } = await import(R + '/src/state.js');
const { selectClass, selectSkills } = await import(R + '/src/creation.js');
const { awardXp, assignStat } = await import(R + '/src/progression.js');
const { deriveCharacter } = await import(R + '/src/derived.js');
const { scaleCreature } = await import(R + '/src/npcgen.js');
const { Dice } = await import(R + '/src/rng.js');
const { initEncounter, runCombat, terminal, attackAction, alive } = await import(R + '/src/combat.js');
const { checkChance } = await import(R + '/src/checks.js');
const c = await loadContentPack(async n => JSON.parse(fs.readFileSync(R + '/content/' + n, 'utf8')));
const book = (s, ev) => ev.forEach(e => applyEvent(s, e));
function character(cls, style, skills, level, weights) {
  const s = fold(startCampaign(c, { seed: 1, ruleset: 2 }));
  let r = selectClass(s, c, cls); book(s, r.events); r = selectSkills(s, c, skills, style); if (r.errors) throw Error(r.errors.join(';')); book(s, r.events);
  const xp = Array.from({ length: level - 1 }, (_, i) => (i + 1) * 100).reduce((a, b) => a + b, 0); book(s, awardXp(s.entities.pc.sheet, xp, c, 'probe'));
  const sh = s.entities.pc.sheet; const tot = Object.values(weights).reduce((a, b) => a + b, 0); const free = sh.free_points; let left = free;
  Object.entries(weights).forEach(([st, w], i, arr) => { const n = i === arr.length - 1 ? left : Math.floor(free * w / tot); if (n) { book(s, assignStat(sh, st, n, c).events); left -= n; } });
  const dv = deriveCharacter(sh, c); Object.assign(sh, { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta }); return { s, max: dv.maxHp, maxSta: dv.maxSta, agi: sh.stats?.AGI };
}
function choose(ctx, order) {
  const target = Object.values(ctx.enc.combatants).filter(x => x.side === 'hostile' && alive(x)).sort((a, b) => a.current.hp - b.current.hp)[0]; if (!target) return null;
  for (const sk of order) for (const mv of [null, 'closer']) { const trial = { ...ctx, enc: structuredClone(ctx.enc), state: structuredClone(ctx.state), dice: new Dice(ctx.dice.seed, ctx.dice.n) }; const r = attackAction(trial, 'pc', target.id, sk, mv ? { move: mv } : {}); if (!r.illegal) return { kind: 'attack', skill: sk, target: target.id, ...(mv ? { move: mv } : {}) }; }
  return { kind: 'move', dir: 'closer', target: target.id };
}
function fight(base, hp, sta, foes, seed, order, ambush) {
  const s = structuredClone(base.s); s.entities.pc.sheet.hp = hp; s.entities.pc.sheet.sta = sta; const ids = [];
  foes.forEach((f, i) => { const a = c.anchors.get(f.anchor); const id = 'foe' + i; s.entities[id] = { id, kind: 'creature', name: a.name, anchor: a.id, profile: scaleCreature(a, f.level, f.type || 'normal', c), status: 'alive', location: s.scene.location }; ids.push(id); s.scene.positions[id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[id] = ambush ? 'unaware' : 'aware'; });
  const dice = new Dice(seed); const enc = initEncounter(s, c, dice, { actor: 'pc', target: ids[0], engage: !ambush }, ids.map(id => ({ id, side: 'hostile' })), 'probe', { c: true });
  const ctx = { state: s, content: c, dice, enc, c: true }; let steps = 0;
  while (!terminal(ctx.enc) && ctx.enc.round <= 40 && steps++ < 120) { const r = runCombat(ctx, choose(ctx, order)); if (r.illegal) break; }
  const pc = ctx.enc.combatants.pc; return { dead: !!pc.current.defeated, hp: Math.max(0, pc.current.hp), sta: pc.current.sta };
}
// Ebene wie Mossback L1 (F): Spaeher, Speertraeger, (ruhiger Abschnitt), Haeuptling (Elite)
const rooms = [
  [{ anchor: 'goblin', level: 4 }, { anchor: 'goblin', level: 5 }],
  [{ anchor: 'goblin', level: 4 }, { anchor: 'goblin', level: 5 }],
  [{ anchor: 'goblin', level: 7, type: 'elite' }],
];
const variants = {
  'A heute: freie Rast, PER 5': { restRule: 'free', per: () => 5 },
  'B keine Rast im Dungeon': { restRule: 'none', per: () => 5 },
  'C Unruhe-Uhr (Rast +2, Fehlschlag +1, ab 3 wach + Verstaerkung)': { restRule: 'clock', per: () => 5 },
  'D Uhr + Wahrnehmung skaliert mit Gegnerstufe': { restRule: 'clock', per: (lvl) => Math.round(5 * (1 + 0.2 * (lvl - 1))) },
};
const builds = [
  { tag: 'Rogue L6 Blindside', cls: 'rogue', style: 'rogue.dagger', skills: ['rogue.long_lunge', 'rogue.twin_fang'], order: ['rogue.twin_fang', 'rogue.long_lunge', 'rogue.basic_attack'], L: 6, w: { AGI: 3, PER: 1 } },
  { tag: 'Warrior L6 LongMeasure', cls: 'warrior', style: 'warrior.longsword', skills: ['warrior.heavy_slash', 'warrior.cleave'], order: ['warrior.cleave', 'warrior.heavy_slash', 'warrior.basic_attack'], L: 6, w: { STR: 3, VIT: 1 } },
  { tag: 'Mage L6', cls: 'mage', style: null, skills: ['mage.flame_lance', 'mage.arcane_wave'], order: ['mage.arcane_wave', 'mage.flame_lance', 'mage.basic_attack'], L: 6, w: { INT: 3, WIL: 1 } },
];
const N = 80; const rows = [];
for (const b of builds) {
  const base = character(b.cls, b.style, b.skills, b.L, b.w); const agi = base.s.entities.pc.sheet.stats.AGI;
  for (const [vn, v] of Object.entries(variants)) {
    let deaths = 0, rests = 0, ambushes = 0, endHp = 0, alerted = 0;
    for (let k = 0; k < N; k++) {
      let hp = base.max, sta = base.maxSta, clock = 0, dead = false; const rng = new Dice(9000 + k);
      for (let ri = 0; ri < rooms.length && !dead; ri++) {
        let foes = rooms[ri].map(x => ({ ...x }));
        // Rast-Entscheidung vor dem Raum
        if (ri > 0) {
          if (v.restRule === 'free' && hp < base.max) { hp = base.max; sta = base.maxSta; rests++; }
          if (v.restRule === 'clock' && hp < 0.45 * base.max) { hp = base.max; sta = base.maxSta; rests++; clock += 2; }
        }
        const alert = v.restRule === 'clock' && clock >= 3;
        if (alert && ri === rooms.length - 1) { foes.push({ anchor: 'goblin', level: 5 }); alerted++; }
        const per = Math.max(...foes.map(f => v.per(f.level)));
        const chance = checkChance(agi, per).chance; const roll = rng.d100('stealth');
        let ambush = !alert && roll <= chance; if (!ambush && v.restRule === 'clock') clock += 1; if (ambush) ambushes++;
        const r = fight(base, hp, sta, foes, 20000 + k * 7 + ri, b.order, ambush);
        dead = r.dead; hp = r.hp; sta = Math.max(0, r.sta ?? sta);
      }
      if (dead) deaths++; else endHp += hp / base.max;
    }
    const row = { build: b.tag, variante: vn, tod: (deaths / N * 100).toFixed(0) + '%', rastenProLauf: (rests / N).toFixed(2), hinterhalteProLauf: (ambushes / N).toFixed(2), bossAlarmiert: (alerted / N * 100).toFixed(0) + '%', hpAmEnde: (endHp / Math.max(1, N - deaths) * 100).toFixed(0) + '%' };
    rows.push(row); console.log(JSON.stringify(row));
  }
}
fs.writeFileSync('/tmp/claude-0/s/406437854696/scratchpad/gd1/erlebnis/sim/dungeon_clock.json', JSON.stringify(rows, null, 1));
