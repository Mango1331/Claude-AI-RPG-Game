// Avereth · Fachplan E · Expeditionssimulator V2 (produktnahe Kalibrierung auf .277, cd5a9536 / Prüfwerkzeuge 27bd6846).
// Separate new version; the V1 simulator of Fachplan E (simplanlib.mjs) stays unchanged as the historical baseline.
//
// What runs through the PRODUCT (no rule of these is re-implemented here):
//   - campaign, rules and state: startCampaign (runtime v4, ruleset 2, planner path c), fold/applyEvent;
//   - every action of Alaric in and before a fight: engine.js playerTurn with the intent the HUD/planner would hand over
//     (attack with skill/target/approach, ordered major+minor phase, skill, item, move, flee, stealth, engage) – i.e. the
//     declaration, its legality trial, combatTurn, initEncounter (Initiative; .277 R2-05: no First Strike, a true Ambush
//     keeps its Opening Action), runCombat (all NPC/creature/companion turns, party line, reach and bands), groupJoiners
//     (one group over several bands, R2-06; hidden attacker: unaware mates join after the opening), fresh/caught targets,
//     persistCombat and endEncounterEvents (XP pool by actual participation and survival, awardXp level-ups incl. the
//     companions' own stat points, fightProgress/ppAward/advancePp for every participant, feats, development evidence,
//     loot);
//   - stealth: checks.js stealthEvents through playerTurn (K1.3: own companions are no observers);
//   - creatures and companions: v4/world.js applyWorld with the extractor's own deltas (creature.new with count/bands,
//     person.new), materialise (profiles, NPC sheets, creature gear), party.member events of the party module;
//   - an attack a creature opens (rest interrupted): combat.pending, resolved by the next playerTurn (its attack waits
//     for its Initiative);
//   - rest: v4/commands.js recoveryEvents for Alaric and each companion; draughts out of combat: restoreOf/restoreEffect;
//   - quest XP after a clearance: progression.js questXp/splitPool/awardXp.
// What is SIMULATION (documented in the report): the floor plan of the proposed E2 structure (fixed spans, mixed groups,
// retinue, start bands – not in the product yet), the section order, the PULSE window of a rest (rules.pulse values),
// the player's decisions (strategies.mjs; only what the HUD shows him), a synthetic level/gear/proficiency setup through
// the existing test harness (tools/sim/combat.mjs, tools/sim/balance/engine.mjs), time per section.
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

export async function lib(root) {
  const imp = (p) => import(pathToFileURL(path.join(root, p)).href);
  const { load } = await imp('tools/sim/combat.mjs');
  const { engine } = await imp('tools/sim/balance/engine.mjs');
  const E = await engine(root);
  const { startCampaign, playerTurn, materialise } = await imp('src/engine.js');
  const { fold, applyEvent } = await imp('src/state.js');
  const { selectClass, selectSkills } = await imp('src/creation.js');
  const { awardXp, assignStat, questXp, splitPool } = await imp('src/progression.js');
  const { deriveCharacter, rankOf } = await imp('src/derived.js');
  const { applyWorld } = await imp('src/v4/world.js');
  const C = await imp('src/combat.js');
  const { skillOf, speciesAnchor } = await imp('src/content.js');
  const { recoveryEvents } = await imp('src/v4/commands.js');
  const { restoreOf, restoreEffect } = await imp('src/v4/items.js');
  const { classDrafts, offerClass, acceptClass } = await imp('src/v4/class_growth.js');
  const { composeSkill, developSkill } = await imp('src/skill_composer.js');
  const { defineSkill, learnSkill } = await imp('src/skills.js');
  const { Dice } = await imp('src/rng.js');
  const c = await load();
  const version = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'))).version;
  const book = (s, events) => { for (const e of events || []) applyEvent(s, e); };
  const clone = (x) => structuredClone(x);
  const hash = (str) => { let h = 2166136261; for (const ch of String(str)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

  // ------------------------------------------------------------------ profiles (same kits/learned techniques as V1)
  const KITS = {
    single: { warrior: ['warrior.heavy_slash', 'warrior.guard'], mage: ['mage.flame_lance', 'mage.arcane_ward'], rogue: ['rogue.piercing_thrust', 'rogue.evasive_step'] },
    aoe: { warrior: ['warrior.cleave', 'warrior.guard'], mage: ['mage.flame_lance', 'mage.arcane_wave'], rogue: ['rogue.fan_of_blades', 'rogue.evasive_step'] },
  };
  const LEARNED = { warrior: ['warrior.heavy_slash', 'warrior.deflect'], mage: ['mage.arcane_bolt', 'mage.focused_ward'], rogue: ['rogue.piercing_thrust', 'rogue.guarded_cut'] };
  const NAMES = ['Doran', 'Brenna', 'Sera', 'Tam', 'Ilse', 'Varn'];

  /** A potion object held by `who` (object.created, the domain event every acquisition books). */
  function potionEvents(s, who, level, cls, n) {
    if (!n) return [];
    const r = level >= 15 ? 'E-Rank ' : '';
    return [
      { t: 'object.created', d: { object: { id: `obj.sim.hp.${who}`, name: `${r}Healing Potion`, kind: 'item', stack: n > 1, qty: n, holder: { entity: who } } } },
      { t: 'object.created', d: { object: { id: `obj.sim.res.${who}`, name: cls === 'mage' ? `${r}Mana Potion` : `${r}Stamina Tonic`, kind: 'item', stack: n > 1, qty: n, holder: { entity: who } } } },
    ];
  }

  /**
   * The player spends Alaric's free points (#assign, progression.js assignStat) by his build's weights: at setup and
   * after every level-up the product books (5 free points per level, no automatic Favored points; Kanon §5).
   */
  function spendPoints(s, cls, style = 'balanced') {
    const sh = s.entities.pc.sheet; const free = sh.free_points || 0; if (!free) return 0;
    const weights = E.builds[cls][style]; const total = Object.values(weights).reduce((a, b) => a + b, 0); let left = free;
    for (const [i, [stat, w]] of Object.entries(Object.entries(weights))) {
      const n = Number(i) === Object.keys(weights).length - 1 ? left : Math.floor(free * w / total);
      if (n) { const r = assignStat(sh, stat, n, c); if (r.errors) throw Error(r.errors.join(';')); book(s, r.events); left -= n; }
    }
    return free;
  }

  /**
   * A new product campaign (runtime v4, ruleset 2, planner path c) with Alaric built through the existing harness steps
   * (creation choices, awardXp to the level, assignStat by weights, class evolution offer/acceptance), then the synthetic
   * profile parts V1 used: proficiencies, learned pool techniques, E techniques, inline gear profiles, potions.
   */
  function newPc(o, seed) {
    const { cls, level, kit = 'aoe', style = 'balanced', prof = 1, learned = false, learnedProf = null, evolution = null, gear = 'starter', potions = 0 } = o;
    const s = fold(startCampaign(c, { seed: seed >>> 0, ruleset: 2, runtime: 'v4', planner: true }));
    for (const step of [() => selectClass(s, c, cls), () => selectSkills(s, c, KITS[kit][cls])]) { const r = step(); if (r.errors) throw Error(r.errors.join(';')); book(s, r.events); }
    const xp = Array.from({ length: level - 1 }, (_, i) => (i + 1) * c.rules.progression.xp_to_next_per_level).reduce((a, b) => a + b, 0);
    book(s, awardXp(s.entities.pc.sheet, xp, c, 'synthetic simulation setup'));
    const sh = s.entities.pc.sheet;
    spendPoints(s, cls, style);
    if (evolution) {
      book(s, offerClass(s, c, classDrafts(s, c)).events);
      const option = s.decisions.find((d) => d.kind === 'class')?.options.find((x) => x.direction === evolution[1]);
      if (!option) throw Error('class direction not offered');
      const r = acceptClass(s, c, option.id); if (r.refuse) throw Error(r.refuse); book(s, r.events);
    }
    for (const k of Object.values(sh.skills)) k.prof = prof;
    if (learned) for (const id of LEARNED[cls]) if (!sh.skills[id]) sh.skills[id] = { prof: learnedProf ?? Math.max(1, prof - 1), pp: 0 };
    if (o.eTech && level >= 15) {
      const ok = (r) => { if (r.errors?.length) throw Error(r.errors.join('; ')); book(s, r.events); };
      const baseSk = skillOf(c, { warrior: 'warrior.heavy_slash', mage: 'mage.flame_lance', rogue: 'rogue.piercing_thrust' }[cls], s);
      if (sh.skills[baseSk.id]) {
        const ev = developSkill(s, c, baseSk, 'rank', { origin: { kind: 'evolution', note: 'prepared mastered technique' } });
        if (!ev.errors?.length) { ok(defineSkill(s, c, ev.def)); applyEvent(s, { t: 'skill.evolved', d: { id: 'pc', from: baseSk.id, to: ev.def.id, prof: 5, pp: 0 } }); }
      }
      const fresh = composeSkill(s, c, { fn: cls === 'mage' ? 'bolt' : 'strike', rank: 'E', origin: { kind: 'stone' }, aspects: ['Ice'] });
      if (!fresh.errors?.length) { ok(defineSkill(s, c, fresh.def)); ok(learnSkill(s, c, 'pc', fresh.def.id)); if (sh.skills[fresh.def.id]) sh.skills[fresh.def.id].prof = 3; }
    }
    E.gear(sh, gear);
    book(s, potionEvents(s, 'pc', level, cls, potions));
    const d = deriveCharacter(sh, c); Object.assign(sh, { hp: d.maxHp, mp: d.maxMp, sta: d.maxSta });
    return s;
  }

  /**
   * A companion of the product: person.new through applyWorld (the extractor's delta), its own established class and
   * Level (entity.updated, as a story fact would establish them), its sheet by materialise (template adventurer: its
   * own stats, starter kit, skills, signature technique), then party.member follow/combat (the party module's event).
   * gear: 'template' keeps the product kit; otherwise an inline profile through the harness (O-D2-A is not in the product).
   */
  function addCompanion(s, a, i, seed) {
    const ref = `per.sim_companion_${i}`;
    const w = applyWorld(s, c, { deltas: [{ type: 'person.new', ref, name: NAMES[i], role: 'adventurer', desc: [`a trained ${a.cls}`], present: true }] }, { msg: 0, prose: `${NAMES[i]}, a trained ${a.cls}, is with Alaric.` });
    const s2 = w.state || (book(s, w.events), s);
    const id = Object.keys(s2.entities).find((k) => s2.entities[k].kind === 'npc' && s2.entities[k].name === NAMES[i]);
    if (!id) throw Error(`companion ${NAMES[i]} not created: ${JSON.stringify(w.rejected || []).slice(0, 200)}`);
    book(s2, [{ t: 'entity.updated', d: { id, set: { class: a.cls, level: a.level, template: 'adventurer' } } }]);
    const dice = new Dice((seed ^ hash(id)) >>> 0);
    materialise(s2, c, dice, (e) => applyEvent(s2, e), id);
    const sh = s2.entities[id].sheet;
    if (a.gear && a.gear !== 'template') E.gear(sh, a.gear);
    if (a.prof) for (const k of Object.values(sh.skills)) k.prof = a.prof;
    const d = deriveCharacter(sh, c); Object.assign(sh, { hp: d.maxHp, mp: d.maxMp, sta: d.maxSta });
    book(s2, [{ t: 'party.member', d: { who: id, mode: 'follow', combat: true, at: s2.scene.at, previous: 0 } }]);
    return { state: s2, id };
  }

  // ------------------------------------------------------------------ the encounter of a section
  /**
   * Put a section's encounter into the scene the way the product does after a reply reported it: one creature.new per
   * kind (count, one band per individual: R2-06), through applyWorld; then the slot binding the Living Dungeon books
   * (entity.updated level/type/slot, src/v4/living.js slotEntityEvents). Mixed members of one encounter (`with`, the
   * boss's retinue) join the slot's group (E2 structure, not in the product yet: see report).
   */
  /** the species words the product maps back to this body plan (content.js speciesAnchor), as a narrator would name it */
  const speciesCache = {};
  function speciesFor(id) {
    if (speciesCache[id]) return speciesCache[id];
    const a = c.anchors.get(id);
    const words = [...(a.aliases || []), a.name, id.replace(/_/g, ' ')].map((x) => String(x).toLowerCase());
    const w = words.find((x) => speciesAnchor(c, x, id)?.id === id);
    if (!w) throw Error(`no species word maps to anchor ${id}`);
    return (speciesCache[id] = w);
  }

  function spawn(s, section, tag, startBand = null) {
    const groups = section.groups; let mainGroup = null; const ids = []; let st = s; const refOf = {};
    for (const [k, g] of groups.entries()) {
      const a = c.anchors.get(g.anchor); const n = g.levels.length;
      const bands = g.bands || Array.from({ length: n }, () => g.band || startBand || section.band || 'MEDIUM');
      // a second part of the same kind (the boss's retinue of its own kind) is reported as newcomers joining its group:
      // the group's ref with more: true (the extractor's way; another ref would be refused as unclear)
      const joinRef = refOf[a.id];
      const delta = { type: 'creature.new', ref: joinRef || `cre.${tag}_${k}`, ...(joinRef ? { more: true } : {}), species: speciesFor(a.id), anchor: a.id, count: n, threat: section.threat !== false, present: true, life_stage: 'adult', population: 'independent',
        desc: Array.from({ length: n }, () => `a ${a.name.toLowerCase()}`), ...(n > 1 && new Set(bands).size > 1 ? { bands } : { band: bands[0] }) };
      const w = applyWorld(st, c, { deltas: [delta] }, { msg: 0, prose: `${n} ${a.name} ahead.` });
      st = w.state || (book(st, w.events), st);
      const made = w.events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id);
      if (made.length !== n) throw Error(`spawn ${g.anchor}: ${made.length}/${n} ${JSON.stringify(w.rejected || []).slice(0, 300)}`);
      for (const id of made) if (st.entities[id].anchor !== a.id) throw Error(`spawn ${g.anchor}: the product read the body plan ${st.entities[id].anchor}`);
      refOf[a.id] ||= `cre.${tag}_${k}`;
      const group = st.entities[made[0]].group || `cre.${tag}_${k}`;
      mainGroup ||= group;
      // the slot binding of a Living Dungeon fixes level and type before the profile (living.js slotEntityEvents, then
      // materialise); applyWorld outside a Dungeon drew a profile at once, so it is drawn again from the slot's level
      book(st, made.map((id, j) => ({ t: 'entity.updated', d: { id, set: { level: g.levels[j], type: g.type || 'normal', profile: null, slot: { dungeon: 'loc.sim_e2', cycle: 1, floor: 1, id: section.id, role: g.role || section.role }, ...(group !== mainGroup || !st.entities[id].group ? { group: mainGroup } : {}) } } })));
      const dice = new Dice((st.rng.seed ^ hash(tag + k)) >>> 0);
      for (const id of made) materialise(st, c, dice, (e) => applyEvent(st, e), id);
      ids.push(...made);
    }
    return { state: st, ids };
  }

  /** The section is behind him: those left of it leave his scene (scene.left), the dead stay dead. */
  function leave(s, ids) {
    const ev = ids.filter((id) => s.scene.present.includes(id)).map((id) => ({ t: 'scene.left', d: { id } }));
    const s2 = clone(s); book(s2, ev); return s2;
  }

  // ------------------------------------------------------------------ what the player sees (HUD), for strategies
  /** Observable view: the combat board (labels, HP, bands, who acted), his own sheet and options. No hidden values. */
  function observe(s, memory) {
    const enc = s.encounter; const pc = s.entities.pc.sheet; const dv = deriveCharacter(pc, c);
    const me = { hp: pc.hp, maxHp: dv.maxHp, mp: pc.mp, maxMp: dv.maxMp, sta: pc.sta, maxSta: dv.maxSta, level: pc.level, cls: pc.class };
    if (enc) { const x = enc.combatants.pc; Object.assign(me, { hp: x.current.hp, mp: x.current.mp, sta: x.current.sta, maxHp: x.fixed.max_hp, maxMp: x.fixed.max_mp, maxSta: x.fixed.max_sta }); }
    const foes = []; const allies = [];
    const list = enc ? Object.values(enc.combatants) : s.scene.present.filter((id) => id !== 'pc' && s.entities[id]).map((id) => ({ id, side: s.entities[id].kind === 'creature' ? 'hostile' : 'ally', current: { hp: s.entities[id].profile?.hp ?? s.entities[id].sheet?.hp, band: s.scene.positions[id]?.band }, fixed: { max_hp: s.entities[id].profile?.max_hp ?? null } }));
    for (const x of list) {
      if (x.id === 'pc') continue;
      const row = { id: x.id, label: x.label || s.entities[x.id]?.name, hp: x.current.hp, maxHp: x.fixed?.max_hp ?? null, band: x.current.band || s.scene.positions[x.id]?.band, alive: enc ? C.alive(x) : s.entities[x.id]?.status !== 'dead',
        dealt: memory?.dealt?.[x.id] || 0, maxHit: memory?.maxHit?.[x.id] || 0, struckLastRound: memory?.lastRound?.has(x.id) || false };
      (x.side === 'hostile' ? foes : allies).push(row);
    }
    const potions = { hp: s.objects?.['obj.sim.hp.pc']?.qty || 0, res: s.objects?.['obj.sim.res.pc']?.qty || 0 };
    const skills = Object.keys(enc ? enc.combatants.pc.fixed.actions : s.entities.pc.sheet.skills).map((id) => skillOf(c, id, s)).filter(Boolean)
      .map((k) => ({ id: k.id, attack: !!k.attack, area: (k.effects || []).some((e) => e.kind === 'area'), defensive: (k.effects || []).some((e) => ['temp_def', 'temp_mdef', 'barrier', 'incoming_damage_reduction', 'damage_reduction_next'].includes(e.kind)) && !k.attack,
        slot: C.combatSlot({ kind: 'skill', skill: k.id }, c, s), cost: k.cost || null, basic: !!(k.basic || k.weapon_attack) }));
    return { round: enc?.round ?? 0, inFight: !!enc, me, foes: foes.filter((f) => f.alive), allies: allies.filter((a) => a.alive), potions, skills, maxHitTaken: memory?.maxHitTaken || 0 };
  }
  /** The HUD's damage range of his attacks against one foe (src/combat.js damagePreview). */
  const preview = (s, id) => (s.encounter ? C.damagePreview(s.encounter, c, id, s) : []);
  /** Would the HUD offer this action now (legality on a private copy; no result is read). */
  function legal(s, act) {
    if (!s.encounter) return true;
    const ctx = { enc: clone(s.encounter), state: clone(s), content: c, dice: new Dice(s.rng.seed, s.rng.n), c: true };
    if (act.phase) return !C.orderedPhase(ctx, act.phase, { preview: true }).illegal;
    const r = act.kind === 'attack' ? C.attackAction(ctx, 'pc', act.target, act.skill, { move: act.move, moveTarget: act.move_target })
      : act.kind === 'skill' ? C.skillAction(ctx, 'pc', act.skill, { dir: act.dir, target: act.target })
      : act.kind === 'item' ? C.itemAction(ctx, 'pc', act, { validateOnly: true }) : { ok: true };
    return !!r && !r.illegal;
  }

  // ------------------------------------------------------------------ one fight through playerTurn
  /** Book what the outcome records showed (the player sees them) into the strategy memory. */
  function remember(memory, records) {
    memory.lastRound = new Set();
    for (const r of records || []) for (const k of r.strikes || []) {
      if (k.target === 'pc' && r.actor !== 'pc') {
        const dmg = Math.max(0, (k.hp_before ?? 0) - (k.hp_after ?? 0));
        memory.dealt[r.actor] = (memory.dealt[r.actor] || 0) + dmg; memory.maxHit[r.actor] = Math.max(memory.maxHit[r.actor] || 0, dmg);
        memory.maxHitTaken = Math.max(memory.maxHitTaken, dmg); memory.lastRound.add(r.actor);
      }
    }
  }
  /**
   * One fight (or one opened by a creature through combat.pending). strategy: {opening(view, s, api), act(view, s, api)}.
   * Returns the state after it and a record of what the product booked.
   */
  function fight(s, strategy, info = {}) {
    let st = s; const out = { records: [], events: [], stealth: null, ambush: false, firstStrike: false, order: null, illegalSteps: 0, openEngage: 0, steps: 0, fallbacks: 0, started: false };
    const memory = { dealt: {}, maxHit: {}, maxHitTaken: 0, lastRound: new Set() };
    const api = { preview: (id) => preview(st, id), legal: (act) => legal(st, act), info };
    const run = (intent, text = 'sim') => {
      const t = playerTurn(st, c, text, { intent, c: true });
      st = t.state; out.events.push(...t.events); out.steps++;
      const o = t.outcome;
      if (o?.kind === 'combat') {
        out.records.push(...(o.records || [])); remember(memory, o.records);
        const started = t.events.find((e) => e.t === 'encounter.started')?.d.encounter;
        if (started && !out.started) { out.started = true; out.ambush = !!started.ambush; out.firstStrike = !!started.first_strike; out.order = started.order; out.reason = started.ambush_reason; }
      }
      return t;
    };
    // opening: an attack a creature opened (pending) resolves first; else his declared stealth and his declared attack
    if (!st.encounter && !(st.pending_combat || []).length) {
      const v = observe(st, memory);
      const open = strategy.opening(v, st, api);
      if (open?.stealth) { const t = run({ kind: 'stealth' }, 'sneak'); out.stealth = t.outcome?.check || null; }
      const v2 = observe(st, memory);
      let intent = strategy.firstAttack(v2, st, api);
      const t = run(intent);
      if (!st.encounter && !t.events.some((e) => e.t === 'encounter.ended')) {
        // impossible when declared (Core #24: nothing begins, nothing is spent): he squares up openly instead
        out.openEngage++; out.openRefusal = t.outcome?.illegal || null;
        if (process.env.SIMV2_DEBUG) console.error('opening not started', JSON.stringify(intent), JSON.stringify(t.outcome).slice(0, 400));
        run({ kind: 'engage', targets: v2.foes.map((f) => f.id) });
      }
    }
    let guard = 0;
    while ((st.encounter || (st.pending_combat || []).length) && guard++ < 150) {
      const v = observe(st, memory);
      let intent = st.encounter ? strategy.act(v, st, api) : { kind: 'hold' };
      const before = out.records.length; const enc0 = st.encounter?.round;
      const t = run(intent);
      const progressed = out.records.length > before || !st.encounter || st.encounter?.round !== enc0;
      if (!progressed) {
        out.illegalSteps++; out.fallbacks++;
        // the HUD would not have offered it: a basic attack with approach on the nearest, else a step closer, else hold
        const f = observe(st, memory).foes.sort((a, b) => bandIdx(a.band) - bandIdx(b.band))[0];
        const basic = v.skills.find((k) => k.basic && k.attack)?.id || `${v.me.cls}.basic_attack`;
        const alt = f ? [{ kind: 'attack', skill: basic, target: f.id, move: 'closer', move_target: f.id }, { kind: 'move', dir: 'closer', target: f.id }, { kind: 'hold' }] : [{ kind: 'hold' }];
        for (const a of alt) { const b2 = out.records.length; const r0 = st.encounter?.round; run(a); if (out.records.length > b2 || !st.encounter || st.encounter?.round !== r0) break; }
      }
      if (out.fallbacks > 20) break;
    }
    const ended = out.events.findLast((e) => e.t === 'encounter.ended')?.d.summary || null;
    out.unfinished = !!st.encounter;
    out.summary = ended;
    return { state: st, out };
  }
  const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
  const bandIdx = (b) => Math.max(0, BANDS.indexOf(b));

  // ------------------------------------------------------------------ rest and draughts (out of combat)
  /** h hours of rest: recoveryEvents for Alaric and every following companion (rules.recovery). */
  function rest(s, hours) {
    const s2 = clone(s); const ev = [];
    for (const id of ['pc', ...Object.values(s2.party?.members || {}).filter((m) => m.mode === 'follow' && s2.entities[m.who]?.status !== 'dead').map((m) => m.who)]) {
      if (!s2.entities[id]?.sheet) continue;
      const r = recoveryEvents(s2, c, hours * 60, 'rest', id); book(s2, r.events); ev.push(...r.events);
    }
    s2.clock.minute += hours * 60;
    return s2;
  }
  /** A draught drunk outside a fight (restoreOf/restoreEffect; its object consumed). */
  function drink(s, kind) {
    const id = `obj.sim.${kind}.pc`; const o = s.objects?.[id]; if (!o || !o.qty) return { state: s, ok: false };
    const p = restoreOf(c, o); if (!p) return { state: s, ok: false };
    const sh = s.entities.pc.sheet; const dv = deriveCharacter(sh, c);
    const x = restoreEffect(c, p, { level: sh.level, current: { hp: sh.hp, mp: sh.mp, sta: sh.sta }, max: { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta } });
    if (x.refused) return { state: s, ok: false };
    const s2 = clone(s);
    book(s2, [{ t: 'resource.changed', d: { id: 'pc', resource: x.resource, value: x.after, why: o.name } }, { t: 'object.consumed', d: { id, by: 'pc', ...(o.qty > 1 ? { qty: 1 } : {}) } }]);
    return { state: s2, ok: true, amount: x.amount, resource: x.resource };
  }

  // ------------------------------------------------------------------ floor plans of the proposed E2 structure
  const between = (key, [a, b]) => a + (hash(key) % (b - a + 1));
  /** A floor drawn per cycle (as living.js floorRun: deterministic from the cycle key, never from the PC). */
  function planFrom(floor, cycleKey) {
    return floor.slots.map((sl) => {
      const count = sl.role === 'minion' ? between(`${cycleKey}|${sl.id}|count`, sl.count || [1, 2]) : (Number.isInteger(sl.count) ? sl.count : 1);
      const span = sl.span || floor.spans[sl.role] || floor.spans.minion;
      const type = sl.type || c.rules.living.role_type[sl.role];
      const levels = Array.from({ length: count }, (_, j) => between(`${cycleKey}|${sl.id}|lv|${j}`, span));
      const mk = (list, kind, defSpan) => (list || []).map((w, k) => ({ anchor: w.anchor, type: w.type || 'normal', role: 'minion', band: w.band || null,
        levels: Array.from({ length: Array.isArray(w.count) ? between(`${cycleKey}|${sl.id}|${kind}c${k}`, w.count) : (w.count || 1) }, (_, j) => between(`${cycleKey}|${sl.id}|${kind}${k}|${j}`, w.span || defSpan)) }));
      const groups = [{ anchor: sl.anchor, type, role: sl.role, levels, band: sl.band || null, bands: sl.bands || null }, ...mk(sl.with, 'with', span), ...mk(sl.retinue, 'ret', floor.spans.minion)].filter((g) => g.levels.length);
      return { id: sl.id, role: sl.role, groups, band: sl.band || floor.band || 'MEDIUM', restBefore: sl.noRestBefore ? false : true };
    });
  }

  // ------------------------------------------------------------------ an expedition
  /**
   * cfg: {pc, companions[], strategy, rest:{mode:'none'|'needed', ...}, stopAtD, questType}
   * plan: sections from planFrom; floor: its spans (for the quest reference W3-a, O-D1-A).
   */
  function expedition(cfg, plan, floor, seed) {
    let s = newPc(cfg.pc, seed);
    const companions = [];
    for (const [i, a] of (cfg.companions || []).entries()) { const r = addCompanion(s, a, i, seed); s = r.state; companions.push({ id: r.id, start: a.level, cls: a.cls }); }
    const strat = cfg.strategy;
    const m = { cleared: false, outcome: 'incomplete', pcDead: false, retreat: false, fights: 0, rounds: 0, rests: 0, restH: 0, interrupts: 0, potionsFight: 0, potionsOut: 0,
      ambushTried: 0, ambushes: 0, stealthTried: 0, stealthOk: 0, xpCombat: 0, xpQuest: 0, levelStart: cfg.pc.level, ppGained: 0, promotions: 0, ppByCompanion: 0, promotionsCompanions: 0,
      companionDeaths: 0, companionLevelGain: 0, dCross: null, firstStrike: 0, unfinished: 0, fallbacks: 0, illegalSteps: 0, openEngage: 0, minutes: 0, perFight: [], contrib: { pc: 0, allies: 0 }, kills: { pc: 0, allies: 0 },
      flat18: 0, flat18Promotions: 0, deeds: 0, loot: 0, sectionsDone: 0, pointsSpent: 0 };
    const pulse = c.rules.pulse; const dBase = pulse.base.dungeon.day; const dangerShare = pulse.kinds.dungeon.danger[0] / 100;
    let roll = hash(`exp|${seed}`); let streak = 0;
    const rnd = () => { roll = Math.imul(roll ^ (roll >>> 15), 2246822507) >>> 0; roll = Math.imul(roll ^ (roll >>> 13), 3266489909) >>> 0; return ((roll ^ (roll >>> 16)) >>> 0) / 4294967296; };
    const chance = () => Math.min(pulse.cap_abs, pulse.cap_mult * dBase, dBase * (1 + pulse.step * streak)) / 100;
    const left = plan.map((x) => ({ ...x }));
    const participants = new Set(['pc']);
    const flatProf = {}; // V1 counterfactual: 18 PP per used skill in a won fight with a foe >= level-4 (GPT-E-03 comparison only)
    for (const [id, k] of Object.entries(s.entities.pc.sheet.skills)) flatProf[id] = { prof: k.prof || 1, pp: k.pp || 0 };
    const doFight = (section, opened) => {
      const lv0 = s.entities.pc.sheet.level;
      const sb = cfg.startBand === 'v1' ? (cfg.pc.cls === 'mage' ? 'MEDIUM' : 'SHORT') : cfg.startBand || null;
      let spawned = spawn(s, section, `${section.id}_${m.fights}`, sb); s = spawned.state;
      if (opened) { const by = spawned.ids[0]; book(s, [{ t: 'combat.pending', d: { by, target: 'pc' } }]); }
      const ppBefore = Object.fromEntries(Object.entries(s.entities.pc.sheet.skills).map(([id, k]) => [id, { prof: k.prof || 1, pp: k.pp || 0 }]));
      const r = fight(s, strat, { role: section.role, section: section.id, interrupt: opened });
      s = r.state; const o = r.out;
      // the player spends the free points of the level-ups this fight booked (cfg.spendPoints false: left unspent)
      if (cfg.spendPoints !== false && s.entities.pc.status !== 'dead') { s = clone(s); m.pointsSpent += spendPoints(s, cfg.pc.cls, cfg.pc.style || 'balanced'); }
      // experimental control for the decomposition (GPT-E-03): 'frozen' keeps his proficiencies as before the fight,
      // 'flat18' gives them the V1 rule (18 PP per used skill in a won fight with a foe >= level-4); default 'product'
      const ppMode = cfg.ppMode || 'product'; m.fights++; m.fallbacks += o.fallbacks; m.illegalSteps += o.illegalSteps; m.openEngage += o.openEngage; if (o.firstStrike) m.firstStrike++;
      if (o.stealth) { m.stealthTried++; if (o.stealth.success) m.stealthOk++; }
      if (o.stealth || o.ambush) m.ambushTried += o.stealth ? 1 : 0; if (o.ambush) m.ambushes++;
      const rounds = Math.max(0, ...o.records.map((x) => x.round || 0)); m.rounds += rounds;
      if (o.unfinished) m.unfinished++;
      const sum = o.summary || {};
      for (const e of o.events) {
        if (e.t === 'xp.changed' && e.d.id === 'pc' && /^Combat XP/.test(e.d.reason || '')) m.xpCombat += e.d.amount;
        if (e.t === 'skill.progress') { if (e.d.id === 'pc') { m.ppGained += e.d.gained; if (e.d.to.prof > e.d.from.prof) m.promotions += e.d.to.prof - e.d.from.prof; } else { m.ppByCompanion += e.d.gained; if (e.d.to.prof > e.d.from.prof) m.promotionsCompanions += e.d.to.prof - e.d.from.prof; } }
        if (e.t === 'level.up' && e.d.id === 'pc' && e.d.level >= 30 && !m.dCross) m.dCross = { fight: m.fights, section: section.id, level: e.d.level, rank: e.d.rank };
        if (e.t === 'career.recorded' && (e.d.feats || []).length) m.deeds += e.d.feats.length;
        if (e.t === 'object.created' && e.d.object?.holder?.entity === 'pc' && !String(e.d.object.id).startsWith('obj.sim')) m.loot++;
      }
      for (const rec of o.records) {
        if (rec.kind === 'item' && rec.actor === 'pc') m.potionsFight++;
        for (const k of rec.strikes || []) {
          const dmg = Math.max(0, (k.hp_before ?? 0) - (k.hp_after ?? 0));
          const ours = rec.actor === 'pc' ? 'pc' : s.entities[rec.actor]?.kind === 'npc' ? 'allies' : null;
          if (ours && k.target !== 'pc' && !companions.some((x) => x.id === k.target)) { m.contrib[ours] += dmg; if (k.hp_after === 0 && k.hp_before > 0) m.kills[ours]++; }
        }
      }
      for (const x of companions) if (o.records.some((rec) => rec.actor === x.id)) participants.add(x.id);
      // V1 counterfactual PP (comparison only; the state keeps the product's own PP)
      const won = sum && !sum.pc_dead && !sum.pc_escaped && !o.unfinished;
      const maxFoe = Math.max(0, ...spawned.ids.map((id) => s.entities[id]?.level || s.entities[id]?.profile?.level || 0));
      if (won && maxFoe >= lv0 - (c.rules.proficiency.award?.challenge?.offensive_f_levels_below ?? 4)) {
        for (const id of new Set(o.records.filter((x) => x.actor === 'pc' && x.skill && !String(x.skill).startsWith('item.')).map((x) => x.skill))) {
          const f = flatProf[id]; if (!f || f.prof >= 5) continue; const k = skillOf(c, id, s);
          const need = (c.rules.f_balance?.promotion_progress || c.rules.proficiency.promotion_progress)[String(k?.complexity || 1)];
          f.pp += 18; m.flat18 += 18; while (f.prof < 5 && f.pp >= need) { f.pp -= need; f.prof++; m.flat18Promotions++; }
        }
      }
      if (ppMode !== 'product') {
        const sk = s.entities.pc.sheet.skills;
        for (const [id, k] of Object.entries(sk)) {
          const src = ppMode === 'flat18' ? flatProf[id] : ppBefore[id];
          if (src) { k.prof = src.prof; k.pp = ppMode === 'flat18' ? 0 : src.pp; }
        }
      }
      m.perFight.push({ section: section.id, role: section.role, interrupt: !!opened, rounds, ambush: o.ambush, stealth: o.stealth?.success ?? null, order: o.order, won: !!won, pcHp: s.entities.pc.sheet.hp, level: s.entities.pc.sheet.level, xp: sum.xp_awarded || 0 });
      s = leave(s, spawned.ids);
      if (sum.pc_dead || s.entities.pc.status === 'dead') { m.pcDead = true; m.outcome = 'death'; return false; }
      if (sum.pc_escaped) { m.retreat = true; m.outcome = 'retreat'; return false; }
      if (o.unfinished) { m.outcome = 'incomplete'; return false; }
      return true;
    };
    while (left.length) {
      const next = left[0];
      // rest before the section (strategy decision on what he can see: his own resources and his companions')
      const v = observe(s, null);
      const pre = strat.beforeSection ? strat.beforeSection(v, s, next, { left: left.length }) : null;
      if (pre?.drink) for (const k of pre.drink) {
        const sh = s.entities.pc.sheet; const dv = deriveCharacter(sh, c); const rk = sh.class === 'mage' ? 'mp' : 'sta';
        const pct = k === 'hp' ? sh.hp / dv.maxHp : sh[rk] / (rk === 'mp' ? dv.maxMp : dv.maxSta);
        if (pct >= (pre.until?.[k] ?? 1)) continue;
        const d = drink(s, k); if (d.ok) { s = d.state; m.potionsOut++; }
      }
      const h = strat.restHours(observe(s, null), s, next);
      if (h > 0 && next.restBefore !== false) {
        m.rests++;
        const open = rnd() < chance(); const free = left.findIndex((sl) => sl.role === 'minion');
        if (open && rnd() < dangerShare && free >= 0) {
          streak = 0; m.interrupts++;
          const part = Math.max(0.25, Math.min(1 - 0.25 / h, rnd())); const hh = Math.max(0, Math.floor(h * part));
          s = rest(s, hh); m.restH += hh; m.minutes += hh * 60;
          const sec = left.splice(free, 1)[0];
          if (!doFight(sec, true)) break;
          m.sectionsDone++;
          continue;
        }
        streak = open ? 0 : streak + 1;
        s = rest(s, h); m.restH += h; m.minutes += h * 60;
      }
      left.shift();
      m.minutes += cfg.sectionMinutes ?? 15;
      if (!doFight(next, false)) break;
      m.sectionsDone++;
      if (cfg.stopAtD && m.dCross) { m.outcome = 'stopped_D'; break; }
    }
    if (!left.length && !m.pcDead && !m.retreat && m.outcome !== 'stopped_D' && m.unfinished === 0) { m.cleared = true; m.outcome = 'cleared'; }
    // fight time: rounds of six seconds (the product's combat round) – negligible next to rest
    m.minutes += m.rounds * 0.1;
    // quest XP of the clearance (O-D1-A, W3-a: the lower bound of the floor's boss span as point span), a separate later
    // reward at the Guild: split over the participants alive (splitPool), booked by awardXp
    if (m.cleared) {
      const ref = (floor.spans.boss || floor.spans.guard || floor.spans.minion)[0];
      const xp = questXp(ref, cfg.questType || floor.qtype || 'standard', c);
      const alive = [...participants].filter((id) => s.entities[id]?.status !== 'dead');
      const shares = splitPool(xp, alive);
      for (const [who, amount] of Object.entries(shares)) if (amount) book(s, awardXp(s.entities[who].sheet, amount, c, 'Quest XP (simulated turn-in, W3-a)', who));
      if (cfg.spendPoints !== false) spendPoints(s, cfg.pc.cls, cfg.pc.style || 'balanced');
      m.xpQuest = shares.pc || 0; m.questRef = ref;
    }
    const sh = s.entities.pc.sheet; const dv = deriveCharacter(sh, c);
    Object.assign(m, { levelEnd: sh.level, rankEnd: rankOf(sh.level, c), endHp: sh.hp / dv.maxHp, endRes: (sh.class === 'mage' ? sh.mp / dv.maxMp : sh.sta / dv.maxSta),
      potionsLeft: (s.objects?.['obj.sim.hp.pc']?.qty || 0) + (s.objects?.['obj.sim.res.pc']?.qty || 0) });
    for (const x of companions) {
      const e = s.entities[x.id];
      if (e?.status === 'dead') m.companionDeaths++;
      m.companionLevelGain += (e?.sheet?.level || x.start) - x.start;
      x.end = e?.sheet?.level || x.start; x.dead = e?.status === 'dead'; x.coupled = x.start + (sh.level - m.levelStart);
    }
    m.companions = companions;
    return m;
  }

  return { c, version, E, KITS, LEARNED, spendPoints, newPc, addCompanion, spawn, leave, fight, observe, preview, legal, rest, drink, planFrom, expedition, hash, between, skillOf, deriveCharacter, playerTurn, applyWorld, C, book, Dice, questXp };
}
