import {partsFor,illuminate} from './combat-parts.js';
// Display vocabulary only. Times in milliseconds on the scene clock. The
// third interval leaves space for recovery, hit reaction and reading the HP.
// No range check, target selection, action cost or random roll lives here.
const beat = (windup,contact,release,sound=null,scale=1) => ({windup,contact,release,sound,scale});
const timing = {
    slash:    beat(680,1060,1530,'slash'),
    heavy:    beat(1390,1810,2020,'heavy',1.23),
    guard:    beat(610,1020,1580,'guard'),
    cleave:   beat(1080,1610,1980,'cleave',1.15),
    quick:    beat(440,730,1390,'quick',.86),
    charge:   beat(660,1060,1710,'heavy',1.1),
    storm:    beat(845,1280,1810,'heavy',1.09),
    stone:    beat(1240,1880,1950,'heavy',1.08),
    fang:     beat(470,810,1300,'quick',.9),
    deflect:  beat(540,820,1420,'deflect'),
    spark:    beat(790,1410,1500,'bolt',.77),
    bolt:     beat(1110,1840,1720,'bolt'),
    ward:     beat(570,1480,1610,'ward'),
    flame:    beat(1580,2460,2130,'flame',1.16),
    wave:     beat(1530,2630,2230,'wave',1.18),
    blink:    beat(620,1300,1060,'blink'),
    focus:    beat(960,1950,1960,'focus',1.24),
    cut:      beat(560,890,1400,'slash',.92),
    razor:    beat(610,945,1550,'quick'),
    thrust:   beat(800,1140,1580,'thrust'),
    lunge:    beat(790,1300,1670,'thrust',1.12),
    dodge:    beat(320,850,1130,'dodge'),
    fan:      beat(930,1700,1760,'fan'),
    guarded:  beat(720,1130,1930,'slash'),
    bow:      beat(1040,1770,1520,'bow'),
    fist:     beat(510,840,1350,'strike',.82),
    strike:   beat(670,1030,1510,'strike'),
    walk:     beat(190,840,790,'step'),
    run:      beat(180,1110,1250,'sprint'),
    sidestep: beat(270,670,860,'dodge'),
    idle:     beat(320,670,680),
    victory:  beat(640,1110,1190),
    enter:    beat(160,750,920,'encounter'),
};

// Unique, authored gestures of the three active pools, not the old class
// defaults. A class's ordinary physical swing can follow its visible prop.
const fixed = {
    'warrior.bell_catch':'guard','warrior.wake_cut':'guarded','rogue.blind_angle':'dodge',
    'mage.folded_road':'blink','mage.forked_ember':'bolt','rogue.reedline_shot':'bow',
    'guardian.shield_strike':'charge','guardian.heavy_bash':'heavy','warrior.power_strike':'heavy',
    'duelist.precision_thrust':'thrust','duelist.lunge':'lunge','duelist.flurry':'fang',
    'mage.arcane_burst':'wave','item.scorchburst':'wave',
    'warrior.stormstep':'storm', 'mage.thunderstone':'stone', 'rogue.twin_fang':'fang',
    'warrior.basic_attack':'slash', 'warrior.heavy_slash':'heavy', 'warrior.guard':'guard',
    'warrior.cleave':'cleave', 'warrior.quick_slash':'quick', 'warrior.charge':'charge', 'warrior.deflect':'deflect',
    'mage.basic_attack':'spark', 'mage.arcane_bolt':'bolt', 'mage.arcane_ward':'ward',
    'mage.flame_lance':'flame', 'mage.arcane_wave':'wave', 'mage.blink':'blink', 'mage.focused_ward':'focus',
    'rogue.basic_attack':'cut', 'rogue.razor_cut':'razor', 'rogue.piercing_thrust':'thrust',
    'rogue.long_lunge':'lunge', 'rogue.evasive_step':'dodge', 'rogue.fan_of_blades':'fan', 'rogue.guarded_cut':'guarded',
    'weapon.bow_shot':'bow', 'weapon.strike':'strike', 'weapon.unarmed_blow':'fist',
};
const aspects = new Set(['fire','ice','lightning','water','earth','wind','shadow','light','poison','nature','blood','sound']);
const magic = new Set(['stone','bolt','wave','spark','flame','ward','focus','blink']);
const projectiles = new Set(['stone','bolt','wave','spark','flame','bow','fan']);
const areas = new Set(['wave','cleave','fan']);

// An allowlisted projection of the public, executed skill. No free text
// (including its flavour), stat, formula, unspent strike or origin is copied.
export function motionOf(skill) {
    if (!skill || (skill.effects && !Array.isArray(skill.effects))) return null;
    const kinds = new Set((skill.effects || []).map(x=>x?.kind));
    const element = Array.isArray(skill.aspects) && skill.aspects.map(a=>String(a).toLowerCase()).find(a=>aspects.has(a));
    const magical = skill.attack?.damage_type==='magical';
    const area = kinds.has('area');
    const tags = Array.isArray(skill.tags) ? skill.tags : [];
    const precise = tags.includes('Precision');
    let shape;
    if (skill.attack) {
        if (magical) shape = area ? 'wave' : 'bolt';
        else if (skill.attack.damage_type==='physical') {
            if (skill.ammo) shape = 'bow';
            else if (skill.attack.uses==='MATK') shape = 'stone';
            else if (kinds.has('post_attack_temp_mdef')) shape = 'storm';
            else if (area) shape = skill.range?.band==='ENGAGED' ? 'cleave' : 'fan';
            else if (kinds.has('post_attack_temp_def')) shape = 'guarded';
            else if (skill.range?.extra_band) shape = precise ? 'lunge' : 'charge';
            else if (precise) shape = 'thrust';
            else shape = 'strike';
        }
    } else if (kinds.has('reposition')) shape = tags.includes('Arcane') ? 'blink' : 'dodge';
    else if (kinds.has('barrier')) shape = 'ward';
    else if (kinds.has('incoming_damage_reduction') || kinds.has('damage_reduction_next')) shape = 'deflect';
    else if (kinds.has('temp_def') || kinds.has('temp_mdef')) shape = 'guard';
    if (!shape && kinds.has('next_attack_buff')) shape='guard';
    if (!shape) return null;
    const complexity=skill.complexity===3 ? 1.15 : skill.complexity===2 ? 1.06 : 1;
    const accent=['S','A','B','C'].includes(skill.rank)?1.21:['D','E'].includes(skill.rank)?1.11:1;
    return {shape,element:element || null,area,scale:magical?Math.max(complexity,accent):complexity};
}

function physical(weapon, fallback) {
    switch (weapon) {
        case 'axe': case 'club': return 'heavy';
        case 'spear': return 'thrust';
        case 'knife': return 'cut';
        case 'sword': return 'slash';
        case 'staff': return 'thrust';
        case 'focus': return 'heavy';
        case 'unarmed': return 'fist';
        default: return fallback;
    }
}

function design(e,actor) {
    if (e.kind==='enter') return ['enter','action'];
    if (e.kind==='end') return [!e.pcDead && !e.pcEscaped && e.reason!=='negotiated' &&
        !e.escaped?.length && e.defeated?.length ? 'victory' : 'idle','action'];
    if (e.kind==='sidestep') return ['sidestep','action'];
    if (e.kind==='path' && !e.skill) return [e.via!=null || e.step==='sprint' ? 'run' : 'walk','action'];
    if (!['attack','skill','path'].includes(e.kind)) return ['idle','action'];
    if (Object.hasOwn(fixed,e.skill)) {
        const base = fixed[e.skill];
        if (['weapon.strike','warrior.basic_attack','rogue.basic_attack'].includes(e.skill))
            return [actor?.kind==='pc' && actor.weapon===''?'fist':physical(actor?.weapon,base),'fixed'];
        return [base,'fixed'];
    }
    // The two catalogue discharges have no Skill ID. Match only their
    // exact public receipt labels, never a hidden profile or narration.
    if (e.kind==='attack' && actor?.kind==='monster' && !e.skill && !e.item) {
        if (e.skillName==='Hex bolt') return ['bolt','fixed'];
        if (e.skillName==='Magical discharge') return ['spark','fixed'];
    }
    const form = e.motion?.shape;
    if (form && Object.hasOwn(timing,form)) return [form,'composed'];
    if (e.kind==='path') return ['walk','fallback'];
    if (e.kind==='attack') return [actor?.weapon==='bow' ? 'bow' : physical(actor?.weapon,'strike'),'fallback'];
    return ['idle','fallback'];
}

// 'strike' is zero-based among the actual hits on one target. A band
// including several figures gets a single beat and a single release.
export function recipeFor(e,actor,hits=[],strike=0,count=1,prior) {
    const [fx,source] = design(e,actor);
    const shot=fx==='bow' ? (strike?'return':count>1?'snap':({
        'ranger.quick_shot':'snap','ranger.aimed_shot':'aim','ranger.power_shot':'power','rogue.reedline_shot':'reed'
    })[e.skill] || (e.band==='LONG'?'highBow':'draw')):null;
    const base=shot==='snap'||shot==='return'?beat(695,1220,1160,'bow'):
        shot==='power'?beat(1040,1550,1520,'bow',1.14):
        shot==='reed'?beat(908,1530,1470,'bow'):timing[fx];
    const projectile = projectiles.has(fx);
    const composed = source==='composed' ? e.motion : null;
    const element = (e.skill==='mage.forked_ember'||e.skill==='item.scorchburst')?'fire':composed?.element || (fx==='stone' ? 'earth' : fx==='flame' ? 'fire' : magic.has(fx) ? 'arcane' : 'neutral');
    const scale = Math.min(1.35,base.scale*(composed?.scale || 1));
    const critical = hits.some(h=>h.critical);
    const impact = !hits.length ? null : hits.some(h=>h.absorbed>0) ? 'absorb' : critical ? 'critical' :
        element==='fire' ? 'burn' : ['heavy','cleave','charge','storm','stone'].includes(fx) ? 'impact' : 'hit';
    const charge = magic.has(fx) && base.windup>=900 && !strike ? 'cast' : null;
    // A follow-up springs from the preceding strike. Farther launches take
    // longer to cross the stage, independently of how many targets were hit.
    const extra = projectile ? e.band==='SHORT'?90:e.band==='MEDIUM'?210:e.band==='LONG'?360:0 : 0;
    const windup = strike ? Math.round(base.windup*.55) : base.windup;
    const contact = windup + base.contact-base.windup + extra;
    const recovery = hits.some(h=>h.defeated) ? Math.max(2560,base.release+750) :
        strike+1<count ? 780 : base.release;
    const duration = contact + recovery;
    const parts=partsFor(fx,element,scale);
    illuminate(parts,element,e.motion?.scale);
    // Keep family defaults for learned and generated actions. In particular a
    // spear thrust and the fixed Rogue attack can share a pose, but not a take.
    let variant=shot||undefined;
    if(fx==='bow' && ['piercing','barbed','frost'].includes(e.motion?.fletching))
        parts.fletching=e.motion.fletching;
    if(fx==='guard' && e.skill==='ranger.focus_aim')variant='sight';
    if(fx==='guard' && ['rogue.feint','duelist.feint'].includes(e.skill))variant='feint';
    if(fx==='guard' && e.skill==='guardian.bulwark')variant='low';
    if(fx==='dodge' && e.skill==='ranger.quickstep')variant='bound';
    if(fx==='bolt' && actor?.book)parts.sigil='dial';
    if(e.kind==='sidestep')variant='duck';
    if(source==='fixed')switch(e.skill){
        // Each beat corresponds to an actual strike in the receipt. No second cut on an early defeat.
        case 'warrior.bell_catch':variant='bell';break;
        case 'warrior.wake_cut':variant='wake';break;
        case 'rogue.blind_angle':variant='blind';break;
        case 'mage.folded_road':variant='fold';break;
        case 'mage.forked_ember':
            variant=strike?'soar':'dive';
            Object.assign(parts,{core:'firebird',path:strike?'high':'weave',impact:strike?'jet':'flare',sigil:'knot'});
            break;
        case 'guardian.shield_strike':variant='low';break;
        case 'guardian.heavy_bash':variant='shoulder';break;
        case 'duelist.flurry':
        case 'rogue.twin_fang':variant=strike ? 'rising':'falling';break;
        case 'mage.arcane_wave':parts.wave='rift';break;
        case 'warrior.cleave':variant='falling';break;
        case 'warrior.deflect':variant='high';break;
        case 'rogue.razor_cut':variant='cross';break;
        case 'rogue.piercing_thrust':variant='low';break;
        case 'rogue.long_lunge':
            // resultView emits a record's own approach immediately before
            // the action. Its final attack band alone is always ENGAGED.
            variant=prior?.kind==='path' && prior.when==='before' && prior.step==null &&
                prior.actor===e.actor && prior.round===e.round && prior.slot===e.slot &&
                prior.focus===e.target && e.target && Number.isFinite(prior.from) &&
                Number.isFinite(prior.to) && prior.from!==prior.to ? 'spring':'deep';
            break;
    }
    const drank=e.kind==='item'&&e.restore?.amount>0&&e.restore.after-e.restore.before===e.restore.amount;
    return {id:e.skill || 'action.'+e.kind,source,pose:drank?'ease':fx,fx,element,scale,projectile,area:areas.has(fx),
        windup,contact,duration,peak:(projectile ? windup : contact)/duration,
        parts,variant,sound:variant==='bell'?'rim':element==='fire'&&fx==='bolt'?'flame':base.sound,
        charge,impact,strike,count};
}

export function phaseAt(b,t) {
    return t<b.recipe.windup ? 'windup' : t<b.contact ? 'flight' : t<b.contact+430 ? 'impact' : 'fall';
}
