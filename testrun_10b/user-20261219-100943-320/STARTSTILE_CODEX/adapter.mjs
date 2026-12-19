// Offline Brücke für .320. Ausschließlich Arbeitsspeicher, keine Schreibzugriffe auf den Produktstand.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

if (!process.argv[2]) throw Error('node probe.mjs <.320/avereth-engine>');
const root = resolve(process.argv[2]);
export const src = file => import(pathToFileURL(resolve(root, 'src', file + '.js')));
const data = async file => JSON.parse(await readFile(file, 'utf8'));
export const kits = await data(new URL('./kits.json', import.meta.url));
export const recipes = await data(new URL('./skills.json', import.meta.url));
export const { ENGINE_VERSION } = await src('util');
assert.equal(ENGINE_VERSION, '4.3.0-c.6.6.320', 'Bitte die angegebene Basis exportieren.');
const { loadContentPack, skillOf } = await src('content');
const { defineSkill, learnSkill } = await src('skills');
const { itemOf, weaponOf, weaponNeed } = await src('derived');
const { sameTechnique, developSkill, techniqueShape } = await src('skill_composer');
const { weaponChange } = await src('combat');
const { validateActionSelection } = await src('action_input');
const { normText } = await src('util');
export const vanilla = await loadContentPack(name => data(resolve(root, 'content', name)));
export const pack = structuredClone(vanilla);

// Die Validator-Definition und das statische Katalogformat haben verschiedene Namensräume.
// Bestehende Felder für die Bindung erst nach Validierung ergänzen. Das gilt auch für Nachfolger.
const constraints = new Map();
for (const {skills, ...rule} of Object.values(kits.requirements)) {
    for (const id of skills) {
        assert(!constraints.has(id));
        constraints.set(id, rule);
    }
}
export function bind(skill, baseId, ammo) {
    const rule = constraints.get(baseId);
    if (rule) {
        skill.weapon_families = [...rule.weapon_families];
        if (rule.offhand) skill.requires_offhand = rule.offhand;
    }
    if (ammo) {
        assert.deepEqual(rule.weapon_families, ['bow']);
        assert.equal(ammo.condition, 'bow');
        assert.equal(ammo.qty, skill.strikes);
        skill.ammo = structuredClone(ammo);
        skill.source_text += '\nAmmo: ' + ammo.qty + ' arrow(s) from a bow.';
    }
    return skill;
}
for (const [id, it] of Object.entries(kits.items)) {
    assert.equal(it.id, id);
    assert(!pack.items.has(id));
    pack.items.set(id, it);
    pack.gear.items[id] = it;
}
pack.gear.instances.gear_kinds.find(g => g.id === 'arcane_focus').words.push('runebook');
for (const [id, meta] of Object.entries(kits.legacy_metadata)) {
    const s = pack.skills.get(id);
    assert.equal(s.complexity, null);
    Object.assign(s, meta);
    s.source_text += '\nTags: ' + s.tags.join(', ') + '\nComplexity: ' + s.complexity;
}
for (const {id, definition, ammo, manual, critical} of recipes) {
    assert(!pack.skills.has(id));
    const {skill, errors} = defineSkill(null, pack, definition);
    assert.deepEqual(errors, [], id + ': ' + errors.join(', '));
    delete skill.dynamic;
    delete skill.origin;
    delete skill.activation;
    delete skill.target;
    if (!skill.aspects.length) delete skill.aspects;
    Object.assign(skill, {id, class:id.split('.')[0]});
    skill.source_text = skill.source_text.replace(' (dynamic, catalog)', '');
    if (critical) (pack.rules.fe.combat.skills ||= {})[id] = critical;
    pack.skills.set(id, bind(skill, id, ammo));
    delete skill.requires_offhand; // statische Daten: im Bindungsindex halten
    pack.skillsByName.set(normText(skill.name), [skill]);
    assert.deepEqual(manual.tags, skill.tags);
    assert.deepEqual(manual.aspects || [], skill.aspects || []);
    assert.equal(manual.source, 'manual');
    assert(!pack.rules.composer.functions[manual.fn]);

}
for (const id of constraints.keys()) {
    const skill = pack.skills.get(id);
    assert(skill, id);
    if (vanilla.skills.has(id)) bind(skill, id, skill.ammo);
}
assert.equal(new Set(recipes.map(r => techniqueShape(pack.skills.get(r.id)))).size, recipes.length);

// Formular nur für die konkrete Materialprobe registrieren. Die generischen Zufallstabellen
// und der Standardgenerator für strike/bolt/guard/ward/mend bleiben unverändert.
export function manualScope(c, r) {
    const k=c.skills.get(r.id);
    c.rules.composer.functions[r.manual.fn]={tags:k.tags,noun:k.name};
}

export function selectStyle(style) {
    if (!style.kit) return vanilla;
    const c = structuredClone(pack);
    c.rulesetKits[2][style.class] = style.kit;
    c.start.rulesets[2].starter_aoe_pools[style.class] = style.skill_pool;
    return c;
}

export function requirement(c, sheet, skill) {
    const family = weaponOf(sheet, c)?.family;
    const off = itemOf(sheet.equipment.offhand, c);
    if (!skill.basic && skill.weapon_families && !skill.weapon_families.includes(family)) return 'weapon: ' + skill.weapon_families.join('/');
    const needs = skill.requires_offhand || constraints.get(skill.id)?.offhand;
    if (needs === 'empty' && off) return 'empty offhand';
    if (needs === 'shield' && !(off?.family === 'shield' || off?.profile?.base === 'shield')) return 'shield';
    return weaponNeed(skill, family);
}

// Identische Vorprüfung einer aufgelösten Freitext- oder HUD-Aktion, einschließlich Ziehen vor dem Schlag.
export function check(s, c, selection) {
    let sheet = s.entities.pc.sheet;
    if (selection.kind === 'study') {
        const profile = s.objects?.[selection.material]?.profile;
        const recipe = recipes.find(r => r.manual.fn === profile?.fn);
        if (recipe) {
            if (profile.source !== 'manual' || !sameTechnique(profile, recipe.manual)) return {ok:false, reason:'wrong source'};
            if (sheet.skills[recipe.id] || sheet.skill_history?.some(h => h.id===recipe.id)) return {ok:false, reason:'known form'};
            const reason = requirement(c,sheet,c.skills.get(recipe.id));
            if (reason) return {ok:false, reason};
        }
    }
    if (selection.kind === 'train' && sheet.skills[selection.learn]) {
        const reason=requirement(c,sheet,skillOf(c,selection.learn,s));
        if (reason) return {ok:false,reason};
    }
    for (const a of selection.steps || [selection]) {
        if (a.kind === 'switch_weapon') {
            const draw = weaponChange(s, c, a.object);
            if (draw.illegal) return {ok:false, reason:draw.illegal};
            sheet = draw.state.entities.pc.sheet;
        }
        if (!a.skill) continue;
        const k = skillOf(c, a.skill, s);
        if (!k) return {ok:false, reason:'unknown'};
        const reason = c !== vanilla && requirement(c, sheet, k);
        if (reason) return {ok:false, reason};
    }
    return validateActionSelection(selection, s, c);
}

export function successor(s, c, skill, step) {
    const draft = developSkill(s, c, skill, step, {origin:{kind:'evolution'}});
    assert.deepEqual(draft.errors, [], skill.id + ' ' + step + ' ' + draft.errors);
    const next = defineSkill(s, c, draft.def);
    assert.deepEqual(next.errors, []);
    return bind(next.skill, skill.id, skill.ammo);
}

// Eng begrenzte Laborprobe für eine explizit gewählte F-Anleitung. Nur vollständige, weiterhin
// belegte Ziele vergeben die Katalog-ID. Im Produkt gehört die Auflösung in den normalen Grant.
export function finishForm(s, c, goal) {
    const g = s.growth?.goals?.[goal];
    if (s.encounter || s.pending_combat?.length || s.entities.pc.status !== 'alive' ||
        g?.status !== 'ready' || g.lp < g.need || g.source.kind !== 'material') return [];
    const recipe = recipes.find(r => sameTechnique(r.manual, g.target));
    const o = s.objects[g.source.object], p = o?.profile;
    if (!recipe || o?.holder?.entity !== 'pc' || !o.qty || p?.kind !== 'skill_source' ||
        p.source !== 'manual' || !sameTechnique(p, g.target)) return [];
    const skill = c.skills.get(recipe.id);
    const sh = s.entities.pc.sheet;
    if (requirement(c, sh, skill) || sh.skill_history?.some(h => h.id === recipe.id)) return [];
    const learned = learnSkill(s, c, 'pc', recipe.id, g.source.name);
    if (learned.errors.length) return [];
    return [...learned.events.map(e => ({t:e.t,d:{...e.d,goal}})),
        {t:'growth.closed',d:{goal, skill:recipe.id, name:skill.name}}];
}
