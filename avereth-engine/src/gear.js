// Catalogue -> immutable item snapshot. Reading, fitting and transferring never call mintGear.
import { hash32, clone, slug } from './util.js';
import { effectErrors, qualityBudget, passiveWhen, passiveEffects } from './passives.js';
import { deriveCharacter } from './derived.js';

// Special workshop patterns use the same validated snapshots as all other equipment.
// They are available only in the F/E market experiment and never reroll existing stock.
const workshopPatterns = [
    ['fe_needle', 'Split Second', 'crit_pp', 6, 'martial_weapon'],
    ['fe_hammer', 'Quarry Bell', 'crit_power', 20, 'martial_weapon'],
    ['fe_echo', 'Second Voice', 'refund', 2, 'arcane_focus'],
    ['fe_thorn', 'Thorn Thread', 'siphon', 4, 'light_armor'],
].map(([id,name,kind,value,base]) => ({
    definition: { id, name, quality:'ordinary', scope:'combat', effects:[{kind,value}] }, bases:[base],
}));

export function indexGear(content) {
    const cfg = content.gear.equipment_effects;
    const kinds = content.gear.instances.gear_kinds;
    const definitions = new Map(), pools = new Map(kinds.map(k => [k.id, []])), anchors = new Map();
    const check = (ok, id) => { if (!ok) throw new Error('Invalid equipment effect or anchor: ' + id); };
    check(cfg.version === 1 && cfg.ranks.every(r=>['F','E'].includes(r)), 'rank configuration');
    check([cfg.floor_chance,cfg.chance.superior,cfg.chance.exceptional].every(x=>Number.isFinite(x) && x>=0 && x<=1),'probability');
    const patterns = content.rules.fe?.economy?.market && content.rules.fe?.combat ? workshopPatterns : [];
    for (const { definition: def, bases } of [...cfg.pool, ...patterns]) {
        const {id, condition} = def;
        check(/^[a-z][a-z0-9_]*$/.test(id) && !definitions.has(id) && def.name && def.quality === 'ordinary',id);
        check(bases.length && new Set(bases).size===bases.length && def.effects.length===1,id);
        check(!effectErrors(def,content,qualityBudget(content,def.quality),{gear:true}).length,id);
        if (condition?.kind === 'skill_in') {
            check(condition.skills.every(s => content.skills.get(s)?.attack?.uses === def.effects[0].stat),id);
        }
        definitions.set(id,def);
        for (const base of bases) {
            check(pools.has(base) && !pools.get(base).includes(id),base);
            if (!patterns.some(p => p.definition === def)) pools.get(base).push(id);
        }
    }
    for (const [base,list] of pools) {
        check(list.length,base);
        list.sort();
    }
    const ids = new Set();
    for (const u of cfg.uniques) {
        const anchor = floorKey(u.dungeon,u.floor);
        const kind = kinds.find(k => k.words.some(w => slug(w) === u.base));
        const level = content.dungeons.get(u.dungeon)?.levels?.[u.floor];
        check(u.id && !ids.has(u.id) && !anchors.has(anchor) && u.name && u.origin && kind && pools.get(kind.id).includes(u.effect),u.id);
        check(cfg.ranks.includes(u.rank) && level?.min === u.rank && level.max === u.rank &&
            content.gear.instances.quality.some(q => q.tier === u.quality),u.id);
        ids.add(u.id);
        anchors.set(anchor,u);
    }
    return {definitions,pools,anchors,patterns:new Map(patterns.map(p => [p.definition.id,p.bases[0]]))};
}

export const floorKey = (dungeon,floor) => JSON.stringify([dungeon,Number(floor)]);
export const gearRoll = (...key) => parseInt(hash32(JSON.stringify(key)),16) / 0x100000000;

export function mintGear(content, s, p, {kind, key, label, base, unique, pattern}) {
    const cfg = content.gear.equipment_effects;
    if (p?.kind !== 'gear' || p.gear_version || !cfg.ranks.includes(p.rank)) return p;
    const pool = content.equipment.pools.get(p.base);
    if (!pool) return p;
    const identity = [s.rng?.seed,kind,key];
    if (pattern && !(kind==='commission' && pool.includes(pattern)) && content.equipment.patterns.get(pattern) !== p.base) throw Error('Unsupported workshop pattern');
    let id = unique?.effect || pattern;
    if (!id && gearRoll(...identity,'gear.presence.v1') < (cfg.chance[p.quality] || 0))
        id = pool[Math.floor(gearRoll(...identity,'gear.pick.v1') * pool.length)];
    // The full creation position, never a 32-bit hash, identifies the piece within a campaign.
    return {...p, gear_version:cfg.version, piece_id:JSON.stringify([kind,key]), base_id:base || p.base,
        origin:{kind, label:unique?.origin || label, ...(unique && {unique_id:unique.id})},
        effects:id ? [clone(content.equipment.definitions.get(id))] : []};
}

export const specialGear = p => p?.kind === 'gear' && !!(p.origin?.unique_id || p.effects?.length);
export function gearFeature(p) {
    if (!p?.gear_version) return '';
    return [p.quality, p.origin.unique_id && 'Unique', p.origin.label,
        ...p.effects.map(f => `${f.name} · ${passiveEffects(f)} (${passiveWhen(f)})`)].filter(Boolean).join(' · ');
}

// The reducer needs no catalogue. Carry final ceilings on the same event as the change.
export function gearLimits(sheet,content) {
    const d = deriveCharacter(sheet,content);
    return {hp:d.maxHp, mp:d.maxMp, sta:d.maxSta};
}
export function equipmentEvent(s,content,id,slot,item) {
    const sheet = s.entities[id].sheet;
    const d = {id,slot,item};
    if ([item,sheet.equipment?.[slot]].some(v => v?.profile?.effects?.some(f => f.effects.some(x => x.kind === 'max_bonus')))) {
        d.limits = gearLimits({...sheet,equipment:{...sheet.equipment,[slot]:item}},content);
    }
    return {t:'item.equipped',d};
}
export function limitResources(sheet, limits) {
    for (const [r,max] of Object.entries(limits)) {
        if (sheet[r] >= max) {
            sheet[r] = max;
            if (r !== 'hp') delete sheet[`travel_${r}_fraction`];
        }
    }
}
