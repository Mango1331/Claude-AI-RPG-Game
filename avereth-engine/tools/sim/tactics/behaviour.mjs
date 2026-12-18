// Foe behaviour as LAB VARIANTS (Tactical 05 §2.3: "Gegnerverhalten nur als gekennzeichnete Laborvarianten").
// On the planner path (c:true) the product's foes fight the fight as it stands (src/combat.js npcDecide): in reach they
// strike, out of reach they close, a person shot from range takes cover; flight, surrender, cover and parley come from
// the STORY's intent (event combat.intent), never from a label. Without a narrator nobody books such an intent, so
// 'product' = no intents at all.
// An overlay stands in for the narrator: before each of his declarations it books combat.intent for foes that meet its
// rule, through the engine's own event (no product change, no new foe ability). Every result names its overlay; a
// result with an overlay other than 'product' has status 'lab'.
export const BEHAVIOURS = Object.freeze({
  product: { label: 'product: no narrated intents (planner path as it is)', rules: [] },
  morale: {
    label: 'lab: a wounded foe flees (creature ≤25 % HP, person ≤35 % HP; no boss)',
    rules: [{ when: { hp_below: 0.25, kind: 'creature' }, intent: 'flee' }, { when: { hp_below: 0.35, kind: 'npc' }, intent: 'flee' }],
  },
  surrender: {
    label: 'lab: a badly wounded person surrenders (≤20 % HP), a creature flees (≤20 % HP)',
    rules: [{ when: { hp_below: 0.2, kind: 'npc' }, intent: 'surrender' }, { when: { hp_below: 0.2, kind: 'creature' }, intent: 'flee' }],
  },
});

export function behaviourOf(id) {
  if (!id || id === 'product') return { id: 'product', ...BEHAVIOURS.product, product: true };
  if (typeof id === 'object') return { id: id.id || 'custom', label: id.label || 'lab: custom overlay', rules: id.rules || [], product: false };
  const b = BEHAVIOURS[id];
  if (!b) throw Error(`unknown behaviour overlay ${id} (known: ${Object.keys(BEHAVIOURS).join(', ')})`);
  return { id, ...b, product: false };
}

/** The combat.intent events the overlay books now (each foe at most once per fight). `told`: Set of foes already told. */
export function overlayEvents(state, behaviour, told) {
  const enc = state.encounter;
  if (!enc || !behaviour.rules.length) return [];
  const out = [];
  for (const x of Object.values(enc.combatants)) {
    if (x.side !== 'hostile' || x.current.defeated || x.current.escaped || x.current.surrendered || told.has(x.id)) continue;
    const kind = state.entities[x.id]?.kind, boss = x.fixed.type === 'boss' || state.entities[x.id]?.type === 'boss';
    const share = x.current.hp / x.fixed.max_hp;
    const rule = behaviour.rules.find((r) => (!r.when.kind || r.when.kind === kind) && share <= r.when.hp_below && !boss);
    if (!rule) continue;
    told.add(x.id);
    out.push({ t: 'combat.intent', d: { who: x.id, intent: rule.intent } });
  }
  return out;
}
