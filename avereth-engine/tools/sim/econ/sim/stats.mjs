export function q(vals, p) {
    const v = vals.filter((x) => x != null && Number.isFinite(x)).sort((a, b) => a - b);
    if (!v.length) return null;
    const k = (v.length - 1) * p, f = Math.floor(k), c = Math.min(f + 1, v.length - 1);
    return v[f] + (v[c] - v[f]) * (k - f);
}
export const band = (vals) => ({ n: vals.filter((x) => x != null).length, p25: q(vals, 0.25), median: q(vals, 0.5), p75: q(vals, 0.75) });
const r = (x) => (x == null ? '–' : Math.abs(x) >= 100 ? Math.round(x) : +x.toFixed(x < 10 ? 2 : 1));
export const fmt = (b) => (b && b.n ? `${r(b.median)} (${r(b.p25)}–${r(b.p75)})` : '–');
/** Value of key at the last timeline point with input <= n. */
export function at(tl, n, key) { let v = null; for (const p of tl) { if (p.input <= n) v = p[key]; else break; } return v; }
export const mean = (a) => { const v = a.filter((x) => x != null); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };
