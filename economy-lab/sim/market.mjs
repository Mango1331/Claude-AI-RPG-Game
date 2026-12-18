// Assortment, rotation, travelling merchant, commission and auction as DATA-DRIVEN variants (data/market_variants.json).
// Prices are always the product's priceOf (with the variant's lab factors for effects/region); the market decides only
// what is offered where and when. Every draw is keyed (campaign, variant, place, period, lot): the same week shows the
// same stock to every class and rank, a reload changes nothing, nothing is rerolled for the player (ENT-148/161).
// Regional specialities are bound to PLACES (hubs per realm), not to a class home region (U7).
import { readFileSync } from 'node:fs';
import { rng, seedOf } from './rng.mjs';
import { RANKS, QUALITIES } from './product.mjs';

export function loadMarketSpec(file) {
    const spec = JSON.parse(readFileSync(file, 'utf8'));
    if (spec.schema !== 'avereth-econ-market-v1') throw new Error(`unknown market schema ${spec.schema}`);
    // resolve "extends"
    const resolve = (id, seen = new Set()) => {
        const v = spec.variants[id];
        if (!v) throw new Error(`unknown variant ${id}`);
        if (!v.extends) return { id, ...v };
        if (seen.has(id)) throw new Error('extends cycle');
        seen.add(id);
        const parent = resolve(v.extends, seen);
        return { ...parent, ...v, id, tiers: v.tiers || parent.tiers };
    };
    spec.resolve = resolve;
    return spec;
}

const SLOT = { martial_weapon: 'weapon', arcane_focus: 'weapon', heavy_armor: 'armor', light_armor: 'armor', shield: 'offhand' };
export const slotOfBase = (b) => SLOT[b];

export function makeMarket(P, spec, variantId, { effectFactors = {}, homeMaster = false } = {}) {
    const V = spec.resolve(variantId);
    const factors = V.effect_surcharge === 'model' ? { effects: effectFactors } : null;
    const effectsFor = (base, rank) => (P.effectRanks.includes(rank) ? P.effects.filter((e) => e.bases.includes(base)) : []);
    const ALL = ['martial_weapon', 'arcane_focus', 'heavy_armor', 'light_armor', 'shield'];
    const REALMS = Object.keys(spec.regions).filter((k) => !k.startsWith('_'));
    const placeRanks = (x) => x || ['F', 'E']; // the rank range of a PLACE's catalogue (lab: F/E; higher-rank places carry higher ranges)

    function price(base, quality, rank, effects, pf = 1) {
        const p = P.gearPrice(base, quality, rank, { effects, factors });
        return p == null ? null : Math.max(1, Math.round(p * pf));
    }
    function piece(r, { base, quality, rank, src, tier, effects = null, pf = 1, effectPool = null }) {
        let fx = effects;
        if (!fx) {
            fx = [];
            const pool = effectPool || effectsFor(base, rank);
            const ch = P.effectChance[quality] || 0;
            if (pool.length && V.effects_on_stock === 'product_chance' && r.chance(ch)) fx = [r.pick(pool).id];
        }
        const profile = P.gearProfile(base, quality, rank);
        if (!profile) return null;
        const pr = price(base, quality, rank, fx, pf);
        return pr == null ? null : { src, tier, base, slot: SLOT[base], quality, rank, effects: fx, price: pr, profile };
    }
    const period = (stock, day) => (stock === 'daily' ? `d${day}` : stock === 'weekly' ? `w${Math.floor((day - 1) / 7)}` : 'fixed');
    const rankAllowed = (rank, pcRank) => {
        const gate = V.rank_gate === 'pc' ? RANKS.indexOf(pcRank) : V.rank_gate === 'pc+1' ? RANKS.indexOf(pcRank) + 1 : 99;
        return RANKS.indexOf(rank) <= gate;
    };

    /** A commission quote (null when the variant has none). Material credit is applied by the caller from its stock. */
    function commissionQuote(base, quality, rank, effect, r) {
        const c = V.commission;
        if (!c) return null;
        if (QUALITIES.indexOf(quality) > QUALITIES.indexOf(c.max_quality)) return null;
        const fx = effect ? [effect] : [];
        const list = price(base, quality, rank, fx);
        if (list == null) return null;
        const premium = r.band(c.premium);
        return { src: 'commission', base, slot: SLOT[base], quality, rank, effects: fx, list, price: Math.round(list * (1 + premium)), deposit: c.deposit, days: Math.round(r.band(c.days) * 2) / 2, material_credit_max: c.material_credit_max, profile: P.gearProfile(base, quality, rank) };
    }

    /**
     * One campaign's view of the world market (WIRT-GPT-05). Stock is keyed by (campaign, variant, place, line, period)
     * and generated independently of the PC: same place and period -> same goods for every class and rank. The PC's
     * class picks what it can USE, the rank gate decides what it may BUY (an access rule, not a stock rule). A piece
     * bought stays bought for its period (single pieces: for good); nothing is rerolled for the player.
     */
    function campaign(id) {
        const home = REALMS[seedOf('home', id) % REALMS.length];
        const bought = new Set();
        const hubs = () => REALMS.map((realm) => ({ realm, place: `hub:${realm}`, days: realm === home ? (spec.world.hub_days?.home ?? 1.5) : (spec.world.hub_days?.other ?? 3) }));
        const placeOf = (tier, area = 1) => (tier === 'city' ? `city:${area}` : tier === 'capital' ? `capital:${home}` : tier);
        function stockAt(tier, place, day) {
            const out = [];
            const realm = tier === 'regional_hub' ? place.replace(/^hub:/, '') : null;
            const lines = tier === 'regional_hub' ? (V.regional_hub || []) : (V.tiers?.[tier] || []);
            for (const [li, l] of lines.entries()) {
                if (l.only_master && !(homeMaster || tier === 'capital')) continue;
                const per = period(l.stock, day);
                const r = rng(seedOf(id, variantId, place, li, per));
                const bases = l.bases === 'all' ? ALL : l.bases === 'region' ? spec.regions[realm].bases : l.bases;
                for (const base of bases) for (const rank of l.ranks) for (const q of l.qualities) {
                    if (V.remove_exceptional_outside_region && tier !== 'regional_hub' && q === 'exceptional') continue;
                    const pool = l.effect_pick === 'region' ? effectsFor(base, rank).filter((e) => spec.regions[realm].effects.includes(e.id)) : null;
                    const variants = [piece(r, { base, quality: q, rank, src: 'shop', tier, pf: l.price_factor || 1, effectPool: pool })];
                    if (pool) for (const e of pool) variants.push(piece(r, { base, quality: q, rank, src: 'shop', tier, effects: [e.id], pf: l.price_factor || 1 }));
                    for (const p of variants) {
                        if (!p) continue;
                        const key = `${place}|${per}|${li}|${base}|${q}|${rank}|${p.effects.join('+')}`;
                        if (l.stock !== 'ample' && bought.has(key)) continue;
                        out.push({ ...p, stock: l.stock, key, place, min_pc_rank: l.min_pc_rank || null });
                    }
                }
            }
            return out;
        }
        /** The travelling merchant's lots at a place on this day ([] when not there). Fixed route, keyed by visit. */
        function travelling(day, place) {
            const t = V.travelling;
            if (!t) return [];
            const visit = Math.floor((day - 1) / t.period_days);
            if ((day - 1) % t.period_days >= t.stay_days) return [];
            const r = rng(seedOf(id, variantId, 'travelling', place, visit));
            const ranks = placeRanks(t.rank_range);
            const out = [];
            for (let i = 0; i < t.lots; i++) {
                const base = r.pick(ALL);
                const rank = r.chance(0.6) ? ranks[0] : ranks[1];
                const q = r.pick(t.qualities);
                const pool = effectsFor(base, rank);
                const p = piece(r, { base, quality: q, rank, src: 'travelling', tier: 'city', effects: pool.length ? [r.pick(pool).id] : [], pf: t.price_factor });
                const key = `travelling|${place}|${visit}|${i}`;
                if (p && !bought.has(key)) out.push({ ...p, key, place });
            }
            return out;
        }
        /** The auction catalogue of a week at the auction hub: lots with guide values and fixed NPC ceilings. */
        function auctionCatalogue(week) {
            const a = V.auction;
            if (!a) return [];
            const r = rng(seedOf(id, variantId, 'auction', home, week));
            const ranks = placeRanks(a.rank_range);
            const lots = [];
            for (let i = 0; i < a.lots; i++) {
                const kind = r.weighted(a.mix);
                const rank = r.chance(0.6) ? ranks[0] : ranks[1];
                let lot;
                if (kind === 'stone') lot = { kind, rank, guide: P.skillSource('stone', rank) || P.skillSource('stone', 'E') };
                else {
                    const base = r.pick(ALL);
                    const pool = effectsFor(base, rank);
                    const n = kind === 'named_gear' ? Math.min(pool.length, a.named_bonus_effects) : 1;
                    const fx = [];
                    while (fx.length < n && pool.length) { const e = r.pick(pool).id; if (!fx.includes(e)) fx.push(e); }
                    const guide = price(base, 'exceptional', rank, fx, 1);
                    if (guide == null) continue;
                    lot = { kind, base, slot: SLOT[base], quality: 'exceptional', rank, effects: fx, guide, profile: P.gearProfile(base, 'exceptional', rank) };
                }
                const nb = Math.round(r.band(a.bidders));
                lot.ceilings = Array.from({ length: nb }, () => Math.round(lot.guide * Math.exp(a.ceiling_mu + a.ceiling_sigma * gauss(r))));
                lot.reserve = Math.round(lot.guide * a.reserve);
                lot.week = week;
                lot.key = `auction|${home}|${week}|${i}`;
                if (!bought.has(lot.key)) lots.push(lot);
            }
            return lots;
        }
        /** What a PC may use and buy of a list: class bases (use) and rank gate / line minimum (access). */
        const forPc = (list, usable, pcRank) => list.filter((o) => (!o.base || usable.includes(o.base)) && rankAllowed(o.rank, pcRank)
            && (!o.min_pc_rank || RANKS.indexOf(pcRank) >= RANKS.indexOf(o.min_pc_rank)));
        const markBought = (o) => { if (o.key && o.stock !== 'ample') bought.add(o.key); };
        return { id, home, hubs, placeOf, stockAt, travelling, auctionCatalogue, forPc, markBought, bought };
    }

    /** English auction against fixed ceilings: the player wins if its limit beats every ceiling and the reserve; it
     * pays the highest ceiling plus one increment (or the reserve). Transparent and deterministic: no gambling. */
    function bid(lot, limit) {
        const top = Math.max(lot.reserve, ...lot.ceilings);
        const pay = Math.max(lot.reserve, Math.round(Math.max(0, ...lot.ceilings) * (1 + V.auction.increment)));
        return limit >= pay ? { won: true, price: pay } : { won: false, clearing: top };
    }
    return { variant: V, campaign, commissionQuote, bid, price, effectsFor, rankAllowed };
}

function gauss(r) { // Box-Muller
    const u = Math.max(1e-9, r.next()), v = r.next();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
