// Runner tasks of the progression module (Etappe 5):
//   progression.build  build comparison at the same budget: the same level gives every build the same free points
//                      (spent by the build's weights through assignStat), the same gear set or a gear set of the same
//                      gold (gearGold: the engine's priceOf, effects included); from level 15 his class evolution in the
//                      build's direction (the engine's offer and acceptClass). One fight per case on the shared gateway,
//                      paired over builds and gear (pair_ignore) and compared with the reference by McNemar.
//   progression.ward   the class research's first result (Klassen-Fachplan §1): Ward first against the legal direct
//                      attack, same start and seed, foes acting before his first choice (ward.mjs).
// Case keys (build): cls, level, kit, potions, profile, build (BUILDS name or {name, stats, direction}), gear ({label,
// weapon, armor, offhand, <slot>Base, <slot>Rank, <slot>Effect, rank ('auto': his level's rank)} or 'starter'), and the situation keys of tactics.fight
// (foe/npc, count, gap, type, band, opening, foes). Config: reference = {build, gear} (labels) for the paired comparison.
// Case keys (ward): cls (mage), level, kit (single), stats, potions, profile, count (wolves), foe, gap, band, first
// ('ward'|'attack'), then ('profile'|'attack'), ward, attack. Pair over first (pair_ignore ["first"]).
import { createAdventurer } from '../core/adventurer.mjs';
import { gearGold } from '../core/character.mjs';
import { cellsOf, keyOf, pairsOf, setupOf, md } from '../core/cells.mjs';
import { band, wilson, fmtShare, mcnemar } from '../core/stats.mjs';
import { fight } from '../tactics/fight.mjs';
import { situationOf, SITUATION_KEYS } from '../tactics/situation.mjs';
import { deriveCharacter, rankOf } from '../../../src/derived.js';
import { buildOf } from './develop.mjs';
import { wardProbe } from './ward.mjs';

const nameOfBuild = (b) => (typeof b === 'string' ? b : b?.name || 'custom');
const gearLabel = (g) => (!g || g === 'starter' ? 'starter' : typeof g === 'string' ? g : g.label || 'gear');
const sum = (o) => Object.values(o || {}).reduce((a, b) => a + (Number(b) || 0), 0);

export const buildTask = {
  keys: ['cls', 'level', 'kit', 'gear', 'potions', 'companions', 'build', 'path', ...SITUATION_KEYS],
  async run(cs, { c, seed, profile }) {
    const B = buildOf(cs.build || 'balanced'), level = cs.level ?? 5;
    const evolution = level >= 15 ? { direction: B.direction } : null;
    // gear rank 'auto': the rank of his level (F below 15, E from 15), so one gear set serves both levels of a grid
    const gear = cs.gear && typeof cs.gear === 'object' && cs.gear.rank === 'auto' ? { ...cs.gear, rank: rankOf(level, c) } : cs.gear || 'starter';
    const adv = createAdventurer(c, { cls: cs.cls, level, kit: cs.kit || 'single', stats: B.stats, gear, potions: cs.potions ?? null,
      companions: cs.companions || [], ...(evolution ? { evolution } : {}) }, { seed, profile });
    const sh = adv.pc, d = deriveCharacter(sh, c), gold = gearGold(c, sh);
    const r = fight(adv, situationOf({ ...cs, level }), { path: cs.path || 'play' });
    return {
      cls: cs.cls, level, rank: rankOf(level, c), build: nameOfBuild(cs.build || 'balanced'), direction: evolution ? B.direction : null,
      evolution: sh.evolution ? sh.evolution.name : null, stats: { ...sh.stats }, points: sum(sh.stats), free_left: sh.free_points || 0,
      gear: gearLabel(cs.gear), gear_gold: gold.total, gear_by: gold, effects: Object.values(sh.equipment || {}).flatMap((p) => p?.profile?.effects?.map((e) => e.id) || []),
      max_hp: d.maxHp, max_mp: d.maxMp, max_sta: d.maxSta, atk: d.atk, matk: d.matk,
      foe: cs.foes ? cs.foes.map((f) => `${f.count || 1}×${f.anchor || f.npc}`).join('+') : `${cs.count ?? 1}×${cs.npc || cs.foe || 'wolf'}`, gap: cs.gap ?? 0, opening: cs.opening || 'pc',
      outcome: r.outcome, rounds: r.rounds, hp_share: Math.round((r.after.hp / r.max.hp) * 1000) / 1000, potions: r.items_used, xp_pc: r.xp.pc || 0,
      decisions: r.decisions, rejections: r.rejections, status_detail: r.status_detail,
    };
  },
  summarize(rows, { config } = {}) {
    // cells: one per case and variant; a situation: the case without build and gear (ASL-01)
    const ok = rows.filter((r) => r.status === 'ok'), AXIS = ['build', 'gear'];
    const sits = cellsOf(ok, { pool: AXIS }), sitSetup = setupOf(sits, ['profile', 'cls', 'level', 'foe', 'npc', 'foes', 'count', 'gap', 'opening']);
    const sitName = new Map(sits.map((s) => { const r = s.rows[0]; return [s.key, [r.variant, r.profile, r.cls, r.level, r.foe, r.gap, r.opening, sitSetup(s)].filter((v) => v !== '').join('|')]; }));
    const situ = (r) => sitName.get(keyOf(r, AXIS));
    const ref = config?.reference || {};
    const cells = cellsOf(ok).map(({ rows: rr }) => {
      const r0 = rr[0], x = { situation: situ(r0), variant: r0.variant, profile: r0.profile, cls: r0.cls, level: r0.level, foe: r0.foe, gap: r0.gap, opening: r0.opening, build: r0.build, gear: r0.gear };
      const n = rr.length, cnt = (o) => rr.filter((r) => r.outcome === o).length;
      const golds = [...new Set(rr.map((r) => r.gear_gold))], points = [...new Set(rr.map((r) => r.points))];
      return { ...x, n, win: wilson(cnt('win'), n), death: wilson(cnt('death'), n), fled: wilson(cnt('fled'), n), rounds: band(rr.map((r) => r.rounds)), hp_share: band(rr.map((r) => r.hp_share)),
        potions: Math.round((rr.reduce((s, r) => s + r.potions, 0) / n) * 100) / 100, gear_gold: golds.length === 1 ? golds[0] : golds, points: points.length === 1 ? points[0] : points,
        evolution: rr[0].evolution, stats: rr[0].stats, max_hp: rr[0].max_hp, atk: rr[0].atk, matk: rr[0].matk, effects: rr[0].effects };
    });
    // paired against the reference (same situation, same case pair and repetition = same seed)
    const isRef = (r) => r.build === (ref.build || 'balanced') && r.gear === (ref.gear || 'starter');
    const P = pairsOf(ok, { axis: AXIS, isRef });
    const pairs = {};
    for (const [p, r] of P.pairs) {
      const x = (pairs[`${situ(r)}|${r.build}|${r.gear}`] ||= { situation: situ(r), build: r.build, gear: r.gear, pairs: 0, win_ref: 0, win: 0, only_ref: 0, only_this: 0, hp_better: 0, hp_worse: 0 });
      const a = p.outcome === 'win', b = r.outcome === 'win';
      x.pairs++; x.win_ref += a; x.win += b; if (a && !b) x.only_ref++; if (b && !a) x.only_this++;
      if (r.hp_share > p.hp_share) x.hp_better++; else if (r.hp_share < p.hp_share) x.hp_worse++;
    }
    // equal budget: within a situation, every build spends the same points; gear golds are listed per set
    const budget = {};
    for (const c of cells) {
      const b = (budget[c.situation] ||= { points: new Set(), gear_gold: {} });
      for (const p of [].concat(c.points)) b.points.add(p);
      b.gear_gold[c.gear] = c.gear_gold;
    }
    return {
      reference: { build: ref.build || 'balanced', gear: ref.gear || 'starter' }, cells, unpaired: { missing: P.missing, ambiguous: P.ambiguous, seed_mismatch: P.seed_mismatch },
      paired: Object.values(pairs).map((x) => ({ ...x, mcnemar_p: mcnemar(x.only_ref, x.only_this).p })),
      budget: Object.fromEntries(Object.entries(budget).map(([k, v]) => [k, { points: [...v.points], same_points: v.points.size === 1, gear_gold: v.gear_gold }])),
      errors: rows.filter((r) => r.status !== 'ok').length,
    };
  },
  report(summary) {
    const L = ['# progression.build', '', `Reference: build ${summary.reference.build}, gear ${summary.reference.gear}. ${summary.errors} errors.`, '',
      '| situation | build | gear | gold | points | evolution | max HP | ATK/MATK | n | win | death | fled | HP left (median) |', '|---|---|---|---|---|---|---|---|---|---|---|---|---|'];
    for (const x of summary.cells) L.push(`| ${md(x.situation)} | ${x.build} | ${x.gear} | ${x.gear_gold} | ${x.points} | ${x.evolution || '–'} | ${x.max_hp} | ${x.atk}/${x.matk} | ${x.n} | ${fmtShare(x.win)} | ${fmtShare(x.death)} | ${fmtShare(x.fled)} | ${x.hp_share.median} |`);
    L.push('', `## Paired with the reference (same variant, case and seed; ${summary.unpaired.missing} rows without a reference, ${summary.unpaired.ambiguous} with an ambiguous one, ${summary.unpaired.seed_mismatch} on another seed, left out)`, '',
      ...(summary.unpaired.seed_mismatch ? ['**Configuration error:** rows meet their reference on another seed: put build and gear into pair_ignore.', ''] : []), '| situation | build | gear | pairs | wins ref | wins | only ref | only this | HP better/worse | McNemar p |', '|---|---|---|---|---|---|---|---|---|---|');
    for (const x of summary.paired) L.push(`| ${md(x.situation)} | ${x.build} | ${x.gear} | ${x.pairs} | ${x.win_ref} | ${x.win} | ${x.only_ref} | ${x.only_this} | ${x.hp_better}/${x.hp_worse} | ${x.mcnemar_p.toFixed(3)} |`);
    L.push('', '## Budget', '', '| situation | same points | points | gear gold by set |', '|---|---|---|---|');
    for (const [k, v] of Object.entries(summary.budget)) L.push(`| ${md(k)} | ${v.same_points ? 'yes' : '**no**'} | ${v.points.join(', ')} | ${Object.entries(v.gear_gold).map(([g, x]) => `${g} ${x}`).join(' · ')} |`);
    return L.join('\n');
  },
};

export const wardTask = {
  keys: ['cls', 'level', 'kit', 'stats', 'potions', 'foe', 'gap', 'count', 'band', 'opening', 'first', 'then', 'ward', 'attack'],
  async run(cs, { c, seed, profile }) {
    const level = cs.level ?? 4;
    const adv = createAdventurer(c, { cls: cs.cls || 'mage', level, kit: cs.kit || 'single', stats: cs.stats || { INT: 1, WIL: 1, AGI: 1 }, potions: cs.potions ?? null }, { seed, profile });
    const situation = { foes: [{ anchor: cs.foe || 'wolf', level: Math.max(1, level + (cs.gap ?? 0)), count: cs.count ?? 3 }], band: cs.band || 'ENGAGED', opening: cs.opening || 'foe' };
    const r = wardProbe(adv, situation, { first: cs.first || 'ward', then: cs.then || 'profile', ...(cs.ward ? { ward: cs.ward } : {}), ...(cs.attack ? { attack: cs.attack } : {}) });
    return { cls: cs.cls || 'mage', level, count: cs.count ?? 3, foe: cs.foe || 'wolf', band: situation.band, ...r, status_detail: 'state' };
  },
  summarize(rows) {
    // a situation: the case without the compared first act; pairs: same variant, case and repetition (ASL-01)
    const ok = rows.filter((r) => r.status === 'ok'), sits = cellsOf(ok, { pool: ['first'] }), setup = setupOf(sits, ['profile', 'cls', 'level', 'count', 'foe', 'band', 'then']);
    const out = [];
    for (const s of sits) {
      const rr = s.rows, r0 = rr[0], k = [r0.variant, r0.profile, r0.cls, r0.level, `${r0.count}×${r0.foe}`, r0.band, r0.then, setup(s)].filter((v) => v !== '').join('|');
      const P = pairsOf(rr, { axis: ['first'], isRef: (r) => r.first === 'attack' });
      const W = rr.filter((r) => r.first === 'ward'), A = new Map(P.pairs.map(([a, w]) => [`${w.pair}|${w.rep}`, a]));
      // the first measurement ends at his next own decision or at the fight's earlier end (the wolf probe's rule)
      const val = (r, f) => (f === 'hp_next_decision' ? r.hp_next_decision ?? r.hp_end : r[f]);
      const cmp = (f) => { const o = { more: 0, same: 0, less: 0 }; for (const w of W) { const a = A.get(`${w.pair}|${w.rep}`); if (!a || val(w, f) == null || val(a, f) == null) continue; o[val(w, f) > val(a, f) ? 'more' : val(w, f) < val(a, f) ? 'less' : 'same']++; } return o; };
      const share = (xs, f) => xs.filter(f).length;
      const sideOf = (xs) => ({ n: xs.length, visible_first: share(xs, (r) => r.visible_first), visible_in_fight: share(xs, (r) => r.visible_in_fight), affordable: share(xs, (r) => r.affordable),
        chosen: share(xs, (r) => r.chosen), refused: share(xs, (r) => (r.refused || []).length), fallback: share(xs, (r) => r.fallback), ward_executed: share(xs, (r) => r.ward_executed),
        absorbed: xs.reduce((n, r) => n + (r.absorbed || 0), 0), hp_end: xs.reduce((n, r) => n + (r.hp_end || 0), 0), win: share(xs, (r) => r.outcome === 'win'), death: share(xs, (r) => r.outcome === 'death'),
        fled: share(xs, (r) => r.outcome === 'fled'), foe_strikes_before_first: band(xs.map((r) => r.foe_strikes_before_first)), mp_end: band(xs.map((r) => r.mp_end)) });
      out.push({ situation: k, pairs: W.filter((w) => A.has(`${w.pair}|${w.rep}`)).length, ward: sideOf(W), attack: sideOf([...A.values()]),
        hp_next_decision: cmp('hp_next_decision'), hp_end: cmp('hp_end') });
    }
    return { cells: out, errors: rows.filter((r) => r.status !== 'ok').length };
  },
  report(summary) {
    const L = ['# progression.ward', '', `${summary.errors} errors. Pairs: Ward first against attack first, same seed. "more/same/less": pairs in which he keeps more / as many / fewer HP with Ward first; the first measurement ends at his next own decision or the fight's earlier end.`, '',
      '| situation | pairs | next own decision | fight end | absorbed (sum) | HP end ward / attack (sum) | wins W/A | deaths W/A | fled W/A |', '|---|---|---|---|---|---|---|---|---|'];
    const f = (o) => `${o.more} / ${o.same} / ${o.less}`;
    for (const x of summary.cells) L.push(`| ${md(x.situation)} | ${x.pairs} | ${f(x.hp_next_decision)} | ${f(x.hp_end)} | ${x.ward.absorbed} | ${x.ward.hp_end} / ${x.attack.hp_end} | ${x.ward.win}/${x.attack.win} | ${x.ward.death}/${x.attack.death} | ${x.ward.fled}/${x.attack.fled} |`);
    L.push('', '## The first choice, reported apart (Ward side)', '', '| situation | visible before the fight | visible in the fight | affordable | chosen | refused | fallback | Ward executed | foe strikes before his first act (median) |', '|---|---|---|---|---|---|---|---|---|');
    for (const x of summary.cells) { const w = x.ward; L.push(`| ${md(x.situation)} | ${w.visible_first}/${w.n} | ${w.visible_in_fight}/${w.n} | ${w.affordable}/${w.n} | ${w.chosen}/${w.n} | ${w.refused} | ${w.fallback} | ${w.ward_executed}/${w.n} | ${w.foe_strikes_before_first.median} |`); }
    return L.join('\n');
  },
};
