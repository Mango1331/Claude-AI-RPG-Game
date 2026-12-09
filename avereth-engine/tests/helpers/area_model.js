// ADAPTED MOCK (Arch-P3): recordings made before Arch-Paket 3 (§13.4.5) hold the old hunting model – one `population` on
// the hunting place itself, creatures bound by `population_at`, hunts by `hunt.at` alone, no Umland around a town. The
// engine has no migration of old saves (none is wanted), so a test that plays such a recording on under the area model
// takes it over here, in the test only: the recorded files stay as they are. Two ways:
//   - validateRecorded: a test whose subject is not hunting excepts exactly the historic hunts of the recording (a hunt
//     without an area); every other problem, and every hunt of the area model, is still reported;
//   - areaEvents / withAreas / areaChat: the recording's state carried over as the board and World of the area model would
//     have booked it – the town's Umland, the Guild's named landscape (a place under the land) an area of its own, a site
//     of a town in its Umland, the population on that area, the hunt naming its area, every creature its habitat (a member
//     the old model bound to a population by the population's species). It adds no kill, death or flight and changes no
//     creature's end: what the engine booked in the recording stays its record.
import { validateState } from '../../src/validate.js';
import { applyEvent } from '../../src/state.js';
import { realmOf, settlementOf, umlandId, umlandOf, sameSpecies } from '../../src/v4/domain.js';
import { habitatOf, isArea, populationFor } from '../../src/v4/population.js';
import { trueDungeonOf } from '../../src/v4/dungeon.js';

const historic = (s) => new Set(Object.values(s.quests || {}).filter((q) => q.hunt && !q.hunt.area).map((q) => `quest ${q.id} has no hunting population`));

/** validateState without the historic hunts of a recording made before the area model (see above). */
export function validateRecorded(s, content) {
    const old = historic(s);
    return validateState(s, content).filter((p) => !old.has(p));
}

/** The events that carry an old-model state over to the area model (see above); [] for a state of the area model. */
export function areaEvents(state) {
    const s = structuredClone(state);
    const events = [];
    const emit = (e) => { applyEvent(s, e); events.push(e); };
    for (const t of Object.values(s.places).filter((p) => p.kind === 'settlement')) {
        if (umlandOf(s, t.id) || s.places[umlandId(t.id)]) continue;
        const realm = realmOf(s, t.id);
        emit({ t: 'place.created', d: { place: { id: umlandId(t.id), name: `${t.name} countryside`, kind: 'region', parent: realm, realm, tags: ['open'], by: 'content', umland_of: t.id, danger: 'settled' } } });
    }
    // the place the old model hung a population on: an area itself, a landscape of the land (an area of its own), else
    // a place that lies in an area (its town's Umland)
    const areaFor = (id) => {
        if (!s.places[id] || trueDungeonOf(s, id)) return null;
        if (isArea(s, id)) return id;
        const p = s.places[id];
        if (!settlementOf(s, id) && s.places[p.parent]?.kind === 'realm' && !['settlement', 'district', 'realm'].includes(p.kind)) {
            emit({ t: 'place.updated', d: { id, set: { kind: 'wilderness' } } });
            return id;
        }
        return habitatOf(s, id);
    };
    const old = Object.values(s.places).filter((p) => p.population?.species && p.population.anchor);
    const areaOf = new Map();
    for (const p of old) {
        const area = areaFor(p.id);
        areaOf.set(p.id, area);
        if (!area || populationFor(s, area, p.population.species)) continue;
        emit({ t: 'place.updated', d: { id: area, set: { populations: [...(s.places[area].populations || []), { species: p.population.species, anchor: p.population.anchor, levels: [...p.population.levels] }] } } });
    }
    for (const q of Object.values(s.quests || {})) {
        if (!q.hunt || q.hunt.area) continue;
        const pop = s.places[q.hunt.at]?.population;
        const area = areaOf.get(q.hunt.at) ?? areaFor(q.hunt.at);
        const found = area && pop ? populationFor(s, area, pop.species) : null;
        if (!found) continue;
        emit({ t: 'quest.set', d: { quest: { ...q, hunt: { at: q.hunt.at, area, species: found.species, anchor: found.anchor, age: q.hunt.age || 'adult', levels: [...found.levels] } } } });
    }
    for (const e of Object.values(s.entities)) {
        if (e.kind !== 'creature' || e.habitat !== undefined) continue;
        const at = e.population_at || e.met_at || e.at || e.location || null;
        const habitat = e.population_at ? (areaOf.get(e.population_at) ?? areaFor(e.population_at)) : at && s.places[at] ? habitatOf(s, at) : null;
        // a creature the old model bound to a population (population_at, the extractor's choice) is that population's
        // member: the area model's take-over names a member by the population's species (population.js takeOver)
        const old = e.population_at && s.places[e.population_at]?.population;
        const member = old && habitat ? populationFor(s, habitat, old.species) : null;
        const species = member && !sameSpecies(member.species, e.species || '') ? { species: member.species } : {};
        emit({ t: 'entity.updated', d: { id: e.id, set: { habitat: habitat || null, life_stage: e.life_stage === 'young' ? 'young' : 'adult', ...species } } });
    }
    return events;
}

/**
 * The state carried over in place (see above); returns it. The last turn's recorded PULSE authorization names a population
 * of the old model by its place: it is named by the key of the area's population it became (population.js popKey).
 */
export function withAreas(s) {
    for (const e of areaEvents(s)) applyEvent(s, e);
    const pulse = s.last?.outcome?.auth?.pulse;
    const keyOf = (id) => {
        const pop = s.places[id]?.population;
        const area = pop && (isArea(s, id) ? id : habitatOf(s, id));
        return (area && populationFor(s, area, pop.species)?.key) || id;
    };
    for (const k of ['hunts', 'sought']) if (Array.isArray(pulse?.[k])) pulse[k] = pulse[k].map((x) => (x.population ? { ...x, population: keyOf(x.population) } : x));
    return s;
}

/**
 * A recorded chat whose state before message `at` is carried over: the events are appended to the last engine record
 * before it, so fold, reload and swipe read them as the recording's own.
 */
export function areaChat(chat, foldChat, at = chat.length) {
    const copy = structuredClone(chat);
    const events = areaEvents(foldChat(copy.slice(0, at)).state);
    if (!events.length) return copy;
    const i = copy.slice(0, at).findLastIndex((m) => Array.isArray(m?.extra?.avereth?.events));
    copy[i].extra.avereth.events.push(...events);
    return copy;
}
