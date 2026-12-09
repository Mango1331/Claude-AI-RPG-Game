// Read-only identity of a reported place. The World handler alone creates nodes.
import { normText } from '../util.js';
import { PLACE_PARENTS, guildDestination, settlementOf, lineage, SERVICE_ROLE } from './domain.js';
import { dungeonOf, trueDungeonOf, roomByName } from './dungeon.js';
import { knownByName } from './known.js';
import { entranceOf } from './living.js';
import { resolvePlaceRef } from './place_book.js';
import { isArea } from './population.js';

/**
 * .286 (OPT G1; CM-s285 T147, C2-s286 T151, T55): a piece of open country the report hangs in a place of a settlement (the mud
 * flats past the fence gap of the landing, the pond rim of a mill of the town) is an open site there, not wilderness climbed
 * out to the realm. Hung in the settlement itself it stays wilderness: country "east of Glassmere" lies out past its gate
 * (Run16 T35), filed in the realm as before.
 */
export function localKind(s, kind, parent, c = false) {
    if (!c || kind !== 'wilderness' || !parent || !s.places?.[parent]) return kind;
    // Arch-Paket 2 (§13.3.4): open country hung in a settlement's surroundings (its Umland or a place of it) is a place there
    if (lineage(s, parent).some((id) => s.places[id]?.umland_of)) return 'site';
    // Arch-Paket 3 (§13.4.5): open country named in a hunting area (an area that holds populations) or in a place of it is
    // a part of that area, a site there, never a landscape of its own beside it: its creatures keep that area as habitat
    if (lineage(s, parent).some((id) => isArea(s, id) && s.places[id].populations?.length)) return 'site';
    return ['site', 'district', 'interior'].includes(s.places[parent].kind) && settlementOf(s, parent) ? 'site' : kind;
}

/**
 * Arch-Paket 2 (§13.3.1, flat world): where a new place of the planner path hangs. The scaffold is realm, area (an Umland,
 * a named landscape) and settlement; a persistent place (a local, a landmark, a quest site, a Dungeon) has exactly one
 * settlement or one area as its parent, never another place; an area or a settlement lies in its realm. A local reported
 * as an inside (the bookshop, an interior hung in the town) is such a place. Arch-Paket 3 (§13.4.5): a Guild hunting
 * ground is an area itself (a named landscape) or lies in one; no place carries a population of its own. A site out on
 * the road, beyond any area, stays in the realm as before. Rooms of a Dungeon are not decided here.
 */
const FLAT_PARENTS = {
    region: ['realm'],
    wilderness: ['realm'],
    settlement: ['realm', 'region', 'wilderness'],
    district: ['settlement'],
    site: ['settlement', 'region', 'wilderness', 'realm'],
    interior: ['settlement', 'region', 'wilderness'],
};
export function placeParent(s, kind, id, c = false, flatWorld = c) {
    const flat = c && flatWorld && FLAT_PARENTS[kind];
    const allowed = flat || [...(PLACE_PARENTS[kind] || []), ...(c && kind === 'interior' ? ['wilderness'] : []), ...(c && kind === 'site' ? ['realm'] : [])];
    for (let i = 0; i < 8 && id && !allowed.includes(s.places[id]?.kind); i++) id = s.places[id]?.parent;
    return id;
}

/**
 * The scaffold as an inside reads it: a realm, an area (an Umland, a named landscape, a hunting ground), a settlement or
 * a quarter of it; an inside hung there is a local, not a room.
 */
const SCAFFOLD = new Set(['realm', 'region', 'wilderness', 'settlement', 'district']);
const scaffold = (s, id) => SCAFFOLD.has(s.places[id]?.kind);
/**
 * Arch-Paket 2 (§13.3.3): outside a Dungeon the world keeps no rooms. The place a narrated inside belongs to (the back
 * room, the cellar, his room at the inn, a chamber of a cave): the first place of the chain that is no room, or the local
 * that hangs in the scaffold itself. An older campaign's room keeps its node; a new report about an inside lands on the
 * place that holds it.
 */
export function holderOf(s, id) {
    for (let i = 0; i < 16 && id && s.places[id]?.kind === 'interior' && s.places[id].parent && !scaffold(s, s.places[id].parent); i++) id = s.places[id].parent;
    return id;
}
/**
 * Arch-Paket 2 (§13.5): the home of a new person of a place-bound role (SERVICE_ROLE) met at this place: the persistent place
 * or the settlement (holderOf); none in a Dungeon, out in an area or on the road. Shared by World (person.new) and the
 * restoration of an unlisted person (unlisted.js, Arch-Paket 4 §13.6); it serves identity and context, never presence.
 */
export function placeBoundHome(s, role, at) {
    if (!SERVICE_ROLE.test(String(role || '')) || !at || !s.places[at]) return null;
    const h = holderOf(s, at);
    return s.places[h] && !trueDungeonOf(s, h) && ['settlement', 'district', 'site', 'interior'].includes(s.places[h].kind) && !s.places[h].population ? h : null;
}
/** A new inside the planner path reports in a persistent place outside a Dungeon: no place of its own (holderOf). */
export const narratedInside = (s, kind, parent, c) => !!c && kind === 'interior' && !!s.places[parent] && !scaffold(s, parent) && !dungeonOf(s, parent);

export function placeIdentity(s, ref, content, { c = true, reported = false, depth = 0 } = {}) {
    if (ref === 'here') return s.scene.at;
    if (typeof ref === 'string') return s.places[ref] ? ref : null;
    const n = ref?.new;
    if (!n || typeof n !== 'object' || !n.name || depth > 1) return null;
    const opts = { c, reported, depth: depth + 1 };
    const rawParent = n.parent == null ? s.scene.at : placeIdentity(s, n.parent, content, opts);
    const hall = guildDestination(s, n.name, settlementOf(s, rawParent || s.scene.at), { allowNew: c && s.meta.ruleset >= 2 });
    if (hall?.id || hall?.error) return hall.id || null;
    const gate = c && content ? entranceOf(s, content, ref) : null;
    if (gate) return gate;
    const kind = localKind(s, n.kind, rawParent, c);
    if (narratedInside(s, kind, rawParent, c)) return holderOf(s, rawParent);
    const parent = ['interior', 'site'].includes(kind) && dungeonOf(s, rawParent) ? placeParent(s, kind, rawParent, c, false) : placeParent(s, kind, rawParent, c);
    if (!parent || !s.places[parent]) return null;
    const dun = ['interior', 'site'].includes(kind) ? dungeonOf(s, parent) : null;
    if (dun) {
        const room = roomByName(s, dun, n, s.scene.at);
        return room?.ambiguous ? null : room?.id || null;
    }
    const hits = Object.values(s.places).filter(p => p.parent === parent && normText(p.name) === normText(n.name));
    if (hits.length === 1) return hits[0].id;
    if (hits.length > 1) return null;
    const realm = s.places[parent]?.realm ?? null;
    const known = knownByName(s, n.name, realm, { reportedOnly: !reported });
    if (known) return known.id;
    // .190 (place book): a place he knows under its own or a closer name is that place wherever the report hangs it
    // (one identity for arrivals, scenes and new places; rooms keep their parent: two cellars are two rooms)
    if (c && ['site', 'settlement', 'wilderness'].includes(kind)) {
        const book = resolvePlaceRef(s, { new: { name: n.name, kind } }, { from: parent });
        if (book.existing) return book.existing;
    }
    const label = normText(n.name).replace(/^the /, '');
    const aliases = Object.values(s.places).filter(p => p.realm === realm && (p.known === 'reported' || p.dungeon?.real) && normText(p.name).replace(/^the /, '') === label);
    return aliases.length === 1 ? aliases[0].id : null;
}

export function placeKey(s, ref, content) {
    const id = s && placeIdentity(s, ref, content);
    if (id) return id;
    const n = ref?.new;
    if (!n || typeof n !== 'object') return ref;
    const raw = n.parent == null ? s?.scene.at ?? null : placeKey(s, n.parent, content);
    const kind = s?.places[raw] ? localKind(s, n.kind, raw, true) : n.kind;
    if (s?.places[raw] && narratedInside(s, kind, raw, true)) return holderOf(s, raw);
    const parent = s?.places[raw] ? (['interior', 'site'].includes(kind) && dungeonOf(s, raw) ? placeParent(s, kind, raw, true, false) : placeParent(s, kind, raw, true)) : raw;
    return JSON.stringify([normText(n.name || ''), kind, parent]);
}
export const samePlace = (s, a, b, content) => placeKey(s, a, content) === placeKey(s, b, content);
