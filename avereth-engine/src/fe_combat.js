// Experimental F/E rules. The attack and the equipped effects are the sources, never a class filter.
// Chances are whole percentage points. Values from a technique supersede a plain weapon's chance.
const techniques = {
    'warrior.heavy_slash': {chance:6,mult:2.1},
    'warrior.power_strike': {chance:8,mult:2.25},
    'rogue.piercing_thrust': {chance:15,mult:1.55},
    'rogue.razor_cut': {chance:12,mult:1.5},
    'rogue.twin_fang': {chance:18,mult:1.5},
    'mage.flame_lance': {chance:6,mult:1.5},
    'mage.arcane_bolt': {chance:12,mult:1.5},
    'mage.thunderstone': {chance:14,mult:1.6},
};
const weapons = {
    precision: {chance:6,mult:1.5},
    heavy_melee: {chance:4,mult:2},
};
const points = (content, fighter, stat) => Math.max(0,
    Math.floor(((fighter.fixed.stats?.[stat] || 0) - content.rules.human_baseline[stat]) / 5));

/** The common strike preview/actual profile, also for the optional passive-only experiment. */
export function feCrit(content, fighter, {skill, area, ambush, edge, buffPowerPct}) {
    const rules = content.rules.fe?.combat;
    if (rules?.crit === false || area || skill?.item || (!rules && !edge?.crit_pp)) return null;
    // Unaware targets still take the normal guaranteed multiplier. Do not double-roll an enemy ambush.
    if (ambush && (fighter.side === 'hostile' || rules?.ambushRoll === false)) return null;
    const sources = [];
    let base;
    if (rules && fighter.model === 'creature') {
        // Elites press an early advantage. A boss becomes dangerous again when wounded.
        const type = fighter.fixed.type, wounded = fighter.current.hp * 2 <= fighter.fixed.max_hp;
        if (type === 'elite' && !wounded) base = {chance:rules.elite ?? 8,mult:1.4};
        if (type === 'boss' && wounded) base = {chance:rules.boss ?? 11,mult:1.55};
        if (base) sources.push(type);
    } else if (rules && skill) {
        const source = skill.base_skill || skill.id;
        base = rules.skills?.[source] ?? techniques[source];
        if (base) sources.push(source);
        else if (skill.attack.uses === 'ATK' && skill.attack.share > 0) {
            base = weapons[fighter.fixed.weapon_family];
            if (base) sources.push(fighter.fixed.weapon_family);
        }
    }
    // Tune the technique or weapon only. Acquired bonuses and creature phases are independent.
    let pct = base?.chance ?? 0;
    if (skill && rules) {
        pct *= (rules.critScale ?? 100) / 100;
        if (skill.strikes > 1) pct *= (rules.twinScale ?? 100) / 100;
    }
    pct += edge?.crit_pp || 0;
    if (!pct) return null;
    if (edge?.crit_pp || edge?.crit_power) sources.push(...edge.names);
    if (rules && skill) {
        const precision = Math.min(12, points(content, fighter, 'PER') * (rules.precision ?? 1));
        if (precision) { pct += precision; sources.push('PER'); }
        if (buffPowerPct > 0) { pct += 10; sources.push('prepared'); }
    }
    const chance = Math.round(Math.max(0, Math.min(100, rules?.cap ?? 45, pct))) / 100;
    if (!chance) return null;
    const productMult = content.rules.crit.multiplier;
    const mult = (base?.mult ?? productMult) + (edge?.crit_power ?? 0) / 100;
    // Subtract the guaranteed share from the budget first. The ceiling holds for the combined strike,
    // including Heavy Slash, a critical weapon or an acquired passive with additional critical power.
    const extra = ambush ? productMult - 1 : 0;
    const capped = Math.max(1, Math.min(mult, (rules?.maxMult ?? 2.4) - extra));
    return { capable:true, chance, sources, mult:capped, productMult, ambush:ambush ? {mode:'product_roll',stack:'add'} : null };
}

/** Book exactly one independent critical roll per qualifying strike in the campaign's regular stream. */
export function rollFeCrit(profile, dice, rec, actor) {
    rec.crit_roll = dice.d100(`critical ${actor}->${rec.target}`);
    const success = rec.crit_roll <= Math.round(profile.chance * 100);
    if (!profile.ambush) return success ? { kind:'regular', mult:profile.mult } : null;
    return success ? { kind:'ambush_double', mult:profile.productMult + (profile.mult - 1) }
        : { kind:'ambush', mult:profile.productMult };
}

export function feDefense(content, target) {
    return points(content, target, 'WIL') * (content.rules.fe?.combat?.resolve ?? 0);
}

export function feGap(rules, attacker, target) {
    const cap = rules.gapCap ?? 6;
    const gap = Math.max(-cap, Math.min(cap, attacker.fixed.level - target.fixed.level));
    return gap * (rules.gap ?? 3);
}

/** Settle once per attack. Only actual hostile HP loss counts. No leech on overkill or barrier damage.
 * Refund only MP/STA already spent on this action, never a net gain. No payment on an item throw. */
export function feRecover(actor, record, edge, hostile) {
    if (!edge || record.item || !(edge.siphon || edge.refund)) return;
    const hits = record.strikes.filter(hit => hostile(hit.target));
    const pools = actor.current;
    if (edge.siphon) {
        const taken = hits.reduce((n, hit) => n + hit.hp_before - hit.hp_after, 0);
        const hp = Math.min(Math.floor(taken * edge.siphon / 100),
            Math.floor(actor.fixed.max_hp * 8 / 100), actor.fixed.max_hp - pools.hp);
        if (hp > 0) {
            record.siphon_change = {resource:'hp', amount:hp, before:pools.hp, after:pools.hp+hp};
            pools.hp += hp;
            record.siphon = hp;
        }
    }
    if (edge.refund && record.cost && hits.some(hit => hit.defeated)) {
        const {resource, amount} = record.cost;
        const before = pools[resource];
        const refund = Math.min(edge.refund, amount);
        pools[resource] += refund;
        record.refund = {resource, amount:refund, before, after:pools[resource]};
    }
    if (record.siphon || record.refund) record.passive = edge.names;
}
