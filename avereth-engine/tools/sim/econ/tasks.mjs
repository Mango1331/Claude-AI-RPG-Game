// Runner tasks of the economy module (Etappe 4):
//   econ.career  an economic career on the shared state (career.mjs): real trades, journeys and fights
//   econ.fast    the economy lab's statistical model (sim/lab.mjs: fights drawn from the combat bands of
//                avereth-econ-combat-v1, abstract travel, market variants V0–V6, commissions, auctions) – the FAST MODE,
//                marked status_detail 'fast'; never mixed into a state result
// Case keys (career): cls, level (1), potions ({hp: 1}), stats, strategy (economy lab name), profile (default: the
// strategy's), companions (default: the strategy's count, classes warrior, mage), home (loc.glassmere), death_policy
// ('reload'|'end'), max_jobs (20), stop_level (29), max_minutes, market ('plain'|'master': master specialists, lab),
// build (progression/develop.mjs BUILDS name or object: stats, class direction, Passives/Skills accept|decline). Fast: cls, strategy, variant (V0_ist), max_inputs (600),
// stop_level (29), death_policy, mode (combat mode of the fast model).
import { createAdventurer } from '../core/adventurer.mjs';
import { resolveProfile } from '../core/profiles.mjs';
import { band, wilson, fmtShare, fmtBand } from '../core/stats.mjs';
import { cellsOf, setupOf, md } from '../core/cells.mjs';
import { placeAt } from '../travel/journey.mjs';
import { STRATEGIES } from './sim/strategies.mjs';
import { econModel } from './model.mjs';
import { career } from './career.mjs';
import { buildOf } from '../progression/develop.mjs';

const COMPANION_CLASSES = ['warrior', 'mage', 'rogue'];
const strategyOf = (cs) => {
  const S = typeof cs.strategy === 'object' ? cs.strategy : STRATEGIES[cs.strategy || 'sofortkaeufer'];
  if (!S) throw Error(`unknown strategy ${cs.strategy} (known: ${Object.keys(STRATEGIES).join(', ')})`);
  return { ...S, ...(cs.strategy_overrides || {}) };
};
const nameOf = (cs) => (typeof cs.strategy === 'string' ? cs.strategy : cs.strategy?.name || 'custom') + (cs.strategy_overrides ? '*' : '');
const sum = (o, f = () => true) => Object.entries(o || {}).filter(([k, v]) => f(k, v)).reduce((n, [, v]) => n + v, 0);
const per100 = (x, inputs) => (inputs ? Math.round((100 * x) / inputs * 10) / 10 : null);

export const careerTask = {
  keys: ['cls', 'level', 'potions', 'stats', 'build', 'strategy', 'strategy_overrides', 'companions', 'home', 'death_policy', 'max_jobs', 'stop_level', 'max_minutes', 'danger', 'market'],
  async run(cs, { c, seed }) {
    const model = await econModel();
    const S = strategyOf(cs);
    const profile = resolveProfile(cs.profile || S.profile || 'natürlich', cs.profile_overrides || {});
    const n = cs.companions ?? S.companions ?? 0;
    const companions = Array.isArray(n) ? n : Array.from({ length: n }, (_, i) => ({ cls: COMPANION_CLASSES[i % 3] }));
    const build = buildOf(cs.build || { stats: cs.stats || 'balanced' });
    const adv = createAdventurer(c, { cls: cs.cls, level: cs.level ?? 1, stats: build.stats, potions: cs.potions ?? { hp: 1 }, companions }, { seed, profile });
    const home = cs.home || 'loc.glassmere';
    placeAt(adv, home);
    const gold0 = adv.pc.gold;
    const r = career(adv, model, { strategy: S, home, deathPolicy: cs.death_policy || 'reload', maxJobs: cs.max_jobs ?? 20, stopLevel: cs.stop_level ?? 29,
      maxMinutes: cs.max_minutes ?? null, stats: build.stats, build, danger: cs.danger || {}, market: { master: cs.market === 'master' } });
    const spend = -sum(r.gold_by, (k, v) => v < 0 && k !== 'share_out');
    const gear = -(r.gold_by.gear || 0);
    return {
      strategy: nameOf(cs), cls: cs.cls, profile: profile.name, party: companions.length, market: cs.market || 'plain', death_policy: cs.death_policy || 'reload', home, start_gold: gold0,
      ended: r.ended, level: r.level, rank: r.rank, gold: r.gold, min_gold: r.min_gold, minutes: r.minutes, inputs: r.inputs, inputs_by: r.inputs_by,
      jobs: r.jobs.length, done: r.jobs.filter((j) => j.outcome === 'done').length, retreats: r.jobs.filter((j) => j.outcome === 'retreat').length,
      stuck: r.jobs.filter((j) => j.outcome === 'stuck').length, deaths: r.deaths, reloads: r.reloads, lost_inputs: r.lost_inputs, lost_minutes: r.lost_minutes,
      fights: r.jobs.reduce((k, j) => k + j.fights.length, 0), gold_by: r.gold_by, xp_by: r.xp_by, minutes_by: r.minutes_by,
      income: sum(r.gold_by, (k, v) => v > 0), spend, gear_spend: gear, gear_share: spend ? Math.round((100 * gear) / spend) : null, share_out: -(r.gold_by.share_out || 0),
      first_gear_level: r.first_gear?.level ?? null, first_gear_input: r.first_gear?.input ?? null, purchases: r.purchases, targets: r.targets, open_target: r.open_target,
      unmet: r.unmet, lodging: r.lodging, refused: r.refused.length, refusals: r.refused.slice(0, 5), worn_later: r.worn_later, level_at: r.level_at, gear: r.gear, potions_left: r.potions_left,
      job_log: r.jobs.map((j) => ({ fam: j.fam, level: j.level, ring: j.ring, outcome: j.outcome, pay: j.pay ?? 0, fights: j.fights.map((f) => `${f.where}:${f.outcome}`).join(','), pc_level: j.pc_level ?? null })),
      build: typeof cs.build === 'object' ? cs.build.name || 'custom' : cs.build || (cs.stats && typeof cs.stats === 'string' ? cs.stats : 'balanced'),
      class: r.class, developments: r.developments,
      assumptions: r.assumptions, status_detail: cs.market === 'master' ? 'lab' : 'state',
    };
  },
  summarize(rows) {
    const ok = rows.filter((r) => r.status === 'ok'), by = {};
    // one cell per case and variant (ASL-01)
    const all = cellsOf(ok), setup = setupOf(all, ['market', 'strategy', 'cls', 'death_policy', 'build']);
    for (const x of all) { const r = x.rows[0]; by[[r.variant, r.market, r.strategy, r.cls, `party ${r.party}`, r.death_policy, r.build && r.build !== 'balanced' ? r.build : '', setup(x)].filter(Boolean).join(' · ')] = x.rows; }
    const cells = Object.entries(by).map(([cell, rr]) => {
      const n = rr.length, inputs = rr.reduce((k, r) => k + r.inputs, 0);
      const byCause = {};
      for (const r of rr) for (const [k, v] of Object.entries(r.gold_by)) byCause[k] = (byCause[k] || 0) + v;
      return {
        cell, n, level: band(rr.map((r) => r.level)), gold: band(rr.map((r) => r.gold)), min_gold: Math.min(...rr.map((r) => r.min_gold)), inputs: band(rr.map((r) => r.inputs)),
        minutes: band(rr.map((r) => r.minutes)), jobs_done: wilson(rr.reduce((k, r) => k + r.done, 0), rr.reduce((k, r) => k + r.jobs, 0)),
        deaths_per_100: per100(rr.reduce((k, r) => k + r.deaths, 0), inputs), retreats_per_100: per100(rr.reduce((k, r) => k + r.retreats, 0), inputs),
        ended_death: wilson(rr.filter((r) => r.ended === 'death').length, n), lost_inputs: band(rr.map((r) => r.lost_inputs)),
        per_100_inputs: Object.fromEntries(Object.entries(byCause).map(([k, v]) => [k, per100(v, inputs)])),
        gear_share: band(rr.map((r) => r.gear_share)), first_gear_level: band(rr.map((r) => r.first_gear_level)), share_out: band(rr.map((r) => r.share_out)),
        unmet_potions: rr.reduce((k, r) => k + (r.unmet.potions || 0), 0) / n, e_rank: wilson(rr.filter((r) => r.rank !== 'F').length, n),
        level15_input: band(rr.map((r) => r.level_at?.[15]?.input ?? Object.entries(r.level_at || {}).find(([L]) => Number(L) >= 15)?.[1]?.input ?? null)),
      };
    });
    return { rows: rows.length, errors: rows.length - ok.length, cells };
  },
  report(summary) {
    const L = ['# econ.career (state)', '', `${summary.rows} careers, ${summary.errors} errors. Inputs are the lab's count of mechanical decisions (see career.mjs).`, '',
      '| cell | n | level (median) | gold end (median) | min gold | inputs (median) | jobs done | deaths/100 inputs | runs ended by death | gear share of spending | first gear at level | rank E reached | first L15 at input |',
      '|---|---|---|---|---|---|---|---|---|---|---|---|---|'];
    for (const x of summary.cells) L.push(`| ${md(x.cell)} | ${x.n} | ${fmtBand(x.level, 0)} | ${fmtBand(x.gold, 0)} | ${x.min_gold} | ${fmtBand(x.inputs, 0)} | ${fmtShare(x.jobs_done)} | ${x.deaths_per_100 ?? '–'} | ${fmtShare(x.ended_death)} | ${x.gear_share.n ? x.gear_share.median + ' %' : '–'} | ${x.first_gear_level.n ? x.first_gear_level.median : '–'} | ${fmtShare(x.e_rank)} | ${x.level15_input.n ? x.level15_input.median : '–'} |`);
    L.push('', '## Gold per 100 inputs by cause', '', '| cell | ' + ['quest', 'sale', 'combat', 'share_out', 'gear', 'consumable', 'lodging'].join(' | ') + ' |', '|---|---|---|---|---|---|---|---|');
    for (const x of summary.cells) L.push(`| ${md(x.cell)} | ${['quest', 'sale', 'combat', 'share_out', 'gear', 'consumable', 'lodging'].map((k) => x.per_100_inputs[k] ?? 0).join(' | ')} |`);
    return L.join('\n');
  },
};

let lab = null;
export const fastTask = {
  keys: ['cls', 'strategy', 'variant_market', 'max_inputs', 'stop_level', 'mode', 'death_policy'],
  async run(cs, { seed }) {
    if (!lab) lab = await (await import('./sim/lab.mjs')).makeLab();
    const s = lab.run({ cls: cs.cls, strategy: cs.strategy || 'sofortkaeufer', variant: cs.variant_market || 'V0_ist', seed, maxInputs: cs.max_inputs ?? 600, stopLevel: cs.stop_level ?? 29,
      mode: cs.mode ?? null, deathPolicy: cs.death_policy || 'reload' });
    const spend = -sum(s.ledger, (k, v) => v < 0 && k !== 'quest:share_out');
    return {
      strategy: cs.strategy || 'sofortkaeufer', cls: cs.cls, market: cs.variant_market || 'V0_ist', death_policy: cs.death_policy || 'reload',
      ended: s.ended || 'inputs', level: s.level, rank: s.rank, gold: s.gold, min_gold: s.minGold, inputs: s.inputs, quests: s.quests, deaths: s.deaths, reloads: s.reloads,
      lost_inputs: s.lost_inputs, ledger: s.ledger, gear_share: spend ? Math.round((100 * -(s.ledger.gear || 0) - 100 * (s.ledger['gear:deposit'] || 0) - 100 * (s.ledger['gear:balance'] || 0)) / spend) : null,
      first_gear_level: s.firstUpgrade?.level ?? null, coverage: s.coverage, purchases: s.purchases.length, status_detail: 'fast',
    };
  },
  summarize(rows) {
    const ok = rows.filter((r) => r.status === 'ok'), by = {};
    const all = cellsOf(ok), setup = setupOf(all, ['strategy', 'cls', 'market', 'death_policy']);
    for (const x of all) { const r = x.rows[0]; by[[r.variant, r.strategy, r.cls, r.market, r.death_policy, setup(x)].filter(Boolean).join(' · ')] = x.rows; }
    return { rows: rows.length, errors: rows.length - ok.length, cells: Object.entries(by).map(([cell, rr]) => ({ cell, n: rr.length, level: band(rr.map((r) => r.level)), gold: band(rr.map((r) => r.gold)),
      inputs: band(rr.map((r) => r.inputs)), gear_share: band(rr.map((r) => r.gear_share)), first_gear_level: band(rr.map((r) => r.first_gear_level)), ended_death: wilson(rr.filter((r) => r.ended === 'death').length, rr.length) })) };
  },
  report(summary) {
    const L = ['# econ.fast (FAST MODE: statistical combat bands, abstract travel)', '', `${summary.rows} runs, ${summary.errors} errors`, '', '| cell | n | level | gold end | inputs | gear share | first gear at level | ended by death |', '|---|---|---|---|---|---|---|---|'];
    for (const x of summary.cells) L.push(`| ${md(x.cell)} | ${x.n} | ${fmtBand(x.level, 0)} | ${fmtBand(x.gold, 0)} | ${fmtBand(x.inputs, 0)} | ${x.gear_share.n ? x.gear_share.median + ' %' : '–'} | ${x.first_gear_level.n ? x.first_gear_level.median : '–'} | ${fmtShare(x.ended_death)} |`);
    return L.join('\n');
  },
};
