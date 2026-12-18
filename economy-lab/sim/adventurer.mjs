// One adventurer over a campaign: guild work, fights (through the combat interface), bookings, level-ups, shopping,
// travel, commissions and auctions. Unit of time: player inputs (the recordings' measure) and game minutes.
// Gold changes only through book() (the lab's analogue of coin.changed), with a category for every movement.
import { rng } from './rng.mjs';
import { RANKS, QUALITIES } from './product.mjs';

const QTYPE_W = { minor: 0.4, standard: 0.5, dangerous: 0.1 };
const BUYBACK_MATERIAL = 0.75, BUYBACK_OTHER = 0.5; // product buyback shares (material / other), capped by the guide
const STONE_LE = 0.5; // provisional utility of a skill stone in level equivalents (assumption; the lab has no skill model)

export function simulate(ctx, { cls, strategy, seed = 1, maxInputs = 600, stopLevel = 29, variant = 'V0_ist', mode = null }) {
    const { P, W, combat, market, spec } = ctx;
    const S = strategy;
    const r = rng(seed);
    const starter = P.starter(cls);
    const usable = spec.class_bases[cls];
    const s = {
        cls, level: 1, xp: 0, rank: 'F', gold: 50, area: 1, inputs: 0, minute: 540, day: 1,
        gear: { weapon: { ...starter[0], src: 'starter', effects: [] }, armor: { ...starter[1], src: 'starter', effects: [] }, offhand: null },
        potions: 0, materials: 0, stones: 0, manuals: new Set(), pending: null, target: null,
        ledger: {}, purchases: [], trips: [], auctions: [], commissions: [], deaths: 0, fails: 0, quests: 0, unmet_potions: 0,
        timeline: [], levelAt: {}, rankAt: {}, firstUpgrade: null, special: [], acts: {}, byRank: {}, goldAtRankEnd: {},
    };
    const book = (cat, amt) => { s.gold += amt; s.ledger[cat] = (s.ledger[cat] || 0) + amt; const lr = (s.byRank[s.rank] ||= {}); lr[cat] = (lr[cat] || 0) + amt; };
    const income = () => Object.entries(s.ledger).filter(([, v]) => v > 0).reduce((n, [, v]) => n + v, 0);
    const incomePerInput = () => Math.max(3, s.inputs > 20 ? income() / s.inputs : 5);

    // ---------------------------------------------------------------- gear valuation (level equivalents, memoised)
    const starterTot = W.totals(starter);
    const memo = new Map();
    const fxOf = (set) => W.mergeFx(Object.values(set).filter(Boolean).flatMap((p) => (p.effects || []).map((id) => W.effectTerms(P.effects.find((e) => e.id === id), cls))));
    const sig = (set) => Object.values(set).map((p) => (p ? `${p.atk || 0}/${p.matk || 0}/${p.def || 0}/${p.mdef || 0}/${(p.effects || []).join('+')}` : '-')).join('|');
    const leOf = (set, level = s.level) => {
        const k = `${level}|${sig(set)}`;
        if (!memo.has(k)) memo.set(k, W.levelEquivalent(cls, level, starterTot, W.totals(Object.values(set)), {}, fxOf(set)));
        return memo.get(k);
    };
    const gainOf = (piece) => {
        if (!piece?.profile || !usable[piece.slot]?.includes(piece.base)) return -1;
        const set = { ...s.gear, [piece.slot]: { ...piece.profile, effects: piece.effects || [] } };
        return leOf(set) - leOf(s.gear);
    };
    const equip = (piece, how) => {
        s.gear[piece.slot] = { ...piece.profile, effects: piece.effects || [], src: how, quality: piece.quality, rank: piece.rank, base: piece.base };
        if (s.firstUpgrade == null) s.firstUpgrade = { input: s.inputs, level: s.level, how };
    };

    // ---------------------------------------------------------------- time, travel, daily costs
    const advance = (minutes) => {
        const d0 = s.day;
        s.minute += minutes;
        s.day = Math.floor(s.minute / 1440) + 1;
        for (let d = d0; d < s.day; d++) { // comfort: lodging and a meal on some nights (voluntary, ENT-109 W5)
            if (r.chance(S.comfort)) { book('service:lodging', -P.service('lodging')); book('service:meal', -P.service('meal')); }
        }
    };
    const travelDays = (tier) => spec.world.days[tier] ?? 0;
    /** Waiting is resting: a few inputs a day, the comfort costs of the nights, nothing forced. */
    function wait(days, why) {
        if (days <= 0) return;
        const inputs = Math.ceil(days * (spec.waiting?.rest_inputs_per_day ?? 1.5));
        s.inputs += inputs;
        advance(Math.round(days * 1440));
        (s.waits ||= []).push({ why, days: +days.toFixed(2), inputs, input: s.inputs });
    }
    function travel(tier, why) {
        const days = travelDays(tier) * 2; // there and back
        if (!days) return 0;
        const tv = ctx.spec_combat.activities.travel_leg;
        const inputs = Math.round(days * r.band(tv.inputs_per_day));
        s.inputs += inputs;
        advance(Math.round(days * 1440 * 0.5)); // travel days are half spent on the road, the rest at the destination
        for (let d = 0; d < Math.ceil(days); d++) if (r.chance(r.band(tv.encounter_chance_per_day))) fightOnce('hunt');
        s.trips.push({ tier, why, inputs, input: s.inputs, level: s.level });
        return inputs;
    }

    // ---------------------------------------------------------------- rewards and work
    function creditFoes(out, foes) {
        let xp = 0;
        for (const f of foes) xp += P.defeatXp(f.level, f.type, s.rank);
        return xp;
    }
    function award(xp, why) {
        s.xp += xp;
        s.ledgerXp = s.ledgerXp || {};
        s.ledgerXp[why] = (s.ledgerXp[why] || 0) + xp;
        while (s.xp >= P.xpToNext(s.level)) {
            s.xp -= P.xpToNext(s.level);
            s.level += 1;
            const rk = P.rankOf(s.level);
            if (rk !== s.rank) { s.goldAtRankEnd[s.rank] = s.gold; s.rank = rk; s.rankAt[rk] = s.inputs; }
            s.levelAt[s.level] = s.inputs;
        }
    }
    function lootSpecial(list) {
        for (const x of list) {
            s.special.push({ ...x, input: s.inputs });
            if (x.kind === 'potions') s.potions += 1;
            else if (x.kind === 'material') s.materials += 10 * P.lootRankFactor(x.rank);
            else if (x.kind === 'gear') {
                const slot = r.chance(0.7) ? r.pick(Object.keys(usable)) : r.pick(['weapon', 'armor', 'offhand']);
                const base = usable[slot]?.[0] || 'shield';
                const pool = P.effectRanks.includes(x.rank) ? P.effects.filter((e) => e.bases.includes(base)) : [];
                const fx = pool.length && r.chance(P.effectChance[x.quality] || 0) ? [r.pick(pool).id] : [];
                const piece = { base, slot: market.slotOfBase ? market.slotOfBase(base) : slot, quality: x.quality, rank: x.rank, effects: fx, profile: P.gearProfile(base, x.quality, x.rank) };
                piece.slot = { martial_weapon: 'weapon', arcane_focus: 'weapon', heavy_armor: 'armor', light_armor: 'armor', shield: 'offhand' }[base];
                if (gainOf(piece) > 0) equip(piece, 'loot');
                else book('sale', Math.round(BUYBACK_OTHER * (P.gearPrice(base, x.quality, x.rank) || 0)));
            }
        }
    }
    function fightOnce(activity) {
        const out = combat.outcome(activity, { level: s.level, rank: s.rank, gearLE: leOf(s.gear), workLevel: s.level, cls }, r);
        const foes = out.failed ? out.foes.slice(0, Math.floor(out.foes.length / 2)) : out.foes;
        award(creditFoes(out, foes), 'combat');
        s.materials += out.lootGuide;
        if (out.coins) book('loot:coins', out.coins);
        usePotions(out.potions);
        if (out.died) s.deaths++;
        return out;
    }
    function usePotions(n) {
        const used = Math.min(n, s.potions);
        s.potions -= used;
        s.unmet_potions += n - used;
    }
    function work() {
        const dungeon = r.chance(S.dungeon_share || 0);
        const activity = dungeon ? 'dungeon' : 'guild_quest';
        s.acts[activity] = (s.acts[activity] || 0) + 1;
        // G1: the guild's work has the level of the area's danger, not of the PC. The PC moves on (a trip) once the area
        // lags behind by relocate_gap levels; until then its work is below its level (rank-gap XP applies).
        // The hall's board reaches areas of danger area-1 … area+spread (rings R0-R2); the PC takes work near its own
        // level within that span and moves on (a trip) once it outgrows the span.
        const spread = S.board_spread ?? 4;
        if (s.level > s.area + spread + 1) { travel('town', 'relocate'); s.area = s.level - 1; }
        const offset = Math.round(r.band(S.work_offset));
        const workLevel = Math.max(1, Math.min(s.area + spread, Math.max(s.area - 1, s.level + offset)));
        const gle = (S.gearWeight ?? 1) * leOf(s.gear) - (s.potions > 0 ? 0 : 0.3) + (S.party_power_le || 0); // a companion adds strength (assumption) // an empty potion belt makes the same work a little riskier (assumption)
        const out = combat.outcome(activity, { level: s.level, rank: s.rank, gearLE: gle, workLevel, cls, firstClear: r.chance(0.5) }, r);
        s.inputs += out.inputs;
        advance(out.minutes);
        const foes = out.failed ? out.foes.slice(0, Math.floor(out.foes.length / 2)) : out.foes;
        award(creditFoes(out, foes), 'combat');
        s.materials += out.lootGuide;
        if (out.coins) book('loot:coins', out.coins);
        usePotions(out.potions);
        if (out.healing) book('service:healing', -P.service('healing'));
        if (out.died) s.deaths++;
        if (out.failed) { s.fails++; return out; }
        if (activity === 'guild_quest') {
            const qtype = r.weighted(QTYPE_W);
            const rew = P.questReward(workLevel, qtype, r.next());
            book('quest:guild', rew.pay_gold);
            if (S.party_share) book('quest:share_out', -Math.round(rew.pay_gold * S.party_share)); // the companion's share (recordings: quest:share_out)
            award(rew.xp, 'quest');
            s.quests++;
        }
        lootSpecial(out.special);
        return out;
    }

    // ---------------------------------------------------------------- town: sell, restock, manuals, gear
    function town() {
        if (S.sell && s.materials > 0) { const v = Math.floor(s.materials * S.sell); book('sale', Math.round(v * BUYBACK_MATERIAL)); s.materials -= v; }
        while (s.potions < S.potion_stock && s.gold - P.restorePrice('hp') >= S.reserve) { book('consumable:restore', -P.restorePrice('hp')); s.potions++; }
        for (const rk of S.manuals || []) {
            if (s.manuals.has(rk) || RANKS.indexOf(s.rank) < RANKS.indexOf(rk) || s.level < 3) continue;
            const price = P.skillSource('manual', rk);
            if (price && s.gold - price >= S.reserve) { book('skill_source', -price); s.manuals.add(rk); }
        }
        if (s.pending && s.minute / 1440 + 1 < s.pending.ready && s.pending.ready - (s.minute / 1440 + 1) <= (spec.waiting?.max_wait_days?.commission ?? 2)) wait(s.pending.ready - (s.minute / 1440 + 1), 'commission');
        if (s.pending && s.minute / 1440 + 1 >= s.pending.ready) { // a commission is collected
            book('gear', -(s.pending.price - s.pending.paid));
            equip(s.pending, 'commission');
            s.commissions.push({ ...pick(s.pending), collected: s.inputs, level: s.level });
            s.pending = null;
        }
        if (S.gear === 'none') return;
        shop();
    }
    const pick = (p) => ({ base: p.base, quality: p.quality, rank: p.rank, effects: p.effects, price: p.price, src: p.src, tier: p.tier });
    function buy(piece, how) {
        const gain = gainOf(piece);
        book('gear', -piece.price);
        s.purchases.push({ ...pick(piece), how, gain: +gain.toFixed(3), input: s.inputs, level: s.level, pc_rank: s.rank });
        equip(piece, how);
    }
    function localOffers() {
        return [...market.stockAt('city', s.day, cls, s.rank), ...market.travelling(s.day, cls, s.rank)];
    }
    function shop() {
        const budget = s.gold - S.reserve;
        const ipi = incomePerInput();
        if (S.gear === 'instant' || ((S.gear === 'commission' || S.gear === 'auction') && !s.pending)) {
            // the best gain per gold among what the guild city offers today
            let best = null;
            for (const o of localOffers()) {
                if (o.price > budget) continue;
                const g = gainOf(o);
                if (g < (S.min_gain ?? 0.05)) continue;
                const v = g / o.price;
                if (!best || v > best.v) best = { o, v };
            }
            if (S.gear === 'commission' && market.variant.commission) return commission(budget, ipi, best);
            if (S.gear === 'auction' && market.variant.auction && auction(budget, ipi)) return;
            if (best) buy(best.o, best.o.src);
            return;
        }
        if (S.gear === 'target') return target(budget, ipi);
    }
    function reachable() { // tier -> offers, with the inputs a trip costs
        const out = [{ tier: 'city', offers: localOffers(), trip: 0 }];
        for (const tier of ['capital', 'regional_hub']) {
            const offers = market.stockAt(tier, s.day, cls, s.rank);
            if (offers.length) out.push({ tier, offers, trip: Math.round(travelDays(tier) * 2 * 4) });
        }
        return out;
    }
    function target(budget, ipi) {
        if (!s.target) {
            let best = null;
            const horizon = budget + ipi * (S.horizon_inputs || 60);
            for (const { tier, offers, trip } of reachable()) for (const o of offers) {
                if (o.price > horizon) continue;
                const g = gainOf(o);
                if (g < (S.min_gain ?? 0.2)) continue;
                const v = g / (o.price + trip * ipi); // a trip costs its inputs' income
                if (!best || v > best.v) best = { o: { ...o, tier }, v, trip };
            }
            if (best) s.target = { ...best.o, set_at: s.inputs, set_level: s.level };
        }
        const t = s.target;
        if (!t) return;
        if (gainOf(t) < (S.min_gain ?? 0.2) / 2 || s.inputs - t.set_at > 3 * (S.horizon_inputs || 60)) { s.target = null; return; } // outgrown or given up
        if (t.price > budget) return;
        if (t.tier !== 'city') travel(t.tier, 'target');
        // buy the same kind of piece if the stock still holds it (rotation), else the best of the day there
        const there = t.tier === 'city' ? localOffers() : market.stockAt(t.tier, s.day, cls, s.rank);
        const same = there.filter((o) => o.base === t.base && o.quality === t.quality && o.rank === t.rank && o.price <= s.gold - S.reserve).sort((a, b) => gainOf(b) - gainOf(a))[0];
        const alt = there.filter((o) => o.price <= s.gold - S.reserve && gainOf(o) >= (S.min_gain ?? 0.2)).sort((a, b) => gainOf(b) / b.price - gainOf(a) / a.price)[0];
        const o = same || alt;
        if (o) {
            const localAlt = t.tier === 'city' ? null : localOffers().filter((x) => x.price <= s.gold - S.reserve).map((x) => gainOf(x)).sort((a, b) => b - a)[0] ?? 0;
            buy({ ...o, tier: t.tier }, t.tier === 'city' ? 'shop' : `trip:${t.tier}`);
            if (localAlt != null) s.purchases.at(-1).local_alt_gain = +localAlt.toFixed(3);
        }
        s.target = null;
    }
    function commission(budget, ipi, fallback) {
        // the best order over usable bases × quality × one pool effect at the PC's rank, valued per gold
        let best = null;
        const horizon = budget + ipi * (S.horizon_inputs || 60);
        for (const [slot, bases] of Object.entries(usable)) for (const base of bases) for (const q of ['fine', 'superior', 'exceptional']) {
            const effs = [null, ...market.effectsFor(base, s.rank).map((e) => e.id)];
            for (const e of effs) {
                const qt = market.commissionQuote(base, q, s.rank, e, r);
                if (!qt || qt.price > horizon) continue;
                const credit = Math.min(Math.floor(s.materials * BUYBACK_MATERIAL), Math.floor(qt.price * qt.material_credit_max));
                qt.net = qt.price - credit;
                qt.credit = credit;
                const g = gainOf(qt);
                if (g < (S.min_gain ?? 0.2)) continue;
                const v = g / qt.net;
                if (!best || v > best.v) best = { qt, v };
            }
        }
        if (best && fallback && fallback.v > best.v) { buy(fallback.o, fallback.o.src); return; }
        if (!best) { if (fallback) buy(fallback.o, fallback.o.src); return; }
        const qt = best.qt;
        if (s.gold - S.reserve < qt.net * qt.deposit) return; // save up for the deposit
        s.materials -= Math.round(qt.credit / BUYBACK_MATERIAL);
        const dep = Math.round(qt.net * qt.deposit);
        book('gear', -dep);
        s.pending = { ...qt, price: qt.net, paid: dep, ready: s.minute / 1440 + 1 + qt.days, ordered: s.inputs, tier: 'city' };
        s.purchases.push({ ...pick(s.pending), how: 'commission', gain: +gainOf(qt).toFixed(3), input: s.inputs, level: s.level, pc_rank: s.rank, list: qt.list, credit: qt.credit });
    }
    function auction(budget, ipi) {
        const week = Math.floor((s.minute / 1440) / market.variant.auction.period_days);
        if (s.lastAuctionWeek === week) return false;
        const lots = market.auctionCatalogue(week, s.rank);
        const trip = Math.round(travelDays('auction_hub') * 2 * 4);
        let best = null;
        for (const lot of lots) {
            let gain;
            if (lot.kind === 'stone') gain = STONE_LE; else gain = gainOf(lot);
            if (gain < (S.min_gain ?? 0.2)) continue;
            // the player's limit: what the same gain costs in the shops (gold per level equivalent) plus a premium
            const sameSlot = lot.kind === 'stone' ? localOffers() : localOffers().filter((o) => o.slot === lot.slot);
            const local = sameSlot.filter((o) => gainOf(o) > 0.05).map((o) => o.price / gainOf(o)).sort((a, b) => a - b)[0] ?? 300;
            const limit = Math.min(budget, Math.round(gain * local * (1 + (S.bid_premium ?? 0.25))));
            const v = gain / (lot.guide + trip * ipi);
            if (limit >= lot.reserve && (!best || v > best.v)) best = { lot, limit, gain, v };
        }
        if (!best) return false;
        s.lastAuctionWeek = week;
        const period = market.variant.auction.period_days;
        const toMarket = period - ((s.minute / 1440) % period);
        travel('auction_hub', 'auction');
        const left = toMarket - travelDays('auction_hub');
        if (left > 0) { if (left > (spec.waiting?.max_wait_days?.auction ?? 3)) { s.auctions.push({ kind: best.lot.kind, skipped: 'market day too far', input: s.inputs }); return true; } wait(left, 'auction'); }
        const res = market.bid(best.lot, best.limit);
        s.auctions.push({ kind: best.lot.kind, rank: best.lot.rank, guide: best.lot.guide, limit: best.limit, ...res, input: s.inputs, level: s.level });
        if (res.won) {
            if (best.lot.kind === 'stone') { book('skill_source', -res.price); s.stones++; }
            else { book('gear', -res.price); s.purchases.push({ ...pick({ ...best.lot, price: res.price, src: 'auction' }), how: 'auction', gain: +best.gain.toFixed(3), input: s.inputs, level: s.level, pc_rank: s.rank }); equip(best.lot, 'auction'); }
        }
        return true;
    }

    // ---------------------------------------------------------------- the campaign
    book('registration', -P.registrationFee);
    s.inputs += 4;
    s.levelAt[1] = 0;
    s.rankAt.F = 0;
    while (s.inputs < maxInputs && s.level <= stopLevel) {
        town();
        work();
        s.timeline.push({ input: s.inputs, day: s.day, level: s.level, rank: s.rank, gold: s.gold, le: +leOf(s.gear).toFixed(3), xp: s.xp });
    }
    return s;
}
