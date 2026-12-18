// Runner task of the adventure loop (Etappe 6):
//   adventure.run  one adventurer from his start through the loop (loop.mjs): the Guild's board and desk, purchases,
//                  journeys, hunts and fights, rests, turn-ins, advancement; the state checked after every step
// Case keys: cls, level (1), potions ({hp: 1}), strategy (economy lab name), strategy_overrides, profile (default: the
// strategy's), companions (default: the strategy's count), build (progression/develop.mjs), home (loc.glassmere),
// death_policy ('reload'|'end'), max_contracts (20), stop_level (29), max_days, market ('plain'|'master'),
// fallback ('lab'|'wait'), idle_days (1), retries (1), max_fights (8).
import { createAdventurer } from '../core/adventurer.mjs';
import { resolveProfile } from '../core/profiles.mjs';
import { band, wilson, fmtShare, fmtBand } from '../core/stats.mjs';
import { placeAt } from '../travel/journey.mjs';
import { STRATEGIES } from '../econ/sim/strategies.mjs';
import { econModel } from '../econ/model.mjs';
import { buildOf } from '../progression/develop.mjs';
import { adventure } from './loop.mjs';

const COMPANION_CLASSES = ['warrior', 'mage', 'rogue'];
const strategyOf = (cs) => {
  const S = typeof cs.strategy === 'object' ? cs.strategy : STRATEGIES[cs.strategy || 'sofortkaeufer'];
  if (!S) throw Error(`unknown strategy ${cs.strategy} (known: ${Object.keys(STRATEGIES).join(', ')})`);
  return { ...S, ...(cs.strategy_overrides || {}) };
};
const nameOf = (x, d) => (typeof x === 'string' ? x : x?.name || d);

export const adventureTask = {
  async run(cs, { c, seed }) {
    const model = await econModel();
    const S = strategyOf(cs);
    const profile = resolveProfile(cs.profile || S.profile || 'natürlich', cs.profile_overrides || {});
    const n = cs.companions ?? S.companions ?? 0;
    const companions = Array.isArray(n) ? n : Array.from({ length: n }, (_, i) => ({ cls: COMPANION_CLASSES[i % 3] }));
    const build = buildOf(cs.build || 'balanced');
    const adv = createAdventurer(c, { cls: cs.cls, level: cs.level ?? 1, stats: build.stats, potions: cs.potions ?? { hp: 1 }, companions }, { seed, profile });
    const home = cs.home || 'loc.glassmere';
    placeAt(adv, home);
    const gold0 = adv.pc.gold;
    const r = adventure(adv, model, { strategy: S, home, build, deathPolicy: cs.death_policy || 'reload', maxContracts: cs.max_contracts ?? 20, stopLevel: cs.stop_level ?? 29,
      maxDays: cs.max_days ?? null, market: { master: cs.market === 'master' }, fallback: cs.fallback || 'lab', idleDays: cs.idle_days ?? 1, retries: cs.retries ?? 1, maxFights: cs.max_fights ?? 8 });
    const guild = r.contracts.filter((x) => x.source === 'guild');
    return {
      strategy: nameOf(cs.strategy, 'sofortkaeufer') + (cs.strategy_overrides ? '*' : ''), cls: cs.cls, profile: profile.name, party: companions.length, build: nameOf(cs.build, 'balanced'),
      death_policy: cs.death_policy || 'reload', fallback: cs.fallback || 'lab', home, start_gold: gold0,
      ended: r.ended, level: r.level, rank: r.rank, guild_rank: r.guild_rank, gold: r.gold, min_gold: r.min_gold, days: r.days, minutes: r.minutes, inputs: r.inputs,
      deaths: r.deaths, reloads: r.reloads, lost_inputs: r.lost_inputs,
      contracts: r.contracts.length, guild_contracts: guild.length, guild_done: guild.filter((x) => x.outcome === 'done' && x.pay > 0).length, lab_contracts: r.fallbacks, idle_days: r.idle_days,
      board: r.board, promotions: r.promotions, first_promotion_level: r.promotions[0]?.level ?? null, registration_fee: r.registration?.fee ?? null,
      gold_by: r.gold_by, xp_by: r.xp_by, class: r.class, developments: r.developments.length, violations: r.violations, violation_count: r.violations.length,
      level_at: r.level_at, contract_log: r.contracts.map((x) => ({ n: x.n, source: x.source, title: x.title, window: x.window, need: x.need, done: x.done, outcome: x.outcome, pay: x.pay ?? 0, xp: x.quest_xp ?? 0, pc_level: x.pc_level, minutes: x.minutes ?? null })),
      purchases: r.purchases.length, sales: r.sales.length, lodging: r.lodging, assumptions: r.assumptions, status_detail: 'state',
    };
  },
  summarize(rows) {
    const ok = rows.filter((r) => r.status === 'ok'), by = {};
    for (const r of ok) (by[`${r.variant}|${r.strategy}|${r.cls}|party ${r.party}|${r.build}|${r.death_policy}|${r.fallback}`] ||= []).push(r);
    const cells = Object.entries(by).map(([cell, rr]) => {
      const sum = (f) => rr.reduce((n, r) => n + (f(r) || 0), 0);
      const guild = sum((r) => r.guild_contracts), listed = sum((r) => r.board.listed), playable = sum((r) => r.board.playable);
      return { cell, n: rr.length, level: band(rr.map((r) => r.level)), gold: band(rr.map((r) => r.gold)), days: band(rr.map((r) => r.days)), inputs: band(rr.map((r) => r.inputs)),
        deaths: sum((r) => r.deaths), runs_ended_by_death: wilson(rr.filter((r) => r.ended === 'death').length, rr.length),
        guild_share: guild + sum((r) => r.lab_contracts) ? Math.round((100 * guild) / (guild + sum((r) => r.lab_contracts))) : null, guild_done: sum((r) => r.guild_done), guild,
        playable_share: listed ? Math.round((100 * playable) / listed) : null, idle_days: band(rr.map((r) => r.idle_days)),
        promoted: wilson(rr.filter((r) => r.promotions.length).length, rr.length), first_promotion_level: band(rr.map((r) => r.first_promotion_level).filter((x) => x != null)),
        rank_e: wilson(rr.filter((r) => r.rank !== 'F').length, rr.length), violations: sum((r) => r.violation_count) };
    });
    const kinds = {};
    for (const r of ok) for (const [k, v] of Object.entries(r.board.kinds || {})) kinds[k] = (kinds[k] || 0) + v;
    return { cells, board_kinds: kinds, violations: ok.reduce((n, r) => n + r.violation_count, 0), errors: rows.filter((r) => r.status !== 'ok').length };
  },
  report(summary) {
    const L = ['# adventure.run (state)', '', `${summary.errors} errors, ${summary.violations} state violations.`, '',
      '| cell | n | level | gold end | days | inputs | deaths | runs ended by death | Guild contracts (done) | Guild share of contracts | playable share of listings | idle days | promoted | first promotion at level | rank E+ |',
      '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|'];
    for (const x of summary.cells) L.push(`| ${x.cell} | ${x.n} | ${fmtBand(x.level, 0)} | ${fmtBand(x.gold, 0)} | ${fmtBand(x.days, 1)} | ${fmtBand(x.inputs, 0)} | ${x.deaths} | ${fmtShare(x.runs_ended_by_death)} | ${x.guild} (${x.guild_done}) | ${x.guild_share ?? '–'} % | ${x.playable_share ?? '–'} % | ${fmtBand(x.idle_days, 0)} | ${fmtShare(x.promoted)} | ${x.first_promotion_level.n ? fmtBand(x.first_promotion_level, 0) : '–'} | ${fmtShare(x.rank_e)} |`);
    L.push('', '## Board listings by kind (all runs)', '', '| kind | listings |', '|---|---|');
    for (const [k, v] of Object.entries(summary.board_kinds).sort((a, b) => b[1] - a[1])) L.push(`| ${k} | ${v} |`);
    return L.join('\n');
  },
};
