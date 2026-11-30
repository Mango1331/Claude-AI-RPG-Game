// E9 (UI masterplan §6.8, F8): the schematic Dungeon map. On archived states (User20 before and after the trap, two
// levels of the Old Crown Catacombs, the Mossback Warrens with its way down) and an older building with told rooms: the
// map names the rooms and ways #map names; changing hidden data changes nothing of it; the way back runs through rooms he
// stood in; the unexplored step is a stub at his own place only; a node's click is the travel option of that place.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { dungeonMapModel, mapLines } from '../../src/ui/model/dungeon_map.js';
import { dungeonMapHtml } from '../../src/ui/view/dungeon_map_svg.js';
import { mapText, dungeonOf } from '../../src/v4/dungeon.js';
import { travelById, travelOptions } from '../../src/v4/travel_options.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url)))).chat;
const STATES = [['User20 in part 3 (before the trap)', U20, 35], ['User20 in part 2 (after the trap)', U20, 53],
    ['two levels', SC.s07_kampf.chat, 81], ['Mossback Warrens, the way down', SC.s01_stadt.chat, 61]];

test('E9: the map names the rooms and the ways #map names (the same source)', () => {
    for (const [name, chat, n] of STATES) {
        const s = foldChat(chat, n).state, m = dungeonMapModel(s, content), text = mapText(s, dungeonOf(s, s.scene.at));
        assert.ok(m, name);
        for (const node of m.nodes) assert.ok(text.includes(node.name), `${name}: ${node.name} in #map`);
        const listed = [...text.matchAll(/^- (.+?)(?: \(seen, not entered\))?(?::|$)/gm)].map((x) => x[1]);
        assert.deepEqual(new Set(listed), new Set(m.nodes.filter((x) => !x.gate || listed.includes(x.name)).map((x) => x.name)), `${name}: the same rooms`);
        for (const e of m.edges) {
            const from = m.nodes.find((x) => x.id === e.from), to = m.nodes.find((x) => x.id === e.to);
            const line = text.split('\n').find((l) => l.startsWith(`- ${from.name}`));
            assert.ok(line?.includes(to.name), `${name}: the way ${from.name} → ${to.name} in #map`);
        }
        assert.equal(m.nodes.filter((x) => x.here).length, 1);
        assert.equal(m.nodes.find((x) => x.here).id, s.scene.at);
    }
});

test('E9 secrecy: hidden features, hidden ways, unknown rooms, a hidden bar and the Dungeon\'s own data change nothing', () => {
    for (const [name, chat, n] of STATES) {
        const s = foldChat(chat, n).state, before = dungeonMapModel(s, content);
        const t = structuredClone(s), d = dungeonOf(t, t.scene.at);
        const known = before.nodes.filter((x) => !x.gate).map((x) => x.id);
        // a hidden trap in every known room, a hidden way out of where he is to a room he never saw
        known.forEach((id, i) => { t.features[`feat.secret${i}`] = { id: `feat.secret${i}`, name: `secret snare ${i}`, kind: 'trap', at: id, hidden: true, status: 'active' }; });
        t.places[`${d}.l9_s9`] = { id: `${d}.l9_s9`, name: 'unseen vault', kind: 'interior', parent: d, level: 9, section: 9 };
        t.links['link.secret'] = { id: 'link.secret', a: t.scene.at, b: `${d}.l9_s9`, both: true, hidden: true };
        // a bar on a known way whose feature he has not found
        const way = Object.values(t.links).find((l) => l.a === known[0] || l.b === known[0]);
        t.features['feat.hiddenbar'] = { id: 'feat.hiddenbar', name: 'hidden portcullis', kind: 'obstacle', at: known[0], hidden: true, status: 'active' };
        way.feature = 'feat.hiddenbar';
        // the Dungeon's own data: its floors, its track, its encounters
        if (t.dungeons?.[d]) t.dungeons[d] = { ...t.dungeons[d], secretTrack: [1, 2, 3], floors: { ...t.dungeons[d].floors, 9: { slots: 99 } } };
        const after = dungeonMapModel(t, content);
        assert.deepEqual(after.nodes, before.nodes, `${name}: the same rooms, notes and travel options (GPR3)`);
        assert.deepEqual(after.stubs, before.stubs, `${name}: the same unexplored step`);
        assert.deepEqual(after.edges, before.edges, `${name}: the same ways, no hidden bar`);
        assert.deepEqual(after.back, before.back, `${name}: the same way back`);
        const html = dungeonMapHtml(after);
        assert.doesNotMatch(html, /secret snare|unseen vault|hidden portcullis/);
    }
});

test('E9: the way back runs through rooms he stood in; the unexplored step only at his place; a node is its travel option', () => {
    const s = foldChat(SC.s01_stadt.chat, 61).state, m = dungeonMapModel(s, content);
    assert.equal(m.back[0], s.scene.at);
    assert.equal(m.back.at(-1), m.id);
    assert.ok(m.back.every((id) => m.nodes.find((x) => x.id === id).visited));
    assert.deepEqual(m.stubs.map((x) => x.key), ['go:new:down'], 'the way down from where he is');
    const options = travelOptions(s, content).options;
    for (const st of m.stubs) assert.ok(options.some((o) => o.key === st.key), 'the stub is an option of "Wege & Ziele"');
    for (const node of m.nodes.filter((x) => x.travel)) assert.equal(node.travel.key, travelById(s, content, node.id).key);
    const html = dungeonMapHtml(m);
    assert.match(html, /role="img"/);
    assert.match(html, /data-av-map-travel="go:new:down"/);
    assert.match(html, /av-map-here/);
    assert.match(html, /Als Liste/);
    // elsewhere than in a Dungeon there is no map
    assert.equal(dungeonMapModel(foldChat(SC.s02_gildenbrett.chat, 15).state, content), null);
});

test('E9: an older building with told rooms is a general graph of what he knows; a way he has not found is not drawn', () => {
    const s = structuredClone(foldChat(SC.s02_gildenbrett.chat, 15).state);
    const town = 'loc.alderwatch';
    const place = (id, name, more = {}) => { s.places[id] = { id, name, kind: 'interior', parent: 'loc.old_mill', ...more }; };
    s.places['loc.old_mill'] = { id: 'loc.old_mill', name: 'Old mill', kind: 'site', parent: town, rooms: true, visited: true };
    place('loc.old_mill.cellar', 'Cellar', { visited: true });
    place('loc.old_mill.loft', 'Loft');
    place('loc.old_mill.vault', 'Vault');
    s.links['l.m1'] = { id: 'l.m1', a: 'loc.old_mill', b: 'loc.old_mill.cellar', both: true };
    s.links['l.m2'] = { id: 'l.m2', a: 'loc.old_mill.cellar', b: 'loc.old_mill.loft', both: true, dir: 'up' };
    s.links['l.m3'] = { id: 'l.m3', a: 'loc.old_mill.cellar', b: 'loc.old_mill.vault', both: true, hidden: true };
    s.scene.at = 'loc.old_mill.cellar';
    const m = dungeonMapModel(s, content);
    assert.deepEqual(m.nodes.map((x) => x.name).sort(), ['Cellar', 'Loft', 'Old mill']);
    assert.equal(m.nodes.find((x) => x.name === 'Loft').visited, false, 'seen, not entered');
    assert.deepEqual(m.edges.map((e) => [e.from, e.to]), [['loc.old_mill', 'loc.old_mill.cellar'], ['loc.old_mill.cellar', 'loc.old_mill.loft']]);
    assert.deepEqual(m.back, ['loc.old_mill.cellar', 'loc.old_mill']);
    assert.ok(mapLines(m).some((l) => /Cellar \(hier\)/.test(l)));
    assert.doesNotMatch(dungeonMapHtml(m), /Vault/);
});
