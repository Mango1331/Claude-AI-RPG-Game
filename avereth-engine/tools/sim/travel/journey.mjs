// Journeys on the shared state (Reise-Fachplan §3 and §5 "gebuchte Folgen"; Etappe 3).
// One journey = the engine's own steps, booked through the adventurer's journal:
//   plan      travelPlan on his knowledge (product: foot); lab variants (mode, mount, AGI) through the travel lab's
//             planner (atlas.mjs create + profiles.mjs resolve), marked 'lab'
//   PULSE     roadPulse on the authorized way from the progress so far; its decision is booked as pulse.rolled, which
//             consumes only the windows of the minutes actually travelled (bookRoadWindows)
//   time      travelTimeEvents for the minutes actually travelled (MP/STA regeneration of the travellers, no HP);
//             at a halt with the passage (passageAt), so continuing and turning back use the engine's own rest of the way
//   halt      danger → fight() on the play path against PULSE II's group; obstacle → a delay (lab assumption); then the profile decides:
//             rest (recoveryEvents), go on, or turn back (after a flight, or low HP without a potion)
//   arrival   arrivalEvents (the move, his company), then the travel time
// Nothing is refilled. The foes of a danger halt are PULSE II's choice (d.encounter.group: NPC type or body plan, count,
// population), their levels the world's (pulseSituation). Every result lists its lab assumptions.
import { travelPlan, passageAt } from '../../../src/v4/routes.js';
import { roadPulse } from '../../../src/v4/pulse.js';
import { fitsDanger } from '../../../src/v4/pulse_encounter.js';
import { roadRealm } from '../../../src/v4/road_exposure.js';
import { realmOf } from '../../../src/v4/domain.js';
import { isArea } from '../../../src/v4/population.js';
import { travelTimeEvents, arrivalEvents } from '../../../src/v4/arrival.js';
import { effectiveStats } from '../../../src/passives.js';
import { deriveCharacter } from '../../../src/derived.js';
import { following } from '../../../src/party.js';
import { create } from './atlas.mjs';
import { resolve } from './profiles.mjs';
import { fight } from '../tactics/fight.mjs';
import { restUntil } from '../tactics/chain.mjs';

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

/**
 * The danger's foes as PULSE II chose them (pulse_encounter.js regionalEncounter → d.encounter.group): the NPC type or
 * the body plan, the count, and for a known span the species of its population; no lab table, no scaling to him. Their
 * level is the world's for a new foe (level null: materialise draws the population's window, else the area's, else the
 * content rule; a person: 'encounter', the world's level at an open danger). Lab assumptions, marked: the whole group
 * (count is the product's upper bound) attacks (pulse-group-full) and he fights it (danger-fought); an anonymous group
 * (unvisited span) gets a species word of its body plan (pulse-anonymous); opening and distance (road-opening).
 */
export function pulseSituation(encounter, danger, tag) {
  const g = encounter?.group;
  if (!g || !g.count || !(g.npc || g.anchor)) return null;
  const foe = g.npc ? { npc: g.npc, level: 'encounter', land: encounter.land } : { anchor: g.anchor, ...(g.anonymous || !g.species ? {} : { species: g.species }), level: null };
  return { tag, foes: [{ ...foe, count: g.count }], band: danger.band || 'MEDIUM', ...(danger.opening !== null ? { opening: danger.opening || 'foe' } : {}), ...(danger.behaviour ? { behaviour: danger.behaviour } : {}) };
}

/**
 * Where PULSE's halt stops him: the product's choice in world.js bookOnTheWay for a PULSE halt (inside applyWorld, not
 * exported; mirrored here, test-guarded): the road's known area at the stop (d.road.site.at) where it lies in the land
 * of the road there (roadRealm), else that land's realm where it is not the one he set out in, else his realm's road.
 * The world's take-over of a foe reads its habitat there (population.js), the continuation its passage (routes.js).
 * null: he stays where he is (no open place out on the land).
 */
export function haltPlace(s, d, plan, start, dest, minutes) {
  const land = roadRealm(s, plan, minutes), realm = land || realmOf(s, start), site = d.road?.site?.at;
  const road = site && isArea(s, site) && site !== dest && (!land || realmOf(s, site) === land) ? site
    : land && land !== realmOf(s, start) ? land : realm;
  return road && road !== dest && ['realm', 'region', 'wilderness'].includes(s.places[road]?.kind) ? road : null;
}

/** What PULSE II chose for the halt (no prose): land, family, tone and the group. */
const encounterOf = (e) => (e ? { land: e.land, family: e.family, tone: e.tone, ...(e.superior ? { superior: true } : {}), group: e.group || null } : null);

/** The foes he met against the group: each admitted by the world's rule, as many as the group, the population's window. */
function matchOf(adv, encounter, r) {
  const admitted = new Set(), g = encounter.group, refused = [];
  for (const f of r.foes) {
    const e = adv.s.entities[f.id];
    if (e && fitsDanger(adv.s, encounter, e, admitted)) admitted.add(f.id); else refused.push(f.id);
  }
  const window = g.levels || null;
  const outside = window ? r.foes.filter((f) => f.level < window[0] || f.level > window[1]).length : 0;
  return { count: r.foes.length, group: g.count, admitted: admitted.size, refused, ...(window ? { window, outside } : {}), ok: !refused.length && r.foes.length === g.count && !outside };
}

const share = (adv) => adv.pc.hp / deriveCharacter(adv.pc, adv.c).maxHp;
const hpPotions = (adv) => Object.values(adv.s.objects || {}).filter((o) => o.holder?.entity === 'pc' && /healing/i.test(o.name || '')).reduce((n, o) => n + (o.qty ?? 1), 0);

/**
 * opts: {to, prefer, travel: {mode, animals, agi, baseKph} (lab), danger: {band, opening, behaviour} (the situation's
 * lab assumptions; the foes are PULSE II's), obstacleMinutes (lab, default 30), deadlineMinute, maxHalts (6), know (place ids to report)}.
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
    adv.effortStep?.(haltAt == null ? 1 : 2); // stretch and any halt, before its fight
    if (haltAt == null) {
      adv.journal.book(arrivalEvents(adv.s, c, { to: dest, party: company }), { module: 'travel', cause: 'arrival' });
      adv.journal.book(travelTimeEvents(adv.s, c, minutes, ['pc', ...company]), { module: 'travel', cause: 'travel' });
      outcome = turned ? 'returned' : 'arrived';
      break;
    }
    // the halt: he stands where the product stops him on the road (haltPlace: the road's area, else the realm's road),
    // then the way up to it is travelled and booked with its passage from there (the rest of the way stays the engine's)
    const stop = haltPlace(adv.s, d, p, at, dest, minutes);
    if (stop) adv.journal.book([...arrivalEvents(adv.s, c, { to: stop, party: company }), { t: 'scene.moved', d: { place: `On the way to ${adv.s.places[dest]?.name || dest}` } }], { module: 'travel', cause: 'halt-place' });
    const ev = travelTimeEvents(adv.s, c, minutes, ['pc', ...company]);
    for (const e of ev) if (e.t === 'time.advanced') e.d.passage = passageAt(p, adv.s.scene.at, minutes);
    adv.journal.book(ev, { module: 'travel', cause: 'travel' });
    const halt = { after: minutes, kind: d.kind, minute: adv.minute, at: adv.s.scene.at };
    halts.push(halt);
    if (d.kind === 'danger') halt.encounter = encounterOf(d.encounter);
    const sit = d.kind === 'danger' ? pulseSituation(d.encounter, danger, `j${jn}.h${k}`) : null;
    if (d.kind === 'danger' && !sit) {
      // no group of PULSE II (none in .314's danger families; a forced or Dungeon danger): a halt without a fight, marked
      assumptions.add('danger-without-group');
    } else if (d.kind === 'danger' && danger.choice === 'judge' && d.encounter.superior) {
      // BAL-I-04: PULSE II shows a group of a higher rank as such ("Show their clear edge", pulse_encounter.js) and
      // leaves dealing, avoiding or fighting to him; the judging player avoids it and turns back (lab assumption)
      assumptions.add('danger-judged');
      halt.avoided = true;
    } else if (d.kind === 'danger') {
      for (const x of ['pulse-group-full', danger.choice === 'judge' ? 'danger-judged' : 'danger-fought', 'road-opening', ...(d.encounter.group.anonymous ? ['pulse-anonymous'] : [])]) assumptions.add(x);
      // adv.trace: a replay's decision records of every fight (cli.mjs replay); none in a series
      const r = fight(adv, sit, { path: 'play', trace: adv.trace || 'none' });
      // the check of the simulated foes against PULSE II's group, by the world's own rule (pulse_encounter.js fitsDanger)
      halt.match = matchOf(adv, d.encounter, r);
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
    if (!turned && (halt.fight?.outcome === 'fled' || halt.avoided || (hp < (risk.turnBackAt ?? 0) && !hpPotions(adv)))) {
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
