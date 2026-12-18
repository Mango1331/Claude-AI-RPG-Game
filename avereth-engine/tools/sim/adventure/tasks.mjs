// Runner task of the adventure loop (Etappe 6):
//   adventure.run  one adventurer from his start through the loop (loop.mjs): the Guild's board and desk, purchases,
//                  journeys, hunts and fights, rests, turn-ins, advancement; the state checked after every step
// Case keys: cls, level (1), potions ({hp: 1}), strategy (economy lab name), strategy_overrides, profile (default: the
// strategy's), companions (default: the strategy's count), build (progression/develop.mjs), home (loc.glassmere),
// death_policy ('reload'|'end'), max_contracts (20), stop_level (29), max_days, market ('plain'|'master'),
// fallback ('lab'|'wait'), idle_days (1), retries (1), max_fights (8), label (the series name of the case in the pooled
// tables; default strategy, '+master' for the master market, '*' with overrides).
// Config: reference = {label} for the paired comparison (same pair and repetition = same seed, same death policy);
// pair the strategies with pair_ignore ["strategy", "market", "strategy_overrides", "label"] (Etappe 7).
import { createAdventurer } from '../core/adventurer.mjs';
import { resolveProfile } from '../core/profiles.mjs';
import { band, wilson, mcnemar, fmtShare, fmtBand } from '../core/stats.mjs';
import { gearGold } from '../core/character.mjs';
import { cellsOf, keyOf, pairsOf, setupOf, md } from '../core/cells.mjs';
import { placeAt } from '../travel/journey.mjs';
import { STRATEGIES } from '../econ/sim/strategies.mjs';
import { econModel } from '../econ/model.mjs';
import { buildOf } from '../progression/develop.mjs';
import { adventure } from './loop.mjs';
import { hpPotions } from '../econ/career.mjs';

const COMPANION_CLASSES = ['warrior', 'mage', 'rogue'];
const strategyOf = (cs) => {
  const S = typeof cs.strategy === 'object' ? cs.strategy : STRATEGIES[cs.strategy || 'sofortkaeufer'];
  if (!S) throw Error(`unknown strategy ${cs.strategy} (known: ${Object.keys(STRATEGIES).join(', ')})`);
  return { ...S, ...(cs.strategy_overrides || {}) };
};
const nameOf = (x, d) => (typeof x === 'string' ? x : x?.name || d);

const reached = (r) => r.rank !== 'F';
function pooled(rr) {
  const sum = (f) => rr.reduce((n, r) => n + (f(r) || 0), 0), guild = sum((r) => r.guild_contracts), lab = sum((r) => r.lab_contracts);
  const got = rr.filter(reached);
  return { n: rr.length, rank_e: wilson(got.length, rr.length), days: band(got.map((r) => r.days)), inputs: band(got.map((r) => r.inputs)), contracts: band(got.map((r) => r.contracts)),
    guild_share: guild + lab ? Math.round((100 * guild) / (guild + lab)) : null, deaths: sum((r) => r.deaths), runs_ended_by_death: wilson(rr.filter((r) => r.ended === 'death').length, rr.length),
    gold: band(rr.map((r) => r.gold)), gear_gold: band(rr.map((r) => r.gear_gold)), promoted: wilson(rr.filter((r) => r.promotions.length).length, rr.length) };
}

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
    const strategy = nameOf(cs.strategy, 'sofortkaeufer') + (cs.strategy_overrides ? '*' : ''), market = cs.market || 'plain';
    const eq = adv.pc.equipment || {}, gear = gearGold(c, adv.pc, adv.s);
    return {
      label: cs.label || strategy + (market === 'master' ? '+master' : ''), strategy, market, cls: cs.cls, profile: profile.name, party: companions.length, build: nameOf(cs.build, 'balanced'),
      death_policy: cs.death_policy || 'reload', fallback: cs.fallback || 'lab', home, start_gold: gold0,
      ended: r.ended, level: r.level, rank: r.rank, guild_rank: r.guild_rank, gold: r.gold, min_gold: r.min_gold, days: r.days, minutes: r.minutes, inputs: r.inputs,
      deaths: r.deaths, reloads: r.reloads, lost_inputs: r.lost_inputs,
      contracts: r.contracts.length, guild_contracts: guild.length, guild_done: guild.filter((x) => x.outcome === 'done' && x.pay > 0).length, lab_contracts: r.fallbacks, idle_days: r.idle_days,
      board: r.board, promotions: r.promotions, first_promotion_level: r.promotions[0]?.level ?? null, registration_fee: r.registration?.fee ?? null,
      gold_by: r.gold_by, xp_by: r.xp_by, class: r.class, developments: r.developments.length, violations: r.violations, violation_count: r.violations.length,
      level_at: r.level_at, contract_log: r.contracts.map((x) => ({ n: x.n, source: x.source, title: x.title, species: x.species, window: x.window, need: x.need, done: x.done, outcome: x.outcome, ...(x.death ? { death: x.death } : {}), pay: x.pay ?? 0, xp: x.quest_xp ?? 0, pc_level: x.pc_level, minutes: x.minutes ?? null })),
      gear_gold: gear.total, gear_ranks: ['weapon', 'armor', 'offhand'].map((k) => (eq[k]?.object ? adv.s.objects[eq[k].object]?.profile?.rank || '?' : '-')).join(''),
      potions_left: hpPotions(adv),
      purchases: r.purchases.length, sales: r.sales.length, lodging: r.lodging, assumptions: r.assumptions, status_detail: 'state',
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
      unpaired = { missing: P.missing, ambiguous: P.ambiguous, axis };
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
    return { cells, series, classes, class_pool: classPool, reference: refLabel || null, paired, unpaired, deaths_by, board_kinds: kinds, violations: ok.reduce((n, r) => n + r.violation_count, 0), errors: rows.filter((r) => r.status !== 'ok').length };
  },
  report(summary) {
    const L = ['# adventure.run (state)', '', `${summary.errors} errors, ${summary.violations} state violations.`, '',
      '| cell | n | level | gold end | days | inputs | deaths | runs ended by death | Guild contracts (done) | Guild share of contracts | playable share of listings | idle days | promoted | first promotion at level | rank E+ |',
      '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|'];
    for (const x of summary.cells) L.push(`| ${md(x.cell)} | ${x.n} | ${fmtBand(x.level, 0)} | ${fmtBand(x.gold, 0)} | ${fmtBand(x.days, 1)} | ${fmtBand(x.inputs, 0)} | ${x.deaths} | ${fmtShare(x.runs_ended_by_death)} | ${x.guild} (${x.guild_done}) | ${x.guild_share ?? '–'} % | ${x.playable_share ?? '–'} % | ${fmtBand(x.idle_days, 0)} | ${fmtShare(x.promoted)} | ${x.first_promotion_level.n ? fmtBand(x.first_promotion_level, 0) : '–'} | ${fmtShare(x.rank_e)} |`);
    const head = '| runs | reached rank E | days | inputs | contracts | Guild share | deaths | runs ended by death | gold at end | gear gold | promoted |';
    const line = (x) => `| ${x.n} | ${fmtShare(x.rank_e)} | ${fmtBand(x.days, 1)} | ${fmtBand(x.inputs, 0)} | ${fmtBand(x.contracts, 0)} | ${x.guild_share ?? '–'} % | ${x.deaths} | ${fmtShare(x.runs_ended_by_death)} | ${fmtBand(x.gold, 0)} | ${fmtBand(x.gear_gold, 0)} | ${fmtShare(x.promoted)} |`;
    const multi = new Set(summary.series.map((x) => x.variant)).size > 1, vcol = (x) => (multi ? `${md(x.variant)} · ` : '');
    if (summary.series?.length) {
      L.push('', '## Series (pooled over the classes only; median, p25–p75 in brackets; days, inputs and contracts of the runs that reached rank E)', '', `| series | death policy | setup ${head}`, `|---|---|---${'|---'.repeat(11)}|`);
      for (const x of summary.series) L.push(`| ${vcol(x)}${md(x.series)} | ${x.death_policy} | ${md(x.setup || '–')} ${line(x)}`);
    }
    if (summary.classes?.length) {
      L.push('', `## Classes (solo rows; pooled over ${summary.class_pool.join(', ')})`, '', `| class | death policy ${head}`, `|---|---${'|---'.repeat(11)}|`);
      for (const x of summary.classes) L.push(`| ${vcol(x)}${x.cls} | ${x.death_policy} ${line(x)}`);
    }
    if (summary.paired?.length) {
      L.push('', `## Paired with ${summary.reference} (same variant, case and seed apart from ${summary.unpaired.axis.join(', ')}; pooled over the classes; ${summary.unpaired.missing} rows without a reference, ${summary.unpaired.ambiguous} with an ambiguous one, left out)`, '',
        '| series | death policy | setup | pairs | both reached E | days this − ref | inputs this − ref | faster | deaths ref / this | reached only ref / only this | McNemar p |', '|---|---|---|---|---|---|---|---|---|---|---|');
      for (const x of summary.paired) { L.push(`| ${vcol(x)}${md(x.series)} | ${x.death_policy} | ${md(x.setup || '–')} | ${x.pairs} | ${x.both} | ${fmtBand(x.days_diff, 1)} | ${fmtBand(x.inputs_diff, 0)} | ${fmtShare(x.faster)} | ${x.deaths_ref} / ${x.deaths} | ${x.only_ref} / ${x.only_this} | ${x.p == null ? '–' : x.p.toFixed(3)} |`); }
    }
    if (summary.deaths_by?.length) {
      L.push('', '## Deaths by class, place and foes (all runs, reverted ones included)', '', '| class | where | foes | deaths |', '|---|---|---|---|');
      for (const x of summary.deaths_by) L.push(`| ${x.cls} | ${x.where} | ${x.foes} | ${x.n} |`);
    }
    L.push('', '## Board listings by kind (all runs)', '', '| kind | listings |', '|---|---|');
    for (const [k, v] of Object.entries(summary.board_kinds).sort((a, b) => b[1] - a[1])) L.push(`| ${k} | ${v} |`);
    return L.join('\n');
  },
};
