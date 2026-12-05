// Read-only identity of a reported place. The World handler alone creates nodes.
import { normText } from '../util.js';
import { PLACE_PARENTS, guildDestination, settlementOf, lineage } from './domain.js';
import { dungeonOf, trueDungeonOf, roomByName } from './dungeon.js';
import { knownByName } from './known.js';
import { entranceOf } from './living.js';
import { resolvePlaceRef, PLACE_RULES } from './place_book.js';

// continuity candidate G1 (experiment/abc2-reise, OPT; content/rules.json continuity.local_wild): a piece of open country the
// report hangs in a place of a settlement (mud flats past the fence gap of the landing, the pond rim of a mill of the town)
// is an open site there, not wilderness climbed out to the realm. Set from the content by the
// engine's entry points (world.js applyWorld, catalog.js buildCatalog); off = C-offen2
let LOCAL_WILD = false;
export function placeRules(content) {
    const cont = content?.rules?.continuity || {};
    LOCAL_WILD = !!cont.local_wild;
    PLACE_RULES.report_names = !!cont.report_names;
    PLACE_RULES.head_name = !!cont.head_name;
}
export function localKind(s, kind, parent, c = false) {
    if (!c || !LOCAL_WILD || kind !== 'wilderness' || !parent || !s.places[parent]) return kind;
    // hung in a place of the settlement (a landing, a mill, a yard), never in the settlement itself: country "east of
    // Glassmere" the report hangs in the town is out past its gate (Run16 T35), filed in the realm as before
    return ['site', 'district', 'interior'].includes(s.places[parent].kind) && settlementOf(s, parent) ? 'site' : kind;
}

export function placeParent(s, kind, id, c = false) {
    // A named part of an established habitat keeps that population's ancestry.
    if (c && kind === 'wilderness' && s.places[id]?.kind === 'site'
        && lineage(s, id).some(p => s.places[p].population)) return id;
    const allowed = [...(PLACE_PARENTS[kind] || []), ...(c && kind === 'interior' ? ['wilderness'] : []), ...(c && kind === 'site' ? ['realm'] : [])];
    for (let i = 0; i < 6 && id && !allowed.includes(s.places[id]?.kind); i++) id = s.places[id]?.parent;
    return id;
}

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
    const parent = placeParent(s, kind, rawParent, c);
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
    const parent = s?.places[raw] ? placeParent(s, kind, raw, true) : raw;
    return JSON.stringify([normText(n.name || ''), kind, parent]);
}
export const samePlace = (s, a, b, content) => placeKey(s, a, content) === placeKey(s, b, content);
