// Experimental choices, indexed as ordinary content before creation. Their opportunity cost
// is a real slot in the two-skill kit. Costs, proficiency, interruption and targets use combat.js.
export function fieldTechniques(o) {
    if (!o) return [];
    function skill(id, name, tags, amount, band, base, scaling, effects, text, strikes = 1) {
        const cls = id.split('.')[0], mage = cls === 'mage';
        const scale = Object.entries(scaling).map(([stat, coef]) => ({ stat, coef, text:String(coef) }));
        const uses = mage ? 'MATK' : 'ATK', resource = mage ? 'mp' : 'sta';
        return {
            id, name, class:cls, basic:false, category:'Offensive', rank:'F', complexity:1, tags,
            type_text: mage ? 'Physical / Projectile' : 'Physical / Melee', cost:{resource, amount}, ammo:null,
            range:{band, extra_band:effects.some(e => e.kind === 'extra_band'), area:null},
            attack:{base, scaling:scale, uses, share:1 / strikes, damage_type:'physical'},
            strikes, effects, effect_text:text,
            source_text: name + ' [Offensive]\nPhysical · ' + band + ' · ' + amount + ' ' + resource.toUpperCase()
                + '\n' + strikes + ' × (' + [base, ...scale.map(s => s.stat + ' × ' + s.coef), uses + ' × ' + (1 / strikes)].join(' + ') + ')\n' + text,
        };
    }
    const ward = o.ward ?? 8;
    return [
        skill('warrior.stormstep', 'Storm Step', ['Martial','Mobility'], o.stepCost ?? 13, 'ENGAGED',
            8, {STR:1.125, WIL:0.5}, [{kind:'extra_band'}, {kind:'post_attack_temp_mdef',flat:ward,until:'own_next_turn'}],
            'Close an extra band. After the strike gain ' + ward + ' MDEF until your next turn. Does not stack with itself.'),
        skill('mage.thunderstone', 'Thunderstone', ['Arcane'], o.stoneCost ?? 12, 'SHORT',
            12, {INT:1.375, WIL:1}, [], 'Hurl a stone with magic. Uses MATK against physical DEF at short range.'),
        skill('rogue.twin_fang', 'Twin Fang', ['Precision'], o.fangCost ?? 12, 'ENGAGED',
            o.fangBase ?? 6, {AGI:0.5, PER:0.625}, [], 'Two precise cuts. Armor applies to each. Stop on defeat.', 2),
    ];
}
