// Runner task of the adventure loop (Etappe 6):
//   adventure.run  one adventurer from his start through the loop (loop.mjs): the Guild's board and desk, purchases,
//                  journeys, hunts and fights, rests, turn-ins, advancement; the state checked after every step
// Case keys: cls, level (1), potions ({hp: 1}), strategy (economy lab name), strategy_overrides, profile (default: the
// strategy's), companions (default: the strategy's count), build (progression/develop.mjs), home (loc.glassmere),
// death_policy ('reload'|'end'), max_contracts (20), stop_level (29), max_days, market ('plain'|'master'),
// fallback ('lab'|'wait'), idle_days (1), retries (1), max_fights (8), avoid_after (2: he gives up a hunt he died on
// twice; "never": the stubborn stress case), max_reloads (20), label (the series name of the case in the pooled
// tables; default strategy, '+master' for the master market, '*' with overrides).
// Set-up keys passed on as in tactics.fight (ASL-07): kit ('aoe'|'single'|[skill ids]), gear ('starter'|quality|{…});
// journey danger as in travel.journey: danger_behaviour (the road foes are PULSE II's since .314); encounter (the
// hunt's foe count rule, loop.mjs huntWork: 'quota' = the old 1..min(3, kills left), or {fixed: n}). Any other key is
// refused with the task that takes it (travel modes and AGI: travel.journey only); nothing falls back silently.
// ASL-10: stop_turn_ins (he stops after n contracts done); follow_up {foes: fixed situation groups} or {anchor, species, offset [lo, hi] to his level,
// count, band, opening}: one more fight in his end state, nothing refilled, no rest (a marked lab situation).
// trials: up to three {id, foes, band, opening, preload?, rest_hours?} with fixed enemy levels.
// Both arms continue from the same state after an optional preload fight, one with an engine rest up to 8 hours by default.
// ASL-08: kinds (["hunt"]; ["hunt", "catch"] also takes the board's live captures: the product's field choice, an AGI
// check, the animal in his custody to the hall), catch_tries (3); "drive" also the board's drive-offs (the product's
// field choice, a WIL check per occupier, the watch held where none is present, judged at the window's end), drive_tries (3).
// Config: reference = {label} for the paired comparison (same pair and repetition = same seed, same death policy);
// pair the strategies with pair_ignore ["strategy", "market", "strategy_overrides", "label"] (Etappe 7).
import { createAdventurer, shadowAdventurer } from '../core/adventurer.mjs';
import { resolveProfile } from '../core/profiles.mjs';
import { band, wilson, mcnemar, fmtShare, fmtBand } from '../core/stats.mjs';
import { gearGold, specOf } from '../core/character.mjs';
import { cellsOf, keyOf, pairsOf, setupOf, md } from '../core/cells.mjs';
import { placeAt } from '../travel/journey.mjs';
import { STRATEGIES } from '../econ/sim/strategies.mjs';
import { econModel } from '../econ/model.mjs';
import { buildOf } from '../progression/develop.mjs';
import { careerMetrics, trialEffects } from './telemetry.mjs';
import { adventure } from './loop.mjs';
import { hpPotions, clearScene, recover } from '../econ/career.mjs';
import { fight } from '../tactics/fight.mjs';
import { deriveCharacter } from '../../../src/derived.js';

const COMPANION_CLASSES = ['warrior', 'mage', 'rogue'];
const strategyOf = (cs) => {
  const S = typeof cs.strategy === 'object' ? cs.strategy : STRATEGIES[cs.strategy || 'sofortkaeufer'];
  if (!S) throw Error(`unknown strategy ${cs.strategy} (known: ${Object.keys(STRATEGIES).join(', ')})`);
  return { ...S, ...(cs.strategy_overrides || {}) };
};
const nameOf = (x, d) => (typeof x === 'string' ? x : x?.name || d);

const KEYS = new Set(['id', 'pair', 'key', 'label', 'cls', 'level', 'kit', 'gear', 'potions', 'companions', 'build', 'profile', 'profile_overrides', 'strategy', 'strategy_overrides',
  'home', 'death_policy', 'max_contracts', 'stop_level', 'max_days', 'market', 'fallback', 'idle_days', 'retries', 'max_fights', 'avoid_after', 'max_reloads',
  'danger_behaviour', 'danger_choice', 'encounter', 'stop_turn_ins', 'follow_up', 'trials', 'trials_from', 'trace', 'kinds', 'catch_tries', 'drive_tries']);
const ELSEWHERE = { mode: 'travel.journey (travel modes are not in the adventure loop)', animals: 'travel.journey', agi: 'travel.journey (the AGI pace is not in the adventure loop)',
  base_kph: 'travel.journey', prefer: 'travel.journey', stats: 'the build key (its weights set the stats)', evolution: 'progression (the loop takes the offers as they come)',
  foe: 'tactics.fight', count: 'tactics.fight or encounter', band: 'tactics.fight', opening: 'tactics.fight', danger: 'danger_behaviour',
  danger_level: 'nothing since .314: PULSE II chooses the road foes, the world their levels', danger_offset: 'nothing since .314: PULSE II chooses the road foes, the world their levels' };
/** ASL-07: every key of the case is either used or refused with the place that takes it. */
export function checkKeys(cs) {
  const f = cs.follow_up;
  if (f?.rest_hours != null && (!Number.isInteger(f.rest_hours) || f.rest_hours < 0)) throw Error('follow_up.rest_hours must be a non-negative integer');
  if (f?.preload && !f.preload.foes?.length || (f?.rest_hours != null || f?.preload) && !f.foes?.length) throw Error('preload and rest require fixed follow_up.foes and preload.foes');
  if (cs.trials_from != null && (!cs.trials || !Number.isInteger(cs.trials_from) || cs.trials_from<15 || cs.trials_from>29))
    throw Error('trials_from requires a trial and an E level');
  if (cs.trials != null) {
    if (!Array.isArray(cs.trials) || !cs.trials.length || cs.trials.length > 3 || new Set(cs.trials.map(t=>t.id)).size !== cs.trials.length)
      throw Error('trials must contain one to three distinct trials');
    for (const t of cs.trials) {
      if (!t.id || !t.foes?.length || [...t.foes, ...(t.preload?.foes || [])].some(x => !Number.isInteger(x.level) || x.level <= 0))
        throw Error('each trial needs id, foes and fixed positive levels');
      checkKeys({follow_up:t});
    }
  }
  const bad = Object.keys(cs).filter((k) => !KEYS.has(k));
  if (bad.length) throw Error(`adventure.run does not take ${bad.map((k) => `"${k}"${ELSEWHERE[k] ? ` (use ${ELSEWHERE[k]})` : ''}`).join(', ')}; it takes ${[...KEYS].filter((k) => !['id', 'pair', 'key'].includes(k)).join(', ')}`);
  if (cs.kinds != null && !(Array.isArray(cs.kinds) && cs.kinds.length && cs.kinds.every((k) => ['hunt', 'catch', 'drive'].includes(k)))) throw Error(`kinds: a list of "hunt", "catch", "drive", not ${JSON.stringify(cs.kinds)}`);
  if (cs.encounter != null && cs.encounter !== 'quota' && cs.encounter !== 'groups' && !(typeof cs.encounter === 'object' && Number.isInteger(cs.encounter.fixed) && cs.encounter.fixed >= 1 && cs.encounter.fixed <= 6)) throw Error(`encounter: 'quota', 'groups' or {fixed: 1..6}, not ${JSON.stringify(cs.encounter)}`);
}
// danger_choice: 'fight' (default: every PULSE danger is fought, a stress assumption) or 'judge' (BAL-I-04: a group PULSE
// shows as of a higher rank is avoided, he turns back)
const dangerOf = (cs) => ({ ...(cs.danger_behaviour ? { behaviour: cs.danger_behaviour } : {}), ...(cs.danger_choice ? { choice: cs.danger_choice } : {}) });

/** The road's PULSE II fights of a run (kept ones): count, matched, anonymous, by land and by family. */
function roadPulseOf(encounters) {
  const out = { fights: 0, matched: 0, anonymous: 0, lands: {}, families: {} };
  for (const e of encounters) {
    if (e.reverted || !e.pulse) continue;
    out.fights++; if (e.pulse.match) out.matched++; if (e.pulse.anonymous) out.anonymous++;
    out.lands[e.pulse.land] = (out.lands[e.pulse.land] || 0) + 1;
    out.families[e.pulse.family] = (out.families[e.pulse.family] || 0) + 1;
  }
  return out;
}
const reached = (r) => r.rank !== 'F';
/** ASL-08: the contracts by source (Guild, lab board): attempts, the kept ones, done, his own pay and Quest XP. */
function bySource(contracts) {
  const out = {};
  for (const x of contracts) {
    const o = (out[x.source] ||= { attempts: 0, kept: 0, done: 0, pay: 0, xp: 0 });
    o.attempts++;
    if (x.reverted) continue;
    o.kept++; if (x.outcome === 'done') o.done++;
    o.pay += x.pay ?? 0; o.xp += x.quest_xp ?? 0;
  }
  return out;
}
function pooled(rr) {
  const sum = (f) => rr.reduce((n, r) => n + (f(r) || 0), 0), guild = sum((r) => r.guild_contracts), lab = sum((r) => r.lab_contracts);
  const got = rr.filter(reached), first = {};
  for (const r of rr) if (r.first_death) { const k = [...new Set(r.first_death.foes.map((f) => String(f).split('@')[0]))].join('+') || '?'; first[k] = (first[k] || 0) + 1; }
  // counts with their denominators (ASL-02): runs, runs with a death, death events (retries included), first deaths
  return { n: rr.length, rank_e: wilson(got.length, rr.length), days: band(got.map((r) => r.days)), inputs: band(got.map((r) => r.inputs)),
    attempts: band(got.map((r) => r.attempts)), turned_in: band(got.map((r) => r.turned_in)),
    guild_share: guild + lab ? Math.round((100 * guild) / (guild + lab)) : null, deaths: sum((r) => r.deaths), runs_with_death: wilson(rr.filter((r) => r.deaths > 0).length, rr.length),
    first_death_by: first, runs_ended_by_death: wilson(rr.filter((r) => r.ended === 'death').length, rr.length), ended: Object.fromEntries([...new Set(rr.map((r) => r.ended))].sort().map((e) => [e, rr.filter((r) => r.ended === e).length])),
    lost_inputs: band(rr.map((r) => r.effort?.lost_inputs || 0)), gold_at_e: band(got.map((r) => r.at_e?.gold).filter((x) => x != null)),
    gold: band(rr.map((r) => r.gold)), gear_gold: band(rr.map((r) => r.gear_gold)), promoted: wilson(rr.filter((r) => r.promotions.length).length, rr.length) };
}

// Fixed lab check after the campaign, with the actual inventory and no free refills.
// A failed first encounter is retained as such, never silently dropped or replayed.
function finalTrial(origin, f, paired = false) {
  const a = shadowAdventurer(origin);
  a.trace = origin.trace;
  a.loadouts = new WeakMap();
  const battle = (player, spec, tag) => {
    const n0 = player.journal.raw.length;
    const x = fight(player,{ tag, foes:spec.foes, band:spec.band || 'MEDIUM', opening:spec.opening || 'foe' },
      { trace:player.trace || 'none', keepRecords:true });
    return { outcome:x.outcome, foes:x.foes.map(e => `${e.anchor || e.npc}@${e.level}`), rounds:x.rounds,
      pc_level:x.pc_level, hp_before:x.before.hp, hp_after:x.after.hp, before:x.before, after:x.after, max:x.max,
      minutes:x.minutes, inputs:x.decisions, potions_used:x.items_used, executed:x.executed, strikes:x.strikes,
      effects:trialEffects(player,n0,x.records), ...(x.trace ? { trace:x.trace } : {}) };
  };
  const preload = f.preload && battle(a, f.preload, 'preload');
  if (preload && preload.outcome !== 'win') return { skipped:'preload ' + preload.outcome, preload };
  if (preload) clearScene(a);
  const challenge = (player, hours) => {
    player.trace = origin.trace;
    player.loadouts ??= new WeakMap();
    const rested = recover(player,{maxHours:hours, to:1, why:'rest before follow-up'});
    return { ...battle(player, f, 'follow'), rest_minutes:rested * 60, assumption:'fixed follow-up on earned state, no resupply' };
  };
  if (paired) {
    const copy = shadowAdventurer(a);
    return { ...(preload ? { preload } : {}), loaded:challenge(a, 0), rested:challenge(copy, f.rest_hours ?? 8) };
  }
  return { ...challenge(a, f.rest_hours ?? 0), ...(preload ? { preload } : {}) };
}

export const adventureTask = {
  keys: [...KEYS],
  check: checkKeys,
  async run(cs, { c, seed }) {
    checkKeys(cs);
    const model = await econModel();
    const S = strategyOf(cs);
    const profile = resolveProfile(cs.profile || S.profile || 'natürlich', cs.profile_overrides || {});
    const n = cs.companions ?? S.companions ?? 0;
    const companions = Array.isArray(n) ? n : Array.from({ length: n }, (_, i) => ({ cls: COMPANION_CLASSES[i % 3] }));
    const build = buildOf(cs.build || 'balanced');
    // the shared spec of every task (core/character.mjs specOf); stats from the build, companions from the strategy
    const adv = createAdventurer(c, specOf({ ...cs, level: cs.level ?? 1, stats: build.stats, potions: cs.potions ?? { hp: 1 }, companions }), { seed, profile });
    // what he actually starts with (ASL-07): skills, worn gear, potions, gold; the danger and the strategies in force
    const d0 = adv.describe(), start = { skills: d0.skills, gear: d0.gear, potions: hpPotions(adv), stats: d0.stats };
    const danger = dangerOf(cs), encounter = cs.encounter ?? 'quota';
    const home = cs.home || 'loc.glassmere';
    placeAt(adv, home);
    // trace ('sample'|'all'): the decision records of every fight of the run (cli.mjs replay), none in a series
    if (cs.trace && cs.trace !== 'none') adv.trace = cs.trace;
    const gold0 = adv.pc.gold;
    const initial = { gold: gold0, level: adv.pc.level, minute: adv.minute };
    adv.loadouts = new WeakMap();
    let fork = null;
    if (cs.trials_from) adv.atReturn = () => {
      if (!fork && adv.pc.level>=cs.trials_from && adv.rank==='E' && adv.pc.hp>0) fork=shadowAdventurer(adv);
    };
    const r = adventure(adv, model, { strategy: S, home, build, deathPolicy: cs.death_policy || 'reload', maxContracts: cs.max_contracts ?? 20, stopLevel: cs.stop_level ?? 29,
      maxDays: cs.max_days ?? null, market: { master: cs.market === 'master' }, fallback: cs.fallback || 'lab', idleDays: cs.idle_days ?? 1, retries: cs.retries ?? 1, maxFights: cs.max_fights ?? 8,
      avoidAfter: cs.avoid_after === 'never' ? Infinity : cs.avoid_after ?? 2, maxReloads: cs.max_reloads ?? 20, danger, encounter, stopTurnIns: cs.stop_turn_ins ?? null,
      kinds: cs.kinds || ['hunt'], catchTries: cs.catch_tries ?? 3, driveTries: cs.drive_tries ?? 3 });
    // what he has at the end (ASL-10): his resources as the run left them, then the follow-up fight in that state
    const dEnd = deriveCharacter(adv.pc, c), end = { hp: adv.pc.hp, max_hp: dEnd.maxHp, mp: adv.pc.mp, max_mp: dEnd.maxMp, sta: adv.pc.sta, max_sta: dEnd.maxSta, potions: hpPotions(adv), to_e: Math.max(0, 15 - adv.pc.level) };
    const fe = careerMetrics(adv, r, initial);
    const eq = adv.pc.equipment || {}, gear = gearGold(c, adv.pc, adv.s);
    const skillsEnd = Object.fromEntries(Object.entries(adv.pc.skills || {}).map(([id, k]) => [id, k.prof ?? 1]));
    const potionsBetween = adv.counters?.['potions.between'] || 0;
    const source=cs.trials_from ? fork : adv;
    const trial_start=fork && {level:fork.pc.level, minute:fork.minute-initial.minute, gold:fork.pc.gold,
      gear:fork.describe().gear, skills:fork.describe().skills, passives:Object.keys(fork.pc.passives||{}),
      potions:hpPotions(fork)};
    const trials = cs.trials?.map(t => ({id:t.id,...(!source ? {skipped:'no E checkpoint'}
      : source.pc.hp<=0 || (!fork && r.ended==='death') ? {skipped:'he is dead'} : finalTrial(source,t,true))}));
    let follow_up = null;
    if (cs.follow_up) {
      const f = cs.follow_up, [lo, hi] = f.offset || [0, 0];
      if (adv.pc.hp <= 0 || r.ended === 'death') follow_up = { skipped: 'he is dead' };
      else if (f.foes) follow_up = finalTrial(adv, f);
      else {
        const x = fight(adv, { tag: 'follow', foes: f.foes || [{ anchor: f.anchor || 'boar', ...(f.species ? { species: f.species } : {}), level: [Math.max(1, adv.pc.level + lo), Math.max(1, adv.pc.level + hi)], count: f.count ?? 3 }], band: f.band || 'MEDIUM', opening: f.opening || 'foe' }, { trace: adv.trace || 'none' });
        follow_up = { outcome: x.outcome, foes: x.foes.map((e) => `${e.anchor || e.npc}@${e.level}`), rounds: x.rounds, hp_before: end.hp, hp_after: adv.pc.hp, potions_used: x.items_used, executed: x.executed, ...(x.trace ? { trace: x.trace } : {}), assumption: 'follow-up fight in his end state, no rest, nothing refilled' };
      }
    }
    // units apart (ASL-02): attempts (deaths included), the kept ones, Guild quests by id, turn-ins
    const kept = r.contracts.filter((x) => !x.reverted), guild = kept.filter((x) => x.source === 'guild');
    const strategy = nameOf(cs.strategy, 'sofortkaeufer') + (cs.strategy_overrides ? '*' : ''), market = cs.market || 'plain';
    return {
      label: cs.label || strategy + (market === 'master' ? '+master' : ''), strategy, market, cls: cs.cls, profile: profile.name, party: companions.length, build: nameOf(cs.build, 'balanced'),
      death_policy: cs.death_policy || 'reload', fallback: cs.fallback || 'lab', home, start_gold: gold0,
      start, end, fe, ...(trials ? {trials} : {}), ...(cs.trials_from ? {trial_start} : {}), ...(follow_up ? { follow_up } : {}), by_source: bySource(r.contracts), kit: Array.isArray(cs.kit) ? cs.kit.join('+') : cs.kit || 'aoe', gear_setup: typeof cs.gear === 'object' ? JSON.stringify(cs.gear) : cs.gear || 'starter',
      danger: { foes: 'pulse', ...danger }, encounter: typeof encounter === 'object' ? `fixed ${encounter.fixed}` : encounter, buy: nameOf(cs.strategy, 'sofortkaeufer'), fight_policy: profile.name,
      ended: r.ended, level: r.level, rank: r.rank, guild_rank: r.guild_rank, gold: r.gold, min_gold: r.min_gold, days: r.days, minutes: r.minutes, inputs: r.inputs, inputs_by: r.inputs_by,
      deaths: r.deaths, reloads: r.reloads, lost_inputs: r.lost_inputs,
      attempts: r.contracts.length, attempts_kept: kept.length, quests: new Set(guild.map((x) => x.id)).size, turned_in: kept.filter((x) => x.outcome === 'done' && (x.pay_gross ?? x.pay) > 0).length,
      guild_contracts: guild.length, guild_done: guild.filter((x) => x.outcome === 'done' && x.pay > 0).length, lab_contracts: kept.filter((x) => x.source === 'lab').length, idle_days: r.idle_days, idle_minutes: r.idle_minutes,
      effort: r.effort, avoided: r.avoided, abandoned: r.abandoned, failed: r.failed, at_e: r.at_e, first_death: r.first_death, max_reloads: cs.max_reloads ?? 20, avoid_after: cs.avoid_after ?? 2,
      // [contract, where, foes, outcome, his level at the start, reverted, highest foe level above his, elites] (ASL-R03)
      // .314: the road's danger fights against PULSE II's group: how many, how many matched it (fitsDanger, count,
      // window), by land and family; anonymous = an unvisited span (body plan only)
      road_pulse: roadPulseOf(r.encounters),
      // Balancing III: [..., potions drunk in the fight] (a reverted fight's potions came back with the reload)
      encounters: r.encounters.map((e) => [e.n, e.where, e.foes.join('+'), e.outcome, e.pc_level, e.reverted ? 1 : 0, e.gap, e.foe_types.filter((t) => t !== 'normal').length, e.potions || 0]), ...(adv.trace ? { fights: r.encounters } : {}),
      board: r.board, promotions: r.promotions, first_promotion_level: r.promotions[0]?.level ?? null, registration_fee: r.registration?.fee ?? null,
      gold_by: r.gold_by, xp_by: r.xp_by, class: r.class, developments: r.developments.length, violations: r.violations, violation_count: r.violations.length,
      kinds: (cs.kinds || ['hunt']).join('+'), level_at: r.level_at, contract_log: r.contracts.map((x) => ({ n: x.n, route:x.route, id: x.id, source: x.source, kind: x.kind, ...(x.field ? { field: x.field } : {}), title: x.title, species: x.species, window: x.window, need: x.need, done: x.done, outcome: x.outcome, reached: x.reached, home: x.home,
        ...(x.death ? { death: x.death } : {}), ...(x.reverted ? { reverted: true } : {}), pay: x.pay ?? 0, xp: x.quest_xp ?? 0, ...(x.pay_gross != null ? { pay_gross: x.pay_gross } : {}), ...(x.xp_gross != null ? { xp_gross: x.xp_gross } : {}),
        // BAL-I-03: his level as he took the contract and as this attempt started; pc_level = after the attempt (as before)
        pc_level_accepted: x.pc_level_accepted ?? null, pc_level_start: x.pc_level_start ?? null, retry: !!x.retry, avoided: x.avoided || 0, ...(x.lab_level != null ? { lab_level: x.lab_level, lab_fam: x.lab_fam } : {}), pc_level: x.pc_level, minutes: x.minutes ?? null })),
      // BAL-I-06: what an E adventurer of the career holds at the end: skills with proficiency, worn pieces (quality, rank)
      skills_end: skillsEnd,
      gear_end: Object.fromEntries(['weapon', 'armor', 'offhand'].map((k) => [k, eq[k]?.object ? (({ quality, rank, base }) => `${quality || '?'} ${rank || '?'} ${base || ''}`.trim())(adv.s.objects[eq[k].object]?.profile || {}) : typeof eq[k] === 'string' ? `starter ${eq[k]}` : null])),
      gear_gold: gear.total, gear_ranks: ['weapon', 'armor', 'offhand'].map((k) => (eq[k]?.object ? adv.s.objects[eq[k].object]?.profile?.rank || '?' : '-')).join(''),
      potions_left: end.potions, potions_between: potionsBetween,
      purchases: r.purchases.length, sales: r.sales.length, lodging: r.lodging, assumptions: r.assumptions, status_detail: 'state',
      // Balancing III: the kept purchases as [kind, gold, his level, minute] (potion/gear/...), and what he wanted but could not pay
      buys: r.purchases.map((x) => [x.kind, x.price, x.level, x.minute]), unmet: r.unmet,
    };
  },
  summarize(rows, { config } = {}) {
    const ok = rows.filter((r) => r.status === 'ok'), SERIES = ['label', 'strategy', 'market', 'strategy_overrides'];
    // detail cells: one per case and variant (ASL-01)
    const detail = cellsOf(ok), dSetup = setupOf(detail, ['cls', 'death_policy', 'build', 'fallback', ...SERIES]);
    const cells = detail.map((x) => {
      const rr = x.rows, r0 = rr[0], cell = [r0.variant, r0.label, r0.cls, `party ${r0.party}`, r0.build, r0.death_policy, r0.fallback, dSetup(x)].filter(Boolean).join(' · ');
      const sum = (f) => rr.reduce((n, r) => n + (f(r) || 0), 0);
      const guild = sum((r) => r.guild_contracts), listed = sum((r) => r.board.listed), playable = sum((r) => r.board.playable);
      return { cell, n: rr.length, level: band(rr.map((r) => r.level)), gold: band(rr.map((r) => r.gold)), days: band(rr.map((r) => r.days)), inputs: band(rr.map((r) => r.inputs)),
        deaths: sum((r) => r.deaths), runs_ended_by_death: wilson(rr.filter((r) => r.ended === 'death').length, rr.length),
        guild_share: guild + sum((r) => r.lab_contracts) ? Math.round((100 * guild) / (guild + sum((r) => r.lab_contracts))) : null, guild_done: sum((r) => r.guild_done), guild,
        playable_share: listed ? Math.round((100 * playable) / listed) : null, idle_days: band(rr.map((r) => r.idle_days)),
        // ASL-08: distinct offers by id per run (all, hunts), the hours he waited for a board, how the runs ended
        offers: band(rr.map((r) => r.board.distinct ?? 0)), hunt_offers: band(rr.map((r) => r.board.distinct_hunts ?? 0)), waited_h: band(rr.map((r) => (r.idle_minutes || 0) / 60)),
        ended: Object.fromEntries([...new Set(rr.map((r) => r.ended))].sort().map((e) => [e, rr.filter((r) => r.ended === e).length])),
        promoted: wilson(rr.filter((r) => r.promotions.length).length, rr.length), first_promotion_level: band(rr.map((r) => r.first_promotion_level).filter((x) => x != null)),
        rank_e: wilson(rr.filter((r) => r.rank !== 'F').length, rr.length), violations: sum((r) => r.violation_count) };
    });
    const kinds = {};
    for (const r of ok) for (const [k, v] of Object.entries(r.board.kinds || {})) kinds[k] = (kinds[k] || 0) + v;
    // pools name what they merge (ASL-01). Series: every case dimension but the class. Classes: the solo rows, every
    // dimension but class and death policy (the series are merged on purpose)
    const seriesCells = cellsOf(ok, { pool: ['cls'] }), sSetup = setupOf(seriesCells, ['death_policy', ...SERIES]);
    const seriesName = new Map(seriesCells.map((x) => [x.key, { variant: x.variant, series: x.rows[0].label, death_policy: x.rows[0].death_policy, setup: sSetup(x) }]));
    const series = seriesCells.map((x) => ({ ...seriesName.get(x.key), ...pooled(x.rows) }));
    const solo = ok.filter((r) => r.party === 0), allKeys = [...new Set(solo.flatMap((r) => Object.keys(r.spec || {})))];
    const classPool = allKeys.filter((k) => !['cls', 'death_policy'].includes(k));
    const classes = cellsOf(solo, { pool: classPool }).map((x) => ({ variant: x.variant, cls: x.rows[0].cls, death_policy: x.rows[0].death_policy, ...pooled(x.rows) }));
    // paired with the reference series: same variant, repetition and case apart from the series (same seed); a
    // missing or ambiguous reference is counted and left out
    const refLabel = config?.reference?.label, paired = [];
    let unpaired = null;
    if (refLabel) {
      const axis = config.reference.axis || SERIES;
      const P = pairsOf(ok, { axis, isRef: (r) => r.label === refLabel });
      unpaired = { missing: P.missing, ambiguous: P.ambiguous, seed_mismatch: P.seed_mismatch, axis };
      const g = {};
      for (const [a, b] of P.pairs) (g[keyOf(b, ['cls'])] ||= []).push([a, b]);
      for (const [k, pp] of Object.entries(g)) {
        const both = pp.filter(([a, b]) => reached(a) && reached(b));
        const onlyRef = pp.filter(([a, b]) => reached(a) && !reached(b)).length, onlyThis = pp.filter(([a, b]) => !reached(a) && reached(b)).length;
        paired.push({ ...seriesName.get(k), pairs: pp.length, both: both.length, days_diff: band(both.map(([a, b]) => b.days - a.days)), inputs_diff: band(both.map(([a, b]) => b.inputs - a.inputs)),
          faster: wilson(both.filter(([a, b]) => b.days < a.days).length, both.length), deaths_ref: pp.reduce((n, [a]) => n + a.deaths, 0), deaths: pp.reduce((n, [, b]) => n + b.deaths, 0),
          only_ref: onlyRef, only_this: onlyThis, p: mcnemar(onlyRef, onlyThis).p });
      }
    }
    // where and by whom he died (site fights: the foes of the last fight, by kind)
    const dd = {};
    for (const r of ok) for (const x of r.contract_log) if (x.death) {
      const foes = [...new Set((x.death.foes || []).map((f) => f.split('@')[0]))].join('+') || '?';
      const k = `${r.cls}|${x.death.where === 'site' ? 'site' : 'road'}|${foes}`;
      dd[k] = (dd[k] || 0) + 1;
    }
    const deaths_by = Object.entries(dd).map(([k, n]) => { const [cls, where, foes] = k.split('|'); return { cls, where, foes, n }; }).sort((a, b) => b.n - a.n);
    // risk per encounter (ASL-02): every fight of every attempt (reverted ones included) by foe kind, number and level
    // above him (the highest foe), with its outcome
    const ee = {};
    // per variant (a content variant changes the risk); level gap and elites as recorded at the fight's start (ASL-R03)
    for (const r of ok) for (const [, where, foes, outcome, , , gap, elites] of r.encounters || []) {
      const list = foes ? foes.split('+') : [], kinds = [...new Set(list.map((f) => f.split('@')[0]))].sort().join('+') || '?';
      const k = `${r.variant}|${kinds}|${list.length}|${gap}|${elites}|${where}`, x = (ee[k] ||= { variant: r.variant, foes: kinds, count: list.length, gap, elites: elites || 0, where, n: 0, win: 0, fled: 0, death: 0, other: 0 });
      x.n++; x[['win', 'fled', 'death'].includes(outcome) ? outcome : 'other']++;
    }
    const encounters = Object.values(ee).sort((a, b) => b.death - a.death || b.n - a.n);
    // ASL-10: the end state per cell (level, Quest XP share, gold, resources left, levels to E) and the follow-up fight
    const endState = detail.filter((x) => x.rows.some((r) => r.end)).map((x) => {
      const rr = x.rows, xp = (r, k) => r.xp_by?.[k] || 0, all = rr.reduce((n, r) => n + Object.values(r.xp_by || {}).reduce((a, b) => a + b, 0), 0), fu = rr.filter((r) => r.follow_up && !r.follow_up.skipped);
      const outs = {}; for (const r of fu) outs[r.follow_up.outcome] = (outs[r.follow_up.outcome] || 0) + 1;
      return { cell: cells[detail.indexOf(x)].cell, n: rr.length, level: band(rr.map((r) => r.level)), turned_in: band(rr.map((r) => r.turned_in)), quest_xp_share: all ? Math.round((100 * rr.reduce((n, r) => n + xp(r, 'quest'), 0)) / all) : null,
        gold: band(rr.map((r) => r.gold)), hp: band(rr.map((r) => Math.round((100 * r.end.hp) / r.end.max_hp))), sta: band(rr.map((r) => Math.round((100 * r.end.sta) / (r.end.max_sta || 1)))), mp: band(rr.map((r) => Math.round((100 * r.end.mp) / (r.end.max_mp || 1)))),
        to_e: band(rr.map((r) => r.end.to_e)), follow_up: fu.length ? { n: fu.length, skipped: rr.length - fu.length, outcomes: outs, death: wilson(outs.death || 0, fu.length), potions: band(fu.map((r) => r.follow_up.potions_used ?? 0)) } : null };
    });
    // .314: the road's danger fights against PULSE II's group, pooled (matched: admitted by the world's rule, count, window)
    const road = { fights: 0, matched: 0, anonymous: 0, lands: {}, families: {} };
    for (const r of ok) if (r.road_pulse) {
      for (const k of ['fights', 'matched', 'anonymous']) road[k] += r.road_pulse[k];
      for (const k of ['lands', 'families']) for (const [x, n] of Object.entries(r.road_pulse[k])) road[k][x] = (road[k][x] || 0) + n;
    }
    return { cells, end_state: endState, series, classes, class_pool: classPool, reference: refLabel || null, paired, unpaired, deaths_by, encounters, board_kinds: kinds, road_pulse: road, violations: ok.reduce((n, r) => n + r.violation_count, 0), errors: rows.filter((r) => r.status !== 'ok').length };
  },
  report(summary) {
    const rp = summary.road_pulse, top = (o) => Object.entries(o || {}).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ') || '–';
    const L = ['# adventure.run (state)', '', `${summary.errors} errors, ${summary.violations} state violations.`, '',
      ...(rp ? [`Road dangers (PULSE II, kept runs): ${rp.fights} fights against the group PULSE chose, ${rp.matched} matched by the world's rule (fitsDanger, count, window), ${rp.anonymous} anonymous (unvisited span); lands: ${md(top(rp.lands))}; families: ${md(top(rp.families))}.`, ''] : []),
      '| cell | n | level | gold end | days | inputs | deaths | runs ended by death | ended | Guild contracts (done) | Guild share of contracts | playable share of listings | offers seen (hunts) per run | idle days | waited h | promoted | first promotion at level | rank E+ |',
      '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|'];
    for (const x of summary.cells) L.push(`| ${md(x.cell)} | ${x.n} | ${fmtBand(x.level, 0)} | ${fmtBand(x.gold, 0)} | ${fmtBand(x.days, 1)} | ${fmtBand(x.inputs, 0)} | ${x.deaths} | ${fmtShare(x.runs_ended_by_death)} | ${md(Object.entries(x.ended).map(([k, v]) => `${k} ${v}`).join(', '))} | ${x.guild} (${x.guild_done}) | ${x.guild_share ?? '–'} % | ${x.playable_share ?? '–'} % | ${fmtBand(x.offers, 0)} (${fmtBand(x.hunt_offers, 0)}) | ${fmtBand(x.idle_days, 0)} | ${fmtBand(x.waited_h, 0)} | ${fmtShare(x.promoted)} | ${x.first_promotion_level.n ? fmtBand(x.first_promotion_level, 0) : '–'} | ${fmtShare(x.rank_e)} |`);
    const head = '| runs | reached rank E | days | inputs | attempts | turn-ins | Guild share | runs with a death | death events | first death by | ended | lost inputs | gold at first E | gold at end | gear gold | promoted |';
    const fd = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ') || '–';
    const line = (x) => `| ${x.n} | ${fmtShare(x.rank_e)} | ${fmtBand(x.days, 1)} | ${fmtBand(x.inputs, 0)} | ${fmtBand(x.attempts, 0)} | ${fmtBand(x.turned_in, 0)} | ${x.guild_share ?? '–'} % | ${fmtShare(x.runs_with_death)} | ${x.deaths} | ${md(fd(x.first_death_by))} | ${md(fd(x.ended))} | ${fmtBand(x.lost_inputs, 0)} | ${fmtBand(x.gold_at_e, 0)} | ${fmtBand(x.gold, 0)} | ${fmtBand(x.gear_gold, 0)} | ${fmtShare(x.promoted)} |`;
    const multi = new Set(summary.series.map((x) => x.variant)).size > 1, vcol = (x) => (multi ? `${md(x.variant)} · ` : '');
    if (summary.series?.length) {
      L.push('', '## Series (pooled over the classes only; median, p25–p75 in brackets; days, inputs, attempts and turn-ins of the runs that reached rank E)', '', `| series | death policy | setup ${head}`, `|---|---|---${'|---'.repeat(16)}|`);
      for (const x of summary.series) L.push(`| ${vcol(x)}${md(x.series)} | ${x.death_policy} | ${md(x.setup || '–')} ${line(x)}`);
    }
    if (summary.classes?.length) {
      L.push('', `## Classes (solo rows; pooled over ${summary.class_pool.join(', ')})`, '', `| class | death policy ${head}`, `|---|---${'|---'.repeat(16)}|`);
      for (const x of summary.classes) L.push(`| ${vcol(x)}${x.cls} | ${x.death_policy} ${line(x)}`);
    }
    if (summary.paired?.length) {
      L.push('', `## Paired with ${summary.reference} (same variant, case and seed apart from ${summary.unpaired.axis.join(', ')}; pooled over the classes; ${summary.unpaired.missing} rows without a reference, ${summary.unpaired.ambiguous} with an ambiguous one, ${summary.unpaired.seed_mismatch} on another seed, left out)`, '',
        ...(summary.unpaired.seed_mismatch ? [`**Configuration error:** ${summary.unpaired.seed_mismatch} rows meet their reference on another seed: put ${summary.unpaired.axis.join(', ')} into pair_ignore.`, ''] : []),
        '| series | death policy | setup | pairs | both reached E | days this − ref | inputs this − ref | faster | deaths ref / this | reached only ref / only this | McNemar p |', '|---|---|---|---|---|---|---|---|---|---|---|');
      for (const x of summary.paired) { L.push(`| ${vcol(x)}${md(x.series)} | ${x.death_policy} | ${md(x.setup || '–')} | ${x.pairs} | ${x.both} | ${fmtBand(x.days_diff, 1)} | ${fmtBand(x.inputs_diff, 0)} | ${fmtShare(x.faster)} | ${x.deaths_ref} / ${x.deaths} | ${x.only_ref} / ${x.only_this} | ${x.p == null ? '–' : x.p.toFixed(3)} |`); }
    }
    if (summary.deaths_by?.length) {
      if (summary.end_state?.length) {
        L.push('', '## End state and follow-up fight (ASL-10; HP, STA, MP in % of max; the follow-up fight in his end state, nothing refilled)', '',
          '| cell | n | level | turn-ins | Quest XP share | gold | HP % | STA % | MP % | levels to E | follow-up fights | outcomes | death | potions used |', '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
        for (const x of summary.end_state) L.push(`| ${md(x.cell)} | ${x.n} | ${fmtBand(x.level, 0)} | ${fmtBand(x.turned_in, 0)} | ${x.quest_xp_share ?? '–'} % | ${fmtBand(x.gold, 0)} | ${fmtBand(x.hp, 0)} | ${fmtBand(x.sta, 0)} | ${fmtBand(x.mp, 0)} | ${fmtBand(x.to_e, 0)} | ${x.follow_up ? `${x.follow_up.n}${x.follow_up.skipped ? ` (${x.follow_up.skipped} skipped)` : ''}` : '–'} | ${x.follow_up ? md(Object.entries(x.follow_up.outcomes).map(([k, v]) => `${k} ${v}`).join(', ')) : '–'} | ${x.follow_up ? fmtShare(x.follow_up.death) : '–'} | ${x.follow_up ? fmtBand(x.follow_up.potions, 0) : '–'} |`);
      }
      L.push('', '## Deaths by class, place and foes (all runs, reverted ones included)', '', '| class | where | foes | deaths |', '|---|---|---|---|');
      for (const x of summary.deaths_by) L.push(`| ${x.cls} | ${x.where} | ${x.foes} | ${x.n} |`);
    }
    if (summary.encounters?.length) {
      L.push('', '## Encounters by foes, number and level above him (all attempts, reverted ones included; the 30 with most deaths, then most fights)', '', '| variant | foes | number | elites | level above him (at the start) | where | fights | won | fled | died | other |', '|---|---|---|---|---|---|---|---|---|---|---|');
      for (const x of summary.encounters.slice(0, 30)) L.push(`| ${x.variant} | ${md(x.foes)} | ${x.count} | ${x.elites} | ${x.gap ?? '–'} | ${x.where} | ${x.n} | ${x.win} | ${x.fled} | ${x.death} | ${x.other} |`);
    }
    L.push('', '## Board listings by kind (all runs)', '', '| kind | listings |', '|---|---|');
    for (const [k, v] of Object.entries(summary.board_kinds).sort((a, b) => b[1] - a[1])) L.push(`| ${k} | ${v} |`);
    return L.join('\n');
  },
};
