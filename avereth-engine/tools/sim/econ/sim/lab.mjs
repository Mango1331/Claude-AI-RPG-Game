// Builds the lab context once: product adapter, power proxy, combat interface, effect pricing, market spec.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadProduct } from './product.mjs';
import { makePower } from './power.mjs';
import { loadCombat, makeCombat } from './combat_interface.mjs';
import { loadMarketSpec, makeMarket } from './market.mjs';
import { makeEffectPricing } from './effects.mjs';
import { simulate } from './adventurer.mjs';
import { STRATEGIES } from './strategies.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const DATA = path.resolve(HERE, '../data');

export async function makeLab({ combatFile = path.join(DATA, 'combat_provisional.json'), measured = null, marketFile = path.join(DATA, 'market_variants.json') } = {}) {
    // deathPolicy per run: 'reload' (default, ENT-470) restores the state before the fatal activity; 'end' ends the run
    const P = await loadProduct();
    const spec_combat = loadCombat(combatFile, measured);
    const W = makePower(P, { conditionShares: spec_combat.effect_condition_share || [] });
    const spec = loadMarketSpec(marketFile);
    const E = makeEffectPricing(P, W);
    const effectRows = E.table();
    const effectFactors = E.factors(effectRows);
    const markets = new Map();
    const marketFor = (variant, opts = {}) => {
        const k = `${variant}|${JSON.stringify(opts)}`;
        if (!markets.has(k)) markets.set(k, makeMarket(P, spec, variant, { effectFactors, ...opts }));
        return markets.get(k);
    };
    const combats = new Map();
    const combatFor = (mode = null) => { if (!combats.has(mode)) combats.set(mode, makeCombat(P, spec_combat, { mode })); return combats.get(mode); };
    function run({ cls, strategy, variant = 'V0_ist', seed = 1, maxInputs = 600, stopLevel = 29, mode = null, marketOpts = {}, deathPolicy = 'reload', trace = null }) {
        const ctx = { P, W, combat: combatFor(mode), market: marketFor(variant, marketOpts), spec, spec_combat, deathPolicy, trace };
        return simulate(ctx, { cls, strategy: typeof strategy === 'string' ? STRATEGIES[strategy] : strategy, seed, maxInputs, stopLevel, variant, mode });
    }
    return { P, W, E, effectRows, effectFactors, spec, spec_combat, run, STRATEGIES };
}
