import { fieldTechniques, fieldProfile, fieldRules } from './field_techniques.js';
import { indexGear } from './gear.js';
import { weaponNeed, weaponAllows, offhandKind } from './derived.js';
// Content pack loading and indexing. The pack is static knowledge (rules, classes, monsters, lore);
// campaign state never copies it except where Core requires a locked copy (encounter Action Library).
import { normText } from './util.js';

/**
 * Load all files named in content/manifest.json.
 * @param {(name: string) => Promise<any>} readJson  Node: fs + JSON.parse; browser: fetch(url).json()
 */
export async function loadContentPack(readJson) {
    const manifest = await readJson('manifest.json');
    const pack = { manifest };
    for (const [key, file] of Object.entries(manifest.files)) {
        pack[key] = await readJson(file);
    }
    return indexContent(pack);
}

export function indexContent(pack) {
    const c = {
        manifest: pack.manifest,
        rules: pack.rules,
        classes: new Map(),
        skills: new Map(),
        skillsByName: new Map(),
        affinity: pack.classes.affinity,
        // Patch 9A: a weapon family's own plain attack, for any class (ruleset 2; src/derived.js weaponAttackOf)
        weaponAttacks: pack.classes.weapon_attacks || {},
        anchors: new Map(),
        anchorAliases: [],
        monsters: pack.monsters,
        templates: new Map(),
        templateDescriptors: [],
        npc: pack.npc_templates,
        items: new Map(Object.entries(pack.gear.items)),
        kits: pack.gear.starter_kits,
        // 4.3.0-c.6.6.53: the creation kits of a ruleset in place of starter_kits (kitOf)
        rulesetKits: pack.gear.ruleset_kits || {},
        gear: pack.gear,
        lore: pack.lore.entries,
        locations: new Map(pack.lore.locations.map((l) => [l.id, l])),
        factions: new Map(pack.lore.factions.map((f) => [f.id, f])),
        // review of Patch 7: the known Dungeons of the content, each near a settlement (lore.json dungeons)
        dungeons: new Map((pack.lore.dungeons || []).map((x) => [x.id, x])),
        rulesText: new Map(pack.rules_text.entries.map((r) => [r.id, r])),
        narrator: pack.narrator,
        start: pack.campaign_start,
        // Runtime V4: the interpreter's command vocabulary and the extractor's delta vocabulary (src/v4/)
        commandVocab: pack.commands || null,
        deltaVocab: pack.deltas || null,
        // User29 P18: the curated pool of ordinary names for new people (content/names/npc_names.json; src/v4/new_names.js)
        npcNames: pack.npc_names || null,
        // Handel Stufe 2 (Fachplan Handel 11 §7.3): the guide prices of ordinary services and supplies (src/v4/items.js priceOf)
        prices: pack.prices || null,
    };
    const outdoor = Object.entries(c.monsters.outdoor);
    c.outdoorRanks = outdoor.map(([rank]) => rank).join('/');
    const windows = outdoor.flatMap(([, profile]) => profile.windows);
    c.outdoorMax = Math.max(...windows.map(([, hi]) => hi));
    if (c.deltaVocab) {
        // Arch-Paket 3 (§13.4.5, §13.8): the area delta and its level fields are gone; populations are the board's
        const deltas = c.deltaVocab.deltas;
        c.deltaVocab = { ...c.deltaVocab, outdoorRanks: c.outdoorRanks, marketRank: c.rules.ranks.order.join('/'), deltas };
    }
    for (const cls of pack.classes.classes) c.classes.set(cls.id, cls);
    const extra = fieldTechniques(c.rules.fe?.arsenal);
    for (const source of [...pack.classes.skills, ...extra]) {
        const s = fieldProfile(source,c.rules.fe?.combat);
        c.skills.set(s.id, s);
        const key = normText(s.name);
        if (!c.skillsByName.has(key)) c.skillsByName.set(key, []);
        c.skillsByName.get(key).push(s);
    }
    // U38 (.321): a field technique of the arsenal joins every starting style of its class whose weapon allows it (a
    // melee technique no bow style); the styles stay data (startStyles)
    if (extra.length) {
        c.start = structuredClone(c.start);
        for (const skill of extra) {
            for (const style of c.start.rulesets[2]?.starter_styles?.[skill.class] || [])
                if (weaponAllows(c.skills.get(skill.id), styleFamily(c, style)) && !style.pool.includes(skill.id)) style.pool.push(skill.id);
        }
    }
    // Hotfix c.6.6.18: an offensive consumable's effect is an action of the combat pipeline (by id, never by a player's
    // skill name: he holds the thing, he does not know a skill)
    c.itemEffects = pack.gear.item_effects?.effects || [];
    for (const x of c.itemEffects) c.skills.set(x.id, x);
    for (const a of pack.monsters.anchors) {
        c.anchors.set(a.id, a);
        for (const alias of a.aliases) c.anchorAliases.push([normText(alias), a.id]);
    }
    c.anchorAliases.sort((x, y) => y[0].length - x[0].length);
    // Patch 9A: the templates of a ruleset-2 campaign (same ids and descriptors; npcTemplate below); 'templates' stays the
    // legacy set a campaign started before keeps
    c.npcTemplates = { 1: c.templates, 2: new Map((pack.npc_templates.ruleset_2?.templates || []).map((t) => [t.id, t])) };
    // Patch 9A.1: the role words of the ruleset-2 templates, longest first (templateFor with a ruleset)
    const specialist = pack.npc_templates.ruleset_2?.experienced;
    if (specialist) {
        const base = c.npcTemplates[2].get(specialist.base);
        c.npcTemplates[2].set(specialist.id, {...base, id:specialist.id, level:specialist.level, descriptors:[]});
    }
    c.templateDescriptors2 = [...c.npcTemplates[2].values()].flatMap((t) => t.descriptors.map((d) => [normText(d), t.id])).sort((x, y) => y[0].length - x[0].length);
    for (const t of pack.npc_templates.templates) {
        c.templates.set(t.id, t);
        for (const d of t.descriptors) c.templateDescriptors.push([normText(d), t.id]);
    }
    c.templateDescriptors.sort((x, y) => y[0].length - x[0].length);
    c.equipment = indexGear(c);
    return c;
}

// .305: private quests are retired; only Guild contracts (and ranked quests) are formal quests.
export const questVisible = (state, q) => q.kind === 'guild_contract' || (!q.kind && !!q.rank);

/**
 * Patch 9A: the rules a campaign plays by (campaign.started ruleset, content/campaign_start.json rulesets). Since .305
 * every campaign plays Ruleset 2 (the three-class rules); the content still keys its data by ruleset.
 */
export const RULESET = 2;
export function rulesetOf() {
    return RULESET;
}

/**
 * 4.3.0-c.6.6.53: the starter kit Alaric is given at creation by a campaign's ruleset (gear.json ruleset_kits), else the
 * class's. U38 (.321): under starting styles, the kit of the style (its id, else the class's default style).
 */
export function kitOf(content, classId, ruleset, styleId = null) {
    const style = styleOf(content, classId, styleId, ruleset);
    if (style?.kit) return style.kit;
    return content.rulesetKits?.[String(ruleset)]?.[classId] || content.kits[classId];
}

/** U38 (.321): the weapon family of a starting style's kit ('unarmed' without a weapon). */
export function styleFamily(content, style) {
    const weapon = (style?.kit || []).map((id) => content.items.get(id)).find((it) => it?.slot === 'weapon');
    return weapon?.family || 'unarmed';
}

/**
 * U38 (.321): the starting styles of a class under a ruleset (campaign_start.json rulesets.<n>.starter_styles): [{id,
 * name, text, kit: [item ids], carry: {item: qty}, pool: [skill ids], family}]. The first is the class's default. A
 * ruleset or class without styles has one: its kit (kitOf) and its pool (the ruleset's starter_aoe_pools, else the
 * class's skill_pool), named after the class. The one reading of a style for creation, intent, panel and stage.
 */
export function startStyles(content, classId, ruleset = RULESET) {
    const cls = content.classes.get(classId);
    if (!cls) return [];
    const def = rulesetDef(content, ruleset);
    const list = def?.starter_styles?.[classId];
    if (Array.isArray(list) && list.length) {
        return list.map((x) => ({ id: x.id, name: x.name, text: x.text || '', kit: [...(x.kit || [])], carry: { ...(x.carry || {}) }, pool: [...(x.pool || [])], family: styleFamily(content, x) }));
    }
    const kit = content.rulesetKits?.[String(ruleset)]?.[classId] || content.kits[classId] || [];
    const pool = def?.starter_aoe_pools?.[classId] || cls.skill_pool || [];
    const one = { id: classId, name: cls.name, text: '', kit: [...kit], carry: {}, pool: [...pool] };
    return [{ ...one, family: styleFamily(content, one) }];
}

/** U38 (.321): a starting style of a class by its id, else (no id) the class's default style; null for another class's. */
export function styleOf(content, classId, styleId = null, ruleset = RULESET) {
    const all = startStyles(content, classId, ruleset);
    return styleId ? all.find((x) => x.id === styleId) || null : all[0] || null;
}

/**
 * U38 (.321): what is wrong with the starting styles of a ruleset (empty: valid): a class of the ruleset without a
 * style, a duplicate id, a kit item the content lacks or two items for one slot, a carry item that is no stackable
 * thing, a pool shorter than the choice, an unknown Skill, or a Skill the style's own weapon forbids (weaponNeed).
 */
export function styleErrors(content, ruleset = RULESET) {
    const e = [];
    const def = rulesetDef(content, ruleset);
    const need = content.start.creation?.choose_skills ?? 2;
    const ids = new Set();
    for (const classId of def?.classes || []) {
        const styles = def.starter_styles?.[classId];
        if (def.starter_styles && (!Array.isArray(styles) || !styles.length)) e.push(`${classId}: no starting style`);
        for (const x of startStyles(content, classId, ruleset)) {
            const at = `${classId}/${x.id}`;
            if (!x.id || !x.name) e.push(`${at}: id and name`);
            if (ids.has(x.id)) e.push(`${at}: id twice`);
            ids.add(x.id);
            const slots = new Set();
            for (const item of x.kit) {
                const it = content.items.get(item);
                if (!it) { e.push(`${at}: unknown kit item ${item}`); continue; }
                if (!['weapon', 'armor', 'offhand', 'quiver', 'clothing'].includes(it.slot)) e.push(`${at}: ${item} is no piece to wear (${it.slot})`);
                if (slots.has(it.slot)) e.push(`${at}: two kit items for the ${it.slot}`);
                slots.add(it.slot);
            }
            for (const [item, qty] of Object.entries(x.carry)) {
                const it = content.items.get(item);
                if (!it?.stackable || !Number.isSafeInteger(qty) || qty < 1) e.push(`${at}: carry ${item} ×${qty}`);
            }
            if (new Set(x.pool).size !== x.pool.length) e.push(`${at}: a Skill twice in the pool`);
            if (x.pool.length < need) e.push(`${at}: a pool of ${x.pool.length}, fewer than ${need}`);
            for (const sid of x.pool) {
                const sk = content.skills.get(sid);
                if (!sk) { e.push(`${at}: unknown Skill ${sid}`); continue; }
                if (sk.basic || sk.weapon_attack || sk.item) e.push(`${at}: ${sid} is no starter Skill`);
                const why = weaponNeed(sk, x.family, offhandKind(x.kit.map(id => content.items.get(id)).find(it => it?.slot === 'offhand')));
                if (why) e.push(`${at}: ${sid} needs ${why}`);
            }
        }
    }
    return e;
}

/** The ruleset's definition (its starting classes, whether a weapon brings its own attack). */
export function rulesetDef(content, ruleset) {
    const sets = content.start.rulesets || {};
    return sets[String(ruleset)] || sets[String(RULESET)];
}

/**
 * The rule texts a campaign of this ruleset reads (rules_text.json): an entry written for a ruleset (ruleset, replaces)
 * stands in for the entry it replaces there.
 */
export function rulesTextFor(content, ruleset) {
    const all = [...content.rulesText.values()];
    const replaced = new Set(all.filter((r) => r.ruleset === ruleset && r.replaces).map((r) => r.replaces));
    const active = all.filter((r) => (r.ruleset ? r.ruleset === ruleset : !replaced.has(r.id)));
    return ruleset===2 && content.rules?.fe ? active.map(r=>fieldRules(content,r)) : active;
}

/** The Base Classes a new character of this ruleset may start with, in menu order. */
export function startClasses(content, ruleset) {
    return rulesetDef(content, ruleset).classes.map((id) => content.classes.get(id)).filter(Boolean);
}

/**
 * Creation choices only: old campaigns and NPC templates retain their original pools. U38 (.321): the pool of a
 * starting style (its id), else of the class's default style; starterPools: every style's Skills of the class.
 */
export function starterPool(content, classId, state, styleId = null) {
    return styleOf(content, classId, styleId, rulesetOf(state))?.pool || [];
}
export function starterPools(content, classId, state) {
    return [...new Set(startStyles(content, classId, rulesetOf(state)).flatMap((x) => x.pool))];
}

/** The words of a name, as a set (a thing's name against a profile's match words). */
export const nameWords = (name) => new Set(normText(name || '').split(/[^a-z0-9]+/).filter(Boolean));

/** Hotfix c.6.6.18: the standard profile of an offensive item kind whose match words are all words of this name, or null. */
export function itemTemplateOf(content, name) {
    const words = nameWords(name);
    // Patch 7.2: a kind named in several ways (match_any: "healing potion", "health potion") is any one of them
    const has = (ws) => ws.length > 0 && ws.every((w) => words.has(w));
    return (content.itemEffects || []).find((x) => has(x.match || []) || (x.match_any || []).some(has)) || null;
}

/** Patch 7.2: the standard restorative of an effect class (heal, restore_mp, restore_sta), or null. */
export function restoreTemplateOf(content, effect) {
    return (content.itemEffects || []).find((x) => x.restore && x.effect === effect) || null;
}

/**
 * Patch 7.1: the combat action of a concrete attack item, from its own snapshot (object.profile): its power, damage,
 * reach and area are the item's, fixed when it was established; the standard profile of its kind lends only its words
 * (type, source text). A change of the content later changes no item that exists.
 */
export function attackSkillOf(content, p) {
    const tpl = content.skills.get(p.base) || {};
    return {
        ...tpl, id: p.base || tpl.id || 'item.attack', name: p.title || tpl.name || 'attack item', item: true, class: null, rank: p.rank,
        requires_rank: p.requires_rank ?? null, uses: p.uses ?? 1, cost: null, ammo: null, strikes: 1,
        type_text: tpl.type_text || `${p.damage_type === 'magical' ? 'Magical' : 'Physical'} / Area (thrown item)`,
        range: { band: p.range, extra_band: false, area: p.area?.shape || null },
        attack: { base: p.power, scaling: [], uses: null, share: 0, damage_type: p.damage_type },
        effects: p.area ? [{ kind: 'area', shape: p.area.shape, size: p.area.size || null, shared_rolls: true }] : [],
        profile: p,
    };
}

/**
 * The attack a thing makes when it is used, or null for an ordinary thing. Patch 7.1: a thing's own snapshot first
 * (object.profile, kind attack); then (hotfix c.6.6.18) a stored profile id, and last the standard profile of its kind by
 * the words of its name (a scroll bought before snapshots existed, as the live scorchburst scroll of 20.10.2026).
 */
export function itemEffectOf(content, thing) {
    if (!thing) return null;
    if (thing.profile?.kind === 'attack' && Number.isFinite(thing.profile.power)) return attackSkillOf(content, thing.profile);
    if (thing.effect && content.skills.get(thing.effect)?.item) return content.skills.get(thing.effect);
    return itemTemplateOf(content, thing.name);
}

/**
 * Patch 9B-1: a Skill by its id: the campaign's own dynamic definitions (state.skill_defs, booked by skill.defined)
 * first, then the static content. The content maps are never changed by a campaign; without a state, the content only.
 */
export function skillOf(content, id, state = null) {
    const defs = state?.skill_defs;
    return (defs && Object.prototype.hasOwnProperty.call(defs, id) ? defs[id] : null) || content.skills.get(id) || null;
}

/** Patch 9B-1: the Skills of a name, static and this campaign's dynamic ones (normalized name). */
export function skillsNamed(content, name, state = null) {
    const key = normText(name);
    const own = Object.values(state?.skill_defs || {}).filter((s) => normText(s.name) === key);
    return [...own, ...(content.skillsByName.get(key) || [])];
}

/** The names of all Skills a campaign can name (normalized): the content's and its dynamic ones. */
export function skillNames(content, state = null) {
    return [...new Set([...content.skillsByName.keys(), ...Object.values(state?.skill_defs || {}).map((s) => normText(s.name))])];
}

/** Find a skill by exact id or (case-insensitive) name, preferring the given class. */
export function findSkill(content, nameOrId, preferClass = null, state = null) {
    const byId = skillOf(content, nameOrId, state);
    if (byId) return byId;
    const list = skillsNamed(content, nameOrId, state);
    if (!list.length) return null;
    return list.find((s) => s.class === preferClass) || list[0];
}

function wordMatch(haystack, needle) {
    const re = new RegExp(`(^|[^a-z])${needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z])`);
    return re.test(haystack);
}

/** Nearest F1 body-plan anchor for a creature description (Content #7 "Unlisted species"). */
export function anchorFor(content, text) {
    const t = normText(text);
    for (const [alias, id] of content.anchorAliases) if (wordMatch(t, alias)) return content.anchors.get(id);
    return null;
}

/** Catalog aliases present in a species description, including their plurals, most specific first. */
export function speciesMatches(content, text) {
    const t = normText(text || '');
    const plural = alias => alias.replace(/([a-z]+)$/, word => /[^aeiou]y$/.test(word) ? word.slice(0, -1) + 'ies'
        : /f$/.test(word) ? word.slice(0, -1) + 'ves' : /(?:s|x|z|ch|sh)$/.test(word) ? word + 'es' : word + 's');
    return content.anchorAliases.filter(([alias]) => wordMatch(t, alias) || wordMatch(t, plural(alias)));
}

/** Same species/body-plan interpretation for new V4 creatures and new world hunts, including plurals.
 * A supplied body plan stands when it names the species equally specifically; established populations are resolved first.
 */
export function speciesAnchor(content, text, supplied = null) {
    const matches = speciesMatches(content, text);
    const first = matches[0];
    const given = matches.find(([, id]) => id === supplied);
    const id = given && (!first || given[0].length >= first[0].length) ? supplied : first?.[1] || supplied;
    return content.anchors.get(id) || null;
}

/**
 * Human NPC template by descriptor words (proposed content, npc_templates.json). Patch 9A.1: with ruleset 2, by the
 * ruleset-2 templates' role words, a plural too ("bandits", "robbers"), returning that ruleset's template; without a
 * ruleset exactly as before (the legacy set).
 */
export function templateFor(content, text, ruleset = null) {
    const t = normText(text);
    if (ruleset >= 2 && content.templateDescriptors2?.length) {
        for (const [d, id] of content.templateDescriptors2) if (wordMatch(t, d) || wordMatch(t, `${d}s`) || wordMatch(t, `${d}es`)) return npcTemplate(content, ruleset, id);
        return null;
    }
    for (const [d, id] of content.templateDescriptors) if (wordMatch(t, d)) return content.templates.get(id);
    return null;
}

/** Patch 9A: a human NPC template of a ruleset by its id (a ruleset without its own set: the legacy one), or null. */
export function npcTemplate(content, ruleset, id) {
    const set = content.npcTemplates?.[ruleset]?.size ? content.npcTemplates[ruleset] : content.templates;
    return set.get(id) || null;
}

export function weaponFamily(content, weaponText) {
    const t = normText(weaponText);
    let best = null;
    for (const [family, words] of Object.entries(content.npc.weapon_words)) {
        for (const w of words) if (wordMatch(t, normText(w)) && (!best || w.length > best[1])) best = [family, w.length];
    }
    return best ? best[0] : null;
}

export function locationByName(content, name) {
    const t = normText(name);
    for (const l of content.locations.values()) if (normText(l.name) === t) return l;
    return null;
}

/** The spot a campaign begins at, outside its city (campaign_start.json: "public roadside verge outside Redmarch"). */
export function startPlace(content, loc) {
    return content.start.start_scene.place.replace(/the city$/, loc.name);
}
