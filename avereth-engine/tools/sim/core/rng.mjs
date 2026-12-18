// Seeds and lab-side randomness. The ENGINE rolls its own dice (src/rng.js Dice, counter based) from the seed a case
// gives it; this module only derives those seeds and draws the lab's own choices (which offer, which population).
//
// Pairing (D9): the seed of a case comes from its key WITHOUT the variant, so every variant of a comparison sees the
// same dice. The lab's own draws use separate named streams, so one module's draws never shift another's.

/** FNV-1a over the joined parts: a stable uint32 from any keys (place, week, case, repetition). */
export function seedOf(...parts) {
  let h = 2166136261;
  for (const ch of parts.join('|')) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/** The engine seed of a case repetition: same for all variants of one pair. */
export const caseSeed = (pairKey, rep = 0, base = 0) => seedOf('case', pairKey, rep, base);

/** mulberry32 with the helpers the labs use (as economy-lab sim/rng.mjs; that module re-exports this one). */
export function rng(seed = 1) {
  let a = (seed >>> 0) || 1;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = {
    next,
    uniform: (lo, hi) => lo + (hi - lo) * next(),
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    chance: (p) => next() < p,
    /** A band [lo, mode, hi] (or a number) drawn as a triangular distribution. */
    band: (b) => {
      if (typeof b === 'number') return b;
      const [lo, mo, hi] = b;
      if (hi === lo) return lo;
      const u = next(), c = (mo - lo) / (hi - lo);
      return u < c ? lo + Math.sqrt(u * (hi - lo) * (mo - lo)) : hi - Math.sqrt((1 - u) * (hi - lo) * (hi - mo));
    },
    weighted: (obj) => {
      const ent = Object.entries(obj).filter(([, w]) => w > 0);
      const tot = ent.reduce((s, [, w]) => s + w, 0);
      let u = next() * tot;
      for (const [k, w] of ent) { if ((u -= w) < 0) return k; }
      return ent.at(-1)[0];
    },
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    poisson: (mean) => { const L = Math.exp(-mean); let k = 0, p = 1; do { k++; p *= next(); } while (p > L); return k - 1; },
  };
  return r;
}

/** Named, independent streams of one case: streams(seed).get('board') always gives the same sequence. */
export function streams(seed) {
  const m = new Map();
  return { get: (name) => { if (!m.has(name)) m.set(name, rng(seedOf(seed, name))); return m.get(name); } };
}
