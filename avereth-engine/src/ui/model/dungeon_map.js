// E9 (UI masterplan §6.8, F8): the schematic map of the Dungeon he is in, from the very source of #map (dungeon.js
// mapText): the rooms he knows (roomKnown), the ways he knows (exitsFrom without hidden ones), where he stood, the
// levels, where he is. A Living Dungeon is a chain of parts per level: no geometry is claimed. Highlighted: the gate,
// where he is, the way back he knows, a known bar on a way (only when its feature is not hidden: blockerOf does not
// check that), the next unexplored step at his own place only (the travel option of "Wege & Ziele", never the length of
// a level). Nothing hidden is read: no hidden feature or way, no encounter not met, no slot, no track length. A click on
// a node is the travel option of that place (the map has no way of its own). Nothing is stored.
import { dungeonOf, roomsOf, roomKnown, visited, exitsFrom, blockerOf, dungeonText } from '../../v4/dungeon.js';
import { knownPlace } from '../../v4/place_book.js';
import { featuresAt } from '../../v4/features.js';
import { travelOptions, travelById } from '../../v4/travel_options.js';

/** The known creatures he left in a room (the danger he knows of on the way through it). */
// .281 (ENT-347): as dungeon.js dangerAt, never one of a renewed Dungeon level (entity.expired)
const leftIn = (s, id) => Object.values(s.entities || {}).filter((e) => e.kind === 'creature' && e.status !== 'dead' && !e.expired && e.threat !== false && e.left?.at === id && !(s.scene.present || []).includes(e.id));

/** With no id, the Dungeon he is in (null outside one). A previous Dungeon's
 * chart contains only remembered rooms and links. No current action, way back,
 * occupants, feature inventory or floor length can be read from it. */
export function dungeonMapModel(s, content, archiveId = null) {
    const here = archiveId ? null : s?.scene?.at;
    const d = archiveId || (here ? dungeonOf(s, here) : null);
    if (!d || !s.places[d]) return null;
    if (archiveId && (!knownPlace(s,d) || !s.places[d].dungeon?.real)) return null;
    const rooms = [s.places[d], ...roomsOf(s, d)].filter((p) => roomKnown(s, p.id) && (!archiveId || knownPlace(s,p.id)));
    if (archiveId && rooms.length < 2) return null;
    const ids = new Set(rooms.map((p) => p.id));
    const nodes = rooms.map((p) => {
        const option = archiveId || p.id === here ? null : travelById(s, content, p.id);
        return {
            id: p.id, name: p.name, gate: p.id === d, here: p.id === here, visited: p.id === d || visited(s, p.id),
            level: p.id === d ? 0 : Number.isInteger(p.level) ? p.level : null, section: Number.isInteger(p.section) ? p.section : null,
            // what he knows of the room: its features he found (not hidden), the creatures he left there
            notes: archiveId ? [] : featuresAt(s, p.id).filter((f) => !f.hidden && f.at === p.id).map((f) => ({ name: f.name, kind: f.kind, status: f.status })),
            danger: archiveId ? 0 : leftIn(s, p.id).length,
            travel: option ? { key: option.key, disabled: option.disabled || null } : null,
        };
    });
    const edges = [], seen = new Set();
    for (const p of rooms) for (const e of exitsFrom(s, p.id)) {
        if (!ids.has(e.to) || seen.has(e.link.id)) continue;
        seen.add(e.link.id);
        const bar = blockerOf(s, e.link);
        edges.push({ id: e.link.id, from: p.id, to: e.to, dir: e.dir || null, oneWay: !e.link.both, blocked: bar && !bar.hidden ? bar.name : null });
    }
    // the way back he knows: through rooms he stood in, over ways he knows and can take, past no bar he knows of
    const back = archiveId ? [] : wayBack(nodes, edges, here, d);
    const stubs = archiveId ? [] : travelOptions(s, content).options.filter((o) => o.to && typeof o.to === 'object' && o.to.new)
        .map((o) => ({ key: o.key, label: o.label, down: o.to.new === 'down', disabled: o.disabled || null }));
    return { id: d, name: s.places[d].name, known: archiveId ? null : dungeonText(s, d), here, nodes, edges, back, stubs };
}

function wayBack(nodes, edges, from, gate) {
    if (from === gate) return [];
    const stood = new Set(nodes.filter((n) => n.visited).map((n) => n.id));
    const prev = new Map([[from, null]]), queue = [from];
    while (queue.length) {
        const at = queue.shift();
        if (at === gate) break;
        for (const e of edges) {
            if (e.blocked) continue;
            const next = e.from === at ? e.to : !e.oneWay && e.to === at ? e.from : null;
            if (!next || prev.has(next) || (next !== gate && !stood.has(next))) continue;
            prev.set(next, at); queue.push(next);
        }
    }
    if (!prev.has(gate)) return [];
    const path = [];
    for (let x = gate; x; x = prev.get(x)) path.unshift(x);
    return path;
}

/** The map as plain lines (the accessible twin of the drawing): per level the rooms, where he is, the ways. */
export function mapLines(m) {
    if (!m) return [];
    const levels = new Map();
    for (const n of m.nodes) { const k = n.level ?? -1; levels.set(k, [...(levels.get(k) || []), n]); }
    return [...levels.entries()].sort((a, b) => a[0] - b[0]).map(([k, ns]) => `${k === 0 ? 'Eingang' : k < 0 ? 'Ebene unbekannt' : `Ebene ${k}`}: ${ns.sort(order).map((n) => `${n.name}${n.here ? ' (hier)' : ''}${n.visited ? '' : ' (gesehen)'}`).join(' · ')}`);
}
const order = (a, b) => (a.section ?? 999) - (b.section ?? 999) || a.name.localeCompare(b.name);
