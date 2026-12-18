// Effect pricing study (not a decision). Prices an equipment effect by what it does, using one currency: level
// equivalents (power.mjs). The equal-value premium of an effect on a base = its level equivalent × the gold the
// product's own quality ladder charges per level equivalent on that base and rank. On top, three adjustments the user
// asked to weigh together: situational use (already inside the proxy via condition shares), rarity (where it can be
// had), purchasing power (premium as a share of the income of the rank). Output is a table and a candidate formula;
// the product's prices.json factors.effects stays empty until the user decides (ENT-516 is still in force).
import { QUALITIES } from './product.mjs';

export const RARITY = { everywhere: 1.0, regional: 1.1, travelling: 1.2, commission: 1.0, auction: null, dungeon: null };

export function makeEffectPricing(P, W) {
    const CLASSES = ['warrior', 'mage', 'rogue'];
    const slotOf = (base) => ({ martial_weapon: 'weapon', arcane_focus: 'weapon', heavy_armor: 'armor', light_armor: 'armor', shield: 'offhand' })[base];
    const users = (base) => CLASSES.filter((c) => (c === 'mage' ? ['arcane_focus', 'light_armor'] : c === 'warrior' ? ['martial_weapon', 'heavy_armor', 'shield'] : ['martial_weapon', 'light_armor']).includes(base));
    const refLevel = { F: 8, E: 22 };

    /** Starter gear with one slot replaced. */
    function setWith(cls, slot, profile) {
        const st = P.starter(cls);
        const g = { weapon: st[0], armor: st[1], offhand: null };
        g[slot] = profile;
        return W.totals(Object.values(g));
    }
    /** Gold per level equivalent along the product's quality ladder for base and rank (median of the steps). */
    function goldPerLE(cls, base, rank) {
        const L = refLevel[rank];
        const slot = slotOf(base);
        const pts = QUALITIES.slice(1).map((q) => {
            const p = P.gearProfile(base, q, rank);
            return { q, price: P.gearPrice(base, q, rank), le: W.levelEquivalent(cls, L, W.totals(P.starter(cls)), setWith(cls, slot, p)) };
        });
        const steps = [];
        for (let i = 1; i < pts.length; i++) {
            const dP = pts[i].price - pts[i - 1].price, dL = pts[i].le - pts[i - 1].le;
            if (dL > 0.01) steps.push(dP / dL);
        }
        steps.sort((a, b) => a - b);
        return { perLE: steps[Math.floor(steps.length / 2)] ?? null, ladder: pts };
    }
    /** The level equivalent of an effect on a piece of base/quality/rank for a class. */
    function effectLE(eff, cls, base, quality, rank) {
        const L = refLevel[rank];
        const slot = slotOf(base);
        const p = P.gearProfile(base, quality, rank);
        const g = setWith(cls, slot, p);
        return W.levelEquivalent(cls, L, g, g, {}, W.mergeFx([W.effectTerms(eff, cls)]));
    }
    /** One table row per effect × usable base × rank, the class that gains most. */
    function table({ quality = 'superior', incomePerRank = { F: 450, E: 1700 } } = {}) {
        const rows = [];
        for (const eff of P.effects) for (const base of eff.bases) for (const rank of P.effectRanks) {
            let best = null;
            for (const cls of users(base)) {
                const le = effectLE(eff, cls, base, quality, rank);
                const gp = goldPerLE(cls, base, rank).perLE;
                if (!best || le > best.le) best = { cls, le, gp };
            }
            if (!best) continue;
            const basePrice = P.gearPrice(base, quality, rank);
            const premium = best.gp ? best.le * best.gp : null;
            rows.push({
                effect: eff.id, name: eff.name, base, rank, quality, cls: best.cls, condition: eff.condition?.kind || null,
                le: +best.le.toFixed(3), gold_per_le: best.gp ? Math.round(best.gp) : null, base_price: basePrice,
                equal_value_premium: premium != null ? Math.round(premium) : null,
                equal_value_factor: premium != null ? +(premium / basePrice).toFixed(3) : null,
                premium_share_of_rank_income: premium != null ? +(premium / incomePerRank[rank]).toFixed(3) : null,
            });
        }
        return rows;
    }
    /** A per-effect factor for prices.json factors.effects (the product's existing hook is one factor per effect id):
     * the median equal-value factor over its bases and ranks, times rarity, capped. */
    function factors(rows, { rarity = 1, cap = 0.5, floor = 0 } = {}) {
        const by = {};
        for (const r of rows) if (r.equal_value_factor != null) (by[r.effect] ||= []).push(r.equal_value_factor);
        return Object.fromEntries(Object.entries(by).map(([k, v]) => { v.sort((a, b) => a - b); return [k, +Math.max(floor, Math.min(cap, v[Math.floor(v.length / 2)] * rarity)).toFixed(3)]; }));
    }
    return { table, factors, effectLE, goldPerLE, users, slotOf };
}
