// The economy lab's data and proxies the state-based career reads (loaded once per process): the work board's family
// table (work_board: the engine's quest families summarised, WIRT-GPT-04), the risk table (reload overhead), the
// recordings' inputs around a contract (activities.guild_quest.overhead_inputs), the usable
// gear bases per class (market spec) and the PROVISIONAL gear-utility proxy in level equivalents (power.mjs, WIRT-GPT-06:
// a ranking aid until Tactical gear_value replaces it). Nothing here books anything.
import path from 'node:path';
import { loadProduct } from './sim/product.mjs';
import { makePower } from './sim/power.mjs';
import { loadMarketSpec } from './sim/market.mjs';
import { loadCombat } from './sim/combat_interface.mjs';
import { DATA } from './sim/lab.mjs';

let cache = null;
export async function econModel() {
  if (cache) return cache;
  const P = await loadProduct();
  const spec_combat = loadCombat(path.join(DATA, 'combat_provisional.json'));
  const W = makePower(P, { conditionShares: spec_combat.effect_condition_share || [] });
  const spec = loadMarketSpec(path.join(DATA, 'market_variants.json'));
  cache = { P, W, classBases: spec.class_bases, board: spec_combat.work_board, risk: spec_combat.risk, activities: spec_combat.activities };
  return cache;
}
