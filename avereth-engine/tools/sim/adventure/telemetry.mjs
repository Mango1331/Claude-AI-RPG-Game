// F/E observations on the KEPT journal only, taken before the optional follow-up.
// No policy sees these observations. No extra turns, draws, sheet mutations or bonuses.
import { combatPassive, passiveSnapshot, passiveTotals, skillCostAmount } from '../../../src/passives.js';
import { feCrit, feRecover } from '../../../src/fe_combat.js';
import { itemOf, rawPower } from '../../../src/derived.js';
import { num } from '../../../src/util.js';
import { skillOf } from '../../../src/content.js';
import { composeCandidate, evidenceOf } from '../../../src/v4/passive_growth.js';
import { SKILL_EVIDENCE } from '../../../src/v4/skill_growth.js';

const add = (bag, key, n = 1) => { bag[key] = (bag[key] || 0) + n; };
const phase = level => level < 8 ? 'F1' : level < 15 ? 'F2' : level < 22 ? 'E1' : 'E2';
const source = () => ({ attempts: 0, deaths: 0, kept: 0, done: 0, pay: 0, gross: 0, xp: 0 });
const sources = () => ({ guild: source(), lab: source() });

// The engine has already tested the conditions in the original action. Freeze those
// names, then ask its shared caps what removing one source would change, all else equal.
function active(c, snapshot, names) {
  const combat = (snapshot?.combat || []).filter(p => names.includes(p.name)).map(p => ({ ...p, condition: null }));
  const bonus = combatPassive(c, { fixed: { passive: { ...snapshot, combat } } }, () => false);
  for (const k of Object.keys(bonus.stat)) bonus.stat[k] += snapshot?.always?.[k] || 0;
  return bonus;
}

const counters = () => ({ fights: 0, possible: 0, uses: 0, causal: 0, trigger: {}, changed: {} });

function baseRow(c, gear, slot, ref) {
  const item = itemOf(ref, c);
  if (!item || !(item.atk || item.matk || item.def || item.mdef)) return null;
  const object = item.object || item.profile?.piece_id || item.id;
  const key = JSON.stringify([slot, object]);
  if (!gear.has(key)) gear.set(key, { slot, object, rank:item.profile?.rank, quality:item.profile?.quality, ...counters() });
  return { item, row:gear.get(key) };
}

// Isolate just the numeric base of a piece. Keep the weapon family, learned
// actions, armour effects, choice and roll fixed. This is not a naked rematch.
function baseContribution(c, { fixed, item, row }, record, skill, strike, damageType) {
  let key, changed;
  if (strike) {
    const type = strike.fe_guard_type || damageType;
    if (!type || strike.miss) return;
    key = type === 'magical' ? 'MDEF' : 'DEF';
    const delta = item[key.toLowerCase()];
    if (!delta) return;
    changed = postDefense(c, strike, delta) > strike.post_def;
  } else {
    key = skill?.attack?.uses;
    const stat = key?.toLowerCase();
    if (!item[stat] || !skill?.attack?.share || !record.strikes?.length || record.attack_not_made) return;
    const bonus = active(c, fixed.passive, record.passive || []);
    const power = fixed[stat] - (fixed.passive?.always?.[key] || 0) + bonus.stat[key];
    changed = rawPower(skill, fixed.stats, { [stat]:power - item[stat] }) < record.raw;
  }
  row.possible++;
  row.uses++;
  add(row.trigger,key);
  if (changed) { row.causal++; add(row.changed,key); }
}

const postDefense = (c, strike, delta) => num(Math.max(strike.power - (strike.defense - delta), strike.power * c.rules.damage.defense_floor_share));

function watchFight(c, sheet, fixed, acquired, gear, base) {
  const checks = [];
  if (!sheet) return checks;
  const all = passiveTotals(sheet, c);
  const check = (def, row, rest) => {
    row.fights++;
    const without = passiveSnapshot(rest, c);
    if (def.effects.some(e => e.kind === 'core_stat_bonus' || e.kind === 'max_bonus')) {
      const some = passiveTotals(rest, c);
      row.possible++;
      if (def.effects.some(e => e.kind === 'core_stat_bonus' && all.core[e.stat] > some.core[e.stat] ||
          e.kind === 'max_bonus' && all.max[e.resource] > some.max[e.resource])) {
        row.uses++;
        add(row.trigger, 'sheet');
      }
    }
    checks.push({ row, fixed, without, def });
  };
  for (const [id, def] of Object.entries(sheet.passives || {})) {
    const row = acquired.get(id);
    if (!row) continue;
    const passives = { ...sheet.passives };
    delete passives[id];
    check(def, row, { ...sheet, passives });
  }
  for (const [slot, item] of Object.entries(sheet.equipment || {})) {
    const b = baseRow(c, base, slot, item);
    if (b) { b.row.fights++; checks.push({ ...b, fixed }); }
    const p = item?.profile;
    for (const def of p?.effects || []) {
      const row = gearRow(gear, slot, item, def);
      // Leave the piece, its base stats and all other (possibly capped) sources in place.
      const profile = { ...p, effects:p.effects.filter(e => e !== def) };
      check(def, row, { ...sheet, equipment: { ...sheet.equipment, [slot]: { ...item, profile } } });
    }
  }
  return checks;
}

function gearRow(gear, slot, item, def) {
  const object = item.object || item.profile.piece_id;
  const key = JSON.stringify([slot, object, def.id]);
  if (!gear.has(key)) gear.set(key, { slot, object, rank:item.profile.rank, quality:item.profile.quality,
    id:def.id, name:def.name, effects:def.effects, ...counters() });
  return gear.get(key);
}

// A possible application is a matching action or strike, even if the condition,
// roll, shared cap or rounding prevents an additional benefit. 'changed' requires
// a local counterfactual on that very record. It does not imply a different win.
function observe(c, check, record, skill, strike, damageType, fighters) {
  if (check.item) return baseContribution(c, check, record, skill, strike, damageType);
  const { row, fixed, without, def } = check;
  const snapshot = fixed.passive;
  const names = strike ? strike.fe_guard ?? combatPassive(c, { fixed, current: { hp: strike.hp_before } }, () => false).names
    : record.passive || [];
  const withBonus = active(c, snapshot, names), less = active(c, without, names);
  let possible = false, used = false, changed = false;
  const note = (key, actual) => {
    used = true;
    add(row.trigger, key);
    if (actual) { changed = true; add(row.changed, key); }
  };
  if (strike) {
    const type = strike.fe_guard_type || damageType;
    if (type && !strike.miss) {
      const field = type === 'magical' ? 'MDEF' : 'DEF';
      possible = def.effects.some(e => e.stat === field || e.kind === 'resist' && e.damage_type === type);
      const delta = withBonus.stat[field] - less.stat[field];
      if (delta > 0) {
        const post = postDefense(c, strike, delta);
        note(field, post > strike.post_def);
      }
      if (strike.resisted && withBonus.resist[type] > less.resist[type]) note('resist', false);
    }
  } else if (skill && !record.attack_not_made) {
    const prof = fixed.actions?.[record.skill]?.prof;
    if (prof && skill.cost && !record.item) {
      possible = def.effects.some(e => e.kind === 'cost_reduction' && e.resource === skill.cost.resource && (!e.tag || skill.tags?.includes(e.tag)));
      const cost = mods => skillCostAmount(c, skill, prof, mods, true);
      const paid = cost(snapshot?.cost), saved = cost(without?.cost) - paid;
      if (saved > 0 && paid === (record.cost?.amount || 0)) { note('cost', true); add(row, 'saved_' + skill.cost.resource, saved); }
    }
    const field = skill.attack?.uses, strikes = record.strikes || [];
    const contributes = key => (withBonus[key] || 0) > (less[key] || 0);
    if (strikes.length && !record.item) {
      possible ||= def.effects.some(e => e.stat === field && skill.attack?.share ||
        e.kind === 'refund' && record.cost || e.kind === 'siphon' ||
        ['crit_pp','crit_power'].includes(e.kind) && strikes.some(s => s.crit_roll != null));
    }
    if (skill.attack?.share && withBonus.stat[field] > less.stat[field] && strikes.length) {
      const stat = field.toLowerCase();
      const raw = rawPower(skill, fixed.stats, { [stat]: fixed[stat] - (snapshot.always?.[field] || 0) + less.stat[field] });
      note(field, raw < record.raw);
    }
    if (record.siphon && contributes('siphon') || record.refund && contributes('refund')) {
      const current = { hp: record.siphon_change?.before ?? fixed.max_hp };
      if (record.refund) current[record.refund.resource] = record.refund.before;
      const reduced = { strikes, cost:record.cost };
      feRecover({ fixed, current }, reduced, less, id => fighters[id]?.side === 'hostile');
      for (const k of ['siphon','refund']) {
        const actual = record[k]?.amount ?? record[k] ?? 0;
        if (!actual || !contributes(k)) continue;
        const delta = actual - (reduced[k]?.amount ?? reduced[k] ?? 0);
        note(k, delta > 0);
        if (delta > 0) add(row, 'returned_' + (record[k]?.resource || 'hp'), delta);
      }
    }
    if (strikes.some(s => s.crit_roll != null) && (contributes('crit_pp') || contributes('crit_power'))) {
      add(row, 'crit_opportunities');
      let fired = false, different = false;
      for (const s of strikes) {
        // An ambush can still be a guaranteed critical after its independent roll failed.
        if (!s.crit || s.crit_roll == null || s.crit_roll > Math.round(s.crit.chance * 100)) continue;
        fired = true;
        const opts = { skill, ambush:s.crit.ambush, buffPowerPct:record.consumed?.length ? 1 : 0 };
        const actor = { fixed, model:'character', side:'party' };
        const full = feCrit(c, actor, { ...opts, edge:withBonus });
        const alt = feCrit(c, actor, { ...opts, edge:less });
        if (full?.chance !== s.crit.chance) continue;
        if (!alt || s.crit_roll > Math.round(alt.chance * 100) || alt.mult < full.mult) different = true;
      }
      if (fired) note('critical', different);
    }
  }
  if (possible || used) row.possible++;
  if (used) row.uses++;
  if (changed) row.causal++;
}

function recordEffects(c, fighters, checks, record, skill) {
  if (record.actor === 'pc') {
    for (const x of checks) observe(c, x, record, skill, null, null, fighters);
  } else if (checks.length) {
    const type = skill?.attack?.damage_type || fighters[record.actor]?.fixed?.attack?.damage_type;
    for (const s of record.strikes || []) if (s.target === 'pc') for (const x of checks) observe(c, x, record, skill, s, type);
  }
}

export function trialEffects(adv, n0, records) {
  const start = adv.journal.raw.slice(n0).find(e => e.t === 'encounter.started');
  if (!start) return null;
  const fighters = start.d.encounter.combatants;
  const sheet = adv.loadouts.get(start), gear = new Map(), base = new Map();
  const acquired = new Map(Object.entries(sheet?.passives || {}).map(([id,p]) => [id, { id, name:p.name, ...counters() }]));
  const checks = watchFight(adv.c, sheet, fighters.pc.fixed, acquired, gear, base);
  for (const r of records) recordEffects(adv.c, fighters, checks, r, skillOf(adv.c,r.skill,adv.s));
  return { gear:[...gear.values()], gear_base:[...base.values()], passives:[...acquired.values()] };
}

export function careerMetrics(adv, run, start) {
  const { c, journal } = adv;
  const phases = {}, actions = {}, skills = [], passives = [], decisions = new Map(), acquired = new Map();
  const totals = sources(), checkpoints = [], gear = new Map(), base = new Map(), learned = new Map();
  let idle = 0;
  let { level, gold } = start;
  const bucket = () => phases[phase(level)] ??= { start_gold: gold, end_gold: gold, min_gold: gold,
    gold_by: {}, xp_by: {}, minutes: 0, idle_minutes: 0, attempts: 0, deaths: 0, ...sources() };
  let fighters = {}, checks = [];
  for (const [i, { t, d }] of journal.raw.entries()) {
    const b = bucket(), { cause, minute } = journal.entries[i];
    if (t === 'level.up' && d.id === 'pc') {
      level = d.level;
      checkpoints.push({ level, minute: minute - start.minute, active_minutes: minute - start.minute - idle, idle_minutes: idle, gold, ...run.level_effort?.[level] });
      bucket();
    } else if (t === 'time.advanced') {
      b.minutes += d.minutes;
      if (d.why === 'waits for the next board') { b.idle_minutes += d.minutes; idle += d.minutes; }
    } else if (t === 'coin.changed' && d.id === 'pc') {
      gold = d.value;
      b.end_gold = gold;
      b.min_gold = Math.min(b.min_gold, gold);
      add(b.gold_by, cause, d.delta);
    } else if (t === 'xp.changed' && d.id === 'pc') add(b.xp_by, cause, d.amount);
    else if (t === 'decision.opened' && d.decision.kind === 'passive') {
      const { id, name, quality, condition, effects, origin, scope } = d.decision.passive;
      const row = { id, name, quality, level, origin: origin?.kind, evidence: d.decision.evidence, scope, condition, effects, status: 'open', ...counters() };
      decisions.set(d.decision.id, row);
      passives.push(row);
    } else if (t === 'decision.closed' && decisions.has(d.id)) {
      const row = decisions.get(d.id);
      row.status = d.status;
      if (d.status === 'accepted') { row.gained_level = level; acquired.set(row.id, row); }
    } else if (t === 'passive.lost' && d.id === 'pc' && acquired.has(d.passive)) {
      Object.assign(acquired.get(d.passive), { lost_level: level, replaced_by: d.replaced_by });
    } else if ((t === 'skill.learned' || t === 'skill.evolved') && d.id === 'pc') {
      const id = d.skill || d.to;
      const row = { level, id, from: d.from, source: skillOf(c, id, adv.s)?.origin?.kind || d.why, fights:0, uses:0 };
      if (d.from) learned.delete(d.from);
      learned.set(id, row);
      skills.push(row);
    } else if (t === 'item.equipped' && d.id === 'pc') {
      const b = baseRow(c, base, d.slot, d.item);
      if (b) b.row.equipped_level ??= level;
      for (const def of d.item?.profile?.effects || []) gearRow(gear,d.slot,d.item,def).equipped_level ??= level;
    } else if (t === 'encounter.started') {
      fighters = d.encounter.combatants;
      checks = watchFight(c, adv.loadouts?.get(journal.raw[i]), fighters.pc.fixed, acquired, gear, base);
      for (const [id, row] of learned) if (fighters.pc.fixed.actions?.[id]) row.fights++;
    } else if (t === 'outcome.recorded' && d.outcome?.kind === 'combat') {
      for (const record of d.outcome.records || []) {
        const skill = skillOf(c, record.skill, adv.s);
        if (record.actor === 'pc') {
          add(actions, record.attack_not_made ? 'approach' : record.skill || record.kind);
          if (!record.attack_not_made && learned.has(record.skill)) learned.get(record.skill).uses++;
        }
        recordEffects(c, fighters, checks, record, skill);
      }
    }
  }
  // Contracts belong to the level at departure. The underlying gold/XP flows
  // above belong to the level when booked, even on a trip across a phase boundary.
  for (const q of run.contracts) {
    const b = phases[phase(q.pc_level_start)];
    b.attempts++;
    if (q.outcome === 'death') b.deaths++;
    for (const x of [totals[q.source], b[q.source]]) {
      x.attempts++;
      if (q.outcome === 'death') x.deaths++;
      if (q.reverted) continue;
      x.kept++;
      if (q.outcome === 'done' && q.pay_gross > 0) x.done++;
      x.pay += q.pay || 0;
      x.gross += q.pay_gross || 0;
      x.xp += q.quest_xp || 0;
    }
  }
  const evidence = Object.values(evidenceOf(adv.s)).filter(e => !SKILL_EVIDENCE.has(e.kind));
  const pending = evidence.filter(e => e.status === 'pending').map(e => ({
    key: e.key, quality: e.quality, reason: composeCandidate(adv.s, c, e).refuse || 'pending',
  }));
  const evidence_by = {};
  for (const e of evidence) add(evidence_by, e.status);
  const refused = run.developments.filter(x => x.kind === 'passive' && x.status !== 'resolved');
  return {
    active_minutes: run.minutes - run.idle_minutes, idle_minutes: run.idle_minutes, lost_minutes: run.effort.lost_minutes,
    phases, checkpoints, gear:[...gear.values()], gear_base:[...base.values()], sources: totals, actions, skills, passives, pending, evidence_by, refused, purchases: run.purchases, sales: run.sales, minutes_by: run.minutes_by,
  };
}
