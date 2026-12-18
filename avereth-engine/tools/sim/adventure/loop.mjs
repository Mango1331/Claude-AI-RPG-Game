// The shared adventure loop (Etappe 6): contract → purchase → journey → fight or retreat → resources and regeneration →
// reward → advancement → again, on one adventurer's state. Every step is a module of the lab that books through the
// journal; the loop only orders them and checks the state after each step (invariants.mjs).
//
//   contract      the product's Guild: registration, the day's board (engineBoard), acceptance, turn-in, promotion
//                 (guild.mjs). He takes a world hunt he can play (DEFEAT on its hunting ground) whose level window fits
//                 his strategy's wish; the board's other kinds (bring alive, recover, a Dungeon's head …) need the story
//                 and stay on the board (counted). No playable contract: he waits for the next day's board (idle day);
//                 after idleDays such days the economy lab's board gives the work (fallback 'lab', marked), or he waits on
//                 (fallback 'wait')
//   purchase      econ/career.mjs town(): loot sold, potions and gear bought on the HUD path, lodging, the night's rest
//   journey       travel/journey.mjs journey() there and back, with its halts and road fights
//   fight         at the hunting ground: groups of the contract's own kind (species on its body plan, level in its window,
//                 1–3 at a time, lab draw) until the engine counts the kills he needs (guild.js defeatTally); the
//                 retreat rules of his profile (econ/career.mjs job)
//   regeneration  rests at the site and the night in town (recoveryEvents); potions in the fight
//   reward        quest.turn_in: payout, Quest XP, the companions' shares, credit (completeContract); Defeat XP and loot
//                 come from the fights themselves
//   advancement   progression/develop.mjs after each contract (points, offers, answers); guild.promote when eligible
// Death: the journal goes back to the snapshot before the contract's cycle (reload) or the run ends (end).
//
// Two perspectives (GPT-Gegenreview ASL-02): the valid state (purchases, sales, nights, lowest gold, gear, progress,
// turn-ins) is what remains after every reload: the lab's own records of the cycle go back with the journal. The
// player's effort (attempts, deaths, reloads, discarded inputs, minutes and purchases) is never filtered out
// (run.effort). The strategy's memory of a failed attempt is the player's, not the state's: it survives the reload
// (run.memory) and makes him give up a hunt after avoidAfter deaths on it (Infinity: the stubborn stress case).
// Units: an attempt (one cycle with a job, deaths included), a quest (a Guild contract's id), a turn-in (paid).
import { town, job, recover, inputsOf, INPUTS, clearScene, sitesOf, boardOffer, payContract } from '../econ/career.mjs';
import { develop, buildOf } from '../progression/develop.mjs';
import { travelPlan } from '../../../src/v4/routes.js';
import { membership } from '../../../src/v4/domain.js';
import { huntGroupSize } from '../../../src/v4/quarry.js';
import { populationsOf } from '../../../src/v4/population.js';
import { enterHall, leaveHall, register, readBoard, playable, progressOf, huntCount, accept, turnIn, abandon, promote, watchContracts, endTurn, catchAt, driveAt, latchSince } from './guild.mjs';
import { check } from './invariants.mjs';

const DAY = 1440, MORNING = 8 * 60;

// the lab's records of a cycle that go back with the journal on a reload (ASL-02)
const RUN_LISTS = ['purchases', 'sales', 'refused', 'targets', 'worn_later'];
const RUN_VALUES = ['lodging', 'min_gold', 'first_gear', 'target', 'unmet', 'board', 'fallbacks', 'area', 'idle_days', 'idle_minutes', 'failed'];
const markRun = (run) => ({ len: Object.fromEntries(RUN_LISTS.map((k) => [k, run[k].length])), val: JSON.parse(JSON.stringify(Object.fromEntries(RUN_VALUES.map((k) => [k, run[k] ?? null])))) });
function rewindRun(run, m) {
  const lost = { purchases: run.purchases.length - m.len.purchases, sales: run.sales.length - m.len.sales, lodging: run.lodging - m.val.lodging };
  for (const k of RUN_LISTS) run[k].length = m.len[k];
  Object.assign(run, m.val);
  return lost;
}

/** The positive coin moves to him since journal index k0: the payout before the shares go out. */
const grossGold = (adv, k0) => adv.journal.raw.slice(k0).reduce((n, e) => n + (e.t === 'coin.changed' && e.d?.id === 'pc' && e.d.delta > 0 ? e.d.delta : 0), 0);

/** The board's counts for the row: listings, and the distinct offers by id (playable hunts, by kind, seen again). */
function boardOut({ seen, ...b }) {
  const all = Object.values(seen), kinds = {};
  for (const x of all) kinds[x.kind] = (kinds[x.kind] || 0) + 1;
  return { ...b, distinct: all.length, distinct_hunts: all.filter((x) => x.hunt).length, distinct_kinds: kinds, seen_again: all.filter((x) => x.n > 1).length,
    // BAL-I-04: every distinct offer [kind, window low, window high, his level when first seen, listings] (offered vs chosen)
    offers: all.map((x) => [x.kind, x.window?.[0] ?? null, x.window?.[1] ?? null, x.pc_level ?? null, x.n]) };
}

/** Wait for the next day's board: the hours until the next morning, resting (recoveryEvents) as he waits. */
function waitForMorning(adv) {
  const day = Math.floor(adv.minute / DAY), next = (day + 1) * DAY + MORNING;
  recover(adv, { maxHours: Math.max(1, Math.ceil((next - adv.minute) / 60)), to: 2, why: 'waits for the next board' });
}

/**
 * The hunt situation of a contract at its ground, level in its window (lab draw). The foe count is a lab rule
 * (ASL-09): 'quota' (default, the old rule) draws 1..min(3, kills still needed), so the last kill is always one foe;
 * {fixed: n} meets n of its kind whatever is left (a marked scenario; the engine credits the kills and books the rest).
 */
// (a string has a .fixed of its own: String.prototype.fixed)
const fixedOf = (e) => (e && typeof e === 'object' ? e.fixed : null);
const huntWork = (adv, q, need, maxFights, encounter = 'quota') => ({
  max: maxFights,
  until: (a) => huntCount(a, q).done >= need,
  situation: (a, k) => {
    const r = a.streams.get('adventure.hunt'), left = Math.max(1, need - huntCount(a, q).done);
    const [lo, hi] = q.hunt.levels?.length === 2 ? q.hunt.levels : [a.pc.level, a.pc.level];
    // 'groups' (Balancing II): as many as its kind goes about together, the product's own roll (quarry.js huntGroupSize:
    // content monsters.hunt_groups by body plan or the population's group, smaller groups the commoner), never by the
    // kills still needed or his level
    const count = fixedOf(encounter) || (encounter === 'groups'
      ? (() => { const pop = populationsOf(a.s, q.hunt.area).find((p) => p.species === q.hunt.species); return huntGroupSize(a.s, a.c, { anchor: q.hunt.anchor, group: pop?.group }, `${pop?.key || q.id}|${a.s.turn}|${k}`); })()
      : r.int(1, Math.min(3, left)));
    return { tag: `q${a.counters.contracts || 0}.${k}`, foes: [{ anchor: q.hunt.anchor, species: q.hunt.species, level: [lo, Math.max(lo, hi)], count }], band: 'MEDIUM', opening: 'foe' };
  },
});


/** The highest foe level above his own, both at the fight's start (null without levels). */
const gapOf = (f) => (f.foe_levels?.length && f.pc_level != null ? Math.max(...f.foe_levels) - f.pc_level : null);

/** His inputs by kind (econ/career.mjs INPUTS; field = catch and drive tries, ASL-R02). */
const inputsBy = (adv) => Object.fromEntries(INPUTS.map((k) => [k, adv.counters[`inputs.${k}`] || 0]));

/** Choose among today's listings: playable, the level window nearest his wish (strategy work_offset), then the payout. */
function choose(adv, S, listed, avoid = () => false, kinds = ['hunt']) {
  const want = adv.pc.level + Math.round(adv.streams.get('adventure.choice').band(S.work_offset || [0, 0, 0]));
  const reach = adv.pc.level + Math.max(...(S.work_offset || [0]), 0) + 1;
  // the same window rule for a hunt and a catch (its animal's levels): the lab's choice, kinds widen what he can play
  const rows = listed.map((q) => ({ q, play: playable(q, kinds) })).filter((x) => x.play && (x.play.levels?.[0] ?? 1) <= reach && !avoid(x.q));
  const mid = (x) => (x.play.levels?.length === 2 ? (x.play.levels[0] + x.play.levels[1]) / 2 : adv.pc.level);
  rows.sort((a, b) => Math.abs(mid(a) - want) - Math.abs(mid(b) - want) || (b.q.payout_gold || 0) - (a.q.payout_gold || 0) || a.q.id.localeCompare(b.q.id));
  return rows[0] || null;
}

/**
 * opts: {strategy (economy lab entry), home, build, deathPolicy 'reload'|'end', maxContracts, stopLevel, maxDays,
 * maxReloads, danger, market, fallback 'lab'|'wait', idleDays, retries, maxFights, avoidAfter, encounter 'quota'|{fixed},
 * stopTurnIns (he stops after that many contracts done, ASL-10), kinds (['hunt'], with 'catch' also live captures, ASL-08),
 * catchTries, driveTries (3: field attempts at the place before he goes home with the work undone)}.
 * He starts at home (placeAt).
 */
export function adventure(adv, model, { strategy: S, home, build = null, deathPolicy = 'reload', maxContracts = 20, stopLevel = null, maxDays = null, maxReloads = 20,
  danger = {}, market = {}, fallback = 'lab', idleDays = 1, retries = 1, maxFights = 8, avoidAfter = 2, encounter = 'quota', stopTurnIns = null,
  kinds = ['hunt'], catchTries = 3, driveTries = 3 } = {}) {
  if (adv.s.scene.at !== home) throw Error(`adventure: he starts at home (${home}), not at ${adv.s.scene.at}`);
  const minute0 = adv.minute, gold0 = adv.pc.gold, B = buildOf(build || 'balanced'), rings = sitesOf(adv, home);
  const run = { area: Math.max(1, adv.pc.level - 1), jobs: [], purchases: [], sales: [], targets: [], target: null, refused: [], unmet: {}, lodging: 0, worn_later: [],
    developments: [], deaths: 0, reloads: 0, lost_inputs: 0, first_gear: null, min_gold: adv.pc.gold, level_at: {}, ended: null,
    contracts: [], violations: [], promotions: [], idle_days: 0, idle_minutes: 0, fallbacks: 0, board: { posted: 0, listed: 0, playable: 0, kinds: {}, seen: {} }, registration: null,
    effort: { attempts: 0, deaths: 0, reloads: 0, lost_inputs: 0, lost_by: {}, lost_minutes: 0, discarded: { purchases: 0, sales: 0, lodging: 0 }, min_gold_seen: adv.pc.gold },
    memory: { quest: {}, species: {} }, avoided: 0, abandoned: 0, failed: 0, encounters: [], at_e: null, first_death: null,
    assumptions: new Set(['lab-market', 'lab-lodging', 'town-walk', 'hall-walk', 'hunt-groups', 'inputs-count', ...(market.master ? ['lab-market-master'] : []), ...(fixedOf(encounter) ? [`hunt-fixed-${fixedOf(encounter)}`] : []), ...(kinds.some((k) => k !== 'hunt') ? ['field-tries'] : [])]) };
  // The trade/contract inputs are counted when the commands resolve, but travel and
  // combat inputs are posted in bulk at the end of a journey. Observe their original
  // steps without touching any counter. Lost effort survives each journal restore.
  const level_effort = {};
  let reached = adv.pc.level, steps = (adv.counters['inputs.fight'] || 0) + (adv.counters['inputs.travel'] || 0);
  adv.effortStep = (n = 0) => {
    steps += n;
    while (reached < adv.pc.level) {
      const by = inputsBy(adv);
      level_effort[++reached] = { inputs:inputsOf(adv) - by.travel - by.fight + steps,
        lost_inputs:run.lost_inputs, lost_minutes:run.effort.lost_minutes };
    }
  };
  const after = (step) => { const v = check(adv, step, { gold0 }); if (v.length) run.violations.push(...v.slice(0, 5)); };
  let since = adv.journal.raw.length, idle = 0, active = null;

  // the Guild's rolls first: registration at the desk of his home's hall
  enterHall(adv);
  run.registration = register(adv);
  leaveHall(adv);
  after('registration');

  for (let n = 0; n < maxContracts; n++) {
    // A read-only fork can capture a real return before the next purchases or night.
    adv.atReturn?.();
    if ((stopLevel && adv.pc.level >= stopLevel) || (maxDays && (adv.minute - minute0) / DAY >= maxDays)) { run.ended = 'limit'; break; }
    if (stopTurnIns && run.contracts.filter((x) => !x.reverted && x.outcome === 'done').length >= stopTurnIns) { run.ended = 'turn-ins'; break; }
    adv.journal.observer = null; // the engine's watch is on only while he holds a catch (watchContracts)
    const snap = adv.journal.snapshot(), mark = markRun(run), in0 = inputsOf(adv), by0 = inputsBy(adv), minute = adv.minute;
    adv.count('contracts');
    // purchase and the night (econ/career.mjs town)
    town(adv, model, S, run, market);
    run.min_gold = Math.min(run.min_gold, adv.pc.gold);
    run.effort.min_gold_seen = Math.min(run.effort.min_gold_seen, adv.pc.gold);
    adv.effortStep();
    after('purchase');
    // contract: the one he still holds, else today's board
    enterHall(adv);
    let pick = null, lab = null;
    // his memory: a hunt he died on avoidAfter times is given up at the desk, and not taken again
    const avoid = (q) => (run.memory.quest[q.id] || 0) >= avoidAfter;
    // a drive's window past without the occupiers gone: the engine fails the contract at the turn's end (no pay, no penalty)
    if (endTurn(adv).length) { run.failed++; if (active && adv.s.quests[active.id]?.status === 'failed') active = null; }
    if (active && adv.s.quests[active.id]?.status === 'active' && avoid(adv.s.quests[active.id])) { abandon(adv, adv.s.quests[active.id]); run.abandoned++; run.avoided++; active = null; }
    if (active && adv.s.quests[active.id]?.status === 'active') pick = { q: adv.s.quests[active.id], play: playable(adv.s.quests[active.id], kinds), retry: true };
    else {
      active = null;
      const b = readBoard(adv);
      run.board.posted += b.posted;
      if (b.posted) {
        run.board.listed += b.listed.length;
        const kindOf = (q) => playable(q, kinds)?.kind || [...new Set((q.objectives || []).map((o) => o.block || o.verb))].join('+') || 'other';
        for (const q of b.listed) { const k = kindOf(q); run.board.kinds[k] = (run.board.kinds[k] || 0) + 1; }
        run.board.playable += b.listed.filter((q) => playable(q, kinds)).length;
        // ASL-08: the offers by id (listed counts every listing of a board; one offer may be seen on several days)
        for (const q of b.listed) { const x = (run.board.seen[q.id] ||= { n: 0, hunt: playable(q)?.kind === 'hunt', kind: kindOf(q), window: playable(q, kinds)?.levels || q.hunt?.levels || null, pc_level: adv.pc.level, rank: q.rank || null }); x.n++; }
      }
      const before = b.listed.filter((q) => playable(q) && avoid(q)).length;
      run.avoided += before;
      pick = choose(adv, S, b.listed, avoid, kinds);
      if (pick) {
        // field work: the engine's watch sees the acceptance (dutyEvents books the site's occupation on it)
        if (pick.play.kind !== 'hunt') watchContracts(adv);
        const r = accept(adv, pick.q);
        if (r.status !== 'resolved') { run.refused.push({ what: pick.q.title, reason: r.line?.slice(0, 160) }); pick = null; } else active = { id: pick.q.id, tries: 0, level: adv.pc.level };
      }
    }
    leaveHall(adv);
    after('contract');
    if (!pick) {
      if (idle < idleDays || fallback === 'wait') { const m0 = adv.minute; idle++; run.idle_days++; waitForMorning(adv); run.idle_minutes += adv.minute - m0; after('idle'); n--; if (run.idle_days > 60) { run.ended = 'idle'; break; } continue; }
      // the economy lab's board gives the work (marked); paid as the turn-in books it (econ/career.mjs payContract)
      lab = boardOffer(adv, model, S, run, rings);
      // its own situation tags (job<n>), as career() counts them: a ref used again would name an earlier group to the
      // product's world (a newcomer numbered onto a group present here is taken for it, Etappe 7)
      adv.count('jobs');
      run.fallbacks++;
      run.assumptions.add('lab-board-fallback');
    }
    idle = 0;
    // journey, fights or retreat at the ground, journey back (econ/career.mjs job)
    const q = pick?.q, play = pick?.play;
    let fieldResult = null;
    // BAL-I-03: his level as the attempt starts (and as he took the contract), not after the expedition
    const levelStart = adv.pc.level, levelAccepted = active?.level ?? levelStart;
    const need = pick ? play.need : 0;
    // field work (catch, drive): the engine watches his contract from here (the animals at their place, the catch in his
    // custody and the latch at the hall, the drive judged at its window's end)
    const field = !!play && play.kind !== 'hunt';
    if (field) watchContracts(adv);
    const fieldWork = field && (play.kind === 'catch' ? (a) => catchAt(a, q, catchTries) : (a) => driveAt(a, q, driveTries));
    // Observe the route actually quoted from here. The board decision has already been made.
    const dest = pick ? (field ? play.site : q.hunt.at) : lab.site;
    const planned = travelPlan(adv.s,adv.c,adv.s.scene.at,dest)?.minutes ?? null;
    const res = !pick ? job(adv, model, lab, home, { danger })
      : field
        ? job(adv, model, { fam: `guild:${play.kind}`, level: play.levels?.[1] ?? adv.pc.level, site: play.site, ring: null, work: { max: 0, field: (a) => (fieldResult = fieldWork(a)), until: () => !!fieldResult?.success } }, home, { danger })
        : job(adv, model, { fam: 'guild:hunt', level: q.hunt.levels?.[1] ?? adv.pc.level, site: q.hunt.at, ring: null, work: huntWork(adv, q, need, maxFights, encounter) }, home, { danger });
    clearScene(adv);
    for (const a of res.assumptions || []) run.assumptions.add(a);
    run.effort.attempts++;
    const route = { dest, planned, outward:res.out?.minutes ?? null, stops:res.out?.halts ?? 0,
      back:res.back?.minutes ?? null, group:q?.hunt?.group ?? null };
    const row = { n: run.contracts.length + 1, route, source: pick ? 'guild' : 'lab', kind: play?.kind || 'lab', id: q?.id || `lab.${adv.counters.jobs}`, title: q?.title || `${lab.fam} (lab board)`, rank: q?.rank || null,
      ...(res.field ? { field: res.field } : {}), species: q?.hunt?.species || (field ? q.objectives[0].animal.species : null), window: q?.hunt?.levels || null, need, ...(!pick ? { lab_level: lab.level, lab_fam: lab.fam } : {}), outcome: res.outcome, retry: !!pick?.retry, fights: res.fights.length, avoided: res.avoided || 0,
      ...(res.outcome === 'death' ? { death: res.out?.outcome === 'death' ? { where: 'road out', foes: res.out.foes } : res.back?.outcome === 'death' ? { where: 'road back', foes: res.back.foes } : { where: 'site', foes: res.fights.at(-1)?.foes || [] } } : {}),
      reached: res.reached ?? null, home: res.home ?? null, pc_level_accepted: levelAccepted, pc_level_start: levelStart, pc_level: adv.pc.level, minute: adv.minute - minute0, input: in0 };
    // every encounter of the attempt, the reverted ones included (risk per encounter, ASL-02)
    const dead = res.outcome === 'death';
    const reverted = dead && deathPolicy !== 'end' && run.reloads < maxReloads;
    // levels as they were at each fight's start (ASL-R03), not after the expedition
    for (const f of res.fights) run.encounters.push({ n: row.n, where: f.where, foes: f.foes || [], outcome: f.outcome, pc_level: f.pc_level ?? null, foe_levels: f.foe_levels || [], foe_types: f.foe_types || [], gap: gapOf(f), potions: f.potions || 0, ...(f.pulse ? { pulse: f.pulse } : {}), ...(reverted ? { reverted: true } : {}), ...(f.trace ? { rounds: f.rounds, executed: f.executed, trace: f.trace } : {}) });
    if (dead) {
      run.deaths++;
      run.effort.deaths++;
      const foes = row.death.foes || [];
      const last = res.fights.at(-1);
      if (!run.first_death) run.first_death = { attempt: row.n, where: row.death.where, foes, pc_level: last?.pc_level ?? null, foe_levels: last?.foe_levels || [], foe_types: last?.foe_types || [], gap: last ? gapOf(last) : null };
      run.memory.quest[row.id] = (run.memory.quest[row.id] || 0) + 1;
      if (row.species) run.memory.species[row.species] = (run.memory.species[row.species] || 0) + 1;
      run.contracts.push({ ...row, done: pick ? progressOf(adv, q, play).done : 0, reverted });
      if (deathPolicy === 'end') { run.ended = 'death'; break; }
      // the limit is checked before the reload: maxReloads reloads at most, none at 0
      if (run.reloads >= maxReloads) { run.ended = 'reload-limit'; break; }
      const overhead = Math.round(adv.streams.get('econ.reload').band(model.risk.death_reload_inputs || 6));
      adv.count('inputs.reload', overhead);
      run.lost_inputs += inputsOf(adv) - in0;
      run.effort.lost_inputs += inputsOf(adv) - in0;
      for (const [k, v] of Object.entries(inputsBy(adv))) if (v - by0[k]) run.effort.lost_by[k] = (run.effort.lost_by[k] || 0) + v - by0[k];
      run.effort.lost_minutes += adv.minute - minute;
      adv.journal.restore(snap, `death in contract ${row.n}`);
      reached = adv.pc.level;
      const lost = rewindRun(run, mark);
      for (const k of ['purchases', 'sales', 'lodging']) run.effort.discarded[k] += lost[k];
      active = active && adv.s.quests[active.id]?.status === 'active' ? active : null;
      since = Math.min(since, adv.journal.raw.length);
      run.reloads++;
      run.effort.reloads++;
      continue;
    }
    if (res.home && res.home !== 'arrived' && res.home !== 'there') {
      // ASL-04: the work may be done, but he did not get home: no turn-in, no move to the hall; the run ends visibly
      run.contracts.push({ ...row, done: pick ? progressOf(adv, q, play).done : null, pay: 0, quest_xp: 0 });
      run.ended = 'stranded';
      break;
    }
    after('expedition');
    // reward: at the desk when the engine counts the hunt done, else he keeps it for another try or gives it up
    let pay = 0, xp = 0;
    if (pick) {
      // into the hall: a catch latches on that arrival (the animal handed over), then the engine counts the progress
      const k0 = adv.journal.raw.length;
      enterHall(adv);
      if (field) latchSince(adv, k0);
      const count = progressOf(adv, q, play);
      let gross = 0;
      if (count.done >= count.need) {
        const g = adv.pc.gold, x0 = adv.journal.totals().xp?.quest || 0, k0 = adv.journal.raw.length;
        const r = turnIn(adv, q);
        // personal net (his purse, his Quest XP) and the group's gross payout apart (ASL-03)
        if (r.status === 'resolved') { pay = adv.pc.gold - g; xp = (adv.journal.totals().xp?.quest || 0) - x0; gross = grossGold(adv, k0); active = null; } else run.refused.push({ what: q.title, reason: r.line?.slice(0, 160) });
      } else if (++active.tries > retries) { abandon(adv, q); run.abandoned++; active = null; }
      adv.effortStep();
      const p = promote(adv);
      if (p.promoted) run.promotions.push({ rank: p.rank, level: adv.pc.level, contract: row.n, minute: adv.minute - minute0 });
      leaveHall(adv);
      Object.assign(row, { done: count.done, pay, quest_xp: xp, pay_gross: gross });
    } else if (res.outcome === 'done') {
      // personal net as the journal has it; the reward before the split apart (ASL-03: the log took the gross)
      const g = adv.pc.gold, x0 = adv.journal.totals().xp?.quest || 0;
      const rew = payContract(adv, lab, `contract.${row.id}`);
      Object.assign(row, { done: null, pay: adv.pc.gold - g, quest_xp: (adv.journal.totals().xp?.quest || 0) - x0, pay_gross: rew.pay_gold, xp_gross: rew.xp });
    } else Object.assign(row, { done: null, pay: 0, quest_xp: 0 });
    adv.effortStep();
    after('reward');
    // advancement: points, offers and answers at a safe turn
    const d = develop(adv, B, Math.min(since, adv.journal.raw.length));
    since = adv.journal.raw.length;
    for (const x of d.chosen) run.developments.push({ ...x, contract: row.n });
    if (!run.level_at[adv.pc.level]) run.level_at[adv.pc.level] = { input: inputsOf(adv), minute: adv.minute - minute0 };
    // the first time he holds rank E: gold and effort then, apart from the run's end (ASL-02)
    if (!run.at_e && adv.rank !== 'F') run.at_e = { level: adv.pc.level, gold: adv.pc.gold, minute: adv.minute - minute0, inputs: inputsOf(adv), attempts: run.effort.attempts };
    after('advancement');
    run.contracts.push({ ...row, minutes: adv.minute - minute });
    run.jobs.push({ ...res, pay: row.pay ?? 0, pc_level: adv.pc.level });
    run.min_gold = Math.min(run.min_gold, adv.pc.gold);
  }
  if (!run.ended) run.ended = 'contracts';
  delete adv.effortStep;
  const t = adv.journal.totals();
  adv.journal.observer = null;
  return {
    ended: run.ended, level: adv.pc.level, rank: adv.rank, guild_rank: membership(adv.s)?.rank || null, gold: adv.pc.gold, min_gold: run.min_gold, xp: adv.pc.xp,
    minutes: adv.minute - minute0, days: Math.round(((adv.minute - minute0) / DAY) * 10) / 10, inputs: inputsOf(adv), inputs_by: inputsBy(adv),
    gold_by: t.gold, xp_by: t.xp, minutes_by: t.minutes, lost_inputs: run.lost_inputs, deaths: run.deaths, reloads: run.reloads,
    effort: run.effort, memory: run.memory, avoided: run.avoided, abandoned: run.abandoned, failed: run.failed, encounters: run.encounters, at_e: run.at_e, first_death: run.first_death,
    contracts: run.contracts, board: boardOut(run.board), idle_days: run.idle_days, idle_minutes: run.idle_minutes, fallbacks: run.fallbacks, promotions: run.promotions, registration: run.registration,
    purchases: run.purchases, sales: run.sales, developments: run.developments, level_at: run.level_at, level_effort, refused: run.refused, unmet: run.unmet, lodging: run.lodging,
    class: adv.pc.evolution ? { name: adv.pc.evolution.name, direction: adv.pc.evolution.direction } : null, violations: run.violations, assumptions: [...run.assumptions],
  };
}
