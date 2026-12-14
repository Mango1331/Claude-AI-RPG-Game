// UI-3. Historical payloads with the production content. The entire input of
// both layouts, including index, connections and bounds, must be invariant.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { travelOptions } from '../../src/v4/travel_options.js';
import { atlasModel, ancestry } from '../../src/ui/stage/atlas-model.js';

const content = await loadProductContent();
const fixture = file => JSON.parse(gunzipSync(fs.readFileSync(new URL(file, import.meta.url))));
const user = fixture('../v4/fixtures/user30_288.json.gz').chat;
const scenarios = fixture('./fixtures/scenarios.json.gz').scenarios;
const state = (chat,n) => structuredClone(foldChat(chat,n).state);

test('Atlas | User30 · a recorded parent outranks proximity, a booking or the current scene text', () => {
    const s = state(user,65);
    const inn = 'loc.alderwatch.the_mitre_and_key';
    assert.equal(s.lodging.at,inn);
    assert.equal(s.scene.at,'loc.alderwatch.my_room');
    const before = structuredClone(s);
    const m = atlasModel(s,content);
    assert.deepEqual(s,before);
    assert.equal(m.entries.get(inn).type,'Unterkunft');
    assert.equal(m.entries.get(m.here).type,'Gästezimmer');
    assert.equal(m.entries.get(m.here).parent,s.places[s.scene.at].parent);
    s.scene.place = 'Private exchange tonight at the desk';
    assert.deepEqual(atlasModel(s,content),m);
    s.places[s.scene.at].parent = inn;
    const updated = atlasModel(s,content);
    assert.ok(updated.entries.get(inn).children.includes(m.here));
    assert.ok(!updated.entries.get('loc.alderwatch').children.includes(m.here));
    assert.deepEqual(ancestry(updated,m.here).slice(-3),['loc.alderwatch',inn,m.here]);
});

test('Atlas | User30 · place, function and hint remain distinct', () => {
    const s = state(user,199), m = atlasModel(s,content);
    const shop = m.entries.get(m.here);
    assert.equal(shop.name,'Hart & Hide');
    assert.equal(shop.type,'Buyer of Beast Parts');
    const mill = [...m.entries.values()].find(p => p.name === 'the mill ford on the Alder water');
    assert.ok(mill.hints.includes('an hour downstream of Alderwatch'));
    assert.equal(mill.children.length,2);
    assert.equal(m.recent.at(-1),m.here);
    assert.ok(m.recent.every(id => m.entries.has(id)));
});

test('Atlas | hidden places, unreported work, rooms, ways, features and floor size cannot change the drawing', () => {
    for (const [chat,n] of [[user,89],[scenarios.s01_stadt.chat,61],[scenarios.s07_kampf.chat,81]]) {
        const s = state(chat,n), m = atlasModel(s,content), d = m.dungeon.id;
        const unseen = 'loc.secret';
        s.places[unseen] = { id:unseen, name:'Unseen town', kind:'settlement', known:'unknown', parent:m.roots[0] };
        s.places.decoy = { id:'decoy', name:'False hint', kind:'site', known:'false', parent:m.roots[0] };
        s.places.vault = { id:'vault', name:'Hidden chamber', kind:'interior', parent:d, level:97, section:97 };
        s.links.secret = { id:'secret', a:m.here, b:'vault', both:true, hidden:true };
        s.features.hidden = { id:'hidden', name:'Secret bar', at:m.here, kind:'obstacle', status:'active', hidden:true };
        s.links[m.dungeon.edges[0].id].feature = 'hidden';
        s.entities.spy = { id:'spy', kind:'npc', name:'Hidden innkeeper', at:'loc.alderwatch.verge', role:'innkeeper' };
        if (s.dungeons?.[d]) s.dungeons[d].floors[97] = { slots:99 };
        assert.deepEqual(atlasModel(s,content),m);
    }
});

test('Atlas | the known dungeon links and return route, a preview is never a new room', () => {
    const s = state(scenarios.s01_stadt.chat,61), m = atlasModel(s,content);
    const d = m.dungeon;
    assert.equal(d.back[0],m.here);
    assert.equal(d.back.at(-1),d.id);
    assert.ok(d.edges.every(e => m.entries.has(e.from) && m.entries.has(e.to)));
    assert.deepEqual(d.stubs.map(o => o.key),['go:new:down']);
    assert.ok(![...m.entries.values()].some(p => p.room?.level === 2));
    assert.ok(m.entries.get(d.id).quests.length);
    for (const p of m.entries.values()) {
        for (const q of p.quests) s.quests[q.id].taker = 'npc.someone_else';
    }
    assert.ok([...atlasModel(s,content).entries.values()].every(p => p.quests.length === 0));
});

test('Atlas | every exposed choice comes from the current travel options, including the combat lock', () => {
    for (const [chat,n] of [[user,65],[user,89],[user,199],[scenarios.s07_kampf.chat,81]]) {
        const s = state(chat,n);
        for (const combat of [false,true]) {
            if (combat) s.encounter = {};
            const m = atlasModel(s,content);
            const shown = [...m.entries.values()].flatMap(p => p.travel).concat(m.ongoing,m.dungeon?.stubs || []);
            const { blocked,options } = travelOptions(s,content);
            assert.equal(m.blocked,blocked);
            assert.deepEqual(shown.map(o => o.key).sort(),options.map(o => o.key).sort());
            if (combat) assert.equal(shown.length,0);
        }
    }
});
