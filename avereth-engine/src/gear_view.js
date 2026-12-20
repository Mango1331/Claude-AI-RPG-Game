// Pure projections for equipment, offers, rewards and the complete outfit draft.
// A conditional line describes a labelled example. It never mutates or starts a fight.
import { combatAmmo, pickSort } from './v4/ammo.js';
import { affordableUses, deriveCharacter, sheetNeed, sheetSprintCost, sheetSneakPct } from './derived.js';
import { skillOf } from './content.js';
import { gearFeature, gearLimits, limitResources } from './gear.js';
import { STRIKE_LIMITS, passiveTotals, passiveSnapshot, combatPassive, passiveRules, skillCostAmount, costReductionPct } from './passives.js';

export function fittedSheet(sheet,p,patch={}) {
    const item = {...p, ...patch, profile:p};
    return {...sheet,equipment:{...sheet.equipment,[p.slot]:item}};
}

export function burdenChanged(before,next,content) {
    return [before.sta,next.sta].every(Number.isFinite) &&
        (sheetSprintCost(before,content)!==sheetSprintCost(next,content) || sheetSneakPct(before,content)!==sheetSneakPct(next,content));
}

export function gearComparison(s,content,p,who='pc') {
    const before = s.entities[who]?.sheet;
    if (!before || !p?.slot) return [];
    const next = fittedSheet(before,p);
    limitResources(next,gearLimits(next,content));
    return compareEffects(s,content,before,next,{who});
}

function sample(sheet,content,def,skill) {
    const {condition:c} = def;
    const max = deriveCharacter(sheet,content).maxHp;
    const hp = c?.kind === 'hp_at_most_pct' ? Math.floor(max*c.pct/100) : sheet.hp;
    const actor = {fixed:{max_hp:max,passive:passiveSnapshot(sheet,content)}, current:{hp}};
    const always = passiveTotals(sheet,content);
    const combat = combatPassive(content,actor,()=>c?.kind==='foe_engaged',{skill,opening:c?.kind==='ambush_opening'});
    const x = def.effects[0];
    if (Object.hasOwn(STRIKE_LIMITS,x.kind)) return combat[x.kind] ?? 0;
    if (x.kind==='core_stat_bonus') return always.core[x.stat];
    if (x.kind==='resist') return combat.resist[x.damage_type];
    if (x.kind==='max_bonus') return always.max[x.resource];
    return always.stat[x.stat] + combat.stat[x.stat];
}

// Fitting and live combat share the current skill price, the named arrow sort
// and the whole-turn sprint cost. Sprinting grants no free shot or recovery.
function afterSprint(state,content,who,sh,price,skill) {
    if (sh.sta<price) return {text:'cannot sprint'};
    if (!skill) return {text:(sh.sta-price)+' STA'};
    const need=sheetNeed(skill,sh,content);
    if (need) return {text:'needs '+need};
    const cost=skillCostAmount(content,skill,sh.skills[skill.id].prof,passiveTotals(sh,content).cost,true);
    let loaded;
    if (skill.ammo) {
        const s={...state,entities:{...state.entities,[who]:{...state.entities[who],sheet:sh}}};
        const q=combatAmmo(s,content,who);
        const actor={name:'Archer',current:{...q,ammo_active:q.active}};
        const pick=pickSort(content,actor,skill,null,{pc:true});
        if (pick.illegal) return {text:'load or select arrows first'};
        loaded=q.ammo[pick.key];
    }
    const n=affordableUses(sh.sta-price,cost,loaded,skill.ammo?.qty);
    return {uses:n,text:(sh.sta-price)+' STA · '+(n==null?'no cost':n+'×')};
}

function compareBurden(state,content,who,before,next) {
    if (!burdenChanged(before,next,content)) return [];
    const was=sheetSprintCost(before,content), now=sheetSprintCost(next,content);
    const oldQuiet=sheetSneakPct(before,content), quiet=sheetSneakPct(next,content);
    const skills=Object.keys(next.skills || {}).map(id=>skillOf(content,id,state)).filter(skill=>
        skill?.attack && skill.cost?.resource==='sta' && skill.cost.amount>0 && before.skills?.[skill.id]);
    // Show one usable learned technique, preferring a change across a threshold.
    const options=skills.filter(skill=>!sheetNeed(skill,next,content)).map(skill=>({
        name:skill.name, old:afterSprint(state,content,who,before,was,skill), now:afterSprint(state,content,who,next,now,skill),
    }));
    const example=options.find(o=>o.old.uses!==o.now.uses) || options[0];
    const a=example?.old || afterSprint(state,content,who,before,was);
    const b=example?.now || afterSprint(state,content,who,next,now);
    return ['Sprint '+was+' → '+now+' STA · whole turn',
        'After sprint'+(example?' · '+example.name:'')+' · '+a.text+' → '+b.text,
        'Stealth AGI near creatures '+oldQuiet+'% → '+quiet+'%'];
}

export function compareEffects(state,content,before,next,{bindings=true,who='pc'}={}) {
    const result = compareBurden(state,content,who,before,next), caps = passiveRules(content).total;
    const costSkills = new Set();
    for (const slot of ['weapon','offhand','armor','clothing']) {
        const old = before.equipment?.[slot]?.profile, p = next.equipment?.[slot]?.profile;
        if (old?.piece_id === p?.piece_id) continue;
        if (old?.effects?.length) {
            result.push('Removed · '+gearFeature(old));
            const lost=old.effects[0], e=lost.effects[0];
            if (e.kind==='resist') {
                const from=sample(before,content,lost), to=sample(next,content,lost);
                result.push(`${e.damage_type} resistance${lost.condition?' when active':''} ${from}% → ${to}%`);
            }
        }
        if (!p?.effects?.length) continue;
        const def = p.effects[0], x = def.effects[0], c = def.condition;
        const without = {...next,equipment:{...next.equipment,[slot]:{...next.equipment[slot],profile:{...p,effects:[]}}}};
        result.push(gearFeature(p));
        if (x.kind === 'cost_reduction') {
            for (const id of Object.keys(next.skills||{})) {
                const skill = skillOf(content,id,state);
                if (!skill?.cost?.amount || skill.cost.resource !== x.resource || !skill.tags?.includes(x.tag)) continue;
                costSkills.add(id);
                const pct = sh => costReductionPct(content,passiveTotals(sh,content).cost,skill);
                const gain = pct(next)-pct(without);
                if (gain < x.pct) result.push(`${skill.name} · effective discount ${gain}% · cap ${caps.cost_reduction}%`);
            }
            if (!costSkills.size) result.push('No matching skill learned');
            continue;
        }
        const skill = c?.kind === 'skill_in' ? skillOf(content,c.skills[0],state)
            : c?.kind === 'ambush_opening' ? {attack:{uses:'ATK',share:1}} : null;
        if (c?.kind === 'skill_in' && !next.skills?.[skill.id]) result.push('Skill not learned');
        const value = sh => sample(sh,content,def,skill);
        const total = value(next), gain = total-value(without);
        const unit = {resist:'%',crit_pp:' pp',siphon:'%',refund:' MP/STA'}[x.kind] || '';
        // The multiplier is stored in hundredths. Keep comparison and capping in integer units.
        const format = n => x.kind === 'crit_power' ? (n / 100).toFixed(2) : String(n);
        const cap = STRIKE_LIMITS[x.kind] ?? caps[x.kind];
        const scope = c ? 'When active' : 'Effective';
        result.push(`${scope} +${format(gain)}${unit} · combined bonus ${format(value(before))} → ${format(total)}${unit}` +
            (gain < (x.value ?? x.pct) ? ` · capped at ${format(cap)}${unit}` : ''));
    }
    const a=passiveTotals(before,content), b=passiveTotals(next,content);
    if (bindings) for (const id of Object.keys(next.skills || {})) {
        const skill = skillOf(content, id, state);
        const was = sheetNeed(skill, before, content), now = sheetNeed(skill, next, content);
        if (was !== now) result.push(`${skill.name} · ${now ? 'needs ' + now : 'available'}`);
    }
    if (!costSkills.size && !result.length) return result;
    for (const [id,t] of Object.entries(next.skills||{})) {
        const skill=skillOf(content,id,state);
        if (!skill?.cost?.amount) continue;
        const cost = mods => skillCostAmount(content,skill,t.prof,mods.cost,true);
        const first=cost(a), last=cost(b);
        if (costSkills.has(id) || first!==last)
            result.push(`${skill.name} · ${first} → ${last} ${skill.cost.resource.toUpperCase()}${first===last?' (unchanged after rounding or cap)':''}`);
    }
    const from = gearLimits(before,content), to = gearLimits(next,content);
    for (const r of ['hp','mp','sta']) if (from[r]!==to[r])
        result.push(`${r.toUpperCase()} ${before[r]}/${from[r]} → ${Math.min(before[r],to[r])}/${to[r]}`);
    return result;
}
