// PROVISIONAL gear-utility proxy (replaced by the Tactical Simulation Lab, see combat_interface.mjs).
// It uses the product's numbers (derived HP/DEF rules, class skill formulas, monster scaling, damage floor), but not the
// combat engine: a one-against-one exchange of the class's main rotation against the content's XP reference creature
// at the PC's own level. Output: "efficiency" = turns the PC survives / turns it needs to kill. Gear value is expressed
// as LEVEL EQUIVALENTS: how many levels of growth give the same efficiency gain (a common currency for weapons, armour,
// shields and effects). Never a balance verdict; a ranking and an order of magnitude.

export const CLASS_MODEL = {
    // start 5 everywhere, +1 to the favoured pair at class choice, then 5 points per level (assumed human allocation:
    // the recordings show players putting most into the main stat and some into VIT/WIL)
    warrior: { favored: ['STR', 'VIT'], per_level: { STR: 3, VIT: 2 }, rotation: [['warrior.heavy_slash', 0.6], ['warrior.basic_attack', 0.4]], slots: ['weapon', 'armor', 'offhand'] },
    mage: { favored: ['INT', 'WIL'], per_level: { INT: 3, VIT: 1, WIL: 1 }, rotation: [['mage.flame_lance', 0.35], ['mage.arcane_bolt', 0.35], ['mage.basic_attack', 0.3]], slots: ['weapon', 'armor'] },
    rogue: { favored: ['AGI', 'PER'], per_level: { AGI: 3, VIT: 1, PER: 1 }, rotation: [['rogue.razor_cut', 0.6], ['rogue.basic_attack', 0.4]], slots: ['weapon', 'armor'] },
};

// share of a fight in which an effect's condition holds (assumption; the Tactical Lab measures these)
export const CONDITION_SHARE = {
    foe_engaged: { warrior: 0.85, rogue: 0.8, mage: 0.3 },
    hp_at_most_pct: { warrior: 0.25, rogue: 0.25, mage: 0.25 },
    ambush_opening: { warrior: 0.08, rogue: 0.15, mage: 0.05 },
    skill_in: { warrior: 0, rogue: 0, mage: 0.35 },
};
const PHYSICAL_SHARE_OF_INCOMING = 0.75; // most F/E foes strike physically

export function makePower(P, { conditionShares = [] } = {}) {
    for (const r of conditionShares) (CONDITION_SHARE[r.condition] ||= {})[r.cls] = r.share;
    const rawSkills = P.content.skills; // Map id -> skill (product content pack)
    const der = P.rules.derived;
    const sc = P.monsters.scaling;
    const ref = P.rules.xp.strength.reference; // the content's ordinary creature
    const floor = P.rules.damage.defense_floor_share;

    function stats(cls, level) {
        const m = CLASS_MODEL[cls];
        const s = { STR: 5, VIT: 5, AGI: 5, INT: 5, PER: 5, WIL: 5 };
        for (const f of m.favored) s[f] += 1;
        for (const [k, v] of Object.entries(m.per_level)) s[k] += v * (level - 1); // continuous in level for interpolation
        return s;
    }
    function foe(level, type = 'normal') {
        const g = level - 1;
        let f = { hp: ref.hp * (1 + sc.hp.coef * g), atk: ref.atk * (1 + sc.atk.coef * g), def: Math.max(0, (ref.def + 1) * (1 + sc.def.coef * g) - 1), mdef: Math.max(0, (ref.mdef + 1) * (1 + sc.mdef.coef * g) - 1) };
        if (type !== 'normal') { const m = P.monsters[type]; f = { hp: f.hp * m.hp, atk: f.atk * m.atk, def: f.def * m.def, mdef: f.mdef * m.mdef }; }
        return f;
    }
    /** gear: {atk, matk, def, mdef} totals; fx: aggregated effect terms (see effectTerms). */
    function efficiency(cls, level, gear, fx = {}, foeLevel = level, foeType = 'normal') {
        const m = CLASS_MODEL[cls];
        const s = stats(cls, level);
        const f = foe(foeLevel, foeType);
        const hp = der.max_hp.base + level * der.max_hp.per_level + s.VIT * der.max_hp.per_vit + (fx.hp || 0);
        const def = s.VIT / der.base_def_divisor /* product floors; continuous here for a smooth level scale */ + (gear.def || 0) + (fx.def || 0);
        const mdef = s.WIL / der.base_mdef_divisor + (gear.mdef || 0) + (fx.mdef || 0);
        let dmg = 0;
        for (const [id, w] of m.rotation) {
            const sk = rawSkills.get(id);
            const a = sk.attack;
            let raw = a.base + a.scaling.reduce((n, t) => n + s[t.stat] * t.coef, 0);
            const usesM = a.uses === 'MATK';
            raw += ((usesM ? (gear.matk || 0) + (fx.matk || 0) : (gear.atk || 0) + (fx.atk || 0)) + (fx.skill?.[id] || 0)) * (a.share ?? 1);
            raw *= 1 + (fx.offense_pct || 0);
            const d = usesM ? f.mdef : f.def;
            dmg += w * Math.max(raw - d, raw * floor);
        }
        const inPhys = Math.max(f.atk - def, f.atk * floor) * (1 - (fx.resist_physical || 0));
        const inMag = Math.max(f.atk - mdef, f.atk * floor) * (1 - (fx.resist_magical || 0));
        const taken = PHYSICAL_SHARE_OF_INCOMING * inPhys + (1 - PHYSICAL_SHARE_OF_INCOMING) * inMag;
        const ttk = f.hp / dmg, ttl = hp / taken;
        return { eff: ttl / ttk, ttk, ttl, hp, def, mdef, dmg, taken };
    }
    /** Level equivalents of a gear change: Δ such that efficiency(level+Δ, before) = efficiency(level, after), the foe
     * held at `level` (the work a PC of that level takes). */
    function levelEquivalent(cls, level, before, after, fxBefore = {}, fxAfter = {}) {
        const target = efficiency(cls, level, after, fxAfter).eff;
        const e = (L) => efficiency(cls, L, before, fxBefore, level).eff;
        let lo = level - 20, hi = level + 40;
        if (e(hi) < target) return hi - level;
        for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; (e(mid) < target ? (lo = mid) : (hi = mid)); }
        return (lo + hi) / 2 - level;
    }
    /** An equipment effect's terms for the proxy, with its condition's share for the class. */
    function effectTerms(eff, cls) {
        const share = eff.condition ? (CONDITION_SHARE[eff.condition.kind]?.[cls] ?? 0.3) : 1;
        const t = { skill: {} };
        for (const x of eff.effects) {
            if (x.kind === 'stat_bonus') {
                if (eff.condition?.kind === 'skill_in') for (const sid of eff.condition.skills) t.skill[sid] = (t.skill[sid] || 0) + x.value; // only in that skill, share via rotation
                else t[x.stat.toLowerCase()] = (t[x.stat.toLowerCase()] || 0) + x.value * share;
            } else if (x.kind === 'resist') t[`resist_${x.damage_type}`] = (t[`resist_${x.damage_type}`] || 0) + (x.pct / 100) * share;
            else if (x.kind === 'max_bonus' && x.resource === 'hp') t.hp = (t.hp || 0) + x.value * share;
            else if (x.kind === 'max_bonus') {
                // a larger MP/STA pool: more uses of the stronger skill before the fallback; valued as a small offense gain
                const pool = x.resource === 'mp' ? 80 : 100;
                t.offense_pct = (t.offense_pct || 0) + 0.25 * (x.value / pool) * share;
            } else if (x.kind === 'cost_reduction') t.offense_pct = (t.offense_pct || 0) + 0.25 * (x.pct / 100) * share;
        }
        return t;
    }
    /** Gear totals of a set of profiles. */
    const totals = (pieces) => pieces.reduce((g, p) => ({ atk: g.atk + (p?.atk || 0), matk: g.matk + (p?.matk || 0), def: g.def + (p?.def || 0), mdef: g.mdef + (p?.mdef || 0) }), { atk: 0, matk: 0, def: 0, mdef: 0 });
    const mergeFx = (list) => list.reduce((a, t) => { for (const [k, v] of Object.entries(t)) { if (k === 'skill') { for (const [s, n] of Object.entries(v)) a.skill[s] = (a.skill[s] || 0) + n; } else a[k] = (a[k] || 0) + v; } return a; }, { skill: {} });
    return { stats, foe, efficiency, levelEquivalent, effectTerms, totals, mergeFx };
}
