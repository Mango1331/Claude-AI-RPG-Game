// Statistics of the shared runner (Tactical §2.4, D9): Wilson intervals for shares, quantile bands for amounts,
// McNemar for paired win/death comparisons. Small and dependency-free.

export function quantile(vals, p) {
  const v = vals.filter((x) => x != null && Number.isFinite(x)).sort((a, b) => a - b);
  if (!v.length) return null;
  const k = (v.length - 1) * p, f = Math.floor(k), c = Math.min(f + 1, v.length - 1);
  return v[f] + (v[c] - v[f]) * (k - f);
}
/** Median with quartiles (and the 10/90 % points). */
export function band(vals) {
  const v = vals.filter((x) => x != null && Number.isFinite(x));
  return { n: v.length, p10: quantile(v, 0.1), p25: quantile(v, 0.25), median: quantile(v, 0.5), p75: quantile(v, 0.75), p90: quantile(v, 0.9), mean: v.length ? v.reduce((a, b) => a + b, 0) / v.length : null };
}
/** Wilson score interval of k successes in n (95 % by default). */
export function wilson(k, n, z = 1.96) {
  if (!n) return { k, n, p: null, lo: null, hi: null };
  const p = k / n, d = 1 + (z * z) / n, c = p + (z * z) / (2 * n), r = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  return { k, n, p, lo: Math.max(0, (c - r) / d), hi: Math.min(1, (c + r) / d) };
}
/**
 * McNemar on paired binary outcomes: b = pairs where only A has the event, c = only B. Exact two-sided binomial p.
 */
/** Exact two-sided McNemar test on the discordant pairs b and c (binomial, p = 1/2). The binomial terms are summed in
 * log space, so large counts stay finite (ASL-06: 550/550 gave NaN). */
export function mcnemar(b, c) {
  const n = b + c;
  if (!n) return { b, c, n, p: 1 };
  const k = Math.min(b, c);
  let lp = -n * Math.LN2, tail = 0; // log P(X = 0)
  for (let i = 0; i <= k; i++) { tail += Math.exp(lp); lp += Math.log((n - i) / (i + 1)); }
  return { b, c, n, p: Math.min(1, 2 * tail) };
}
/** Two Wilson intervals are separated (the stopping rule of the denser grid). */
export const separated = (a, b) => a.lo != null && b.lo != null && (a.hi < b.lo || b.hi < a.lo);
export const fmtShare = (w) => (w.p == null ? '–' : `${(100 * w.p).toFixed(0)} % (${(100 * w.lo).toFixed(0)}–${(100 * w.hi).toFixed(0)})`);
export const fmtBand = (b, d = 1) => (b.n ? `${b.median.toFixed(d)} (${b.p25.toFixed(d)}–${b.p75.toFixed(d)})` : '–');
