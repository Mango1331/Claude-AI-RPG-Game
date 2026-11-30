// Fachplan E (Forschung E Folgeauftrag) – offline expedition simulator, derived unchanged in its combat core from
// Forschung E sim276lib.mjs. Additions (all off by default): per-skill Proficiency growth during an expedition (pol.ppGrow),
// a solo stealth opening with the product's opposed check AGI vs creature Detection (pol.stealthOpen, true Ambush),
// a band per foe group (retinue on another band, .277 R2-06), kills reported for loot estimates.
// Runs against any product checkout (.276 d2a4ba58 primary; .277 head as a marked preliminary probe).
// Every number of a fight comes from the product: character creation and levels (tools/sim/combat.mjs character),
// gear profiles (src/v4/items.js itemProfile via tools/sim/balance/engine.mjs), companions (src/engine.js materialise,
// template adventurer = trained NPC like User21), creature scaling (src/npcgen.js scaleCreature), initiative, attacks,
// effects and every NPC/creature turn (src/combat.js initEncounter/runCombat incl. party line), XP (src/progression.js
// defeatXp/splitPool), restoratives (itemAction; out of combat restoreOf/restoreEffect) and recovery rates (rules.recovery).
// The stealth opening is a simplified model (one opposed check per fight, see fightOnce). NOT simulated: narration,
// terrain cover, negotiation, flight decisions of the player, other adventurer companies, traps.
// The dungeon rules (slot draw, role spans, wandering minion in the PULSE window) are re-expressed here from
// src/v4/living.js and rules.pulse (base 15 %, relative streak, danger share 30 %); their values are read from content.
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

export async function lib(root) {
  const imp = (p) => import(pathToFileURL(path.join(root, p)).href);
  const { engine } = await imp('tools/sim/balance/engine.mjs');
  const E = await engine(root);
  const c = E.c;
  const { character } = await imp('tools/sim/combat.mjs');
  const { materialise } = await imp('src/engine.js');
  const { applyEvent } = await imp('src/state.js');
  const { Dice } = await imp('src/rng.js');
  const C = await imp('src/combat.js');
  const { scaleCreature } = await imp('src/npcgen.js');
  const { deriveCharacter, rankOf } = await imp('src/derived.js');
  const { canFight } = await imp('src/party_line.js');
  const { skillOf } = await imp('src/content.js');
  const { checkChance } = await imp('src/checks.js');
  const { composeSkill, developSkill } = await imp('src/skill_composer.js');
  const { defineSkill, learnSkill } = await imp('src/skills.js');
  const { effectiveStats } = await imp('src/passives.js');
  const hashSeed = (str) => { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const { defeatXp, splitPool } = await imp('src/progression.js');
  const lore = JSON.parse(fs.readFileSync(path.join(root, 'content/lore.json'), 'utf8'));
  const { spansFor } = await imp('src/v4/living.js');
  const { restoreOf, restoreEffect } = await imp('src/v4/items.js');

  // ------------------------------------------------------------------ builds
  // starter = two free starter skills as chosen in natural play (User21: Flame Lance + Arcane Wave); AoE kits as in .262
  const KITS = {
    single: { warrior: ['warrior.heavy_slash', 'warrior.guard'], mage: ['mage.flame_lance', 'mage.arcane_ward'], rogue: ['rogue.piercing_thrust', 'rogue.evasive_step'] },
    aoe: { warrior: ['warrior.cleave', 'warrior.guard'], mage: ['mage.flame_lance', 'mage.arcane_wave'], rogue: ['rogue.fan_of_blades', 'rogue.evasive_step'] },
  };
  // a "developed" F character later also knows two pool techniques learned from teachers/primers (as .262 B4)
  const LEARNED = { warrior: ['warrior.heavy_slash', 'warrior.deflect'], mage: ['mage.arcane_bolt', 'mage.focused_ward'], rogue: ['rogue.piercing_thrust', 'rogue.guarded_cut'] };
  const DEF = new Set(['warrior.guard', 'warrior.deflect', 'mage.arcane_ward', 'mage.focused_ward', 'rogue.evasive_step']);

  function addPotions(s, holder, lvl, cls, n) {
    if (!n) return;
    const r = lvl >= 15 ? 'E-Rank ' : '';
    s.objects[`obj.sim.hp.${holder}`] = { id: `obj.sim.hp.${holder}`, name: `${r}Healing Potion`, holder: { entity: holder }, qty: n };
    s.objects[`obj.sim.res.${holder}`] = { id: `obj.sim.res.${holder}`, name: cls === 'mage' ? `${r}Mana Potion` : `${r}Stamina Tonic`, holder: { entity: holder }, qty: n };
  }

  function pcState(o) {
    const { cls, level, kit = 'aoe', style = 'balanced', prof = 1, learned = false, learnedProf = null, evolution = null, gear = 'starter', potions = 0, profBySkill = null } = o;
    const s = character(c, { class: cls, level, skills: KITS[kit][cls], stats: E.builds[cls][style], ...(evolution ? { evolution: evolution[0], direction: evolution[1] } : {}) });
    const sh = s.entities.pc.sheet;
    for (const k of Object.values(sh.skills)) k.prof = prof;
    if (learned) for (const id of LEARNED[cls]) if (!sh.skills[id]) sh.skills[id] = { prof: learnedProf ?? Math.max(1, prof - 1), pp: 0 };
    // o.eTech (as the .263 acceptance's developed E figure): the main F technique rank-evolved to E (P5, product
    // developSkill 'rank') and one E technique from a source (composeSkill rank E), both through defineSkill/learnSkill
    if (o.eTech && level >= 15) {
      const book = (r) => { if (r.errors?.length) throw Error(r.errors.join('; ')); (r.events || []).forEach((e) => applyEvent(s, e)); };
      const baseSk = skillOf(c, { warrior: 'warrior.heavy_slash', mage: 'mage.flame_lance', rogue: 'rogue.piercing_thrust' }[cls], s);
      if (sh.skills[baseSk.id]) {
        const ev = developSkill(s, c, baseSk, 'rank', { origin: { kind: 'evolution', note: 'prepared mastered technique' } });
        if (!ev.errors?.length) { book(defineSkill(s, c, ev.def)); applyEvent(s, { t: 'skill.evolved', d: { id: 'pc', from: baseSk.id, to: ev.def.id, prof: 5, pp: 0 } }); }
      }
      const fresh = composeSkill(s, c, { fn: cls === 'mage' ? 'bolt' : 'strike', rank: 'E', origin: { kind: 'stone' }, aspects: ['Ice'] });
      if (!fresh.errors?.length) { book(defineSkill(s, c, fresh.def)); book(learnSkill(s, c, 'pc', fresh.def.id)); if (sh.skills[fresh.def.id]) sh.skills[fresh.def.id].prof = 3; }
    }
    if (profBySkill) for (const [id, p] of Object.entries(profBySkill)) if (sh.skills[id]) sh.skills[id].prof = p;
    E.gear(sh, gear);
    addPotions(s, 'pc', level, cls, potions);
    const d = deriveCharacter(sh, c); Object.assign(sh, { hp: d.maxHp, mp: d.maxMp, sta: d.maxSta });
    return s;
  }

  // companions: trained adventurers of the product template (as Doran/Brenna/Sera/Tam in User21)
  function addAlly(s, i, a, seed) {
    const id = `ally${i}`;
    s.rng.seed = seed + 991 * (i + 1);
    s.entities[id] = { id, kind: 'npc', name: `companion ${i}`, template: 'adventurer', class: a.cls, level: a.level, status: 'alive', location: s.scene.location };
    materialise(s, c, new Dice(seed + 999 * (i + 1)), (e) => applyEvent(s, e), id);
    const sh = s.entities[id].sheet;
    if (a.gear && a.gear !== 'template') E.gear(sh, a.gear);
    if (a.prof) for (const k of Object.values(sh.skills)) k.prof = a.prof;
    addPotions(s, id, a.level, a.cls, a.potions || 0);
    const d = deriveCharacter(sh, c); Object.assign(sh, { hp: d.maxHp, mp: d.maxMp, sta: d.maxSta });
    s.entities[id] = { id, kind: 'npc', name: `companion ${i}`, sheet: sh, status: 'alive', location: s.scene.location };
    return id;
  }

  // ------------------------------------------------------------------ one fight inside an expedition
  const trial = (ctx) => ({ ...ctx, enc: structuredClone(ctx.enc), state: structuredClone(ctx.state), dice: new Dice(ctx.dice.seed, ctx.dice.n) });
  function tactical(ctx, last, pol) {
    const me = ctx.enc.combatants.pc;
    const foes = Object.values(ctx.enc.combatants).filter((x) => x.side === 'hostile' && C.alive(x) && canFight(ctx.enc, 'pc', x.id)).sort((a, b) => a.current.hp - b.current.hp);
    if (!foes.length) return null;
    const known = Object.keys(me.fixed.actions).map((id) => skillOf(c, id, ctx.state)).filter(Boolean);
    const low = me.current.hp / me.fixed.max_hp;
    const tryAct = (a) => { const t = trial(ctx); const r = a.kind === 'attack' ? C.attackAction(t, 'pc', a.target, a.skill, { move: a.move }) : a.kind === 'skill' ? C.skillAction(t, 'pc', a.skill, {}) : C.itemAction(t, 'pc', a, { validateOnly: true }); return r && !r.illegal; };
    if (low < (pol.potionAt ?? 0.4)) {
      const hp = ctx.state.objects?.['obj.sim.hp.pc']; if (hp?.qty > 0) { const a = { kind: 'item', item: 'obj.sim.hp.pc' }; if (tryAct(a)) return a; }
      if (pol.defensive !== false && !DEF.has(last)) for (const k of known.filter((k) => DEF.has(k.id))) { const a = { kind: 'skill', skill: k.id }; if (tryAct(a)) return a; }
    }
    const resKey = me.fixed.actions['mage.basic_attack'] ? 'mp' : 'sta';
    if (me.current[resKey] / Math.max(1, me.fixed['max_' + resKey]) < 0.15) { const r = ctx.state.objects?.['obj.sim.res.pc']; if (r?.qty > 0) { const a = { kind: 'item', item: 'obj.sim.res.pc' }; if (tryAct(a)) return a; } }
    if (foes.length >= 2) for (const k of known.filter((k) => k.attack && (k.effects || []).some((e) => e.kind === 'area'))) for (const f of foes) { const a = { kind: 'attack', skill: k.id, target: f.id, move: 'closer' }; if (tryAct(a)) return a; }
    // focus: weakest foe (focus fire) or, pol.target='strongest', the most dangerous by ATK
    const order = pol.target === 'strongest' ? [...foes].sort((a, b) => (b.fixed.atk || 0) - (a.fixed.atk || 0)) : foes;
    for (const f of order) {
      const prev = C.damagePreview(ctx.enc, c, f.id, ctx.state).filter((p) => !(skillOf(c, p.skill, ctx.state)?.effects || []).some((e) => e.kind === 'area')).sort((a, b) => (b.min + b.max) * (b.strikes || 1) - (a.min + a.max) * (a.strikes || 1));
      for (const p of prev) { const a = { kind: 'attack', skill: p.skill, target: f.id, move: 'closer' }; if (tryAct(a)) return a; }
    }
    return { kind: 'move', dir: 'closer', target: foes[0].id };
  }

  // carry: {pc:{hp,mp,sta}, allies:{id:{hp,mp,sta,dead}}, items:{id:qty}}
  function fightOnce(base, foes, seed, carry, pol, allySeed = 1) {
    const s = pcState(base);
    const allyIds = (base.allies || []).map((a, i) => addAlly(s, i, a, allySeed));
    if (carry) {
      Object.assign(s.entities.pc.sheet, carry.pc);
      for (const [id, q] of Object.entries(carry.items || {})) if (s.objects[id]) s.objects[id].qty = q;
      for (const id of allyIds) if (carry.allies?.[id]) Object.assign(s.entities[id].sheet, carry.allies[id].res);
    }
    const living = allyIds.filter((id) => !carry?.allies?.[id]?.dead);
    for (const id of allyIds) if (!living.includes(id)) s.entities[id].status = 'dead';
    const pcBand = base.band || (base.cls === 'mage' ? 'MEDIUM' : 'SHORT');
    s.party = { ...(s.party || {}), members: Object.fromEntries(living.map((id) => [id, { who: id, mode: 'follow', combat: true }])) };
    s.scene.present = [...new Set([...(s.scene.present || []), 'pc', ...living])];
    const ids = [];
    for (const [gi, g] of foes.entries()) {
      const a = c.anchors.get(g.anchor);
      for (let i = 0; i < (g.levels?.length || g.count || 1); i++) {
        const id = `foe${gi}_${i}`; ids.push(id);
        const lvl = g.levels ? g.levels[i] : g.level;
        s.entities[id] = { id, kind: 'creature', name: a.name, anchor: a.id, profile: scaleCreature(a, lvl, g.type || 'normal', c), status: 'alive', location: s.scene.location };
        s.scene.positions[id] = { band: g.band || pcBand, cover: 'none' }; s.scene.awareness[id] = 'aware';
      }
    }
    // companions: melee stand with the foes (as in User21: x equal to the foes), casters one band nearer the PC
    const steps = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
    for (const id of living) {
      const caster = s.entities[id].sheet.class === 'mage';
      const k = Math.max(0, steps.indexOf(pcBand) - (caster ? 1 : 0));
      s.scene.positions[id] = { band: steps[k], cover: 'none' }; s.scene.awareness[id] = 'aware';
    }
    const dice = new Dice(seed);
    const ctx = { state: s, content: c, dice, c: true };
    // solo stealth opening (pol.stealthOpen): the product's opposed check (checks.js checkChance: AGI / (AGI + Detection),
    // creatures' Detection rules.checks.creature_detection 5), one deterministic d100 per fight; success = every foe
    // unaware and his declared attack is a true Ambush (Opening Action, Critical ×1.5 on each strike)
    let trigger = { actor: 'pc', target: ids[0], engage: true }, ambush = false;
    if (pol.stealthOpen && !living.length) {
      const agi = effectiveStats(s.entities.pc.sheet, c).AGI, det = c.rules.checks.creature_detection?.value ?? 5;
      const chance = checkChance(agi, det).chance, roll = 1 + (hashSeed(`stealth|${seed}`) % 100);
      if (roll <= chance) {
        ambush = true;
        for (const id of ids) s.scene.awareness[id] = 'unaware';
        const known = Object.keys(s.entities.pc.sheet.skills);
        const aoe = { warrior: 'warrior.cleave', mage: 'mage.arcane_wave', rogue: 'rogue.fan_of_blades' }[base.cls];
        const single = { warrior: 'warrior.heavy_slash', mage: 'mage.flame_lance', rogue: 'rogue.piercing_thrust' }[base.cls];
        const skill = ids.length >= 2 && known.includes(aoe) ? aoe : known.includes(single) ? single : `${base.cls}.basic_attack`;
        // a reachable target: melee classes only foes standing at the opening band (not a member placed further off)
        const reach = base.cls === 'mage' ? ids : ids.filter((id) => s.scene.positions[id].band === pcBand);
        const target = [...(reach.length ? reach : ids)].sort((a, b) => (s.entities[b].profile.atk - s.entities[a].profile.atk))[0];
        trigger = { actor: 'pc', target, skill, move: 'closer' };
      }
    }
    ctx.enc = C.initEncounter(s, c, dice, trigger, ids.map((id) => ({ id, side: 'hostile' })), 'sim', { c: true });
    if (ambush && ctx.enc.ambush) {
      // the Opening Action must be legal; one that is not (no reach, no resource) is no ambush: he engages openly instead
      const probe = C.runCombat({ ...ctx, enc: structuredClone(ctx.enc), state: structuredClone(ctx.state), dice: new Dice(ctx.dice.seed, ctx.dice.n) }, null);
      if (probe.illegal) {
        ambush = false; for (const id of ids) s.scene.awareness[id] = 'aware';
        ctx.enc = C.initEncounter(s, c, dice, { actor: 'pc', target: ids[0], engage: true }, ids.map((id) => ({ id, side: 'hostile' })), 'sim', { c: true });
      }
    }
    let steps2 = 0, retry = 0, last = null, aborted = false, potions = 0, allyPotions = 0, first = ambush && ctx.enc.ambush;
    while (!C.terminal(ctx.enc) && ctx.enc.round <= 60 && steps2++ < 400) {
      const act = first ? null : tactical(ctx, last, pol); first = false;
      const r = C.runCombat(ctx, act);
      if (r.illegal) { if (retry++ < 3) continue; aborted = true; break; }
      retry = 0; last = act?.skill || act?.kind;
      if (act?.kind === 'item') { const o = ctx.state.objects[act.item]; if (o) { o.qty = Math.max(0, (o.qty || 1) - 1); if (act.item.includes('.hp.')) potions++; } }
    }
    const enc = ctx.enc, p = enc.combatants.pc;
    const hostiles = Object.values(enc.combatants).filter((x) => x.side === 'hostile');
    const win = !p.current.defeated && hostiles.every((x) => !C.alive(x));
    // XP: pool of the defeated foes' defeat_xp, split evenly among surviving participants (product splitPool)
    const pool = hostiles.filter((x) => x.current.defeated && !x.current.surrendered).reduce((n, x) => n + (x.fixed.defeat_xp || 0), 0);
    const survivors = ['pc', ...living].filter((id) => enc.combatants[id] && !enc.combatants[id].current.defeated);
    const shares = win ? splitPool(pool, survivors) : {};
    const out = { pc: { hp: p.current.hp, mp: p.current.mp, sta: p.current.sta }, allies: {}, items: {} };
    for (const id of allyIds) {
      const a = enc.combatants[id];
      if (!a) { out.allies[id] = carry?.allies?.[id] || { dead: true }; continue; }
      out.allies[id] = { res: { hp: a.current.hp, mp: a.current.mp, sta: a.current.sta }, dead: !!a.current.defeated || a.current.hp <= 0, max: { hp: a.fixed.max_hp, mp: a.fixed.max_mp, sta: a.fixed.max_sta } };
    }
    for (const [id, o] of Object.entries(ctx.state.objects || {})) if (id.startsWith('obj.sim')) out.items[id] = o.qty;
    const dmgTaken = (id) => enc.log.flatMap((r) => r.strikes || []).filter((k) => k.target === id).reduce((n, k) => n + Math.max(0, (k.hp_before ?? 0) - (k.hp_after ?? 0)), 0);
    const usedSkills = [...new Set(enc.log.filter((r) => r.actor === 'pc' && r.skill && !String(r.skill).startsWith('item.')).map((r) => r.skill))];
    const kills = hostiles.filter((x) => x.current.defeated && !x.current.surrendered).map((x) => ({ anchor: s.entities[x.id]?.anchor, type: x.fixed.type, level: x.fixed.level }));
    return { win, aborted, rounds: enc.round, pcDead: !!p.current.defeated, potions, pool, shares, xpPc: shares.pc || 0, usedSkills, kills, ambush: !!ctx.enc.ambush,
      maxFoeLevel: Math.max(...hostiles.map((x) => x.fixed.level || 1)),
      pcTaken: dmgTaken('pc'), partyTaken: ['pc', ...living].reduce((n, id) => n + dmgTaken(id), 0),
      carry: out, max: { hp: p.fixed.max_hp, mp: p.fixed.max_mp, sta: p.fixed.max_sta }, allyAlive: living.filter((id) => !out.allies[id].dead).length };
  }

  // ------------------------------------------------------------------ dungeon floors as the product establishes them
  const hash = (str) => { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const between = (key, [a, b]) => a + (hash(key) % (b - a + 1));
  function floorPlan(dungeonId, floor, cycleKey, mod = {}) {
    const d = lore.dungeons.find((x) => x.id === dungeonId); const f = d.living.floors[String(floor)];
    const rank = d.levels?.[String(floor)] || d.rank; const spans = spansFor(c, rank);
    let slots = f.slots.map((sl) => ({ ...sl }));
    if (mod.slots) slots = mod.slots(slots, spans);
    return slots.map((sl, i) => {
      const count = sl.role === 'minion' ? between(`${cycleKey}|${sl.id}|count`, sl.count || [1, 2]) : (sl.count && !Array.isArray(sl.count) ? sl.count : 1);
      const span = sl.span || spans[sl.role] || spans.minion;
      const levels = Array.from({ length: count }, (_, j) => between(`${cycleKey}|${sl.id}|lv|${j}`, span));
      const type = sl.type || c.rules.living.role_type[sl.role];
      const extra = (sl.retinue || []).map((r, k) => ({ anchor: r.anchor, type: r.type || 'normal', levels: Array.from({ length: r.count || 1 }, (_, j) => between(`${cycleKey}|${sl.id}|ret${k}|${j}`, r.span || spans.minion)) }));
      return { id: sl.id, role: sl.role, groups: [{ anchor: sl.anchor, type, levels }, ...extra] };
    });
  }

  // a floor of the proposed data structure (Fachplan §A2): explicit role spans inside the band ("spans"), slots with an
  // optional retinue and an optional own band per group; drawn per cycle like living.js floorRun
  function planFrom(floor, cycleKey) {
    return floor.slots.map((sl, i) => {
      const count = sl.role === 'minion' ? between(`${cycleKey}|${sl.id}|count`, sl.count || [1, 2]) : 1;
      const span = sl.span || floor.spans[sl.role] || floor.spans.minion;
      const levels = Array.from({ length: count }, (_, j) => between(`${cycleKey}|${sl.id}|lv|${j}`, span));
      const type = sl.type || c.rules.living.role_type[sl.role];
      const extra = (sl.retinue || []).map((r, k) => ({ anchor: r.anchor, type: r.type || 'normal', band: r.band || null,
        levels: Array.from({ length: Array.isArray(r.count) ? between(`${cycleKey}|${sl.id}|retc${k}`, r.count) : (r.count || 1) }, (_, j) => between(`${cycleKey}|${sl.id}|ret${k}|${j}`, r.span || floor.spans.minion)) }));
      const mixed = (sl.with || []).map((w, k) => ({ anchor: w.anchor, type: w.type || 'normal', band: w.band || null,
        levels: Array.from({ length: Array.isArray(w.count) ? between(`${cycleKey}|${sl.id}|withc${k}`, w.count) : (w.count || 1) }, (_, j) => between(`${cycleKey}|${sl.id}|with${k}|${j}`, w.span || span)) }));
      return { id: sl.id, role: sl.role, groups: [{ anchor: sl.anchor, type, levels, band: sl.band || null }, ...mixed, ...extra].filter((g) => g.levels.length) };
    });
  }

  // ------------------------------------------------------------------ an expedition through one or more floors
  // pol: { rest: 'none'|'needed', restHp: 0.7, restRes: 0.5, maxRestH: 8, potionAt (in-combat draught/defensive threshold,
  //        default 0.4), defensive (false: no defensive Skill as main action), drinkBetween, target }
  function expedition(base, plan, seed, pol = {}) {
    let carry = null, totalRounds = 0, rests = 0, restH = 0, interrupts = 0, potions = 0, xpPc = 0, fights = 0, streak = 0;
    const left = [...plan];
    const pulse = c.rules.pulse; const dBase = pulse.base.dungeon.day; const dangerShare = pulse.kinds.dungeon.danger[0] / 100;
    let roll = hash(`exp|${seed}`);
    const rnd = () => { roll = Math.imul(roll ^ (roll >>> 15), 2246822507) >>> 0; roll = Math.imul(roll ^ (roll >>> 13), 3266489909) >>> 0; return ((roll ^ (roll >>> 16)) >>> 0) / 4294967296; };
    const chance = () => Math.min(pulse.cap_abs, pulse.cap_mult * dBase, dBase * (1 + pulse.step * streak)) / 100;
    const pct = c.rules.recovery.per_hour_pct;
    // pol.grow: the PC (and companions) level up between fights from the XP actually won (product thresholds
    // 100 × level, no refill: refill_on_level_up false); the new level's free points follow the same style weights
    let cur = { ...base }, xpBank = 0, promotions = 0, ambushes = 0; const kills = [];
    const ppBank = {};
    const pc0 = pcState(base).entities.pc.sheet;
    const profNow = Object.fromEntries(Object.entries(pc0.skills).map(([id, k]) => [id, k.prof || 1]));
    const doFight = (slot) => {
      const r = fightOnce({ ...cur, profBySkill: { ...profNow } }, slot.groups, seed * 131 + fights * 7 + 1, carry, pol, seed);
      fights++; totalRounds += r.rounds; potions += r.potions; xpPc += r.xpPc; if (r.ambush) ambushes++;
      if (r.win) kills.push(...r.kills);
      carry = { ...r.carry, max: r.max };
      // pol.ppGrow: 18 PP (12 × affinity 1.5, as booked in natural play) for each Skill he used in a won fight, when a foe
      // of at least his level − 4 took part (rules.proficiency.award.challenge); promotion needs rules.f_balance PP by Complexity
      if (pol.ppGrow && r.win && r.maxFoeLevel >= cur.level - c.rules.proficiency.award.challenge.offensive_f_levels_below) {
        for (const id of r.usedSkills) {
          if (!(id in profNow) || profNow[id] >= 5) continue;
          const k = skillOf(c, id, null); const need = (c.rules.f_balance?.promotion_progress || c.rules.proficiency.promotion_progress)[String(k?.complexity || 1)];
          ppBank[id] = (ppBank[id] || 0) + 18;
          while (profNow[id] < 5 && ppBank[id] >= need) { ppBank[id] -= need; profNow[id]++; promotions++; }
        }
      }
      if (pol.grow && r.win) {
        xpBank += r.xpPc; let lv = cur.level;
        while (lv < 29 && xpBank >= lv * c.rules.progression.xp_to_next_per_level) { xpBank -= lv * c.rules.progression.xp_to_next_per_level; lv++; }
        if (lv !== cur.level) {
          const gain = lv - cur.level;
          cur = { ...cur, level: lv, allies: (cur.allies || []).map((a) => ({ ...a, level: a.level + gain })) };
          // max values of the new level (current values stay: no refill)
          const probe = fightOnce(cur, [{ anchor: 'rat', levels: [1] }], 1, null, {}, seed);
          carry.max = probe.max;
          for (const [id, a] of Object.entries(carry.allies || {})) if (a.max && probe.carry.allies[id]?.max) a.max = probe.carry.allies[id].max;
        }
      }
      return r;
    };
    const restNeeded = () => {
      if (!carry || pol.rest !== 'needed') return 0;
      const res = base.cls === 'mage' ? 'mp' : 'sta';
      const allyLow = Object.values(carry.allies || {}).some((a) => !a.dead && a.max && a.res.hp / a.max.hp < (pol.restHp ?? 0.7));
      const hpNeed = carry.pc.hp / carry.max.hp < (pol.restHp ?? 0.7) || allyLow;
      const resNeed = carry.pc[res] / carry.max[res] < (pol.restRes ?? 0.5);
      if (!hpNeed && !resNeed) return 0;
      // hours to reach the thresholds (rules.recovery), capped
      let h = 0; const cur = { ...carry.pc };
      while (h < (pol.maxRestH ?? 8) && (cur.hp / carry.max.hp < Math.min(1, (pol.restHp ?? 0.7) + 0.2) || cur[res] / carry.max[res] < Math.min(1, (pol.restRes ?? 0.5) + 0.3))) {
        h++; for (const k of ['hp', 'mp', 'sta']) cur[k] = Math.min(carry.max[k], cur[k] + Math.floor(carry.max[k] * pct[k] / 100));
      }
      return Math.max(1, h);
    };
    const applyRest = (hours) => {
      for (const k of ['hp', 'mp', 'sta']) carry.pc[k] = Math.min(carry.max[k], carry.pc[k] + Math.floor(carry.max[k] * pct[k] * hours / 100));
      for (const a of Object.values(carry.allies || {})) if (!a.dead && a.max) for (const k of ['hp', 'mp', 'sta']) a.res[k] = Math.min(a.max[k], a.res[k] + Math.floor(a.max[k] * pct[k] * hours / 100));
    };
    // pol.drinkBetween: out of combat (no action cost) he drinks his healing / resource draughts before he considers a
    // rest, one at a time while the resource is under the rest threshold (product restoreOf/restoreEffect amounts)
    const drink = () => {
      if (!pol.drinkBetween || !carry) return;
      const res = base.cls === 'mage' ? 'mp' : 'sta';
      for (const [kind, r, thr] of [['hp', 'hp', pol.restHp ?? 0.7], ['res', res, pol.restRes ?? 0.5]]) {
        const id = `obj.sim.${kind}.pc`;
        while ((carry.items?.[id] || 0) > 0 && carry.pc[r] / carry.max[r] < thr) {
          const lvl = cur.level >= 15 ? 'E-Rank ' : '';
          const name = kind === 'hp' ? `${lvl}Healing Potion` : base.cls === 'mage' ? `${lvl}Mana Potion` : `${lvl}Stamina Tonic`;
          const p = restoreOf(c, { name }); if (!p) break;
          const x = restoreEffect(c, p, { level: cur.level, current: carry.pc, max: carry.max }); if (x.refused) break;
          carry.pc[r] = x.after; carry.items[id]--; if (kind === 'hp') potions++;
        }
      }
    };
    while (left.length) {
      const next = left[0];
      drink();
      const h = restNeeded();
      if (h) {
        rests++;
        // one PULSE window for the rest turn (rules.pulse dungeon row, streak); danger = the first free minion of the level comes
        const open = rnd() < chance();
        const free = left.findIndex((sl) => sl.role === 'minion');
        if (open && rnd() < dangerShare && free >= 0) {
          streak = 0; interrupts++;
          const part = Math.max(0.25, Math.min(1 - 0.25 / h, rnd()));
          applyRest(Math.floor(h * part)); restH += Math.floor(h * part);
          const r = doFight(left[free]); left.splice(free, 1);
          if (!r.win) return { cleared: false, pcDead: r.pcDead, fights, rounds: totalRounds, rests, restH, interrupts, potions, xpPc, failedAt: 'interrupt', alliesAlive: r.allyAlive };
          continue;
        }
        streak = open ? 0 : streak + 1;
        applyRest(h); restH += h;
      }
      const r = doFight(next); left.shift();
      if (!r.win) return { cleared: false, pcDead: r.pcDead, fights, rounds: totalRounds, rests, restH, interrupts, potions, xpPc, failedAt: next.id, alliesAlive: r.allyAlive };
    }
    const allyDead = Object.values(carry?.allies || {}).filter((a) => a.dead).length;
    return { cleared: true, endLevel: cur.level, promotions, ambushes, kills, pcDead: false, fights, rounds: totalRounds, rests, restH, interrupts, potions, xpPc, allyDead,
      endHpPct: carry.pc.hp / carry.max.hp, endResPct: carry.pc[base.cls === 'mage' ? 'mp' : 'sta'] / carry.max[base.cls === 'mage' ? 'mp' : 'sta'] };
  }

  function many(base, planFn, n, pol, seed0 = 1) {
    const rows = [];
    for (let k = 0; k < n; k++) rows.push(expedition(base, planFn(k), seed0 + k, pol));
    const avg = (f, rr = rows) => rr.length ? rr.reduce((a, r) => a + f(r), 0) / rr.length : null;
    const ok = rows.filter((r) => r.cleared);
    return { n, clear: Math.round(100 * ok.length / n), death: Math.round(100 * rows.filter((r) => r.pcDead).length / n),
      rounds: avg((r) => r.rounds, ok), endLevel: avg((r) => r.endLevel || base.level, ok), promotions: avg((r) => r.promotions || 0, ok), ambushes: avg((r) => r.ambushes || 0, ok),
      fights: avg((r) => r.fights, ok), killsPerClear: avg((r) => (r.kills || []).length, ok), rests: avg((r) => r.rests, ok), restH: avg((r) => r.restH, ok), interrupts: avg((r) => r.interrupts),
      potions: avg((r) => r.potions, ok), xpPc: avg((r) => r.xpPc, ok), allyDead: avg((r) => r.allyDead || 0, ok), endHp: avg((r) => r.endHpPct, ok),
      failedAt: Object.entries(rows.filter((r) => !r.cleared).reduce((m, r) => (m[r.failedAt] = (m[r.failedAt] || 0) + 1, m), {})).map(([k, v]) => `${k}:${v}`).join(' ') };
  }

  return { c, E, lore, pcState, fightOnce, floorPlan, planFrom, expedition, many, defeatXp, rankOf, deriveCharacter, KITS, LEARNED, spansFor };
}
