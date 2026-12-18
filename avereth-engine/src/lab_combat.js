// Balancing III lab rules of the strike (lab branch engine copy only; absent in the product: content.rules.lab_rules).
// Without the keys below every function here returns the neutral answer and resolveStrike, damagePreview and
// skillCostAmount compute exactly the product's numbers (tools/sim/balance3/lab3.test.mjs checks that).
//
// One data-driven filter (`when` on the attacker and the attack, `target` on the defender) serves every rule, so a new
// weapon, skill, passive, gear effect or foe needs a table entry, never a special rule in code:
//   lab_rules.crit  {multiplier?, cap?, sources: [{id, from, when?, target?, chance?, pp?, rel?, mult_add?, enables?}],
//                    ambush: {mode, pp?, roll?, mult_add?, stack?}}
//     chance   flat crit chance in % of a source that makes the strike crit-capable (a weapon, a skill)
//     pp       additive bonus in percentage points (counts only on a crit-capable strike, unless enables: true)
//     rel      relative bonus in % of the chance so far ((Σchance + Σpp) × (1 + Σrel/100))
//     mult_add added to the crit multiplier (base: crit.multiplier, else the product's rules.crit.multiplier 1.5)
//     ambush.mode, on the true Ambush Opening Action only (the product: a guaranteed crit ×1.5):
//       'product'         guaranteed, the product's multiplier (the default)
//       'guaranteed'      guaranteed, the attacker's own multiplier (sources' mult_add included)
//       'pp'              no guarantee: +pp percentage points on the regular roll (the ambush makes it crit-capable)
//       'roll'            no guarantee: an own roll of `roll` % besides the regular one (crit if either succeeds)
//       'guaranteed_roll' guaranteed, and the regular roll on top: both succeed = a double crit, by stack 'mult'
//                         (M × M) or 'add' (M + (M − 1))
//       'guaranteed_bonus' guaranteed with the multiplier raised by ambush.mult_add
//       'product_roll'    the product's guaranteed ×1.5, and his regular roll on top (×M again, or +(M − 1) by stack 'add')
//     ambush.side 'pc' keeps a foe's Ambush at the product's rule (the variant is his alone)
//   lab_rules.mods  [{id, when?, target?, dmg_pct?, def?, mdef?}]  damage of a matching strike ±%, as a Final Damage
//                   modifier after the crit (like a resistance); def/mdef added to the defender's defence in the strike
//   lab_rules.level_gap {pct, cap}  damage ±pct per level between attacker and target (both sides; a Final Damage modifier)
//   lab_rules.cost  [{id, when?, pct}]  a matching skill's cost ±% (one rounding with the product's cost reductions)
//   lab_rules.hit   {physical: {base, stat, vs, per_point, min, max}, magical: {...}, creature_stat: {base, per_level}}
//                   a separate arm: a hit roll before the damage; a miss deals nothing (not with the crit baseline)
//
// Rolls never move the encounter's dice: a crit or hit roll reads the uniform of the same counter as the strike's
// variance under its own salt (rng.js uniform), so every other draw of the fight stays where the product has it and
// variants stay paired on their seeds. A product version would book its own rolls (Core #9); this is a lab shortcut.
import { uniform } from './rng.js';

const CRIT_SALT = 0x2c1b3c6d, HIT_SALT = 0x297a2d39;
export const labRules = (content) => content.rules?.lab_rules || null;

const has = (list, v) => list === undefined || (Array.isArray(list) ? list.includes(v) : list === v);

/** What the filter reads of a combatant: side, class, template, body plan, type, level, weapon, equipped items. */
function facts(ctx, c) {
    if (!c) return {};
    const e = ctx.state?.entities?.[c.id];
    const sheet = e?.sheet;
    const equipped = sheet ? Object.values(sheet.equipment || {}).map((r) => (typeof r === 'string' ? r : r?.id || r?.object || r?.name)).filter(Boolean) : [];
    return {
        side: c.id === 'pc' ? 'pc' : c.side === 'hostile' ? 'foe' : 'ally', class: c.fixed.class || null, template: sheet?.template || null,
        body_plan: c.fixed.body_plan || null, anchor: e?.profile?.anchor || null, type: c.fixed.type || 'normal', level: c.fixed.level || 1, weapon: c.fixed.weapon_family || null,
        model: c.model, equipped, passives: Array.isArray(sheet?.passives) ? sheet.passives.map((p) => p.id) : Object.keys(sheet?.passives || {}),
        magical: c.model === 'creature' ? c.fixed.attack?.damage_type === 'magical' : c.fixed.class === 'mage',
    };
}

function holds(f, w) {
    if (!w) return true;
    if (!has(w.side, f.side) || !has(w.class, f.class) || !has(w.template, f.template) || !has(w.body_plan, f.body_plan) || !has(w.type, f.type)) return false;
    if (!has(w.weapon, f.weapon) || !has(w.model, f.model) || !has(w.anchor, f.anchor)) return false;
    if (w.min_level !== undefined && f.level < w.min_level) return false;
    if (w.max_level !== undefined && f.level > w.max_level) return false;
    if (w.equipped && !w.equipped.some((x) => f.equipped.includes(x))) return false;
    if (w.passive && !w.passive.some((x) => f.passives.includes(x))) return false;
    if (w.magical !== undefined && f.magical !== w.magical) return false;
    return true;
}

/** The attack's own side of a filter: skill id, tag, ATK/MATK, damage type, area, the Ambush opening. */
function attackHolds(a, w) {
    if (!w) return true;
    if (!has(w.skill, a.skill) || !has(w.uses, a.uses) || !has(w.damage_type, a.damage_type)) return false;
    if (w.tag && !w.tag.some((t) => a.tags.includes(t))) return false;
    if (w.area !== undefined && !!a.area !== w.area) return false;
    if (w.opening !== undefined && !!a.opening !== w.opening) return false;
    if (w.natural !== undefined && !!a.natural !== w.natural) return false;
    return true;
}

const attackFacts = (attack, opts) => ({
    skill: opts.skill?.id || null, uses: attack.uses || (opts.skill ? opts.skill.attack?.uses : 'ATK'), damage_type: attack.damage_type || 'physical',
    tags: opts.skill?.tags || [], area: !!opts.area, opening: !!opts.ambush, natural: !opts.skill,
});

/** The entries of a rule list that match this strike (attacker + attack in `when`, defender in `target`). */
function matching(list, ctx, attacker, target, attack, opts) {
    if (!list?.length) return [];
    const A = facts(ctx, attacker), T = facts(ctx, target), a = attackFacts(attack, opts);
    return list.filter((x) => holds(A, x.when) && attackHolds(a, x.when) && holds(T, x.target));
}

/**
 * The crit of this strike under the lab rule, nothing rolled: {capable, chance (0..1), mult, sources, ambush}; null
 * without lab_rules.crit (then resolveStrike keeps the product's Ambush crit).
 */
export function critProfile(ctx, attacker, target, attack, opts) {
    const rule = labRules(ctx.content)?.crit;
    if (!rule) return null;
    const src = matching(rule.sources, ctx, attacker, target, attack, opts);
    const capable = src.some((s) => (s.chance || 0) > 0 || s.enables);
    const sum = (k) => src.reduce((n, s) => n + (s[k] || 0), 0);
    const base = rule.multiplier ?? ctx.content.rules.crit.multiplier;
    const mult = base + sum('mult_add');
    let pct = capable ? (sum('chance') + sum('pp')) * (1 + sum('rel') / 100) : 0;
    // ambush.side 'pc': the variant is his alone, a foe's Ambush keeps the product's guaranteed crit
    const ambRule = rule.ambush && (!rule.ambush.side || rule.ambush.side === facts(ctx, attacker).side) ? rule.ambush : null;
    const amb = opts.ambush ? { mode: 'product', ...(ambRule || {}) } : null;
    if (amb?.mode === 'pp') pct += amb.pp ?? 50;
    pct = Math.max(0, Math.min(rule.cap ?? 100, pct));
    return { capable: capable || amb?.mode === 'pp', chance: pct / 100, mult, sources: src.map((s) => s.id), ambush: amb, productMult: ctx.content.rules.crit.multiplier };
}

/** The roll of the strike's crit (dice = the encounter's; nothing advances): {crit, mult, kind} or null for none. */
export function rollCrit(prof, dice, salt = 0) {
    const u = (k) => uniform((dice.seed ^ CRIT_SALT ^ Math.imul(k + 1, 0x85ebca6b) ^ salt) >>> 0, Math.max(0, dice.n - 1));
    const regular = prof.chance > 0 && u(0) < prof.chance;
    const a = prof.ambush;
    if (!a) return regular ? { kind: 'regular', mult: prof.mult } : null;
    switch (a.mode) {
        case 'product': return { kind: 'ambush', mult: prof.productMult };
        case 'guaranteed': return { kind: 'ambush', mult: prof.mult };
        case 'guaranteed_bonus': return { kind: 'ambush', mult: prof.mult + (a.mult_add ?? 0.5) };
        case 'product_roll': {
            // the product's guaranteed ×1.5, and his regular roll on top: a crit of his own multiplies again (or adds)
            const m = prof.productMult;
            if (!regular) return { kind: 'ambush', mult: m };
            return { kind: 'ambush_double', mult: a.stack === 'add' ? m + (prof.mult - 1) : m * prof.mult };
        }
        case 'pp': return regular ? { kind: 'ambush_pp', mult: prof.mult } : null;
        case 'roll': { const own = u(1) < (a.roll ?? 50) / 100; return regular || own ? { kind: regular && own ? 'ambush_roll_both' : regular ? 'regular' : 'ambush_roll', mult: prof.mult } : null; }
        case 'guaranteed_roll': {
            if (!regular) return { kind: 'ambush', mult: prof.mult };
            const m = prof.mult;
            return { kind: 'ambush_double', mult: a.stack === 'add' ? m + (m - 1) : m * m };
        }
        default: throw new Error(`lab_rules.crit.ambush.mode ${a.mode} is unknown`);
    }
}

/** The part of the crit that is certain (a guaranteed Ambush crit), 1 without: what the preview's range includes. */
export function guaranteedMult(prof) {
    const a = prof?.ambush;
    if (!a) return 1;
    return { product: prof.productMult, guaranteed: prof.mult, guaranteed_bonus: prof.mult + (a.mult_add ?? 0.5), guaranteed_roll: prof.mult, product_roll: prof.productMult }[a.mode] ?? 1;
}

/** Expected damage factor of the crit for the HUD (the player knows his own chance and multiplier): 1 + p(M − 1). */
export function critExpectation(prof) {
    if (!prof) return 1;
    if (prof.ambush?.mode === 'product_roll') return prof.productMult * (1 - prof.chance) + prof.chance * (prof.ambush.stack === 'add' ? prof.productMult + prof.mult - 1 : prof.productMult * prof.mult);
    if (prof.ambush && ['product', 'guaranteed', 'guaranteed_bonus'].includes(prof.ambush.mode)) {
        const m = prof.ambush.mode === 'product' ? prof.productMult : prof.ambush.mode === 'guaranteed_bonus' ? prof.mult + (prof.ambush.mult_add ?? 0.5) : prof.mult;
        return m;
    }
    if (prof.ambush?.mode === 'guaranteed_roll') return prof.mult * (1 - prof.chance) + prof.chance * (prof.ambush.stack === 'add' ? 2 * prof.mult - 1 : prof.mult * prof.mult);
    let p = prof.chance;
    if (prof.ambush?.mode === 'roll') p = 1 - (1 - p) * (1 - (prof.ambush.roll ?? 50) / 100);
    return 1 + p * (prof.mult - 1);
}

/** Final damage ±% and defence of a strike by lab_rules.mods: {pct, def, mdef, ids}. */
export function strikeMods(ctx, attacker, target, attack, opts) {
    const rules = labRules(ctx.content);
    const list = matching(rules?.mods, ctx, attacker, target, attack, opts);
    const out = { pct: list.reduce((n, x) => n + (x.dmg_pct || 0), 0), def: list.reduce((n, x) => n + (x.def || 0), 0), mdef: list.reduce((n, x) => n + (x.mdef || 0), 0), ids: list.map((x) => x.id) };
    // lab_rules.level_gap {pct, cap}: damage ±pct per level the attacker stands above/below the target (capped), both
    // sides alike: the level DIFFERENCE as its own factor, independent of how the curves grow
    const g = rules?.level_gap;
    if (g) {
        const d = Math.max(-(g.cap ?? 10), Math.min(g.cap ?? 10, (attacker.fixed.level || 1) - (target.fixed.level || 1)));
        if (d) { out.pct += d * g.pct; out.ids.push(`level_gap ${d > 0 ? '+' : ''}${d}`); }
    }
    return out;
}

/** A skill's cost ±% by lab_rules.cost (on the person who uses it when known): the summed pct, 0 without the rule. */
export function costPct(content, skill, user = null) {
    const list = labRules(content)?.cost;
    if (!list?.length || !skill) return 0;
    const cls = user?.class ?? String(skill.id || '').split('.')[0];
    const a = { skill: skill.id, uses: skill.attack?.uses, damage_type: skill.attack?.damage_type, tags: skill.tags || [], area: !!skill.effects?.some((e) => e.kind === 'area'), opening: false, natural: false };
    return list.filter((x) => has(x.when?.class, cls) && has(x.when?.resource, skill.cost?.resource) && attackHolds(a, x.when && { ...x.when, class: undefined, resource: undefined })).reduce((n, x) => n + x.pct, 0);
}

/** The hit chance of a strike under lab_rules.hit (0..1), null without the rule. Creatures read a stat by level. */
export function hitChance(ctx, attacker, target, attack) {
    const rule = labRules(ctx.content)?.hit;
    const r = rule?.[attack.damage_type === 'magical' ? 'magical' : 'physical'];
    if (!r) return null;
    const cs = rule.creature_stat || { base: 5, per_level: 0.5 };
    const stat = (c, k) => c.fixed.stats?.[k] ?? Math.floor(cs.base + cs.per_level * ((c.fixed.level || 1) - 1));
    const pct = r.base + (r.per_point ?? 1) * (stat(attacker, r.stat) - stat(target, r.vs));
    return Math.max(r.min ?? 50, Math.min(r.max ?? 100, pct)) / 100;
}

export function rollHit(chance, dice) {
    return uniform((dice.seed ^ HIT_SALT) >>> 0, Math.max(0, dice.n - 1)) < chance;
}
