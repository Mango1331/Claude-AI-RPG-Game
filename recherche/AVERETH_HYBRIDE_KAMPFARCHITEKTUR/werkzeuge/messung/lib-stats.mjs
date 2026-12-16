export const quant = (a, q) => {
    const s = a.filter(Number.isFinite).sort((x, y) => x - y);
    if (!s.length) return null;
    const i = (s.length - 1) * q, lo = Math.floor(i), hi = Math.ceil(i);
    return Math.round(s[lo] + (s[hi] - s[lo]) * (i - lo));
};
export const sum = (a) => a.filter(Number.isFinite).reduce((x, y) => x + y, 0);
export const stats = (a) => {
    const v = a.filter(Number.isFinite);
    return { n: v.length, sum: Math.round(sum(v) * 1e6) / 1e6, median: quant(v, 0.5), p90: quant(v, 0.9), max: v.length ? Math.max(...v) : null };
};
