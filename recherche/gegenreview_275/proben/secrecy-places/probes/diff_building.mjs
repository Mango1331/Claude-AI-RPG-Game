// The matrix on an older kind of place: a building explored room by room (no Living Dungeon): a known locked door, a
// one-way drop, a room seen and not entered, creatures left behind. Synthetic rooms on a real town state (as the
// product's own test e9 builds its "Old mill").
import { foldChat, fixtures, differential, uiSnapshot, T, D, content } from './lib_ui.mjs';
import { MUTATIONS, moves } from './mutations.mjs';
const FX = fixtures();
function building(at) {
    const s = structuredClone(foldChat(FX.SC.s02_gildenbrett.chat, 15).state);
    const town = 'loc.alderwatch', R = 'loc.old_mill';
    const place = (id, name, more = {}) => { s.places[id] = { id, name, kind: 'interior', parent: R, realm: s.places[town].realm, tags: [], by: 'reply', ...more }; };
    s.places[R] = { id: R, name: 'Old mill', kind: 'site', parent: town, realm: s.places[town].realm, tags: [], by: 'reply', rooms: true, visited: { turn: 1, minute: 1 } };
    place(`${R}.cellar`, 'Cellar', { visited: { turn: 2, minute: 2 }, level: 1 });
    place(`${R}.loft`, 'Loft', { level: 0 });
    place(`${R}.store`, 'Store room', { visited: { turn: 3, minute: 3 }, level: 1 });
    place(`${R}.pit`, 'Pit', { visited: { turn: 4, minute: 4 }, level: 2 });
    place(`${R}.strong`, 'Strong room', { level: 1 });
    s.links = { ...(s.links || {}),
        'l.m1': { id: 'l.m1', a: R, b: `${R}.cellar`, name: 'trapdoor', both: true, hidden: false, feature: null, dir: 'down' },
        'l.m2': { id: 'l.m2', a: `${R}.cellar`, b: `${R}.loft`, name: 'ladder', both: true, hidden: false, feature: null, dir: 'up' },
        'l.m3': { id: 'l.m3', a: `${R}.cellar`, b: `${R}.store`, name: 'arch', both: true, hidden: false, feature: null, dir: null },
        'l.m4': { id: 'l.m4', a: `${R}.store`, b: `${R}.pit`, name: 'chute', both: false, hidden: false, feature: null, dir: 'down' },
        'l.m5': { id: 'l.m5', a: `${R}.store`, b: `${R}.strong`, name: 'iron door', both: true, hidden: false, feature: 'feat.lock', dir: null },
    };
    s.features = { ...(s.features || {}), 'feat.lock': { id: 'feat.lock', at: `${R}.store`, name: 'locked iron door', kind: 'obstacle', hidden: false, status: 'active', trigger: null, history: [] } };
    s.scene.at = at; s.scene.history = [...(s.scene.history || []), R, `${R}.cellar`, `${R}.store`];
    return s;
}
let pairs = 0, clean = 0;
for (const at of ['loc.old_mill.store', 'loc.old_mill.cellar', 'loc.old_mill.pit', 'loc.old_mill']) {
    const s = building(at);
    const t = T.travelOptions(s, content);
    console.log(`\nat ${at} (${t.situation?.kind}): ${t.options.map((o) => `${o.label}${o.disabled ? ` [GESPERRT: ${o.disabled}]` : ''}`).join(' | ')}`);
    for (const [m, fn] of Object.entries({ ...MUTATIONS, ...moves(s) })) {
        const r = differential(s, fn);
        if (r.skipped) continue;
        pairs++;
        if (!r.diffs.length) { clean++; continue; }
        console.log(`  DIFF × ${m} (${r.note})`); for (const d of r.diffs.slice(0, 6)) console.log('       ', d.slice(0, 420));
    }
}
console.log(`\npairs ${pairs}; identical ${clean}`);
