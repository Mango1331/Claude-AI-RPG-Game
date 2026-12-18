// Journeys on the shared state (Reise-Fachplan §3 and §5 "gebuchte Folgen"; Etappe 3).
// One journey = the engine's own steps, booked through the adventurer's journal:
//   plan      travelPlan on his knowledge (product: foot); lab variants (mode, mount, AGI) through the travel lab's
//             planner (atlas.mjs create + profiles.mjs resolve), marked 'lab'
//   PULSE     roadPulse on the authorized way from the progress so far; its decision is booked as pulse.rolled, which
//             consumes only the windows of the minutes actually travelled (bookRoadWindows)
//   time      travelTimeEvents for the minutes actually travelled (MP/STA regeneration of the travellers, no HP);
//             at a halt with the passage (passageAt), so continuing and turning back use the engine's own rest of the way
//   halt      danger → fight() on the play path; obstacle → a delay (lab assumption); then the profile decides:
//             rest (recoveryEvents), go on, or turn back (after a flight, or low HP without a potion)
//   arrival   arrivalEvents (the move, his company), then the travel time
// Nothing is refilled. The foes of a danger halt are the story's choice in the product: here a labelled table
// (DANGER), their level by the content rule monsters.json level_selection. Every result lists its lab assumptions.
import { travelPlan, passageAt } from '../../../src/v4/routes.js';
import { roadPulse } from '../../../src/v4/pulse.js';
import { travelTimeEvents, arrivalEvents } from '../../../src/v4/arrival.js';
import { effectiveStats } from '../../../src/passives.js';
import { deriveCharacter } from '../../../src/derived.js';
import { following } from '../../../src/party.js';
import { create } from './atlas.mjs';
import { resolve } from './profiles.mjs';
import { fight } from '../tactics/fight.mjs';
import { restUntil } from '../tactics/chain.mjs';

/** Lab table: what a danger on a way of this kind is (equal weights), and the content's level context for it. */
export const DANGER = Object.freeze({
  road: { context: 'settled', foes: [{ anchor: 'wolf', count: [1, 2] }, { npc: 'bandit', count: [1, 2] }] },
  overland: { context: 'wilderness', foes: [{ anchor: 'wolf', count: [1, 3] }, { anchor: 'boar', count: [1, 2] }, { npc: 'bandit', count: [1, 2] }] },
  wild: { context: 'wilderness', foes: [{ anchor: 'wolf', count: [2, 3] }, { anchor: 'boar', count: [1, 2] }, { anchor: 'goblin', count: [2, 3] }] },
});
const mapped = (plan) => plan && plan.legs.some((l) => ['road', 'wild', 'overland'].includes(l.kind));

/** A fixed start (setup, no time): he and his company stand at `place` (known as a report would make it known). */
export function placeAt(adv, place) {
  if (!place || adv.s.scene.at === place) return false;
  know(adv, [place]);
  adv.journal.book(arrivalEvents(adv.s, adv.c, { to: place, party: following(adv.s).map((m) => m.who) }), { module: 'travel', cause: 'setup' });
  return true;
}

/** Synthetic knowledge of places (as a report would give it): place.updated known 'reported'. */
export function know(adv, ids) {
  const ev = ids.filter((id) => adv.s.places[id] && (adv.s.places[id].known === 'unknown')).map((id) => ({ t: 'place.updated', d: { id, set: { known: 'reported' } } }));
  if (ev.length) adv.journal.book(ev, { module: 'travel', cause: 'knowledge' });
  return ev.length;
}

/** The planner: the product's travelPlan, or (lab) the travel lab's profile planner on the same state. */
export function plannerOf(adv, { prefer = 'fast', travel = null } = {}) {
  const c = adv.c;
  if (!travel || (travel.mode || 'foot') === 'foot' && !travel.agi) return { lab: false, plan: (from, to) => travelPlan(adv.s, c, from, to, { prefer }) };
  // a walking group goes at the pace of its slowest member (Reise §1): the lowest effective AGI of him and his company
  const walkers = ['pc', ...following(adv.s).map((m) => m.who)].map((id) => adv.s.entities[id]?.sheet).filter(Boolean);
  const agi = travel.agi ? Math.min(...walkers.map((sh) => effectiveStats(sh, c).AGI)) : c.rules.human_baseline.AGI;
  const profile = resolve(c, { mode: travel.mode || 'foot', pc: { level: adv.pc.level, agi }, animals: travel.animals, baseKph: travel.baseKph });
  if (profile.network !== 'land') throw Error('journeys on the shared state: land modes only (water and air need explicit links)');
  const engine = create({ ...profile, links: [] });
  return { lab: true, profile: { mode: profile.mode, multiplier: Math.round(profile.multiplier * 1000) / 1000, agi }, plan: (from, to) => engine.travelPlan(adv.s, c, from, to, { prefer }) };
}

function dangerSituation(adv, site, danger, tag) {
  const rng = adv.streams.get('travel.danger');
  const row = (danger.table || DANGER)[site.type] || (danger.table || DANGER).overland;
  const g = rng.pick(row.foes);
  let level;
  if (danger.level === 'pc') level = Math.max(1, adv.pc.level + rng.int(...(danger.offset || [-2, 1])));
  else {
    const sel = adv.c.monsters.level_selection.find((x) => x.context === (danger.context || row.context));
    level = rng.int(sel.min, sel.max);
  }
  const count = rng.int(g.count[0], g.count[1]);
  return { tag, foes: [{ ...(g.npc ? { npc: g.npc } : { anchor: g.anchor }), level, count }], band: danger.band || 'MEDIUM', ...(danger.opening !== null ? { opening: danger.opening || 'foe' } : {}), ...(danger.behaviour ? { behaviour: danger.behaviour } : {}) };
}

const share = (adv) => adv.pc.hp / deriveCharacter(adv.pc, adv.c).maxHp;
const hpPotions = (adv) => Object.values(adv.s.objects || {}).filter((o) => o.holder?.entity === 'pc' && /healing/i.test(o.name || '')).reduce((n, o) => n + (o.qty ?? 1), 0);

/**
 * opts: {to, prefer, travel: {mode, animals, agi, baseKph} (lab), danger: {level: 'content'|'pc', context, offset, band,
 * opening, behaviour, table}, obstacleMinutes (lab, default 30), deadlineMinute, maxHalts (6), know (place ids to report)}.
 */
export function journey(adv, { to, prefer = 'fast', travel = null, danger = {}, obstacleMinutes = 30, deadlineMinute = null, maxHalts = 6, know: reported = [] } = {}) {
  const c = adv.c, from = adv.s.scene.at, minute0 = adv.minute, n0 = adv.journal.entries.length;
  // the journey's own number: its halts' situations (and the refs of their foes) are never those of an earlier journey
  // (a ref used again names the earlier person or group to the product's world; review B, a second way home)
  adv.count('journeys');
  const jn = adv.counters.journeys;
  know(adv, [to, ...reported]);
  const P = plannerOf(adv, { prefer, travel });
  const assumptions = new Set(P.lab ? ['travel-profile'] : []);
  const first = P.plan(from, to);
  const base = { from, to, prefer, mode: travel?.mode || 'foot', ...(P.profile ? { profile: P.profile } : {}), start_minute: minute0, deadline_minute: deadlineMinute };
  if (!first) return { ...base, outcome: 'unreachable', minutes: 0, halts: [], rests: [], assumptions: [...assumptions], status_detail: P.lab ? 'lab' : 'product' };
  const halts = [], rests = [], stretches = [];
  let dest = to, turned = false, outcome = null;
  for (let k = 0; k <= maxHalts && !outcome; k++) {
    const at = adv.s.scene.at;
    const p = P.plan(at, dest);
    if (!p) { outcome = 'stuck'; break; }
    const company = following(adv.s).map((m) => m.who);
    const d = mapped(p) ? roadPulse(adv.s, c, { type: 'travel', seq: 0, leg: { seq: 1, go: { to: dest }, minute: adv.minute } }, p) : null;
    const haltAt = d?.halt ? Math.min(d.road.site.after, p.minutes) : null;
    const minutes = haltAt ?? p.minutes;
    if (d) adv.journal.book([{ t: 'pulse.rolled', d: { ...d, road: { ...d.road, booked: minutes } } }], { module: 'travel', cause: 'pulse' });
    stretches.push({ from: at, to: dest, planned: p.minutes, travelled: minutes, pulse: d ? { kind: d.kind ?? null, halt: !!d.halt, checks: d.road?.checks?.length ?? 0 } : null });
    if (haltAt == null) {
      adv.journal.book(arrivalEvents(adv.s, c, { to: dest, party: company }), { module: 'travel', cause: 'arrival' });
      adv.journal.book(travelTimeEvents(adv.s, c, minutes, ['pc', ...company]), { module: 'travel', cause: 'travel' });
      outcome = turned ? 'returned' : 'arrived';
      break;
    }
    // the halt: the way up to it is travelled and booked with its passage (the rest of the way stays the engine's)
    const ev = travelTimeEvents(adv.s, c, minutes, ['pc', ...company]);
    for (const e of ev) if (e.t === 'time.advanced') e.d.passage = passageAt(p, at, minutes);
    adv.journal.book(ev, { module: 'travel', cause: 'travel' });
    const halt = { after: minutes, kind: d.kind, minute: adv.minute };
    halts.push(halt);
    if (d.kind === 'danger') {
      assumptions.add('road-foes');
      const sit = dangerSituation(adv, d.road.site, danger, `j${jn}.h${k}`);
      // adv.trace: a replay's decision records of every fight (cli.mjs replay); none in a series
      const r = fight(adv, sit, { path: 'play', trace: adv.trace || 'none' });
      halt.fight = { outcome: r.outcome, foes: r.foes.map((f) => `${f.anchor || f.npc}@${f.level}`), pc_level: r.pc_level, foe_levels: r.foes.map((f) => f.level), foe_types: r.foes.map((f) => f.type || 'normal'), rounds: r.rounds, decisions: r.decisions, xp: r.xp.pc || 0, potions: r.items_used, hp_after: r.after.hp, ...(r.returned ? { returned: r.returned } : {}), ...(r.trace ? { executed: r.executed, trace: r.trace } : {}) };
      if (r.outcome === 'death') { outcome = 'death'; break; }
      if (r.outcome === 'unfinished') { outcome = 'stuck'; break; }
      // whoever of the halt is not of his company stays behind on the road when he moves on (as arrivalEvents does at a
      // place he leaves): the halt has no place of its own in the scene tree
      const behind = adv.s.scene.present.filter((id) => id !== 'pc' && !following(adv.s).some((m) => m.who === id));
      if (behind.length) adv.journal.book(behind.map((id) => ({ t: 'scene.left', d: { id } })), { module: 'travel', cause: 'halt' });
    } else {
      assumptions.add('obstacle-delay');
      adv.journal.book([{ t: 'time.advanced', d: { minutes: obstacleMinutes, why: 'obstacle' } }], { module: 'travel', cause: 'obstacle' });
    }
    // his decision at the halt (profile): turn back after a flight or when hurt without a potion; else rest if low
    const risk = adv.profile.risk, hp = share(adv);
    if (!turned && (halt.fight?.outcome === 'fled' || (hp < (risk.turnBackAt ?? 0) && !hpPotions(adv)))) {
      turned = true; dest = from; halt.decision = 'turn back';
    } else if (hp < (risk.restBelow ?? 0)) {
      const hours = restUntil(adv, { to: 0.9, maxHours: 8, why: 'rest on the road' });
      rests.push({ at: halts.length - 1, share: Math.round(hp * 100) / 100, hours });
      halt.decision = `rest ${hours} h, go on`;
    } else halt.decision = 'go on';
  }
  if (!outcome) outcome = 'stuck';
  const entries = adv.journal.entries.slice(n0);
  const byCause = {};
  for (const e of entries.filter((x) => x.t === 'time.advanced')) byCause[e.cause] = (byCause[e.cause] || 0) + e.minutes;
  // ASL-04: the deadline counts the arrival at the destination only; turned back is not arrived (no slack)
  const arrival = outcome === 'arrived' ? adv.minute : null;
  return {
    ...base, outcome, at: adv.s.scene.at, planned_minutes: first.minutes, km: first.km == null ? null : Math.round(first.km * 10) / 10,
    minutes: adv.minute - minute0, minutes_by_cause: byCause, stretches, halts, rests,
    deadline: deadlineMinute == null ? null : { arrival, slack: arrival == null ? null : deadlineMinute - arrival, late: arrival == null ? null : arrival > deadlineMinute,
      status: arrival == null ? 'not arrived' : arrival > deadlineMinute ? 'late' : 'on time' },
    end: { hp: adv.pc.hp, mp: adv.pc.mp, sta: adv.pc.sta, level: adv.pc.level },
    assumptions: [...assumptions], status_detail: assumptions.size ? 'lab' : 'product',
  };
}
