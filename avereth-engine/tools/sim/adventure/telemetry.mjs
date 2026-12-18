// F/E observations on the KEPT journal only, taken before the optional follow-up.
// No policy sees these observations. No extra turns, draws, sheet mutations or bonuses.
import { combatPassive, passiveSnapshot, passiveTotals, skillCostAmount } from '../../../src/passives.js';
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

function watchFight(c, sheet, fixed, acquired) {
  const checks = [];
  if (!sheet?.passives) return checks;
  for (const [id, def] of Object.entries(sheet.passives)) {
    const row = acquired.get(id);
    if (!row) continue;
    row.fights++;
    const passives = { ...sheet.passives };
    delete passives[id];
    const rest = { ...sheet, passives };
    const without = passiveSnapshot(rest, c);
    const all = passiveTotals(sheet, c), some = passiveTotals(rest, c);
    // A lasting stat affects this sheet for the encounter. Do not count extra
    // maximum HP as healing, nor attribute a kill or survival to an effect.
    if (def.effects.some(e => e.kind === 'core_stat_bonus' && all.core[e.stat] > some.core[e.stat] ||
        e.kind === 'max_bonus' && all.max[e.resource] > some.max[e.resource])) {
      row.uses++;
      add(row.trigger, 'sheet');
    }
    checks.push({ row, fixed, without });
  }
  return checks;
}

function observe(c, check, record, skill, strike, damageType) {
  const { row, fixed, without } = check;
  const snapshot = fixed.passive;
  // Old combat records do not name defensive sources. A baseline trial has
  // an HP condition, for which the strike contains the exact pre-hit HP.
  const names = strike ? strike.fe_guard ?? combatPassive(c, { fixed, current: { hp: strike.hp_before } }, () => false).names
    : record.passive || [];
  const withBonus = active(c, snapshot, names), less = active(c, without, names);
  let used = false;
  const note = key => { used = true; add(row.trigger, key); };
  if (strike) {
    const type = strike.fe_guard_type || damageType;
    if (type && !strike.miss) {
      const field = type === 'magical' ? 'MDEF' : 'DEF';
      if (withBonus.stat[field] > less.stat[field]) note(field);
      if (strike.resisted && withBonus.resist[type] > less.resist[type]) note('resist');
    }
  } else if (skill) {
    const prof = fixed.actions?.[record.skill]?.prof;
    if (prof && skill.cost && !record.item) {
      const cost = mods => skillCostAmount(c, skill, prof, mods, true);
      const paid = cost(snapshot?.cost), saved = cost(without?.cost) - paid;
      if (saved > 0 && paid === (record.cost?.amount || 0)) { note('cost'); add(row, 'saved_' + skill.cost.resource, saved); }
    }
    const field = skill.attack?.uses;
    if (skill.attack?.share && withBonus.stat[field] > less.stat[field]) note(field);
    const contributes = key => (withBonus[key] || 0) > (less[key] || 0);
    if (record.siphon > 0 && contributes('siphon')) note('siphon');
    if (record.refund?.amount > 0 && contributes('refund')) note('refund');
    const strikes = record.strikes || [];
    if (strikes.some(s => s.crit_roll != null) && contributes('crit_pp')) add(row, 'crit_opportunities');
    if (strikes.some(s => s.crit && s.crit_roll != null) && (contributes('crit_power') || contributes('crit_pp'))) note('critical');
  }
  if (used) row.uses++;
}

export function careerMetrics(adv, run, start) {
  const { c, journal } = adv;
  const phases = {}, actions = {}, skills = [], passives = [], decisions = new Map(), acquired = new Map();
  const totals = sources(), checkpoints = [];
  let { level, gold } = start;
  const bucket = () => phases[phase(level)] ??= { start_gold: gold, end_gold: gold, min_gold: gold,
    gold_by: {}, xp_by: {}, minutes: 0, idle_minutes: 0, attempts: 0, deaths: 0, ...sources() };
  let fighters = {}, checks = [];
  for (const [i, { t, d }] of journal.raw.entries()) {
    const b = bucket(), { cause, minute } = journal.entries[i];
    if (t === 'level.up' && d.id === 'pc') {
      level = d.level;
      checkpoints.push({ level, minute: minute - start.minute, gold });
      bucket();
    } else if (t === 'time.advanced') {
      b.minutes += d.minutes;
      if (d.why === 'waits for the next board') b.idle_minutes += d.minutes;
    } else if (t === 'coin.changed' && d.id === 'pc') {
      gold = d.value;
      b.end_gold = gold;
      b.min_gold = Math.min(b.min_gold, gold);
      add(b.gold_by, cause, d.delta);
    } else if (t === 'xp.changed' && d.id === 'pc') add(b.xp_by, cause, d.amount);
    else if (t === 'decision.opened' && d.decision.kind === 'passive') {
      const { id, name, quality, condition, effects, origin, scope } = d.decision.passive;
      const row = { id, name, quality, level, origin: origin?.kind, evidence: d.decision.evidence, scope, condition, effects, status: 'open', fights: 0, uses: 0, trigger: {} };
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
      skills.push({ level, id, from: d.from, source: skillOf(c, id, adv.s)?.origin?.kind || d.why });
    } else if (t === 'encounter.started') {
      fighters = d.encounter.combatants;
      checks = watchFight(c, adv.loadouts?.get(journal.raw[i]), fighters.pc.fixed, acquired);
    } else if (t === 'outcome.recorded' && d.outcome?.kind === 'combat') {
      for (const record of d.outcome.records || []) {
        const skill = skillOf(c, record.skill, adv.s);
        if (record.actor === 'pc') {
          add(actions, record.attack_not_made ? 'approach' : record.skill || record.kind);
          for (const x of checks) observe(c, x, record, skill);
        } else if (checks.length) {
          const type = skill?.attack?.damage_type || fighters[record.actor]?.fixed?.attack?.damage_type;
          for (const s of record.strikes || []) if (s.target === 'pc') for (const x of checks) observe(c, x, record, skill, s, type);
        }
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
    phases, checkpoints, sources: totals, actions, skills, passives, pending, evidence_by, refused, purchases: run.purchases, sales: run.sales, minutes_by: run.minutes_by,
  };
}
