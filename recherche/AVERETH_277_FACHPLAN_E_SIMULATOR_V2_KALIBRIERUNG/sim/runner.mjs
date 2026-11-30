// Fachplan E · Simulator V2 · shared runner: floors and variants, one cell of expeditions with paired slot draws,
// aggregation with spread and uncertainty (Wilson 95 % interval for rates; mean, SD and 10/50/90 % quantiles).
import fs from 'node:fs';

export const FLOORS_V2 = JSON.parse(fs.readFileSync(new URL('./floors_v2.json', import.meta.url)));
export const FLOORS_V1 = JSON.parse(fs.readFileSync(new URL('../../AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/sim/beispieletagen.json', import.meta.url)));

/** a floor of the proposed E2 structure: spans profile and a variant (see floors_v2.json "variants") */
export function buildFloor(set, key, spansKey, variant = null, { retinue = true } = {}) {
  const def = set.floors[key];
  let slots = def.slots.map((s) => ({ ...s, ...(retinue ? {} : { retinue: [] }) }));
  if (variant === 'ohne_gefolge') slots = slots.map((s) => ({ ...s, retinue: [] }));
  if (variant === 'fern_gefolge') slots = slots.map((s) => (s.role === 'boss' && key !== 'klamm' ? { ...s, retinue: [{ anchor: key === 'feste' ? 'goblin_shaman' : 'spirit', count: 1, band: 'LONG' }] } : s));
  if (variant === 'gross') slots = slots.map((s) => (s.role === 'minion' && !s.with ? { ...s, count: [2, 3] } : s));
  if (variant === 'sechs') { const i = slots.findIndex((s) => s.role !== 'minion'); slots = [...slots.slice(0, i), { ...slots[0], id: `${slots[0].id}_b` }, ...slots.slice(i)]; }
  if (variant === 'vier') { const i = slots.findIndex((s, k) => s.role === 'minion' && k > 0 && !s.with); if (i >= 0) slots = slots.filter((_, k) => k !== i); }
  if (variant === 'baer_boss' && key === 'klamm') slots = slots.map((s) => (s.role === 'guard' ? { ...s, role: 'minion', anchor: 'wolf', count: [1, 2] } : s.role === 'boss' ? { ...s, anchor: 'bear', retinue: [] } : s));
  if (variant === 'kette') slots = slots.map((s) => (s.role === 'guard' || s.role === 'boss' ? { ...s, noRestBefore: true } : s));
  return { key, spansKey, variant, spans: set.spans[spansKey], slots, qtype: 'standard' };
}

const wilson = (k, n) => {
  if (!n) return [null, null]; const z = 1.96; const p = k / n; const d = 1 + z * z / n;
  const c = (p + z * z / (2 * n)) / d; const h = (z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))) / d;
  return [Math.round(100 * Math.max(0, c - h)), Math.round(100 * Math.min(1, c + h))];
};
const stats = (xs) => {
  const v = xs.filter((x) => Number.isFinite(x)).sort((a, b) => a - b); if (!v.length) return null;
  const mean = v.reduce((a, b) => a + b, 0) / v.length; const sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / Math.max(1, v.length - 1));
  const q = (p) => v[Math.min(v.length - 1, Math.floor(p * (v.length - 1) + 0.5))];
  return { mean: +mean.toFixed(2), sd: +sd.toFixed(2), p10: q(0.1), p50: q(0.5), p90: q(0.9) };
};
export function aggregate(rows) {
  const n = rows.length; const k = (f) => rows.filter(f).length;
  const cleared = rows.filter((r) => r.cleared);
  const field = (f, rr = rows) => stats(rr.map(f));
  const contrib = rows.map((r) => (r.contrib.pc + r.contrib.allies ? r.contrib.pc / (r.contrib.pc + r.contrib.allies) : null)).filter((x) => x !== null);
  return {
    n, clear: Math.round(100 * k((r) => r.cleared) / n), clearCI: wilson(k((r) => r.cleared), n),
    death: Math.round(100 * k((r) => r.pcDead) / n), retreat: Math.round(100 * k((r) => r.retreat) / n), incomplete: Math.round(100 * k((r) => r.outcome === 'incomplete') / n), stoppedD: k((r) => r.outcome === 'stopped_D'),
    dCross: k((r) => !!r.dCross), dCrossFight: stats(rows.filter((r) => r.dCross).map((r) => r.dCross.fight)),
    dCrossAt: Object.entries(rows.filter((r) => r.dCross).reduce((o, r) => { o[r.dCross.section] = (o[r.dCross.section] || 0) + 1; return o; }, {})).sort((a, b) => b[1] - a[1]),
    eCross: k((r) => r.levelStart < 15 && r.perFight?.some((f) => f.level >= 15)), eCrossFight: stats(rows.filter((r) => r.levelStart < 15).map((r) => { const i = r.perFight?.findIndex((f) => f.level >= 15); return i >= 0 ? i + 1 : null; }).filter((x) => x !== null)),
    fights: field((r) => r.fights), rounds: field((r) => r.rounds), minutes: field((r) => r.minutes, cleared), rests: field((r) => r.rests), restH: field((r) => r.restH),
    interrupts: field((r) => r.interrupts), potionsFight: field((r) => r.potionsFight), potionsOut: field((r) => r.potionsOut), potionsLeft: field((r) => r.potionsLeft, cleared),
    endHp: field((r) => r.endHp, cleared), endRes: field((r) => r.endRes, cleared), xpCombat: field((r) => r.xpCombat, cleared), xpQuest: field((r) => r.xpQuest, cleared),
    levelEnd: field((r) => r.levelEnd, cleared), levelEndAll: field((r) => r.levelEnd), ppGained: field((r) => r.ppGained, cleared), promotions: field((r) => r.promotions, cleared),
    flat18: field((r) => r.flat18, cleared), flat18Promotions: field((r) => r.flat18Promotions, cleared), ppCompanions: field((r) => r.ppByCompanion, cleared), promotionsCompanions: field((r) => r.promotionsCompanions, cleared),
    companionDeaths: field((r) => r.companionDeaths), companionLevelGain: field((r) => r.companionLevelGain, cleared),
    companionCoupledGap: field((r) => (r.companions || []).reduce((a, x) => a + (x.coupled - x.end), 0), cleared),
    pcDamageShare: stats(contrib), killsPc: field((r) => r.kills.pc, cleared), killsAllies: field((r) => r.kills.allies, cleared),
    ambushes: field((r) => r.ambushes), stealthOk: field((r) => (r.stealthTried ? r.stealthOk / r.stealthTried : null)), openEngage: field((r) => r.openEngage),
    fallbacks: rows.reduce((a, r) => a + r.fallbacks, 0), firstStrike: rows.reduce((a, r) => a + r.firstStrike, 0), unfinished: rows.reduce((a, r) => a + r.unfinished, 0),
    deeds: field((r) => r.deeds, cleared), loot: field((r) => r.loot, cleared),
    failedAt: Object.entries(rows.filter((r) => !r.cleared).reduce((o, r) => { const f = r.perFight.at(-1); const key = f ? `${f.section}${f.interrupt ? '*' : ''}` : 'none'; o[key] = (o[key] || 0) + 1; return o; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 4),
  };
}

/** n expeditions of one configuration on one floor; slot draws keyed like V1 (`P|floor|spans|c{k}`) for pairing */
export function cell(L, cfg, floor, n, { keyPrefix = 'P', seed0 = 1, keep = false } = {}) {
  const rows = [];
  for (let k = 0; k < n; k++) {
    const plan = L.planFrom(floor, `${keyPrefix}|${floor.key}|${floor.spansKey}|c${k}`);
    try { rows.push(L.expedition(cfg, plan, floor, seed0 + k)); } catch (e) { rows.push({ error: String(e.message || e).slice(0, 300), cleared: false, pcDead: false, retreat: false, outcome: 'error', contrib: { pc: 0, allies: 0 }, kills: { pc: 0, allies: 0 }, perFight: [], fallbacks: 0, firstStrike: 0, unfinished: 0 }); }
  }
  const errors = rows.filter((r) => r.error);
  const agg = aggregate(rows.filter((r) => !r.error));
  return { ...agg, errors: errors.length, errorSample: errors[0]?.error || null, ...(keep ? { rows } : {}) };
}
