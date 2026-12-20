// Derived character values (Core #2, #6). Pure functions of a character sheet + content. Combat V3: no Base Hit and
// no Crit Chance (legal attacks connect; only a true Ambush crits). N10-02 (ENT-444): Initiative = floor(AGI + PER × 0.5).
import { num, normText } from './util.js';
import { skillOf } from './content.js';
import { passiveTotals, effectiveStats } from './passives.js';

export function rankOf(level, content) {
    for (const b of content.rules.ranks.bands) if (level >= b.min && level <= b.max) return b.rank;
    return level < 1 ? 'F' : 'S';
}

export function rankIndex(rank, content) {
    return content.rules.ranks.order.indexOf(rank);
}

/** Resolve an equipment slot value (content item id or inline custom item) to an item object. */
export function itemOf(ref, content) {
    if (!ref) return null;
    if (typeof ref === 'string') return content.items.get(ref) || { id: ref, name: ref };
    return ref;
}

// Use locked base/family only. A cosmetic name cannot reclassify saved equipment.
export function armorClass(piece) {
    const p = piece?.profile || piece;
    const base = p?.family || p?.base;
    return ({light_armor:'Light',medium_armor:'Medium',heavy_armor:'Heavy'})[base] || null;
}
// A null count means that neither the price nor the load limits this action.
// One named arrow sort at hand, never an assumed automatic reload.
export function affordableUses(balance, price, loaded, perUse) {
    const n=Math.min(price>0?Math.floor(balance/price):Infinity,perUse>0?Math.floor(loaded/perUse):Infinity);
    return Number.isFinite(n) ? Math.max(0,n) : null;
}

export function sprintCost(category,strength) {
    return category==='Heavy' ? (strength>=15 ? 3 : 5) : category==='Medium' ? 2 : 0;
}
/** GV-09/CP316-01: the STA his worn armor asks of one tactical sprint, before a fight as in it (sprintCost). */
export function sheetSprintCost(sheet,content) {
    return sprintCost(armorClass(itemOf(sheet?.equipment?.armor,content)),effectiveStats(sheet,content).STR);
}
// One situational Core #8 modifier on the opposed AGI contribution, never
// a reduction of AGI itself, initiative, travel speed or passive concealment.
export function armorSneakPct(category, strength) {
    return category==='Heavy' ? (strength>=15 ? -20 : -35) : category==='Medium' ? -10 : 0;
}
export function sheetSneakPct(sheet,content) {
    const category=armorClass(itemOf(sheet?.equipment?.armor,content));
    return armorSneakPct(category,effectiveStats(sheet,content).STR);
}

export function armorLine(piece,sheet,content,{compared=false,compact=false}={}) {
    const category=armorClass(piece);
    if (!category) return '';
    if(compared)return category+' armor'+(category==='Heavy'?' · lighter burden at STR 15+':'');
    const fitted=sheet && piece.kind==='gear' ? {...sheet,equipment:{...sheet.equipment,armor:{profile:piece}}} : sheet;
    const str=fitted ? effectiveStats(fitted,content).STR : 0;
    const quiet=armorSneakPct(category,str);
    if(compact)return category+' · Sprint '+sprintCost(category,str)+' STA'+(quiet?' · Stealth AGI '+quiet+'%':'');
    return category+' armor · combat sprint '+sprintCost(category,str)+' STA'+
        (category==='Heavy' ? ' (5 below STR 15, 3 at STR 15+)' : '')+
        (quiet?' · stealth AGI '+quiet+'% near creatures (≤ MEDIUM)'+
            (category==='Heavy'?' · −20% at STR 15+':''):' · no stealth penalty');
}

/**
 * MV-09 (E1): the one weapon rule of a technique, for every fighter, the fight's HUD, the counter's comparison and the
 * atelier (until .316 only NPCs and the counter knew it). A technique that shoots (ammo) needs a bow in hand, and a bow
 * makes no melee ATK technique. Every other ability stays free (magic, support, a class Basic Attack whose weapon
 * families only decide whether a weapon's own attack is offered beside it, derived.js weaponAttackOf); a class never
 * forbids a weapon. Arrows are counted where they are spent (combat.js). Returns null or what it needs.
 */
export function weaponNeed(skill, family, offhand = null) {
    const f = family || 'unarmed';
    if (!skill || skill.weapon_attack) return null;
    // U38-08 (.321): a technique's own weapon families (content weapon_families on a Skill that is no Basic Attack: Fan
    // of Blades is thrown and swept blades); a Basic Attack's list only says which weapons it covers (weaponAttackOf)
    const own = !skill.basic && Array.isArray(skill.weapon_families) && skill.weapon_families.length ? skill.weapon_families : null;
    if (own && !own.includes(f)) return `${familyWords(own)} in hand`;
    if (skill.offhand === 'shield' && offhand !== 'shield') return 'a shield in the offhand';
    if (skill.offhand === 'empty' && offhand) return 'a free offhand';
    if (skill.ammo && f !== 'bow') return 'a bow in hand';
    // U38-08: by its mechanics, not its words: an ATK attack at ENGAGED without arrows is a melee blow (Quick Slash,
    // Charge, Cleave carry no "Melee" text and were loosed with a bow's ATK until .320)
    if (f === 'bow' && !own && skill.attack?.uses === 'ATK' && !skill.ammo && skill.range?.band === 'ENGAGED') return 'a melee weapon in hand (not a bow)';
    return null;
}
const FAMILY_WORDS = { precision: 'a dagger', melee: 'a sword', heavy_melee: 'an axe or a mace', focus: 'an arcane focus (staff or runebook)', bow: 'a bow', crossbow: 'a crossbow', unarmed: 'bare hands' };
/** U38 CS-01 (.321): the weapon families a Skill may name in weapon_families (content and dynamic definitions). */
export const WEAPON_FAMILIES = Object.freeze(Object.keys(FAMILY_WORDS));
/** "a dagger or a sword": the weapons of a list of families, in its order. */
export function familyWords(families) {
    const words = [...new Set(families.map((f) => FAMILY_WORDS[f] || f))];
    return words.length > 1 ? `${words.slice(0, -1).join(', ')} or ${words.at(-1)}` : words[0];
}
export const weaponAllows = (skill, family, offhand) => !weaponNeed(skill, family, offhand);

// Starter items have a family. Instanced gear has a locked profile base, even on a renamed shield.
export function offhandKind(item) {
    const p = item?.profile || item;
    return p ? p.family || p.base || 'occupied' : null;
}
export function handsOf(sheet, content) {
    return { weapon_family: weaponOf(sheet, content)?.family || null,
        offhand: offhandKind(itemOf(sheet?.equipment?.offhand, content)) };
}
export function sheetNeed(skill, sheet, content) {
    const hands = handsOf(sheet, content);
    return weaponNeed(skill, hands.weapon_family, hands.offhand);
}
export function skillRequirements(skill) {
    if (!skill || skill.basic || skill.weapon_attack) return '';
    const hands = skill.weapon_families?.length ? familyWords(skill.weapon_families) : skill.ammo ? 'a bow' : '';
    return [hands, {empty:'a free offhand',shield:'a shield in the offhand'}[skill.offhand]].filter(Boolean).join(' and ');
}

/** The weapon a sheet holds (its weapon slot), or null. */
export function weaponOf(sheet, content) {
    return Object.values(sheet?.equipment || {}).map((r) => itemOf(r, content)).find((it) => it && it.slot === 'weapon') || null;
}

/**
 * Patch 9A: the plain attack of the weapon a character holds, when its class Basic Attack does not use that weapon's
 * family (a Mage or a Warrior with a bow: Bow Shot). Any class can use it; it is no learned Skill (not in sheet.skills,
 * no Proficiency of its own) and comes and goes with the weapon. Only under the rules of Patch 9A (ruleset 2): a legacy
 * campaign keeps its classes' own attacks.
 */
export function weaponAttackOf(sheet, content, ruleset) {
    if (!content.start?.rulesets?.[String(ruleset)]?.weapon_attacks) return null;
    const weapon = weaponOf(sheet, content);
    const id = weapon?.family ? content.weaponAttacks?.[weapon.family] : null;
    const skill = id ? content.skills.get(id) : null;
    if (!skill) return null;
    const basic = content.skills.get(content.classes.get(sheet.class)?.basic_attack);
    // An AGI basic can use a sword or spear but is not its STR attack. Keep both choices.
    const distinctStrike = weapon.family === 'melee' && id === 'weapon.strike'
        && basic?.attack?.scaling?.every(x => x.stat === 'AGI');
    if (!distinctStrike && basic?.weapon_families?.includes(weapon.family)) return null;
    return { skill, weapon };
}

/**
 * The actions a character can take in a fight: its learned Skills (known to the content) and, Patch 9A, the plain attack
 * of the weapon it holds ({prof: 1, pp: 0, weapon: name}; src/combat.js keeps them in the encounter snapshot).
 */
export function actionsOf(sheet, content, ruleset, state = null) {
    // Patch 9B-1: a learned Skill of the campaign's own definitions too (src/content.js skillOf)
    const out = Object.fromEntries(Object.entries(sheet?.skills || {}).filter(([sid]) => skillOf(content, sid, state)));
    const w = weaponAttackOf(sheet, content, ruleset);
    if (w && !out[w.skill.id]) out[w.skill.id] = { prof: 1, pp: 0, weapon: w.weapon.name };
    return out;
}

// an attack with the weapon he holds, named: the weapon by its name, its family's words, a bow by its arrows or a shot
const WEAPON_USE = { bow: /\b(?:bows?|arrows?|shoot(?:s|ing)?|shot|loos(?:e|es|ing)|nocks?)\b/ };

/**
 * Patch 9A: the weapon's plain attack when the words of an attack name the weapon he holds ("I shoot the wolf", "with my
 * shortbow"); null when it has none or they do not (then an attack that names no skill is his class Basic Attack).
 */
export function weaponAttackNamed(sheet, content, ruleset, text) {
    const w = weaponAttackOf(sheet, content, ruleset);
    if (!w) return null;
    const t = normText(text);
    const words = [...normText(w.weapon.name).split(/[^a-z]+/), ...(content.npc?.weapon_words?.[w.weapon.family] || []).map(normText)]
        .filter((x) => x.length > 2 && x !== 'starter' && x !== 'the');
    const named = words.some((x) => new RegExp(`(^|[^a-z])${x.replace(/[^a-z ]/g, '')}($|[^a-z])`).test(t));
    return named || WEAPON_USE[w.weapon.family]?.test(t) ? w.skill : null;
}

/**
 * Core #24, N10-02 (ENT-444): Initiative of a core-stat combatant = floor(AGI + PER × 0.5), from his effective stats
 * (assigned stats and the stats his Passives raise). Until N9 floor(1.5 × AGI): equal where AGI = PER. Direct-stat
 * Monsters keep the Initiative of their profile.
 */
export function initiativeOf(stats, content) {
    const r = content.rules.derived.init;
    const v = (Number(stats?.AGI) || 0) * r.agi_factor + (Number(stats?.PER) || 0) * (r.per_factor || 0);
    return r.floor ? Math.floor(v) : v;
}

/**
 * Drop fractional travel credit when another recovery fills the pool. User29 P15: STA has its own travel credit
 * (travel_sta_fraction) beside MP's; `maxSta` is the STA maximum (callers that change one pool may pass its own maximum
 * for both).
 */
export function fullMana(sheet, resource, value, maxMp, maxSta = null) {
    if (resource === 'mp') return sheet.travel_mp_fraction && value >= maxMp ? {full:true} : {};
    if (resource === 'sta') return sheet.travel_sta_fraction && maxSta != null && value >= maxSta ? {full:true} : {};
    return {};
}

/**
 * Derived values for a core-stat character sheet.
 * sheet: {level, stats, equipment: {slot: itemRef}, bonuses?: {atk, matk, def, mdef}, passives?: {id: Passive}, temp?: {def, mdef}}
 */
export function deriveCharacter(sheet, content) {
    const r = content.rules.derived;
    // Patch 9C-2c: the stats his Passives raise count for every derived value (his assigned stats stay as they are)
    const s = effectiveStats(sheet, content);
    const out = {
        maxHp: r.max_hp.base + sheet.level * r.max_hp.per_level + s.VIT * r.max_hp.per_vit,
        maxMp: s.INT * r.max_mp.per_int + s.WIL * r.max_mp.per_wil,
        maxSta: r.max_sta_human,
        init: initiativeOf(s, content),
        baseDef: Math.floor(s.VIT / r.base_def_divisor),
        baseMdef: Math.floor(s.WIL / r.base_mdef_divisor),
        atk: 0, matk: 0, gearDef: 0, gearMdef: 0,
        rank: rankOf(sheet.level, content),
    };
    for (const ref of Object.values(sheet.equipment || {})) {
        const it = itemOf(ref, content);
        if (!it) continue;
        out.atk += it.atk || 0;
        out.matk += it.matk || 0;
        out.gearDef += it.def || 0;
        out.gearMdef += it.mdef || 0;
    }
    // explicit bonuses (sheet.bonuses) and, Patch 9B-2, the lasting bonuses of his Passives: one path for every derived
    // value, read from the sheet alone (a reload, a replay or a new fight snapshot computes them once, the same)
    const b = sheet.bonuses || {};
    const p = passiveTotals(sheet, content);
    out.atk += (b.atk || 0) + p.stat.ATK;
    out.matk += (b.matk || 0) + p.stat.MATK;
    out.def = out.baseDef + out.gearDef + (b.def || 0) + p.stat.DEF;
    out.mdef = out.baseMdef + out.gearMdef + (b.mdef || 0) + p.stat.MDEF;
    out.maxHp += p.max.hp;
    out.maxMp += p.max.mp;
    out.maxSta += p.max.sta;
    return out;
}

/** Raw Power of an action for a character (Core #11): Base + exact scaling terms + ATK/MATK share. Unrounded. */
export function rawPower(skill, stats, derived) {
    const a = skill.attack;
    let raw = a.base;
    for (const t of a.scaling) raw += stats[t.stat] * t.coef;
    if (a.share) raw += (a.uses === 'MATK' ? derived.matk : derived.atk) * a.share;
    return num(raw);
}

/** Human readable Raw formula with the actual numbers, e.g. "16 + AGI 6×1.875 + ATK 6 = 33.25". */
export function rawPowerText(skill, stats, derived) {
    const a = skill.attack;
    const parts = [String(a.base)];
    for (const t of a.scaling) parts.push(`${t.stat} ${stats[t.stat]}×${t.text ?? t.coef}`);
    const power = a.uses === 'MATK' ? derived.matk : derived.atk;
    // an item's own fixed power (hotfix c.6.6.18: share 0) adds nothing of its user's
    if (a.share) parts.push(a.share === 1 ? `${a.uses} ${power}` : `${Math.round(a.share * 100)}% ${a.uses} ${power}`);
    else parts[0] = `${a.base} (the item's own power)`;
    return `${parts.join(' + ')} = ${rawPower(skill, stats, derived)}`;
}
