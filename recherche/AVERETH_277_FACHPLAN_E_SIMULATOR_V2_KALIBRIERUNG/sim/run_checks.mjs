// Fachplan E · Simulator V2 · Gegenproben GPT-E-01–05: the changed .277 paths are really used (red on .276, green on
// .277 where the product changed), companions grow individually, PP come from the product, ranks are not capped.
// Usage: node run_checks.mjs <root .277> <root .276> <outdir>
import fs from 'node:fs';
import path from 'node:path';
import { lib } from './simv2lib.mjs';
import { strategies } from './strategies.mjs';
const [r277, r276, out] = process.argv.slice(2);
const Ls = { '277': await lib(r277), '276': await lib(r276) };
const res = { meta: { '277': Ls['277'].version, '276': Ls['276'].version, node: process.version }, checks: {} };
const STRONG = (cls, level) => ({ cls, level, kit: 'aoe', prof: 3, learned: true, learnedProf: 2, gear: { weapon: 'superior', armor: 'fine' }, potions: 3 });
const sec = (groups, id = 'probe', role = 'minion') => ({ id, role, band: 'MEDIUM', groups });
const recRow = (r) => ({ actor: r.actor, round: r.round, kind: r.kind, skill: r.skill || null, first_strike: !!r.first_strike, opening: !!r.opening, phase_slot: r.phase_slot || null, crit: (r.strikes || []).some((k) => k.crit) });
function turn(L, s, intent) { const t = L.playerTurn(s, L.c, 'probe', { intent, c: true }); return { t, s: t.state }; }

// ---------------------------------------------------------------- GPT-E-01
// (1) an open declared attack that starts a fight: First Strike (.276) vs regular Initiative (.277)
for (const v of ['277', '276']) {
  const L = Ls[v]; const rows = [];
  for (let seed = 1; seed <= 40; seed++) {
    let s = L.newPc(STRONG('warrior', 11), seed);
    const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: [10], role: 'minion' }]), `fs${seed}`, 'SHORT'); s = sp.state;
    const { t } = turn(L, s, { kind: 'attack', skill: 'warrior.heavy_slash', target: sp.ids[0], move: 'closer', move_target: sp.ids[0] });
    const enc = t.events.find((e) => e.t === 'encounter.started')?.d.encounter;
    rows.push({ seed, first_strike: !!enc?.first_strike, order0: enc?.order?.[0], first: t.outcome.records?.[0] ? recRow(t.outcome.records[0]) : null, pcRound: t.outcome.records?.find((r) => r.actor === 'pc')?.round ?? null });
  }
  res.checks[`E01_open_attack_${v}`] = { n: rows.length, first_strike: rows.filter((r) => r.first_strike).length, foeActsFirst: rows.filter((r) => r.order0 && r.order0 !== 'pc').length,
    pcAttackInRound0: rows.filter((r) => r.pcRound === 0).length, foeFirstRecord: rows.filter((r) => r.first && r.first.actor !== 'pc').length, sample: rows.slice(0, 3) };
}
// (1b) a quicker foe: the Mage declares Flame Lance on a feline – on .277 the feline acts first in its own Turn
for (const v of ['277', '276']) {
  const L = Ls[v]; const rows = [];
  for (let seed = 1; seed <= 40; seed++) {
    let s = L.newPc(STRONG('mage', 11), 500 + seed);
    const sp = L.spawn(s, sec([{ anchor: 'feline', levels: [12], role: 'minion' }]), `qf${seed}`, 'MEDIUM'); s = sp.state;
    const { t } = turn(L, s, { kind: 'attack', skill: 'mage.flame_lance', target: sp.ids[0] });
    const enc = t.events.find((e) => e.t === 'encounter.started')?.d.encounter;
    rows.push({ seed, first_strike: !!enc?.first_strike, order0: enc?.order?.[0], first: t.outcome.records?.[0] ? recRow(t.outcome.records[0]) : null });
  }
  res.checks[`E01_quicker_foe_${v}`] = { n: rows.length, first_strike: rows.filter((r) => r.first_strike).length, foeFirstInOrder: rows.filter((r) => r.order0 && r.order0 !== 'pc').length,
    firstRecordByFoe: rows.filter((r) => r.first && r.first.actor !== 'pc').length, pcRound0: rows.filter((r) => r.first?.actor === 'pc' && r.first.round === 0).length, sample: rows.find((r) => r.order0 !== 'pc') || null };
}
// (2) a true Ambush after the product's stealth check (both versions keep the Opening Action)
for (const v of ['277', '276']) {
  const L = Ls[v]; const rows = [];
  for (let seed = 1; seed <= 40; seed++) {
    let s = L.newPc(STRONG('rogue', 11), seed);
    const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: [10], role: 'minion' }]), `am${seed}`, 'SHORT'); s = sp.state;
    let r = turn(L, s, { kind: 'stealth' }); const check = r.t.outcome.check; s = r.s;
    r = turn(L, s, { kind: 'attack', skill: 'rogue.piercing_thrust', target: sp.ids[0], move: 'closer', move_target: sp.ids[0] });
    const enc = r.t.events.find((e) => e.t === 'encounter.started')?.d.encounter;
    rows.push({ seed, chance: check?.chance, success: !!check?.success, aw: s.scene.awareness[sp.ids[0]], ambush: !!enc?.ambush, first: r.t.outcome.records?.[0] ? recRow(r.t.outcome.records[0]) : null });
  }
  res.checks[`E01_ambush_${v}`] = { n: rows.length, chance: rows[0]?.chance, stealthOk: rows.filter((r) => r.success).length, ambush: rows.filter((r) => r.ambush).length,
    ambushWithoutStealth: rows.filter((r) => r.ambush && !r.success).length, openingCrit: rows.filter((r) => r.ambush && r.first?.opening && r.first?.crit).length };
}
// (3) an ordered turn: major + minor in the chosen order (Mage: step away, then lance)
{
  const L = Ls['277']; let s = L.newPc(STRONG('mage', 11), 3);
  const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: [10], role: 'minion' }]), 'ph', 'SHORT'); s = sp.state;
  let r = turn(L, s, { kind: 'engage', targets: sp.ids }); s = r.s;
  let guard = 0; while (s.encounter && s.encounter.combatants[sp.ids[0]].current.band !== 'ENGAGED' && guard++ < 6) { r = turn(L, s, { kind: 'move', dir: 'closer', target: sp.ids[0] }); s = r.s; }
  const phase = [{ kind: 'move', dir: 'away', target: sp.ids[0] }, { kind: 'attack', skill: 'mage.flame_lance', target: sp.ids[0] }];
  r = turn(L, s, { kind: 'attack', skill: 'mage.flame_lance', target: sp.ids[0], phase });
  res.checks.E01_ordered_phase_277 = { records: r.t.outcome.records?.filter((x) => x.actor === 'pc').map(recRow), illegal: r.t.outcome.illegal || null };
}
// (4) one group over several bands (R2-06) and its joining
for (const v of ['277', '276']) {
  const L = Ls[v]; let s = L.newPc(STRONG('warrior', 11), 5);
  const sp = L.spawn(s, sec([{ anchor: 'ghoul', levels: [9, 9], role: 'minion', bands: ['SHORT', 'MEDIUM'] }]), 'mb'); s = sp.state;
  const pos = sp.ids.map((id) => s.scene.positions[id]?.band); const groups = sp.ids.map((id) => s.entities[id].group);
  const { t } = turn(L, s, { kind: 'attack', skill: 'warrior.heavy_slash', target: sp.ids[0], move: 'closer', move_target: sp.ids[0] });
  const enc = t.events.find((e) => e.t === 'encounter.started')?.d.encounter;
  res.checks[`E01_multiband_${v}`] = { bands: pos, oneGroup: new Set(groups).size === 1, inEncounter: Object.keys(enc?.combatants || {}).filter((id) => id !== 'pc').length };
}
// (5) hidden attacker: unaware mates of the target enter only after the opening (alerted), the target keeps its Ambush
{
  const L = Ls['277']; const rows = [];
  for (let seed = 1; seed <= 30; seed++) {
    let s = L.newPc(STRONG('rogue', 11), 100 + seed);
    const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: [9, 9, 9], role: 'minion', bands: ['SHORT', 'SHORT', 'MEDIUM'] }]), `hd${seed}`); s = sp.state;
    let r = turn(L, s, { kind: 'stealth' }); s = r.s; if (!r.t.outcome.check?.success) continue;
    r = turn(L, s, { kind: 'attack', skill: 'rogue.piercing_thrust', target: sp.ids[0], move: 'closer', move_target: sp.ids[0] });
    const enc = r.t.events.find((e) => e.t === 'encounter.started')?.d.encounter;
    rows.push({ seed, ambush: !!enc?.ambush, atStart: Object.keys(enc?.combatants || {}).length - 1, after: Object.keys(r.s.encounter?.combatants || {}).length - 1, ended: !r.s.encounter, reason: r.t.outcome.started?.reason });
  }
  res.checks.E01_hidden_attacker_277 = { n: rows.length, ambush: rows.filter((r) => r.ambush).length, onlyTargetAtStart: rows.filter((r) => r.atStart === 1).length, alertedJoined: rows.filter((r) => /alerted/.test(r.reason || '')).length, sample: rows.slice(0, 3) };
}
// (6) stealth with his own party (K1.3): companions are no observers
for (const v of ['277', '276']) {
  const L = Ls[v]; let s = L.newPc(STRONG('rogue', 11), 9);
  const a = L.addCompanion(s, { cls: 'warrior', level: 11, gear: 'template' }, 0, 9); s = a.state;
  let r = turn(L, s, { kind: 'stealth' }); const onlyParty = r.t.outcome.check;
  const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: [9], role: 'minion' }]), 'gs', 'SHORT'); s = sp.state;
  r = turn(L, s, { kind: 'stealth' }); const withFoe = r.t.outcome.check;
  res.checks[`E01_party_stealth_${v}`] = { onlyParty: { automatic: !!onlyParty?.automatic, label: onlyParty?.label, note: onlyParty?.note || null }, withFoe: { label: withFoe?.label, chance: withFoe?.chance }, companionAwareness: r.s.scene.awareness[a.id] || null };
}
// (7) a fresh target: another group present is attacked during the fight and enters it (with its group)
{
  const L = Ls['277']; let s = L.newPc(STRONG('warrior', 11), 11);
  const g1 = L.spawn(s, sec([{ anchor: 'goblin', levels: [9], role: 'minion' }]), 'fa', 'SHORT'); s = g1.state;
  const g2 = L.spawn(s, sec([{ anchor: 'wolf', levels: [8, 8], role: 'minion' }], 'other'), 'fb', 'SHORT'); s = g2.state;
  // the wolves are a different slot/group: no joining by kinship
  let r = turn(L, s, { kind: 'attack', skill: 'warrior.heavy_slash', target: g1.ids[0], move: 'closer', move_target: g1.ids[0] }); s = r.s;
  const before = Object.keys(s.encounter?.combatants || {}).filter((id) => id !== 'pc');
  r = turn(L, s, { kind: 'attack', skill: 'warrior.heavy_slash', target: g2.ids[0], move: 'closer', move_target: g2.ids[0] }); s = r.s;
  const after = Object.keys(s.encounter?.combatants || {}).filter((id) => id !== 'pc');
  res.checks.E01_fresh_target_277 = { before: before.length, after: after.length, reason: r.t.outcome.started?.reason || null };
}
// (8) a fight a creature opens (rest interrupted): its attack waits for its Initiative (.277), First Strike on .276
for (const v of ['277', '276']) {
  const L = Ls[v]; const rows = [];
  for (let seed = 1; seed <= 30; seed++) {
    let s = L.newPc(STRONG('warrior', 11), 200 + seed);
    const sp = L.spawn(s, sec([{ anchor: 'wolf', levels: [10], role: 'minion' }]), `pc${seed}`, 'SHORT'); s = sp.state;
    L.book(s, [{ t: 'combat.pending', d: { by: sp.ids[0], target: 'pc' } }]);
    const { t } = turn(L, s, { kind: 'attack', skill: 'warrior.heavy_slash', target: sp.ids[0], move: 'closer', move_target: sp.ids[0] });
    const enc = t.events.find((e) => e.t === 'encounter.started')?.d.encounter;
    rows.push({ seed, first_strike: !!enc?.first_strike, order0: enc?.order?.[0], firstRecord: t.outcome.records?.[0] ? recRow(t.outcome.records[0]) : null });
  }
  res.checks[`E01_creature_opens_${v}`] = { n: rows.length, first_strike: rows.filter((r) => r.first_strike).length, creatureRound0: rows.filter((r) => r.firstRecord && r.firstRecord.actor !== 'pc' && r.firstRecord.round === 0).length, pcFirstInOrder: rows.filter((r) => r.order0 === 'pc').length };
}

// ---------------------------------------------------------------- GPT-E-02 individual companions
{
  const L = Ls['277']; const S = strategies(L); const cases = {};
  const party = (seed, mods = {}) => {
    let s = L.newPc(STRONG('warrior', 11), seed); const ids = [];
    for (const [i, a] of [{ cls: 'mage', level: 9, gear: 'template' }, { cls: 'rogue', level: 12, gear: 'fine' }, { cls: 'warrior', level: 10, gear: 'template' }].entries()) { const r = L.addCompanion(s, a, i, seed); s = r.state; ids.push(r.id); }
    if (mods.wait) L.book(s, [{ t: 'party.member', d: { ...s.party.members[ids[2]], mode: 'wait', previous: s.party.members[ids[2]].revision } }]);
    if (mods.weak) L.book(s, [{ t: 'resource.changed', d: { id: ids[0], resource: 'hp', value: 1 } }]);
    const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: [10, 10, 11], role: 'minion', bands: ['SHORT', 'SHORT', 'MEDIUM'] }]), `p${seed}`); s = sp.state;
    const levels0 = Object.fromEntries(['pc', ...ids].map((id) => [id, (id === 'pc' ? s.entities.pc.sheet : s.entities[id].sheet).level]));
    const f = L.fight(s, S.make('K', 'warrior', { party: true }), {}); s = f.state;
    const sum = f.out.summary || {};
    const ups = f.out.events.filter((e) => e.t === 'level.up').map((e) => [e.d.id, e.d.level]);
    const stats = f.out.events.filter((e) => e.t === 'stat.assigned').length;
    const pp = f.out.events.filter((e) => e.t === 'skill.progress').map((e) => [e.d.id, e.d.skill, e.d.gained]);
    return { levels0, shares: sum.xp_shares || null, pool: sum.xp_pool || null, ups, npcStatEvents: stats, pp, dead: ids.filter((id) => s.entities[id].status === 'dead'), waitedOut: mods.wait ? ids[2] : null,
      levelsEnd: Object.fromEntries(['pc', ...ids].map((id) => [id, (id === 'pc' ? s.entities.pc.sheet : s.entities[id].sheet).level])) };
  };
  cases.normal = party(21); cases.oneWaits = party(22, { wait: true });
  // death: a front companion (warrior) at 3 HP among engaged goblins, over several seeds; a dead member gets no share
  const deaths = [];
  for (let seed = 1; seed <= 25; seed++) {
    let s = L.newPc(STRONG('warrior', 11), 300 + seed); const r = L.addCompanion(s, { cls: 'warrior', level: 10, gear: 'template' }, 0, seed); s = r.state;
    L.book(s, [{ t: 'resource.changed', d: { id: r.id, resource: 'hp', value: 3 } }]);
    const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: [10, 10, 10], role: 'minion' }]), `d${seed}`, 'ENGAGED'); s = sp.state;
    const f = L.fight(s, S.make('K', 'warrior', { party: true }), {});
    const sum = f.out.summary || {}; const dead = f.state.entities[r.id].status === 'dead';
    deaths.push({ seed, dead, share: sum.xp_shares?.[r.id] ?? null, pcShare: sum.xp_shares?.pc ?? null, pool: sum.xp_pool ?? null, pp: f.out.events.filter((e) => e.t === 'skill.progress' && e.d.id === r.id).length, partyMode: f.state.party.members[r.id].mode });
  }
  cases.deathSeries = { n: deaths.length, dead: deaths.filter((d) => d.dead).length, deadWithShare: deaths.filter((d) => d.dead && d.share).length, deadWithPp: deaths.filter((d) => d.dead && d.pp).length, deadMode: [...new Set(deaths.filter((d) => d.dead).map((d) => d.partyMode))], sample: deaths.filter((d) => d.dead).slice(0, 2) };
  // flight: Alaric breaks away (flee) after his opening attack against three stronger goblins; the companion's XP share, PP and party state afterwards
  const flights = [];
  for (let seed = 1; seed <= 20; seed++) {
    let s = L.newPc(STRONG('warrior', 11), 500 + seed); const r = L.addCompanion(s, { cls: 'mage', level: 10, gear: 'template' }, 0, seed); s = r.state;
    const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: [12, 12, 12], role: 'minion' }]), `fl${seed}`, 'SHORT'); s = sp.state;
    const strat = { opening: () => ({}), firstAttack: (v) => ({ kind: 'attack', skill: 'warrior.heavy_slash', target: v.foes[0].id, move: 'closer', move_target: v.foes[0].id }), act: () => ({ kind: 'flee' }) };
    const f = L.fight(s, strat, {}); const sum = f.out.summary || {};
    const esc = f.out.records.filter((x) => x.actor === 'pc' && x.kind === 'flee');
    const m = f.state.party.members[r.id] || {};
    flights.push({ seed, escaped: esc.some((x) => x.escaped), attempts: esc.length, pool: sum.xp_pool ?? 0, pcShare: sum.xp_shares?.pc ?? 0, compShare: sum.xp_shares?.[r.id] ?? 0,
      compPp: f.out.events.filter((e) => e.t === 'skill.progress' && e.d.id === r.id).length, pcPp: f.out.events.filter((e) => e.t === 'skill.progress' && e.d.id === 'pc').length,
      compMode: m.mode || null, compEscaped: m.lastContact?.escaped ?? null, compStatus: f.state.entities[r.id].status, pcDead: f.state.entities.pc.status === 'dead' });
  }
  cases.flight = { n: flights.length, escaped: flights.filter((x) => x.escaped).length, withPool: flights.filter((x) => x.pool > 0).length, compWithShare: flights.filter((x) => x.compShare > 0).length,
    compWithPp: flights.filter((x) => x.compPp > 0).length, pcWithPp: flights.filter((x) => x.pcPp > 0).length, compMode: [...new Set(flights.map((x) => x.compMode))], compEscaped: [...new Set(flights.map((x) => x.compEscaped))],
    compDead: flights.filter((x) => x.compStatus === 'dead').length, pcDead: flights.filter((x) => x.pcDead).length, sample: flights.filter((x) => x.pool > 0).slice(0, 2) };
  // level-ups of companions from their own XP (several fights in a row, different start levels)
  {
    let s = L.newPc(STRONG('warrior', 11), 77); const ids = [];
    for (const [i, a] of [{ cls: 'mage', level: 6, gear: 'template' }, { cls: 'rogue', level: 11, gear: 'fine' }].entries()) { const r = L.addCompanion(s, a, i, 77); s = r.state; ids.push(r.id); }
    const ups = []; const stats = [];
    for (let k = 0; k < 4; k++) {
      const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: [11, 11, 11], role: 'minion', bands: ['SHORT', 'SHORT', 'MEDIUM'] }]), `lv${k}`); s = sp.state;
      const f = L.fight(s, S.make('K', 'warrior', { party: true }), {}); s = L.leave(f.state, sp.ids);
      ups.push(...f.out.events.filter((e) => e.t === 'level.up').map((e) => [k, e.d.id, e.d.level])); stats.push(...f.out.events.filter((e) => e.t === 'stat.assigned').map((e) => [e.d.id, e.d.stat, e.d.amount]));
    }
    cases.levelUps = { start: { pc: 11, [ids[0]]: 6, [ids[1]]: 11 }, ups, npcStatAssignments: stats.length, sample: stats.slice(0, 5), end: Object.fromEntries(['pc', ...ids].map((id) => [id, (id === 'pc' ? s.entities.pc.sheet : s.entities[id].sheet).level])) };
  }
  res.checks.E02_companions_277 = cases;
}

// ---------------------------------------------------------------- GPT-E-03 PP from the product
{
  const L = Ls['277']; const S = strategies(L); const c = L.c; const out3 = {};
  const lv = c.rules.proficiency.levels; out3.powerFactors = Object.fromEntries(Object.entries(lv).map(([k, x]) => [k, x.power ?? x.mult ?? x]));
  const one = (cls, level, foeLevels, seed, setup) => {
    let s = L.newPc(STRONG(cls, level), seed); if (setup) setup(s);
    const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: foeLevels, role: 'minion' }]), `pp${seed}`, cls === 'mage' ? 'MEDIUM' : 'SHORT'); s = sp.state;
    const f = L.fight(s, S.make('K', cls), {});
    return { won: !!f.out.summary && !f.out.summary.pc_dead, pp: f.out.events.filter((e) => e.t === 'skill.progress').map((e) => ({ skill: e.d.skill, gained: e.d.gained, from: e.d.from, to: e.d.to, why: e.d.why })),
      used: [...new Set(f.out.records.filter((r) => r.actor === 'pc' && r.skill).map((r) => r.skill))] };
  };
  out3.qualified_warrior = one('warrior', 11, [10, 10], 31);
  out3.qualified_mage = one('mage', 11, [10, 10], 32);
  out3.not_qualified_low_foes = one('warrior', 11, [5, 5], 33);
  out3.carry_over = one('warrior', 11, [10, 10], 34, (s) => { for (const k of Object.values(s.entities.pc.sheet.skills)) k.pp = 70; });
  const { ppAward } = await import(path.join(r277, 'src/skills.js'));
  out3.ppAward = Object.fromEntries(['warrior', 'mage', 'rogue'].map((cls) => [cls, Object.fromEntries(['warrior.cleave', 'warrior.guard', 'mage.flame_lance', 'mage.arcane_ward', 'rogue.piercing_thrust', 'rogue.evasive_step', 'warrior.basic_attack'].map((id) => [id, ppAward(c, { class: cls }, L.skillOf(c, id, null))]))]));
  // a defensive use: Guard in a fight where a foe attacked him (its own gate: a worthy foe and a threat)
  {
    let s = L.newPc(STRONG('warrior', 11), 35);
    const sp = L.spawn(s, sec([{ anchor: 'goblin', levels: [10, 10], role: 'minion' }]), 'gd', 'ENGAGED'); s = sp.state;
    let r = turn(L, s, { kind: 'engage', targets: sp.ids }); s = r.s; const ev = [...r.t.events];
    r = turn(L, s, { kind: 'skill', skill: 'warrior.guard' }); s = r.s; ev.push(...r.t.events);
    let g = 0; while (s.encounter && g++ < 30) { const f = Object.values(s.encounter.combatants).find((x) => x.side === 'hostile' && x.current.hp > 0); r = turn(L, s, { kind: 'attack', skill: 'warrior.heavy_slash', target: f.id, move: 'closer', move_target: f.id }); s = r.s; ev.push(...r.t.events); }
    out3.defensive_guard = ev.filter((e) => e.t === 'skill.progress').map((e) => ({ skill: e.d.skill, gained: e.d.gained, why: e.d.why }));
  }
  res.checks.E03_pp_277 = out3;
}

// ---------------------------------------------------------------- GPT-E-05 ranks: no product cap at L29
{
  const L = Ls['277']; const s = L.newPc({ cls: 'mage', level: 29, kit: 'aoe', prof: 4 }, 41); const sh = s.entities.pc.sheet;
  const ev = (await import(path.join(r277, 'src/progression.js'))).awardXp(sh, 29 * 100 + 10, L.c, 'probe');
  res.checks.E05_level_cap_277 = { from: 29, events: ev.filter((e) => e.t === 'level.up').map((e) => ({ level: e.d.level, rank: e.d.rank })) };
}
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'checks_v2.json'), JSON.stringify(res, null, 1));
console.log(JSON.stringify(res.checks, null, 1).slice(0, 6000));
