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
import { town, job, recover, inputsOf, clearScene, sitesOf, boardOffer, payContract } from '../econ/career.mjs';
import { develop, buildOf } from '../progression/develop.mjs';
import { membership } from '../../../src/v4/domain.js';
import { enterHall, leaveHall, register, readBoard, playable, huntCount, accept, turnIn, abandon, promote } from './guild.mjs';
import { check } from './invariants.mjs';

const DAY = 1440, MORNING = 8 * 60;

/** Wait for the next day's board: the hours until the next morning, resting (recoveryEvents) as he waits. */
function waitForMorning(adv) {
  const day = Math.floor(adv.minute / DAY), next = (day + 1) * DAY + MORNING;
  recover(adv, { maxHours: Math.max(1, Math.ceil((next - adv.minute) / 60)), to: 2, why: 'waits for the next board' });
}

/** The hunt situation of a contract at its ground: 1–3 of its kind, level in its window (lab draw). */
const huntWork = (adv, q, need, maxFights) => ({
  max: maxFights,
  until: (a) => huntCount(a, q).done >= need,
  situation: (a, k) => {
    const r = a.streams.get('adventure.hunt'), left = Math.max(1, need - huntCount(a, q).done);
    const [lo, hi] = q.hunt.levels?.length === 2 ? q.hunt.levels : [a.pc.level, a.pc.level];
    return { tag: `q${a.counters.contracts || 0}.${k}`, foes: [{ anchor: q.hunt.anchor, species: q.hunt.species, level: [lo, Math.max(lo, hi)], count: r.int(1, Math.min(3, left)) }], band: 'MEDIUM', opening: 'foe' };
  },
});

/** Choose among today's listings: playable, the level window nearest his wish (strategy work_offset), then the payout. */
function choose(adv, S, listed) {
  const want = adv.pc.level + Math.round(adv.streams.get('adventure.choice').band(S.work_offset || [0, 0, 0]));
  const reach = adv.pc.level + Math.max(...(S.work_offset || [0]), 0) + 1;
  const rows = listed.map((q) => ({ q, play: playable(q) })).filter((x) => x.play && (x.q.hunt.levels?.[0] ?? 1) <= reach);
  const mid = (q) => (q.hunt.levels?.length === 2 ? (q.hunt.levels[0] + q.hunt.levels[1]) / 2 : adv.pc.level);
  rows.sort((a, b) => Math.abs(mid(a.q) - want) - Math.abs(mid(b.q) - want) || (b.q.payout_gold || 0) - (a.q.payout_gold || 0) || a.q.id.localeCompare(b.q.id));
  return rows[0] || null;
}

/**
 * opts: {strategy (economy lab entry), home, build, deathPolicy 'reload'|'end', maxContracts, stopLevel, maxDays,
 * maxReloads, danger, market, fallback 'lab'|'wait', idleDays, retries, maxFights}. He starts at home (placeAt).
 */
export function adventure(adv, model, { strategy: S, home, build = null, deathPolicy = 'reload', maxContracts = 20, stopLevel = null, maxDays = null, maxReloads = 20,
  danger = {}, market = {}, fallback = 'lab', idleDays = 1, retries = 1, maxFights = 8 } = {}) {
  if (adv.s.scene.at !== home) throw Error(`adventure: he starts at home (${home}), not at ${adv.s.scene.at}`);
  const minute0 = adv.minute, gold0 = adv.pc.gold, B = buildOf(build || 'balanced'), rings = sitesOf(adv, home);
  const run = { area: Math.max(1, adv.pc.level - 1), jobs: [], purchases: [], sales: [], targets: [], target: null, refused: [], unmet: {}, lodging: 0, worn_later: [],
    developments: [], deaths: 0, reloads: 0, lost_inputs: 0, first_gear: null, min_gold: adv.pc.gold, level_at: {}, ended: null,
    contracts: [], violations: [], promotions: [], idle_days: 0, fallbacks: 0, board: { posted: 0, listed: 0, playable: 0, kinds: {} }, registration: null,
    assumptions: new Set(['lab-market', 'lab-lodging', 'town-walk', 'hall-walk', 'hunt-groups', 'inputs-count', ...(market.master ? ['lab-market-master'] : [])]) };
  const after = (step) => { const v = check(adv, step, { gold0 }); if (v.length) run.violations.push(...v.slice(0, 5)); };
  let since = adv.journal.raw.length, idle = 0, active = null;

  // the Guild's rolls first: registration at the desk of his home's hall
  enterHall(adv);
  run.registration = register(adv);
  leaveHall(adv);
  after('registration');

  for (let n = 0; n < maxContracts; n++) {
    if ((stopLevel && adv.pc.level >= stopLevel) || (maxDays && (adv.minute - minute0) / DAY >= maxDays)) { run.ended = 'limit'; break; }
    const snap = adv.journal.snapshot(), in0 = inputsOf(adv), minute = adv.minute;
    adv.count('contracts');
    // purchase and the night (econ/career.mjs town)
    town(adv, model, S, run, market);
    run.min_gold = Math.min(run.min_gold, adv.pc.gold);
    after('purchase');
    // contract: the one he still holds, else today's board
    enterHall(adv);
    let pick = null, lab = null;
    if (active && adv.s.quests[active.id]?.status === 'active') pick = { q: adv.s.quests[active.id], play: playable(adv.s.quests[active.id]), retry: true };
    else {
      active = null;
      const b = readBoard(adv);
      run.board.posted += b.posted;
      if (b.posted) {
        run.board.listed += b.listed.length;
        for (const q of b.listed) { const k = playable(q) ? 'hunt' : [...new Set((q.objectives || []).map((o) => o.block || o.verb))].join('+') || 'other'; run.board.kinds[k] = (run.board.kinds[k] || 0) + 1; }
        run.board.playable += b.listed.filter((q) => playable(q)).length;
      }
      pick = choose(adv, S, b.listed);
      if (pick) {
        const r = accept(adv, pick.q);
        if (r.status !== 'resolved') { run.refused.push({ what: pick.q.title, reason: r.line?.slice(0, 160) }); pick = null; } else active = { id: pick.q.id, tries: 0 };
      }
    }
    leaveHall(adv);
    after('contract');
    if (!pick) {
      if (idle < idleDays || fallback === 'wait') { idle++; run.idle_days++; waitForMorning(adv); after('idle'); n--; if (run.idle_days > 60) { run.ended = 'idle'; break; } continue; }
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
    const q = pick?.q;
    const need = pick ? pick.play.need : 0;
    const res = pick
      ? job(adv, model, { fam: 'guild:hunt', level: q.hunt.levels?.[1] ?? adv.pc.level, site: q.hunt.at, ring: null, work: huntWork(adv, q, need, maxFights) }, home, { danger })
      : job(adv, model, lab, home, { danger });
    clearScene(adv);
    const row = { n: run.contracts.length + 1, source: pick ? 'guild' : 'lab', id: q?.id || null, title: q?.title || `${lab.fam} (lab board)`, rank: q?.rank || null,
      species: q?.hunt?.species || null, window: q?.hunt?.levels || null, need, outcome: res.outcome, retry: !!pick?.retry, fights: res.fights.length,
      ...(res.outcome === 'death' ? { death: res.out?.outcome === 'death' ? { where: 'road out', foes: res.out.foes } : res.back?.outcome === 'death' ? { where: 'road back', foes: res.back.foes } : { where: 'site', foes: res.fights.at(-1)?.foes || [] } } : {}),
      pc_level: adv.pc.level, minute: adv.minute - minute0, input: in0 };
    if (res.outcome === 'death') {
      run.deaths++;
      run.contracts.push({ ...row, done: pick ? huntCount(adv, q).done : 0 });
      if (deathPolicy === 'end') { run.ended = 'death'; break; }
      const overhead = Math.round(adv.streams.get('econ.reload').band(model.risk.death_reload_inputs || 6));
      adv.count('inputs.reload', overhead);
      run.lost_inputs += inputsOf(adv) - in0;
      adv.journal.restore(snap, `death in contract ${row.n}`);
      active = active && adv.s.quests[active.id]?.status === 'active' ? active : null;
      since = Math.min(since, adv.journal.raw.length);
      run.reloads++;
      if (run.reloads > maxReloads) { run.ended = 'reload-limit'; break; }
      continue;
    }
    after('expedition');
    // reward: at the desk when the engine counts the hunt done, else he keeps it for another try or gives it up
    let pay = 0, xp = 0;
    if (pick) {
      const count = huntCount(adv, q);
      enterHall(adv);
      if (count.done >= count.need) {
        const g = adv.pc.gold, x0 = adv.journal.totals().xp?.quest || 0;
        const r = turnIn(adv, q);
        if (r.status === 'resolved') { pay = adv.pc.gold - g; xp = (adv.journal.totals().xp?.quest || 0) - x0; active = null; } else run.refused.push({ what: q.title, reason: r.line?.slice(0, 160) });
      } else if (++active.tries > retries) { abandon(adv, q); active = null; }
      const p = promote(adv);
      if (p.promoted) run.promotions.push({ rank: p.rank, level: adv.pc.level, contract: row.n, minute: adv.minute - minute0 });
      leaveHall(adv);
      Object.assign(row, { done: count.done, pay, quest_xp: xp });
    } else if (res.outcome === 'done') {
      const rew = payContract(adv, lab, `contract.lab.${row.n}`);
      Object.assign(row, { done: null, pay: rew.pay_gold, quest_xp: rew.xp });
    } else Object.assign(row, { done: null, pay: 0, quest_xp: 0 });
    after('reward');
    // advancement: points, offers and answers at a safe turn
    const d = develop(adv, B, Math.min(since, adv.journal.raw.length));
    since = adv.journal.raw.length;
    for (const x of d.chosen) run.developments.push({ ...x, contract: row.n });
    if (!run.level_at[adv.pc.level]) run.level_at[adv.pc.level] = { input: inputsOf(adv), minute: adv.minute - minute0 };
    after('advancement');
    run.contracts.push({ ...row, minutes: adv.minute - minute });
    run.jobs.push({ ...res, pay: row.pay ?? 0, pc_level: adv.pc.level });
    run.min_gold = Math.min(run.min_gold, adv.pc.gold);
  }
  if (!run.ended) run.ended = 'contracts';
  const t = adv.journal.totals();
  return {
    ended: run.ended, level: adv.pc.level, rank: adv.rank, guild_rank: membership(adv.s)?.rank || null, gold: adv.pc.gold, min_gold: run.min_gold, xp: adv.pc.xp,
    minutes: adv.minute - minute0, days: Math.round(((adv.minute - minute0) / DAY) * 10) / 10, inputs: inputsOf(adv),
    gold_by: t.gold, xp_by: t.xp, minutes_by: t.minutes, lost_inputs: run.lost_inputs, deaths: run.deaths, reloads: run.reloads,
    contracts: run.contracts, board: run.board, idle_days: run.idle_days, fallbacks: run.fallbacks, promotions: run.promotions, registration: run.registration,
    purchases: run.purchases, sales: run.sales, developments: run.developments, level_at: run.level_at, refused: run.refused, unmet: run.unmet, lodging: run.lodging,
    class: adv.pc.evolution ? { name: adv.pc.evolution.name, direction: adv.pc.evolution.direction } : null, violations: run.violations, assumptions: [...run.assumptions],
  };
}
