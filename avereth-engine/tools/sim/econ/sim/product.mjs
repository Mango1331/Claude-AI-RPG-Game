// Product adapter: the only place the lab touches the engine. Everything economic that the product already defines is
// taken from it (prices, quest pay, XP, ranks, loot factors, effect pool), never re-typed. The engine root defaults to the
// worktree's avereth-engine/ and can be pointed elsewhere with AVERETH_ENGINE (e.g. another A0 checkout).
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ENGINE_ROOT = process.env.AVERETH_ENGINE || path.resolve(HERE, '../../../..');
export const RANKS = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
export const QUALITIES = ['crude', 'common', 'fine', 'superior', 'exceptional'];

export async function loadProduct(root = ENGINE_ROOT) {
    const imp = (p) => import(pathToFileURL(path.join(root, p)));
    const { loadContentPack } = await imp('src/content.js');
    const items = await imp('src/v4/items.js');
    const prog = await imp('src/progression.js');
    const core = await imp('src/v4/quests/core.js');
    const derived = await imp('src/derived.js');
    const content = await loadContentPack(async (n) => JSON.parse(await readFile(path.join(root, 'content', n), 'utf8')));
    const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
    const gear = content.gear;
    const rules = content.rules;
    const bases = items.gearBases(content);
    const kinds = gear.instances.gear_kinds;

    /** A content view with other price factors (experiment only; the product's priceOf still computes). */
    const withFactors = (factors) => ({ ...content, prices: { ...content.prices, factors: { ...(content.prices.factors || {}), ...factors } } });

    const P = {
        version: pkg.version, root, content, items, bases, kinds,
        rankOf: (level) => derived.rankOf(level, content),
        rankIndex: (r) => RANKS.indexOf(r),
        xpToNext: (level) => level * rules.progression.xp_to_next_per_level,
        freePoints: rules.progression.free_points_per_level,
        rankBands: () => { // level bands per rank from the product's rankOf
            const out = {};
            for (let L = 1; L <= 110; L++) { const r = derived.rankOf(L, content); (out[r] ||= [L, L])[1] = L; }
            return out;
        },
        questReward: (level, qtype = 'standard', scope = 0.5) => core.contractReward(content, { level, qtype, scope }),
        questXp: (level, qtype) => prog.questXp(level, qtype, content),
        defeatXp: (foeLevel, type, pcRank, strength = 1) => prog.defeatXp(foeLevel, type, pcRank, content, strength),
        payBands: () => rules.guild.reward.pay_bands,
        /** Gear profile of the product's offer line (null where the product defines none, e.g. ranks above D). */
        gearProfile: (base, quality, rank) => {
            const b = bases.find((x) => x.kind === base || x.id === base);
            return b ? items.gearOfferProfile(content, { base: b.id, quality, rank, what: '' }) : null;
        },
        /** Engine price via priceOf; effects may be priced by an experimental factor table (default: the product's). */
        gearPrice: (base, quality, rank, { effects = [], factors = null } = {}) => {
            const p = P.gearProfile(base, quality, rank);
            if (!p) return null;
            const c = factors ? withFactors(factors) : content;
            return items.priceOf(c, { ...p, effects });
        },
        gearPoints: (p) => (p ? (p.atk || 0) + (p.matk || 0) + (p.def || 0) + (p.mdef || 0) : null),
        /** The product's guide value curve for ranks the offer profiles do not reach: points × 8 × (1 + 0.75R). */
        guideFactor: (rank) => 1 + 0.75 * RANKS.indexOf(rank),
        lootRankFactor: (rank) => (content.monsters.loot.rank_value_factor || 3) ** RANKS.indexOf(rank),
        lootAnchors: content.monsters.loot.anchors,
        specialLoot: content.monsters.loot.special,
        restorePrice: (resource) => ({ hp: 24, mp: 20, sta: 15 })[resource], // gear instances.value restore guideline (30 HP / 25 MP / 30 STA)
        service: (id) => content.prices?.services?.[id]?.gold ?? (items.priceOf(content, `service:${id}`)),
        goods: (id) => items.priceOf(content, `goods:${id}`),
        skillSource: (kind, rank) => {
            const t = rules.f_balance?.guild_manual_gold; // F guild manual (80) as sold by the hall
            const src = rules.growth?.sources;
            if (rank === 'F') return kind === 'manual' ? (t ?? src?.value_gold?.manual) : src?.value_gold?.stone;
            return src?.rank_values?.[rank]?.[kind] ?? null;
        },
        registrationFee: rules.guild?.registration_fee_gold ?? 20,
        effects: gear.equipment_effects.pool.map((p) => ({ ...p.definition, bases: p.bases })),
        uniques: gear.equipment_effects.uniques,
        effectChance: gear.equipment_effects.chance,
        effectRanks: gear.equipment_effects.ranks,
        starter: (cls) => {
            const kit = { warrior: ['starter_longsword_r2', 'starter_heavy_armor'], mage: ['starter_arcane_staff_r2', 'starter_light_robes'], rogue: ['starter_dagger_r2', 'starter_light_armor'] }[cls];
            return kit.map((id) => gear.items[id]);
        },
        monsters: content.monsters,
        rules,
    };
    return P;
}
