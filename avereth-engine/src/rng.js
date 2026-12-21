// Counter-based deterministic RNG. Every random value is f(seed, n) with a monotonically increasing counter n
// stored in the campaign state, so a campaign replays identically from its event log and every roll is auditable
// (Core #9: exactly one roll per required step, never rerolled). The reducer never rolls; only decision code does,
// and the resulting values are written into the events.
import { hash32 } from './util.js';

function mix32(x) {
    // murmur3 fmix32
    x ^= x >>> 16;
    x = Math.imul(x, 0x85ebca6b) >>> 0;
    x ^= x >>> 13;
    x = Math.imul(x, 0xc2b2ae35) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
}

export function uniform(seed, n) {
    const h = mix32((seed ^ Math.imul(n + 1, 0x9e3779b9)) >>> 0);
    return mix32(h ^ 0x68e31da4) / 4294967296; // [0, 1)
}

/**
 * .281 Etappe 12 (G-K4 with the anchor core G-M0; TECH-18, ENT-284, ENT-295; Fachplan I Probe P1): the one mixed reading
 * of a NEW deterministic content draw. hash32 (FNV-1a) read by its low bits (`% n`) couples fields of the same key and
 * correlates keys that differ only at their end (P1: three catalogue fields fully coupled; P1b: a count [1, 2] alternates
 * with every cycle); mixed through fmix32 the reading is uniform and the fields independent
 * (tests/v4/r281_anchor_core.test.js). Every existing draw keeps its own reading (replay and fingerprints stay as they
 * are): neither hash32 nor the Dice change. A value in [0, 1) of the key (a string: seed, ids, field).
 */
export function mixedUnit(key) {
    return mix32(parseInt(hash32(String(key)), 16) >>> 0) / 4294967296;
}
/** One of n (0..n-1) by the mixed reading of the key. */
export function mixedIndex(key, n) {
    if (!(Number.isInteger(n) && n > 0)) throw new Error(`mixedIndex needs a whole count, not ${n}`);
    return Math.min(n - 1, Math.floor(mixedUnit(key) * n));
}
/** One index by whole weights (an entry of weight 2 twice as likely as one of 1), by the mixed reading of the key. */
export function mixedWeighted(key, weights) {
    const total = weights.reduce((a, w) => a + (Number.isInteger(w) && w > 0 ? w : 0), 0);
    if (!total) throw new Error('mixedWeighted needs a positive whole weight');
    let r = mixedIndex(key, total);
    for (let i = 0; i < weights.length; i++) {
        const w = Number.isInteger(weights[i]) && weights[i] > 0 ? weights[i] : 0;
        if (r < w) return i;
        r -= w;
    }
    return weights.length - 1;
}

export function newSeed() {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        return crypto.getRandomValues(new Uint32Array(1))[0];
    }
    return Math.floor(Math.random() * 4294967296) >>> 0;
}

/**
 * A mutable cursor over (seed, n). Decision code creates one from state.rng, draws values and hands the final
 * counter back through the events it emits (see state.js: every event with `rng_to` advances state.rng.n).
 */
export class Dice {
    constructor(seed, n = 0) {
        this.seed = seed >>> 0;
        this.n = n;
        this.log = [];
    }

    static from(state) {
        return new Dice(state.rng.seed, state.rng.n);
    }

    next() {
        const u = uniform(this.seed, this.n);
        this.n += 1;
        return u;
    }

    /** Read the next d100 without spending it. A conditional approach can still be interrupted. */
    peekD100() {
        return Math.floor(uniform(this.seed, this.n) * 100) + 1;
    }

    /** d100: integer 1..100. */
    d100(label = 'd100') {
        const value = this.peekD100();
        this.n += 1;
        this.log.push({ kind: 'd100', label, value, n: this.n - 1 });
        return value;
    }

    /** Damage variance 0.90..1.10 inclusive in 0.01 steps (Core #11). */
    variance(label = 'variance') {
        const value = (90 + Math.floor(this.next() * 21)) / 100;
        this.log.push({ kind: 'variance', label, value, n: this.n - 1 });
        return value;
    }

    /** Integer in [lo, hi] inclusive (e.g. Level inside an allowed band). */
    int(lo, hi, label = 'int') {
        const value = lo + Math.floor(this.next() * (hi - lo + 1));
        this.log.push({ kind: 'int', label, value, lo, hi, n: this.n - 1 });
        return value;
    }

    /** Unbiased tie-break between equals (Core #24). */
    pick(list, label = 'pick') {
        const i = Math.floor(this.next() * list.length);
        this.log.push({ kind: 'pick', label, value: list[i], n: this.n - 1 });
        return list[i];
    }

    drain() {
        const out = this.log;
        this.log = [];
        return out;
    }
}
