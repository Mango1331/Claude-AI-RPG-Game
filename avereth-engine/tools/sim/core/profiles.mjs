// The shared profile list (Tactical 05 §2.2, fixed by the user on 18.12.2026, used by combat and economy):
//   anfänger · natürlich · vorsichtig · erfahren · draufgänger    (default: natürlich)
// A profile sets defaults on three separate axes (Architektur A6); a case may override any axis or single value:
//   tactics  – competence: information level L0–L2, decision procedure, error model
//   risk     – risk attitude: when to drink, flee, rest, turn back; which contract level to take
//   economy  – purchase behaviour: a strategy of the economy lab (econ/sim/strategies.mjs) and its stock/reserve
// All numbers are PROVISIONAL (D3): openly stated, to be differentiated by observed decisions later. No profile is an
// optimal policy, and L3 (known future dice) is no profile at all (TSL-GPT-01).

export const PROFILE_NAMES = Object.freeze(['anfänger', 'natürlich', 'vorsichtig', 'erfahren', 'draufgänger']);
export const DEFAULT_PROFILE = 'natürlich';

/** Risk stances (outcome values of a lookahead and the thresholds of the heuristics). */
export const RISK = Object.freeze({
  // death/fled/potion: terminal values of a lookahead (prototype PROFILES); fleeAt: flee below this HP share when the
  // fight looks hopeless; potionAt: drink below this HP share when a hit could fell him; restBelow: rest before going
  // on when HP or the main resource is below this share; turnBackAt: abandon a journey/contract below this HP share
  // without potions; offset: preferred contract level relative to his own [lo, mode, hi]
  aggressive: { death: -1, fled: 0.05, potion: 0.01, fleeAt: 0.05, potionAt: 0.15, restBelow: 0.35, turnBackAt: 0.1, offset: [0, 2, 5] },
  balanced: { death: -2, fled: 0.3, potion: 0.03, fleeAt: 0.15, potionAt: 0.3, restBelow: 0.6, turnBackAt: 0.25, offset: [-1, 1, 3] },
  cautious: { death: -5, fled: 0.45, potion: 0.05, fleeAt: 0.3, potionAt: 0.45, restBelow: 0.85, turnBackAt: 0.4, offset: [-2, -1, 1] },
});

export const PROFILES = Object.freeze({
  anfänger: {
    tactics: { info: 'L0', policy: 'novice', epsilon: 0.15, verify: false },
    risk: { stance: 'balanced', fleeAt: 0, potionAt: 0.2, restBelow: 0.5, turnBackAt: 0.15, offset: [-1, 1, 4] },
    economy: { strategy: 'beobachtet', potion_stock: 1 },
  },
  natürlich: {
    tactics: { info: 'L1', policy: 'heuristic', verify: false },
    risk: { stance: 'balanced' },
    economy: { strategy: 'beobachtet', potion_stock: 2 },
  },
  vorsichtig: {
    tactics: { info: 'L1', policy: 'heuristic', verify: false },
    risk: { stance: 'cautious' },
    economy: { strategy: 'vorsichtig' },
  },
  erfahren: {
    tactics: { info: 'L2', policy: 'heuristic', verify: true },
    risk: { stance: 'balanced' },
    economy: { strategy: 'zielsparer' },
  },
  draufgänger: {
    tactics: { info: 'L1', policy: 'heuristic', verify: false },
    risk: { stance: 'aggressive' },
    economy: { strategy: 'draufgaenger' },
  },
});

/**
 * A profile with its axes resolved: {name, tactics, risk, economy}. overrides: {tactics?, risk?, economy?} merged per
 * axis; risk.stance picks the stance's values first, explicit risk values win.
 */
export function resolveProfile(name = DEFAULT_PROFILE, overrides = {}) {
  const n = name ?? DEFAULT_PROFILE;
  if (!PROFILES[n]) throw Error(`unknown profile ${n} (shared list: ${PROFILE_NAMES.join(', ')})`);
  const base = PROFILES[n];
  const stance = overrides.risk?.stance || base.risk.stance;
  if (!RISK[stance]) throw Error(`unknown risk stance ${stance}`);
  const risk = { ...RISK[stance], ...base.risk, ...(overrides.risk || {}), stance };
  const tactics = { ...base.tactics, ...(overrides.tactics || {}) };
  if (!['L0', 'L1', 'L2'].includes(tactics.info)) throw Error(`profile ${n}: information level ${tactics.info} (L3 is a reference, no profile)`);
  return { name: n, tactics, risk, economy: { ...base.economy, ...(overrides.economy || {}) } };
}
