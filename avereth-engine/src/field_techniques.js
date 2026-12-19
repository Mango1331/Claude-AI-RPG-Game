// Experimental choices, indexed as ordinary content before creation. Their opportunity cost
// is a real slot in the two-skill kit. Costs, proficiency, interruption and targets use combat.js.
export function fieldTechniques(o) {
    if (!o) return [];
    function skill(id, name, tags, amount, band, base, scaling, effects, text, strikes = 1) {
        const cls = id.split('.')[0], mage = cls === 'mage';
        const scale = Object.entries(scaling).map(([stat, coef]) => ({ stat, coef, text:String(coef) }));
        const uses = mage ? 'MATK' : 'ATK', resource = mage ? 'mp' : 'sta';
        return {
            id, name, class:cls, basic:false, category:'Offensive', rank:'F', complexity:2, tags,
            ...(cls === 'rogue' ? {weapon_families:['precision']} : cls === 'warrior' ? {weapon_families:['precision','melee','heavy_melee']} : {}),
            type_text: mage ? 'Physical / Projectile' : 'Physical / Melee', cost:{resource, amount}, ammo:null,
            range:{band, extra_band:effects.some(e => e.kind === 'extra_band'), area:null},
            attack:{base, scaling:scale, uses, share:1 / strikes, damage_type:'physical'},
            strikes, effects, effect_text:text,
            source_text: [
                name+' [Offensive]', 'Rank: F', 'Complexity: 2', 'Tags: '+tags.join(', '),
                'Type: Physical / '+(mage ? 'Projectile' : 'Melee'), 'Base Power: '+base,
                'Scaling: '+scale.map(s=>s.stat+' × '+s.text).join(' + '),
                'Uses: '+(strikes>1 ? (100/strikes)+'% of '+uses+' per strike' : uses),
                'Cost: '+amount+' '+resource.toUpperCase(), 'Range: '+band, 'Effect: '+text,
            ].join('\n'),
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

// Resolve the selected rules before indexing. A single skill definition then feeds the
// HUD, narrator, movement validation, paid cost and every combatant using that skill.
export function fieldProfile(skill, rules) {
    if (!rules) return skill;
    let {cost, attack, effects, range, effect_text, source_text} = skill;
    if (skill.basic && attack?.uses === 'ATK' && (rules.basicCost != null || rules.basicBase != null)) {
        cost = {...cost,amount:rules.basicCost ?? cost.amount};
        attack = {...attack,base:attack.base+(rules.basicBase ?? 4)-4};
        source_text = source_text.replace(/^Base Power: .*$/m,'Base Power: '+attack.base);
    } else if (skill.id === 'warrior.guard' && (rules.guardMinor || rules.guardScale != null || rules.guardCost != null)) {
        cost = {...cost,amount:rules.guardCost ?? cost.amount};
        effects = effects.map(e=>({...e,coef:rules.guardScale ?? e.coef}));
        effect_text = (rules.guardMinor ? 'Secondary' : 'Primary')+' action. Gain '+effects[0].base+
            ' + floor(VIT × '+effects[0].coef+') DEF until the start of your next turn.';
        source_text = source_text.replace(/Effect:[\s\S]*$/,'Effect: '+effect_text);
    } else if (skill.id === 'rogue.evasive_step' && rules.stepPct != null) {
        effects = effects.map(e=>e.kind === 'incoming_damage_reduction' ? {...e,pct:rules.stepPct} : e);
        effect_text = effect_text.replace('25%',rules.stepPct+'%');
        source_text = source_text.replace('25%',rules.stepPct+'%');
    } else if (rules.approach === false && ['warrior.stormstep','warrior.charge'].includes(skill.id)) {
        range = {...range,extra_band:false};
        effects = effects.filter(e=>e.kind !== 'extra_band');
        const text = skill.id === 'warrior.charge' ? 'Requires contact after normal movement.' :
            effect_text.replace('Close an extra band. ', '');
        source_text = source_text.replace(effect_text,text);
        effect_text = text;
    } else return skill;
    source_text = source_text.replace(/^Cost: .*$/m,'Cost: '+cost.amount+' '+cost.resource.toUpperCase());
    return {...skill,cost,attack,effects,range,effect_text,source_text};
}

// Keep the archived Core transcription unchanged. The System indexes the
// effective rules of this campaign, including the actual starter cards.
export function fieldRules(content, entry) {
    const fe = content.rules.fe, r = fe?.combat;
    if (!fe) return entry;
    let {text} = entry;
    if (r && r.crit !== false) {
        const chance = r.cap ?? 45, ceiling = r.maxMult ?? 2.4;
        const roll = 'A legal attack connects without a Hit roll. Only a qualifying single-target strike rolls one critical d100 after variance. '
            + 'Technique or weapon, active equipment and passives can enable it. Chance is capped at '+chance+'%, total damage multiplier at ×'+ceiling+'.';
        const opening = 'A true Ambush Opening Action guarantees ×1.50 on every strike. '
            + (r.ambushRoll === false ? 'No additional critical roll on this action.'
                : 'Eligible character strikes may add only their regular critical bonus up to ×'+ceiling+' total. Hostile ambushes receive no additional roll.');
        switch (entry.id) {
            case 'core.2':
                text = text.replace('Initiative and scales only precise and ranged attacks',
                    'Initiative, can improve an existing critical chance and scales the raw power of precise and ranged attacks');
                if (r.resolve) text += '\n\nFor each full 5 WIL above baseline, gain '+r.resolve+' MDEF against magical attacks.';
                break;
            case 'core.9':
                text = text.replace('Attacks roll no Hit and no Crit (Core #10, #11).', roll);
                break;
            case 'core.11':
                text = text.replace('Critical Damage ×1.50, only for the attacks of a true Ambush Opening Action (Core #24).',
                    'Apply the critical multiplier recorded by the engine (Core #24 for a true ambush).')
                    .replace('There is no Crit Chance and no Crit roll.',roll)
                    .replace(/^A Critical Hit happens only .*$/m,opening);
                if (r.gap ?? 3) text += '\n\nLevel difference changes final damage by '+(r.gap ?? 3)
                    +'% per level, up for a higher-level attacker and down for a lower-level attacker, up to '+(r.gapCap ?? 6)+' levels.';
                break;
            case 'core.27':
                text = text.replace(/^Only the strikes of a true Ambush .*$/m,roll+' '+opening)
                    .replace('Ambush Crit x1.5 if eligible','recorded Critical Damage if eligible');
                break;
            case 'core.29':
                text = text.replace('no Hit or Crit roll was made','no Hit roll, and exactly one critical roll per qualifying strike');
                break;
        }
    }
    if (entry.id==='core.10' && (fe.belt || r?.guardMinor)) {
        const options = ['an ordinary step'];
        if (fe.belt) options.push('a restorative item');
        if (r?.guardMinor) options.push('Guard');
        text += '\n\nOne major and one minor action per turn. Only one secondary action fits, including '
            + options.slice(0,-1).join(', ')+' or '+options.at(-1)+'. Flee and sprint take the whole turn.';
    }
    if (fe.arsenal) {
        if (entry.id==='system.12') text = text.replace('six exact starter Skills','available starter Skills');
        if (entry.id==='content.6.r2') {
            text = text.replace('pool of six','starter pool');
            if (fe.economy?.lessons) text = text.replace(/These starter pools are the only prewritten Skills: .*?\(no hidden later catalog, no former class's Skills as a learn list\)\./,
                'Further skills come from actual lessons and developments offered by the engine.');
            for (const id of ['warrior.stormstep','mage.thunderstone','rogue.twin_fang']) {
                const skill = content.skills.get(id);
                if (skill) text += '\n\n'+skill.source_text;
            }
        }
    }
    return text===entry.text ? entry : {...entry,text};
}
