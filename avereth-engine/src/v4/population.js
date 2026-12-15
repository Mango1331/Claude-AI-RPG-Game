// Arch-Paket 3 (§13.4.5): populations hang on areas, not on places or place chains. An area is a scaffold node: the
// Umland of a settlement (umland_of) or a named landscape (kind region or wilderness); a true Dungeon is its own (its
// creatures are the engine's, src/v4/living.js). The engine gives every creature it creates or takes over from the story
// its habitat (the area it is met in) and its life stage (young only when stated); the extractor names no population.
// A creature is a member of a population of its habitat by its species (sameSpecies); membership puts it nowhere.
import {regionalProfiles} from './habitats.js';
import { normText } from '../util.js';
import { lineage, umlandOf, sameSpecies, kindOf, sameFamily } from './domain.js';
import { trueDungeonOf } from './dungeon.js';

export const LIFE_STAGES = ['adult', 'young'];
const AREA_KINDS = new Set(['region', 'wilderness']);

/** An area: a settlement's Umland or a named landscape (region, wilderness); never a true Dungeon. */
export function isArea(s, id) {
    const p = id ? s.places?.[id] : null;
    return !!p && (!!p.umland_of || AREA_KINDS.has(p.kind)) && !trueDungeonOf(s, id);
}

/**
 * The habitat of a creature met at a place: in a true Dungeon its root; else the place itself when it is an area, the
 * area that holds the persistent place, or the Umland of the settlement it lies in; none on the open road of the realm
 * (or for a campaign without an Umland).
 */
export function habitatOf(s, at) {
    if (!at || !s.places?.[at]) return null;
    const dungeon = trueDungeonOf(s, at);
    if (dungeon) return dungeon;
    for (const id of lineage(s, at)) {
        if (isArea(s, id)) return id;
        // Nutzertest Phase 1 (N1-GX-41001-T2 #7–#14): a settlement the story places inside the wilds ("Mill Ford" under the
        // grassy banks of the Mill Ford in Alderwatch's Umland) has no Umland of its own; it lies in the area around it.
        // Until then its creatures had no habitat, and four adders killed there for a contract that counts kills
        // "anywhere in Alderwatch countryside" were "not in Alderwatch countryside"
        if (s.places[id].kind === 'settlement') {
            const own = umlandOf(s, id);
            if (own) return own;
        }
    }
    return null;
}

/** The identity of one population: its area and its species. */
export const popKey = (area, species) => `${area}#${normText(species)}`;

/** The populations an area holds ({species, anchor, levels}), each with its area and key. */
export function populationsOf(s, area) {
    if (!isArea(s, area)) return [];
    const booked = s.places[area].populations || [];
    const regional=regionalProfiles(s.places[area].atlas).filter(p=>!booked.some(b=>sameSpecies(p.species,b.species)));
    return [...booked,...regional].map((p) => ({ ...p, area, key: popKey(area, p.species) }));
}

/** A population by its key (popKey), or null. */
export function populationByKey(s, key) {
    const i = String(key || '').lastIndexOf('#');
    return i > 0 ? populationsOf(s, key.slice(0, i)).find((p) => p.key === key) || null : null;
}

/** The populations of the area a place lies in (habitatOf). */
export const populationsAround = (s, at) => populationsOf(s, habitatOf(s, at)).filter(p=>!p.regional);

/**
 * The population of an area a reported kind is: the one of the same species; else the one population whose species the
 * report names more generally ("wolf" in a land of grey wolves, the same head noun, no word of its own). Mechanikrunde
 * (N1 B, ENT-418), only with content (a creature's take-over, never the board's identity of a population): else the one
 * population of its family (domain.js sameFamily: "gray wolf" or "large adder" in a land of wolves or adders), marked
 * by: 'family' – the creature keeps its own name. Two of its family there: none (no arbitrary choice). Else null.
 */
export function populationFor(s, area, species, { content = null, anchor = null } = {}) {
    const pops = populationsOf(s, area);
    if (!pops.length || !normText(species)) return null;
    const same = pops.find((p) => sameSpecies(p.species, species));
    if (same) return same;
    const k = kindOf(species, { species: true });
    if (!k.head) return null;
    const general = pops.filter((p) => {
        const w = kindOf(p.species, { species: true });
        return w.head === k.head && [...k.words].every((x) => w.words.has(x));
    });
    if (general.length === 1) return general[0];
    if (general.length || !content) return null;
    const family = pops.filter((p) => sameFamily(content, p.species, species, p.anchor, anchor));
    return family.length === 1 ? { ...family[0], by: 'family' } : null;
}

/**
 * The population of its habitat a creature is a member of: the one of its species, else the one of its family it joined
 * when the engine took it over (its population key, N1 B), or null.
 */
export function populationOf(s, e) {
    if (!e?.habitat || e.kind !== 'creature') return null;
    return populationsOf(s, e.habitat).find((p) => sameSpecies(p.species, e.species || ''))
        || (e.population ? populationsOf(s, e.habitat).find((p) => p.key === e.population) || null : null);
}

/** The life stage of a creature: young only when stated (the engine's quarry carries the contract's), else adult. */
export const lifeStageOf = (e) => (e?.life_stage === 'young' ? 'young' : 'adult');

/**
 * The engine's take-over of a creature the story reports (world.js), at the place of its event (null: a remote sighting
 * without its place): its habitat, its life stage (young only when stated) and the population of that area it is of
 * its species (its species and body plan are then the population's) or, the one of its family, of that family (N1 B: its
 * own name stays; the key is kept on it). Never a refusal.
 */
export function takeOver(s, at, d, content = null) {
    const habitat = habitatOf(s, at);
    const population = habitat && !trueDungeonOf(s, habitat) ? populationFor(s, habitat, d.species || '', { content, anchor: d.anchor || null }) : null;
    return { habitat, life_stage: d.life_stage === 'young' ? 'young' : 'adult', population };
}
