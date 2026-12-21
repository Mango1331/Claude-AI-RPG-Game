// Display only. Never pass a projected label or a filtered roster to the simulation as world truth.
import { lookOf, truth } from '../../knowledge.js';
import { visibleToPc, recentlyAlert } from '../../party_line.js';
import { groundAccess } from '../../v4/features.js';
import { sceneHandle } from '../../v4/scene_handles.js';

export const visibleHere = (s, id) => !!s.entities?.[id] && !!s.scene?.present?.includes(id) && visibleToPc(s, id);
// Missing or stale information cannot imply that a target is unaware.
export function awarenessOf(s,id,content) {
    const level=visibleHere(s,id) && s.scene.awareness?.[id];
    return ['aware','unaware','suspicious'].includes(level)?level:visibleHere(s,id) && recentlyAlert(s,id,content)?'aware':'unknown';
}
export const visiblePeople = (s) => (s.scene?.present || []).filter(id => id !== 'pc' && visibleHere(s, id));

export const visibleGround = (s, o) => !o?.hidden && !s.features?.[o?.in]?.hidden && groundAccess(s, o).ok;
export const visibleFact = (s, f) => (f.visibility || 'public') === 'public' || !!s.knowledge?.pc?.[f.id];
const knownFact = (s, id, key) => s.facts ? truth(s, id, key).find(f => visibleFact(s, f))?.o || null : null;
export const knownRole = (s, id) => knownFact(s, id, 'occupation');
export const knownArmament = (s, id) => knownFact(s, id, 'armed');

// Keep sceneHandle's canonical letters, species and namesakes. Its ordinary inputs also serve the engine and include
// private occupations, fallback roles and concealed peers. Restrict just the inputs to this one display calculation.
// A fight may have persisted the original handle before disclosure, so it cannot override a masked name or role.
export function knownHandle(s, content, id) {
    const actor = s.entities?.[id];
    if (!actor) return 'Unknown';
    if (id === 'pc') return actor.name || 'Alaric';
    const name = actor.known_name ?? actor.name;
    const label = s.encounter?.combatants?.[id]?.label;
    if (name && !actor.namesake_of) {
        const base = sceneHandle(s, content, id);
        return label?.startsWith(base) && /^ (?:[A-Z]|\d+)$/.test(label.slice(base.length)) ? label : base;
    }
    const facts = {}, masked = new Set();
    for (const [key, f] of Object.entries(s.facts || {})) {
        if (f.p !== 'occupation') continue;
        if (visibleFact(s, f)) facts[key] = f;
        else masked.add(f.s);
    }
    const entities = {};
    for (const [key, e] of Object.entries(s.entities)) {
        if (!e || (key !== id && !visibleToPc(s, key))) continue;
        if (e.kind !== 'npc') { entities[key] = e; continue; }
        // A proper name sometimes doubles as a descriptor. lookOf already excludes such descriptors.
        const look = lookOf(e);
        entities[key] = { ...e, role: null, descriptors: look ? [look] : [] };
        if (e.role || (e.name && e.known_name != null && e.known_name !== e.name)) masked.add(key);
    }
    if (label && !masked.has(id)) return label;
    const combatants = {};
    for (const [key, c] of Object.entries(s.encounter?.combatants || {})) {
        if (entities[key]) combatants[key] = masked.has(key) ? { ...c, label: null } : c;
    }
    return sceneHandle({ ...s, facts, entities, encounter: s.encounter && { id: s.encounter.id, combatants } }, content, id);
}

export const knownSeller = (s, content, id) => s.entities?.[id] ? knownHandle(s, content, id) : 'unknown seller';

// Show the consequence next to the story, including when a previously
// unknown observer entered with the reply. Never use an internal id as a name.
export function stealthNotice(s, content, check) {
    if (!check.observer) return check.automatic ? 'Stealth · No observers' : null;
    const id = check.observer;
    if (!visibleHere(s, id)) return check.success ? 'Stealth · You are concealed' : 'Stealth · Someone spotted you';
    const name = knownHandle(s, content, id);
    if (!check.success) return 'Stealth · ' + name + ' spotted you';
    return 'Stealth · You are concealed' + (awarenessOf(s, id, content) === 'suspicious'
        ? ' · ' + name + ' is suspicious' : ' from ' + name);
}
