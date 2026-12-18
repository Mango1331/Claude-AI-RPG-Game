// fight(situation) (Tactical 05 §2.5): one combat situation that actually arose (from a contract, a road halt, a
// dungeon) fought out on the adventurer's state. Input: the adventurer (current resources, items, companions), the
// situation (foes, bands, who opens), the backend path. Output: outcome including flight, rounds and game minutes,
// resources after, items used, XP and party shares as endEncounterEvents booked them, loot as lootEvents booked it.
// Nothing is refilled: HP, MP, STA and items go on as they are (no free regeneration).
//
// Duties (Tactical 05 §2.1): the policy computes no damage; a refused action is chosen again with its reason (at most
// three times), then a HUD-conform fallback; the trace separates decision, booked action and fallback.
import { spawn, foeRows } from './situation.mjs';
import { playSession } from './play.mjs';
import { coreSession, outcomeOf } from './core.mjs';
import { policyOf } from './policies.mjs';
import { behaviourOf, overlayEvents } from './behaviour.mjs';
import { bandIdx } from './view.mjs';
import { seedOf } from '../core/rng.mjs';
import { shadowAdventurer } from '../core/adventurer.mjs';
import { deriveCharacter } from '../../../src/derived.js';
import * as C from '../../../src/combat.js';
import { Dice } from '../../../src/rng.js';

/** The HUD's damage ranges before the fight starts: a preview encounter on a copy, with its own dice (ranges roll nothing). */
function prefightPreview(adv, ids) {
  let trial = null;
  return (id) => {
    if (!trial) {
      const s = structuredClone(adv.s);
      const enc = C.initEncounter(s, adv.c, new Dice(seedOf('preview', adv.seed, ids[0]), 0), { actor: 'pc', target: ids[0], engage: true }, ids.map((x) => ({ id: x, side: 'hostile' })), 'preview', { c: true, preview: true });
      trial = { s, enc };
    }
    return trial.enc.combatants[id] ? C.damagePreview(trial.enc, adv.c, id, trial.s) : [];
  };
}

const res = (sh) => ({ hp: sh.hp, mp: sh.mp, sta: sh.sta });
const actKey = (a) => (!a ? 'none' : a.kind === 'attack' ? `${a.skill}>${a.target}` : a.kind === 'skill' ? a.skill : a.kind === 'item' ? `item:${a.item}` : a.kind);

/** L2 lookahead: the action on k engine copies with NEW dice; his HP share minus the foes' HP share, death −10. */
function verifier(sess, adv, samples = 2) {
  return (act) => {
    let sum = 0;
    for (let k = 0; k < samples; k++) {
      const base = sess.path === 'core' ? sess : coreSession(adv.s, adv.c, sess.ids, { info: 'L2' });
      const f = base.fork(seedOf('verify', adv.seed, sess.out.steps, k, actKey(act)));
      const r = f.step(act, { dry: true });
      if (!r.ok || !f.enc) return -Infinity;
      const pc = f.enc.combatants.pc, foes = Object.values(f.enc.combatants).filter((x) => x.side === 'hostile');
      sum += pc.current.defeated ? -10 : pc.current.hp / pc.fixed.max_hp - foes.reduce((n, x) => n + (x.current.defeated || x.current.escaped ? 0 : x.current.hp), 0) / foes.reduce((n, x) => n + x.fixed.max_hp, 0);
    }
    adv.count('verify', samples);
    return sum / samples;
  };
}

function fallbacks(v) {
  const f = [...v.foes].sort((a, b) => bandIdx(a.band) - bandIdx(b.band))[0];
  const basic = v.skills.find((k) => k.basic && k.attack)?.id || `${v.me.cls}.basic_attack`;
  return f ? [{ kind: 'attack', skill: basic, target: f.id, move: 'closer', move_target: f.id }, { kind: 'move', dir: 'closer', target: f.id }, { kind: 'hold' }] : [{ kind: 'hold' }];
}

/**
 * opts: {path:'play'|'core', policy (default: the adventurer's profile), behaviour (foe overlay, default situation.behaviour
 * or 'product'), maxSteps, trace: 'none'|'sample'|'all'}.
 * Core path results do not change the adventurer: the whole fight, the foes' spawn and the counters included, runs on a
 * shadow of him (core/adventurer.mjs shadowAdventurer, ASL-05); play path results are booked in his journal.
 */
const foesBefore = (records) => {
  const r = records.some((x) => Number(x.round) === 2) ? 2 : 1, actors = [];
  for (const x of records) if (Number(x.round) === r && x.actor && !actors.includes(x.actor)) actors.push(x.actor);
  const k = actors.indexOf('pc');
  return k < 0 ? null : k;
};

export function fight(real, situation, { path = 'play', policy = null, behaviour = null, maxSteps = 150, trace = 'sample', keepRecords = false } = {}) {
  const adv = path === 'core' ? shadowAdventurer(real) : real;
  const c = adv.c, info = adv.profile.tactics.info;
  const n0 = adv.journal.entries.length;
  const minute0 = adv.minute;
  const tag = situation.tag || `f${adv.counters.fight || 0}`;
  adv.count('fight');
  // A Living Dungeon already materialised its encounter through the world's own slot.
  // Never run spawn() again here or substitute a fresh creature for an existing one.
  const existing = situation.existing;
  if (existing && (path !== 'play' || !existing.length || new Set(existing).size !== existing.length ||
      existing.some(id => !adv.s.scene.present.includes(id) || !adv.s.entities[id]?.slot || !adv.s.entities[id].profile)))
    throw Error('A dungeon encounter needs its visible, profiled slot occupants.');
  const { ids, notes, returned } = existing ? { ids: existing, notes: [], returned: [] } : spawn(adv, { ...situation, tag });
  const before = res(adv.pc), dv = deriveCharacter(adv.pc, c), level0 = adv.pc.level;
  const decide = policy || policyOf(adv.profile, { seed: seedOf(adv.seed, tag) });
  const sess = path === 'play' ? playSession(adv, ids, { info }) : coreSession(adv.s, c, ids, { info });
  const before0 = prefightPreview(adv, ids);
  const api = { preview: (id) => (sess.enc ? sess.preview(id) : before0(id)), verify: info === 'L2' ? verifier(sess, adv) : () => 0, legal: (act) => (sess.enc && sess.legal ? sess.legal(act) : { ok: true }) };
  const decisions = [];
  let rejections = 0, fallbacksUsed = 0, intents = 0;
  // the foe overlay (lab variant) books its narrated intents before each of his declarations
  const beh = behaviourOf(behaviour ?? situation.behaviour ?? 'product'), told = new Set();
  const overlay = () => {
    const ev = sess.enc ? overlayEvents(sess.state, beh, told) : [];
    if (!ev.length) return;
    intents += ev.length;
    if (path === 'play') adv.journal.book(ev, { module: 'tactics', cause: 'lab-behaviour' });
    else for (const e of ev) sess.enc.intents[e.d.who] = e.d.intent;
  };
  // what the engine actually did after an accepted declaration (ASL-05): his own acts (a declared attack can become an
  // approach only) and the foes' acts before his next decision, from the combat records of that step
  const foeSet = new Set(ids);
  const did = (k0) => {
    const recs = sess.out.records.slice(k0), mine = recs.filter((x) => x.actor === 'pc');
    return { executed: mine.map((x) => [x.kind, x.skill || x.item || x.dir || ''].filter(Boolean).join(':') + (x.attack_not_made ? ' (no attack)' : '')), foe_acts: recs.filter((x) => foeSet.has(x.actor)).length };
  };
  const choose = (v) => {
    v.rejected = [];
    for (let attempt = 0; attempt <= 3; attempt++) {
      const act = decide(v, api), k0 = sess.out.records.length;
      const r = act.kind === 'hold' && attempt === 0 && !sess.enc && path === 'play' ? { ok: false, reason: 'no fight yet' } : sess.step(stripWhy(act));
      if (r.ok) return { act, booked: act, rejected: v.rejected.slice(), fallback: false, ...did(k0) };
      v.rejected.push({ act: stripWhy(act), reason: String(r.reason || 'refused').slice(0, 160) });
      rejections++;
    }
    for (const alt of fallbacks(v)) {
      const k0 = sess.out.records.length, r = sess.step(alt);
      if (r.ok) { fallbacksUsed++; return { act: null, booked: alt, rejected: v.rejected.slice(), fallback: true, ...did(k0) }; }
    }
    return null;
  };
  // ---- Balancing III: a true Ambush (Core #24) as engine state, never a posture: 'ambush' = the foes are unaware of him
  // and he is concealed when he opens (his Opening Action); 'foe_ambush' = they attack him from concealment
  if (path === 'play' && situation.opening === 'ambush') adv.journal.book([...ids.map((id) => ({ t: 'scene.awareness', d: { id, level: 'unaware' } })), { t: 'scene.concealed', d: { ids: ['pc'] } }], { module: 'tactics', cause: 'lab-ambush' });
  if (path === 'play' && situation.opening === 'foe_ambush') adv.journal.book([{ t: 'scene.concealed', d: { ids: [...ids] } }], { module: 'tactics', cause: 'lab-ambush' });
  // ---- opening: the foe commits (it acts by its Initiative) or he declares his first attack
  if (situation.opening === 'foe' || situation.opening === 'foe_ambush') {
    // every attacker commits on its own (delta.js: one combat.pending per individual the story names in "combat")
    if (path === 'play') adv.journal.book(ids.map((id) => ({ t: 'combat.pending', d: { by: id, target: 'pc', at: adv.s.scene.at, intent: 'attack' } })), { module: 'tactics', cause: 'combat' });
    else sess.open({ actor: ids[0] });
  }
  let steps = 0;
  if (!sess.enc && !sess.pendingFoe && !(adv.s.pending_combat || []).length) {
    // his own opening (BAL-II-03): no fight is pending yet, so a step or a hold is no act of one (the engine refuses it)
    const v = { ...sess.view(), opening: true };
    const d = choose(v);
    decisions.push(rec(v, d));
    if (!sess.enc) { sess.step({ kind: 'engage', targets: ids }); adv.count('open_engage'); }
  }
  while (sess.active() && steps++ < maxSteps) {
    overlay();
    const v = sess.view();
    if (!v.foes.length && sess.enc) { if (!sess.step({ kind: 'hold' }).ok) break; continue; }
    const d = choose(v);
    decisions.push(rec(v, d));
    if (!d) break;
  }
  adv.effortStep?.(decisions.length); // the fight may have granted a level while still on the road
  // ---- what happened
  const enc = path === 'core' ? sess.enc : null;
  const ended = path === 'play' ? sess.out.ended : sess.out.ended && { pc_dead: enc.combatants.pc.current.defeated, pc_escaped: !!enc.combatants.pc.current.escaped };
  const outcome = path === 'play'
    ? (!ended ? 'unfinished' : ended.pc_dead || adv.s.entities.pc.status === 'dead' ? 'death' : ended.pc_escaped ? 'fled' : 'win')
    : (outcomeOf(enc) || 'unfinished');
  const entries = adv.journal.entries.slice(n0);
  const after = path === 'play' ? res(adv.pc) : (({ current: x }) => ({ hp: x.hp, mp: x.mp, sta: x.sta }))(enc.combatants.pc);
  const xpBooked = {};
  if (path === 'play') for (const e of entries.filter((e) => e.t === 'xp.changed' && e.xp)) xpBooked[e.id] = (xpBooked[e.id] || 0) + e.xp;
  else for (const x of sess.out.xp || []) xpBooked[x.id] = (xpBooked[x.id] || 0) + x.amount;
  const goldBooked = entries.filter((e) => e.t === 'coin.changed' && e.id === 'pc').reduce((n, e) => n + (e.gold || 0), 0);
  const consumed = path === 'play' ? entries.filter((e) => e.t === 'object.consumed').length : sess.out.used.length;
  const created = path === 'play' ? entries.filter((e) => e.t === 'object.created').length : null;
  const rounds = Math.max(0, ...sess.out.records.map((r) => Number(r.round) || 0), Number(ended?.rounds) || 0);
  const minutes = path === 'play' ? adv.minute - minute0 : Math.max(1, Math.ceil((rounds * 10) / 60));
  const sample = trace === 'all' || (trace === 'sample' && (outcome !== 'win' || seedOf('trace', adv.seed, tag) % 100 === 0));
  return {
    path, info, profile: adv.profile.name, behaviour: beh.id, status_detail: beh.product ? 'product' : 'lab', tag, outcome, rounds, minutes,
    pc_level: level0, foes: foeRows(adv, ids), spawn_notes: notes, returned: returned.length, start_band: situation.band || 'MEDIUM', opening: situation.opening || 'pc',
    first_actor: sess.out.records.find((x) => x.actor)?.actor === 'pc' ? 'pc' : sess.out.records.length ? 'foe' : null,
    // BAL-I-05: how many acted before him in the first full round (round 2 when there is one; Initiative order)
    foes_before_pc: foesBefore(sess.out.records),
    executed: summariseActs(decisions),
    before, after, max: { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta },
    xp: xpBooked, gold: goldBooked, items_used: consumed, items_gained: created,
    party: Object.keys(xpBooked).filter((id) => id !== 'pc').length,
    decisions: decisions.length, rejections, fallbacks: fallbacksUsed, steps: sess.out.steps, intents,
    killed: path === 'play' ? (ended?.defeated || []).length : Object.values(enc.combatants).filter((x) => x.side === 'hostile' && x.current.defeated).length,
    escaped_foes: path === 'play' ? (ended?.escaped || []).length : Object.values(enc.combatants).filter((x) => x.side === 'hostile' && x.current.escaped).length,
    strikes: strikeStats(sess.out.records, ids),
    ...(sample ? { trace: decisions } : {}),
    ...(keepRecords ? { records: sess.out.records } : {}),
  };
}

/**
 * Balancing III: what the strikes of the fight did, from the engine's combat records (nothing recomputed): his strikes
 * (hits, misses, crits by kind, damage list, largest strike and largest action), the foes' strikes on him, and per foe he
 * killed the round, his strikes on it and whether one strike took it from full HP (a one-shot).
 */
export function strikeStats(records, foeIds) {
  const foes = new Set(foeIds), side = (id) => (id === 'pc' ? 'pc' : foes.has(id) ? 'foe' : 'ally');
  const blank = () => ({ n: 0, miss: 0, crit: 0, crit_ambush: 0, capable: 0, sum: 0, max: 0, max_action: 0, area_n: 0, area_crit: 0, hits: [] });
  const out = { pc: blank(), foe: blank(), kills: [], skills: {}, multipliers: { pc: [], foe: [] } }, onFoe = {}, firstHp = {};
  for (const r of records) {
    const who = side(r.actor);
    if (who === 'ally' || !r.strikes?.length) continue;
    const b = out[who], area = r.strikes.length > 1 && new Set(r.strikes.map((x) => x.target)).size > 1;
    if (who === 'pc' && r.skill) out.skills[r.skill] = (out.skills[r.skill] || 0) + 1;
    let action = 0;
    for (const x of r.strikes) {
      if (who === 'pc' && foes.has(x.target)) {
        onFoe[x.target] = (onFoe[x.target] || 0) + 1;
        if (firstHp[x.target] === undefined) firstHp[x.target] = x.hp_before;
      }
      if (who === 'foe' && x.target !== 'pc') continue;
      b.n++;
      if (x.miss) { b.miss++; continue; }
      const d = Number(x.final) || 0;
      b.sum += d; action += d; if (d > b.max) b.max = d;
      if (who === 'pc') b.hits.push(d);
      if (x.crit) { out.multipliers[who].push(x.crit.multiplier); b.crit++; if (x.crit.ambush) b.crit_ambush++; if (area) b.area_crit++; }
      if (x.crit || x.crit_chance !== undefined) b.capable++;
      if (area) b.area_n++;
      if (who === 'pc' && x.defeated && foes.has(x.target)) out.kills.push([Number(r.round) || 0, onFoe[x.target], onFoe[x.target] === 1 && x.hp_before === firstHp[x.target] ? 1 : 0, x.crit ? 1 : 0]);
    }
    if (action > b.max_action) b.max_action = action;
  }
  delete out.foe.hits;
  return out;
}

const stripWhy = (a) => { if (!a) return a; const { why, ...rest } = a; return rest; };
function rec(v, d) {
  return { round: v.round, hp: v.me.hp, foes: v.foes.length, chose: d?.act ? actKey(d.act) : null, why: d?.act?.why || null, booked: d ? actKey(d.booked) : null,
    executed: d?.executed || [], foe_acts: d?.foe_acts ?? 0, rejected: d?.rejected?.map((r) => `${actKey(r.act)}: ${r.reason}`) || [], fallback: !!d?.fallback };
}
/** The compact summary of his executed acts (counts by kind; the full course with trace 'all'). */
function summariseActs(decisions) {
  const out = {};
  // (Balancing III: a skill keeps its id, so a Guard or a ward is counted as such: 'skill:warrior.guard')
  for (const d of decisions) for (const x of d.executed || []) { const k = (x.startsWith('skill:') ? x.split(' ')[0] : x.split(':')[0]) + (x.endsWith('(no attack)') ? ' (no attack)' : ''); out[k] = (out[k] || 0) + 1; }
  return out;
}
