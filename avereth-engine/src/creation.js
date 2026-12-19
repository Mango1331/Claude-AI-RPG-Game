// Character creation (System #12, Content #0/#11): deterministic two-step flow. The LLM only renders the result.
// U38 (.321): step 2 chooses a starting style of the class (its kit and its pool, campaign_start.json starter_styles)
// and exactly 2 Skills of that style's pool; the style's kit is granted once with creation.completed (style).
import { deriveCharacter } from './derived.js';
import { clone } from './util.js';
import { rulesetOf, startClasses, startStyles, styleOf } from './content.js';

export function selectClass(state, content, classId) {
    if (state.mode !== 'creation' || state.creation.step !== 1) {
        return { events: [], errors: ['Class selection is only possible in CHARACTER CREATION — STEP 1/2.'] };
    }
    const cls = content.classes.get(classId);
    if (!cls) return { events: [], errors: [`Unknown Base Class "${classId}".`] };
    // Patch 9A: only a starting class of this campaign's ruleset (a new campaign: Warrior, Mage, Rogue); the classes
    // of the legacy rules stay for the campaigns that started with them
    const offered = startClasses(content, rulesetOf(state));
    if (!offered.includes(cls)) return { events: [], errors: [`${cls.name} is not a starting Base Class of this campaign (choose ${offered.map((c) => c.name).join(', ')}).`] };
    const events = [{ t: 'creation.class_selected', d: { class: cls.id, favored: cls.favored, basic_attack: cls.basic_attack } }];
    return { events, outcome: { kind: 'creation.step2', class: cls.id } };
}

/**
 * U38 (.321): the starting style a choice of Skills means: the style named, else the first style whose pool holds them
 * all (the class's default first). {style} or {error}.
 */
export function styleFor(content, state, classId, ids, styleId = null) {
    const styles = startStyles(content, classId, rulesetOf(state));
    if (styleId) {
        const style = styles.find((x) => x.id === styleId);
        return style ? { style } : { error: `${styleId} is not a starting style of the ${content.classes.get(classId)?.name || classId}` };
    }
    const fits = styles.filter((x) => ids.every((id) => x.pool.includes(id)));
    // U38 CS-04 (.321): Skills that two styles with different kits share are no choice of a kit: he names the style
    // before any gear is booked (the stage's button always names it); styles with the same kit are the same start
    const kits = new Set(fits.map((x) => JSON.stringify([[...x.kit].sort(), x.carry || {}])));
    if (kits.size > 1) return { error: `${ids.map((id) => content.skills.get(id)?.name || id).join(' and ')} are in the pools of ${fits.map((x) => `the ${x.name}`).join(' and ')} style; name the style, e.g. "${fits[1].name}: ${ids.map((id) => content.skills.get(id)?.name || id).join(' + ')}".` };
    if (fits.length) return { style: fits[0] };
    const names = (pool) => pool.map((id) => content.skills.get(id)?.name || id).join(', ');
    return { error: `No starting style holds ${ids.map((id) => content.skills.get(id)?.name || id).join(' and ')} together (${styles.map((x) => `${x.name}: ${names(x.pool)}`).join(' | ')}).` };
}

/** The pieces and things a style's kit gives: {equip: {slot: item id}, items: {item: qty}}. */
export function kitGrant(content, style) {
    const equip = {};
    const items = {};
    for (const itemId of style.kit) {
        const it = content.items.get(itemId);
        if (it.slot === 'quiver') for (const [ammo, qty] of Object.entries(it.contains || {})) items[ammo] = (items[ammo] || 0) + qty;
        equip[it.slot] = itemId;
    }
    for (const [item, qty] of Object.entries(style.carry || {})) items[item] = (items[item] || 0) + qty;
    return { equip, items };
}

export function selectSkills(state, content, skillIds, styleId = null) {
    if (state.mode !== 'creation' || state.creation.step !== 2) {
        return { events: [], errors: ['Skill selection is only possible in CHARACTER CREATION — STEP 2/2.'] };
    }
    const cls = content.classes.get(state.creation.class);
    const ids = [...new Set(skillIds)];
    const errors = [];
    if (ids.length !== content.start.creation.choose_skills) errors.push(`Select exactly ${content.start.creation.choose_skills} distinct Skills.`);
    const found = styleFor(content, state, cls.id, ids, styleId);
    if (found.error) errors.push(found.error);
    const style = found.style;
    if (style) for (const id of ids) if (!style.pool.includes(id)) errors.push(`${content.skills.get(id)?.name || id} is not in the ${cls.name} ${style.name} Skill Pool.`);
    if (errors.length) return { events: [], errors };
    const { equip, items } = kitGrant(content, style);
    const sheet = clone(state.entities.pc.sheet);
    for (const [slot, ref] of Object.entries(equip)) sheet.equipment[slot] = ref;
    const dv = deriveCharacter(sheet, content);
    const events = [{ t: 'creation.completed', d: { skills: ids, style: style.id, equip, items, hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta } }];
    return { events, outcome: { kind: 'creation.complete', class: cls.id, style: style.id, skills: ids, kit: style.kit } };
}

/** The style a finished creation chose (creation.completed style), else the class's default; null before. */
export function chosenStyle(state, content) {
    const cls = state.entities?.pc?.sheet?.class;
    if (!cls) return null;
    return styleOf(content, cls, state.creation?.style || null, rulesetOf(state));
}
