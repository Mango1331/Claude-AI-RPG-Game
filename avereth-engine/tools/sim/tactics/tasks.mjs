// Runner tasks of the combat module (Etappe 2):
//   tactics.fight       one fight per case repetition: fight(situation) on a fresh adventurer
//   tactics.chain       several fights in a row on one adventurer (no free regeneration)
//   tactics.crosscheck  play path against core path on the same seed, per category (05 §2.1 duty 3)
// Case keys (flat, so grids work): cls, level, kit, stats, gear, potions, companions, evolution  → the adventurer;
//   foes (explicit list) or foe/npc + count + gap (foe level = level + gap) + type  → the foes; band, opening,
//   behaviour → the situation; path ('play'|'core'); chain (number of fights, tactics.chain); rest ('profile'|'none').
// tactics.fight writes econ_combat.json (schema avereth-econ-combat-v1, product cells only) for the economy lab.
import { createAdventurer } from '../core/adventurer.mjs';
import { band, wilson, fmtShare, mcnemar } from '../core/stats.mjs';
import { SCHEMAS } from '../core/meta.mjs';
import { cellsOf, setupOf, md } from '../core/cells.mjs';
import { fight } from './fight.mjs';
import { situationOf, SITUATION_KEYS } from './situation.mjs';
import { specOf, SPEC_KEYS } from '../core/character.mjs';
import { chain } from './chain.mjs';
import { CATEGORIES, pairRun } from './crosscheck.mjs';
import { rankOf } from '../../../src/derived.js';


const foeLabel = (cs) => (cs.foes ? cs.foes.map((f) => `${f.count || 1}×${f.anchor || f.npc}${f.type ? `(${f.type})` : ''}@${Array.isArray(f.level) ? f.level.join('-') : f.level ?? '?'}`).join('+') : `${cs.count ?? 1}×${cs.npc || cs.foe || 'wolf'}${cs.type && cs.type !== 'normal' ? `(${cs.type})` : ''}`);

function fightRow(cs, r, adv) {
  const used = (k) => Math.max(0, r.before[k] - r.after[k]);
  return {
    cls: cs.cls, level: cs.level, rank: rankOf(cs.level, adv.c), path: r.path, info: r.info, behaviour: r.behaviour, status_detail: r.status_detail,
    foe: foeLabel(cs), count: cs.foes ? cs.foes.reduce((n, f) => n + (f.count || 1), 0) : cs.count ?? 1, gap: cs.foes ? null : cs.gap ?? 0, type: cs.type || 'normal',
    party: (cs.companions || []).length, band: cs.band || 'MEDIUM',
    outcome: r.outcome, rounds: r.rounds, minutes: r.minutes, foes_before_pc: r.foes_before_pc ?? null, hp_share: Math.round((r.after.hp / r.max.hp) * 1000) / 1000,
    hp_used: used('hp'), mp_used: used('mp'), sta_used: used('sta'), potions: r.items_used, xp_pc: r.xp.pc || 0, xp: r.xp, gold: r.gold, loot_objects: r.items_gained,
    killed: r.killed, escaped_foes: r.escaped_foes, intents: r.intents, decisions: r.decisions, rejections: r.rejections, fallbacks: r.fallbacks,
    strikes: r.strikes, acts: r.executed,
    ...(r.trace ? { trace: r.trace } : {}),
  };
}

// a cell is one case × one variant (core/cells.mjs, ASL-01): gear, kit, stats, potions, opening ... stay apart; the
// report names the spec entries that tell cells apart beyond its columns (setup)
const CELL = ['path', 'behaviour', 'profile', 'cls', 'level', 'foe', 'count', 'gap', 'type', 'party', 'band'];
const SHOWN = ['path', 'behaviour', 'profile', 'cls', 'level', 'foe', 'npc', 'foes', 'count', 'gap', 'type', 'companions', 'band', 'trace'];
function cells(rows) {
  const all = cellsOf(rows.filter((x) => x.status === 'ok'));
  const setup = setupOf(all, SHOWN);
  return all.map(({ rows: rr, key, variant, spec }) => {
    const cell = { key, variant, ...Object.fromEntries(CELL.map((f) => [f, rr[0][f]])), setup: setup({ spec }) };
    const n = rr.length, cnt = (o) => rr.filter((r) => r.outcome === o).length;
    const mean = (f) => Math.round((rr.reduce((s, r) => s + (r[f] || 0), 0) / n) * 100) / 100;
    return { ...cell, n, win: wilson(cnt('win'), n), death: wilson(cnt('death'), n), fled: wilson(cnt('fled'), n), unfinished: cnt('unfinished'),
      rounds: band(rr.map((r) => r.rounds)), hp_share: band(rr.map((r) => r.hp_share)), potions: mean('potions'), mp: mean('mp_used'), sta: mean('sta_used'),
      xp_pc: band(rr.map((r) => r.xp_pc)), minutes: band(rr.map((r) => r.minutes)), rejections: mean('rejections'), fallbacks: mean('fallbacks'), lab: rr.some((r) => r.status_detail === 'lab') };
  });
}

/** The cells as encounter rows of the economy lab (econ/sim/combat_interface.mjs findEncounter). */
export function econRows(cs) {
  const r2 = (x) => (x == null ? null : Math.round(x * 1000) / 1000);
  return cs.filter((x) => x.gap != null).map((x) => ({
    type: x.type, cls: x.cls, level: [x.level, x.level], gap: [x.gap, x.gap], foes: [x.count, x.count], profile: x.profile, party: x.party,
    p_win: r2(x.win.p), p_death: r2(x.death.p), p_flee: r2(x.fled.p), rounds: [x.rounds.p10, x.rounds.median, x.rounds.p90], potions: x.potions, mp: x.mp, sta: x.sta,
    xp_pc: x.xp_pc.median, n: x.n, foe: x.foe, path: x.path, ...(x.setup ? { setup: x.setup } : {}),
  }));
}

/** Paired comparison of every variant with the product on the same case and repetition (same seed): McNemar on wins. */
function paired(rows) {
  const ok = rows.filter((r) => r.status === 'ok'), base = new Map(ok.filter((r) => r.variant === 'product').map((r) => [`${r.case}|${r.rep}`, r]));
  const by = {};
  for (const r of ok) {
    const p = r.variant !== 'product' && base.get(`${r.case}|${r.rep}`);
    if (!p) continue;
    const k = `${r.variant}|${r.path}|${r.behaviour}`, x = (by[k] ||= { variant: r.variant, path: r.path, behaviour: r.behaviour, pairs: 0, only_product: 0, only_variant: 0, win_product: 0, win_variant: 0 });
    const a = p.outcome === 'win', b = r.outcome === 'win';
    x.pairs++; x.win_product += a; x.win_variant += b; if (a && !b) x.only_product++; if (b && !a) x.only_variant++;
  }
  return Object.values(by).map((x) => ({ ...x, mcnemar_p: mcnemar(x.only_product, x.only_variant).p }));
}

export const fightTask = {
  keys: [...SPEC_KEYS, ...SITUATION_KEYS, 'path', 'trace'],
  run(cs, { c, seed, profile }) {
    const adv = createAdventurer(c, specOf(cs), { seed, profile });
    const r = fight(adv, situationOf(cs), { path: cs.path || 'play', trace: cs.trace || 'sample' });
    return fightRow(cs, r, adv);
  },
  summarize(rows) {
    const cs = cells(rows);
    return { rows: rows.length, errors: rows.filter((r) => r.status !== 'ok').length, cells: cs, paired: paired(rows) };
  },
  files(summary, meta) {
    const product = summary.cells.filter((x) => x.variant === 'product' && x.behaviour === 'product' && x.path === 'play' && !x.lab);
    const lab = summary.cells.filter((x) => !product.includes(x));
    const head = (status) => ({ schema: SCHEMAS.combat, status, source: `Adventure Simulation Lab tactics.fight · engine ${meta.engine_version} · commit ${String(meta.commit).slice(0, 12)} · content ${String(meta.content_sha256).slice(0, 16)}`, effect_condition_share: [], measured: [] });
    const out = {};
    if (product.length) out['econ_combat.json'] = { ...head('measured'), encounters: econRows(product) };
    if (lab.length) out['econ_combat_lab.json'] = { ...head('lab'), note: 'lab variants, foe overlays or core path: never to be read as product measurement', encounters: econRows(lab).map((r, i) => ({ ...r, variant: lab[i].variant, behaviour: lab[i].behaviour })) };
    return out;
  },
  report(summary) {
    const L = ['# tactics.fight', '', `${summary.rows} rows, ${summary.errors} errors. One line per case and variant; setup: the case entries that tell lines apart beyond the columns.`, '', '| variant | path | overlay | profile | class | L | foes | gap | party | setup | n | win | death | fled | rounds (median) | HP after (median) | potions | XP |', '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|'];
    for (const x of summary.cells) L.push(`| ${md(x.variant)} | ${x.path} | ${x.behaviour} | ${md(x.profile)} | ${x.cls} | ${x.level} | ${md(x.foe)} | ${x.gap ?? '–'} | ${x.party} | ${md(x.setup || '–')} | ${x.n} | ${fmtShare(x.win)} | ${fmtShare(x.death)} | ${fmtShare(x.fled)} | ${x.rounds.median} | ${x.hp_share.median?.toFixed(2)} | ${x.potions} | ${x.xp_pc.median} |`);
    if (summary.paired?.length) {
      L.push('', '## Variants against the product (same case, same seed; pooled over all cases of a variant, path and overlay)', '', '| variant | path | overlay | pairs | wins product | wins variant | only product | only variant | McNemar p |', '|---|---|---|---|---|---|---|---|---|');
      for (const x of summary.paired) L.push(`| ${x.variant} | ${x.path} | ${x.behaviour} | ${x.pairs} | ${x.win_product} | ${x.win_variant} | ${x.only_product} | ${x.only_variant} | ${x.mcnemar_p.toFixed(3)} |`);
    }
    return L.join('\n');
  },
};

export const chainTask = {
  keys: [...SPEC_KEYS, ...SITUATION_KEYS, 'chain', 'rest', 'sequence', 'drink_below'],
  run(cs, { c, seed, profile }) {
    const adv = createAdventurer(c, specOf(cs), { seed, profile });
    // Balancing III: sequence = a dungeon walk of different situations (each its own foe keys over the case's), else the
    // case's one situation `chain` times
    const sit = situationOf(cs), sits = cs.sequence ? cs.sequence.map((x) => situationOf({ ...cs, ...x })) : null, n = sits ? sits.length : cs.chain ?? 3;
    const r = chain(adv, sits || Array.from({ length: n }, () => sit), { rest: cs.rest || 'profile', drinkBelow: cs.drink_below || 0, trace: 'none' });
    const t = adv.journal.totals();
    return {
      cls: cs.cls, level: cs.level, level_end: adv.pc.level, foe: cs.sequence ? cs.sequence.map(x=>foeLabel({...cs,...x})).join(' → ') : foeLabel(cs), gap: cs.gap ?? null, chain: n, rest: cs.rest || 'profile', path: 'play', behaviour: sit.behaviour || 'product',
      outcome: r.outcome, fights_won: r.fights.filter((f) => f.outcome === 'win').length, fights: r.fights.map((f) => ({ outcome: f.outcome, hp_before: f.before.hp, hp_after: f.after.hp, potions: f.items_used, rounds: f.rounds })),
      rests: r.rests, drinks_between: r.drinks.reduce((s, x) => s + x.n, 0), rest_hours: r.rests.reduce((s, x) => s + x.hours, 0), minutes: r.minutes, minutes_by_cause: t.minutes, xp: t.xp, end: r.end,
    };
  },
  summarize(rows) {
    const all = cellsOf(rows.filter((r) => r.status === 'ok')), setup = setupOf(all, ['profile', 'cls', 'level', 'foe', 'npc', 'foes', 'count', 'gap', 'rest', 'chain']);
    const label = (x) => { const r = x.rows[0]; return [r.variant, r.profile, r.cls, `L${r.level}`, r.foe, `gap${r.gap}`, r.rest, `×${r.chain}`, setup(x)].filter(Boolean).join(' · '); };
    return { rows: rows.length, errors: rows.filter((r) => r.status !== 'ok').length, cells: all.map((x) => [label(x), x.rows]).map(([k, rr]) => ({ cell: k, n: rr.length, complete: wilson(rr.filter((r) => r.outcome === 'complete').length, rr.length), death: wilson(rr.filter((r) => r.outcome === 'death').length, rr.length),
      fights_won: band(rr.map((r) => r.fights_won)), rest_hours: band(rr.map((r) => r.rest_hours)), minutes: band(rr.map((r) => r.minutes)) })) };
  },
};

export const crosscheckTask = {
  keys: ['category', 'case'],
  /** cs: {category, case: id|'*'}; one paired run per case at this seed. */
  run(cs, { c, seed, profile }) {
    const list = CATEGORIES[cs.category];
    if (!list) throw Error(`unknown category ${cs.category} (${Object.keys(CATEGORIES).join(', ')})`);
    const runs = list.filter((x) => !cs.case || cs.case === '*' || x.id === cs.case).map((x) => pairRun(c, x, seed, profile.name));
    return { category: cs.category, runs: runs.length, agree: runs.filter((r) => r.agree).length, differences: runs.filter((r) => !r.agree).map(({ case: id, diff, first }) => ({ case: id, diff, first })) };
  },
  summarize(rows) {
    const by = {}, all = cellsOf(rows.filter((x) => x.status === 'ok')), setup = setupOf(all, ['profile', 'category']);
    for (const x of all) { const r0 = x.rows[0], k = [r0.variant, r0.profile, r0.category, setup(x)].filter(Boolean).join(' · '); const b = (by[k] ||= { runs: 0, agree: 0, differences: [] }); for (const r of x.rows) { b.runs += r.runs; b.agree += r.agree; b.differences.push(...r.differences); } }
    return { rows: rows.length, categories: Object.entries(by).map(([k, b]) => ({ cell: k, pass: b.runs === b.agree, ...b, differences: b.differences.slice(0, 5) })),
      loot: 'loot is booked on the play path only (lootEvents in persistCombat): named deviation, core loot is never reported' };
  },
  report(summary) {
    return ['# tactics.crosscheck', '', '| variant · profile · category | runs | agree | pass |', '|---|---|---|---|', ...summary.categories.map((x) => `| ${md(x.cell)} | ${x.runs} | ${x.agree} | ${x.pass ? 'yes' : '**no**'} |`), '', `Loot: ${summary.loot}`].join('\n');
  },
};
