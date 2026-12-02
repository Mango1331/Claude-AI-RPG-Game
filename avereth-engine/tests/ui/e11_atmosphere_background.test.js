// IMM T2–T4 (Fachplan IMM §4, §5, §11.1; O1-B, O2-B, GPT-IMM-01/02 = ENT-385/386/389/390): the background chain on
// targeted states (functions, own names, known capitals, wilds, Dungeons, missing files), the time of day inside one family,
// and the rotation of generic pools per confirmed arrival across revisions (reload, swipe A→B→A, regenerate, another seed,
// several legs on one realm node, a revisit), with nothing for a draft, an unplayed message, a stale swipe copy, a rest or
// a refresh of the HUD. Synthetic messages carry only scene and clock events of existing places.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { hash32 } from '../../src/util.js';
import { createProjection } from '../../src/ui/projection.js';
import { chooseBackground, backgroundSteps, poolAvailable, poolOrder, fileIndex } from '../../src/ui/model/background.js';
import { placeClass, createSceneHistory, ownNameCategory } from '../../src/ui/model/atmosphere.js';
import { MEDIA_CATALOG as C } from '../../src/ui/model/media_catalog.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const PACK = new Set(JSON.parse(fs.readFileSync(new URL('../../tools/media/avereth_media_manifest.json', import.meta.url), 'utf8')).files.filter((f) => f.kind === 'background').map((f) => f.name));
const seedOf = (chat) => chat[0]?.extra?.avereth?.events?.find((e) => e.t === 'campaign.started')?.d?.seed ?? null;
const BASE = SC.s01_stadt.chat; // Ashbridge, 111 messages, 15 arrivals
const SEED = seedOf(BASE);
const atHour = (s, h) => { const x = structuredClone(s); x.clock.minute = Math.floor(x.clock.minute / 1440) * 1440 + h * 60; return x; };
const famOf = (file) => Object.entries(C.families).find(([, f]) => ['day', 'evening', 'night'].some((v) => f[v] && `${f[v]}.png` === file))?.[0] || null;

/** A state of Ashbridge with places added (site/interior/wilderness …) and the scene at one of them. */
function stateWith(places, scene, { from = BASE.slice(0, 111) } = {}) {
    const s = foldChat(from).state;
    for (const p of places) s.places[p.id] = { tags: [], by: 'reply', realm: 'realm.duskreach', ...p };
    s.scene.at = scene;
    s.scene.place = s.places[scene].name;
    return s;
}
const pool = (s, opt = {}) => backgroundSteps(s, content, opt).find((x) => x.pool || x.family);
const cls = (s) => placeClass(s, content, s.scene.at);

test('T2 functions and own names: Room 3, a temple, a library, a cottage, a bookshop, a graveyard, a moor; ambiguous names fall back', () => {
    const P = (id, name, kind = 'site', parent = 'loc.ashbridge') => ({ id, name, kind, parent });
    const cases = [
        [P('loc.ashbridge.the_copper_kettle.room_3', 'Room 3', 'interior', 'loc.ashbridge.the_copper_kettle'), 'guest_room'],
        [P('loc.ashbridge.chapel_of_dawn', 'Chapel of the Dawn'), 'temple'],
        [P('loc.ashbridge.old_library', 'The Old Library'), 'library'],
        [P('loc.ashbridge.old_book_shop', 'The Old Book Shop'), 'bookshop'],
        [P('loc.ashbridge.vellums', 'Vellum Bookshop'), 'bookshop'],
        [P('loc.ashbridge.old_graveyard', 'Old Graveyard'), 'graveyard'],
        [P('loc.grey_cemetery', 'Grey Cemetery', 'wilderness', 'realm.duskreach'), 'graveyard'],
        [P('loc.blackwater_moor', 'Blackwater Moor', 'wilderness', 'realm.duskreach'), 'moor'],
        [P('loc.hermits_hut', "the Hermit's Hut", 'site', 'realm.duskreach'), 'cottage'],
        [P('loc.ashbridge.golden_goose_inn', 'The Golden Goose Inn'), 'inn'],
        [P('loc.ashbridge.iron_forge', 'Iron Forge Smithy'), 'smith'],
    ];
    for (const [p, want] of cases) {
        const s = stateWith([p], p.id);
        assert.equal(pool(s).pool, want, `${p.name} → ${want}`);
        const file = chooseBackground(s, content, PACK, { campaign: SEED }).file;
        assert.ok(C.pools[want].includes(famOf(file)), `${p.name}: ${file} of the ${want} pool`);
    }
    // a graveyard in a town is open air (cosmetic only): no inside sound of a building
    assert.equal(cls(stateWith([P('loc.ashbridge.old_graveyard', 'Old Graveyard')], 'loc.ashbridge.old_graveyard')).frame, 'street');
    // ambiguous or foreign words never decide: a lane named after books, a farm named after the moor, an inn by the graveyard
    for (const [p, want] of [[P('loc.ashbridge.bookbinders_lane', "Bookbinder's Lane"), 'ashbridge'], [P('loc.moorcroft_farm', 'Moorcroft Farm', 'wilderness', 'realm.duskreach'), 'outdoors'],
        [P('loc.ashbridge.inn_by_the_graveyard', 'The Lantern Inn by the Graveyard'), 'inn'], [P('loc.ashbridge.moor_gate_tavern', 'The Moor Gate Tavern'), 'inn']]) {
        const step = pool(stateWith([p], p.id));
        assert.equal(step.pool || step.family, want, p.name);
    }
    assert.equal(ownNameCategory('The Graveyard Shift'), null);
    assert.equal(ownNameCategory('Moor Street'), null);
    // a bookshop whose keeper works as a smith: the confirmed trade wins over the name
    const s = stateWith([P('loc.ashbridge.old_book_shop', 'The Old Book Shop')], 'loc.ashbridge.old_book_shop');
    s.entities['npc.test_smith'] = { id: 'npc.test_smith', kind: 'npc', name: 'Brann', status: 'alive', at: 'loc.ashbridge.old_book_shop', descriptors: ['blacksmith'] };
    assert.equal(pool(s).pool, 'smith');
    // the mechanical reading of the place is unchanged (PULSE frame, exposure): only the look is chosen
});

test('T2 known places: fixed towns on their streets, known capitals stable in every campaign, the monster seats, the realm halt, the wilds', () => {
    const verge = foldChat(BASE.slice(0, 2)).state;
    assert.equal(chooseBackground(verge, content, PACK, { campaign: SEED }).file, 'avereth_ashbridge.png');
    // Crownheart: a stable city family by its id alone (two campaigns, any history)
    const crown = stateWith([], 'loc.crownheart');
    const a = chooseBackground(crown, content, PACK, { campaign: 1 }).file, b = chooseBackground(crown, content, PACK, { campaign: 999 }).file;
    assert.equal(a, b);
    assert.ok(['avereth_city.png', 'avereth_city_02.png'].includes(a));
    assert.equal(pool(crown).pick, 'stable');
    assert.equal(pool(stateWith([], 'loc.thornheart')).pool, 'forest');
    assert.equal(pool(stateWith([], 'loc.cinder_throne')).pool, 'mountain');
    // a town without its own family never shows another named town
    const noFixed = new Set([...PACK].filter((f) => !/ashbridge/.test(f)));
    assert.ok(['street_01', 'street_02', 'street_03'].includes(famOf(chooseBackground(verge, content, noFixed, { campaign: SEED }).file)));
    const town = stateWith([], 'loc.ashbridge');
    assert.ok(['city_01', 'city_02'].includes(famOf(chooseBackground(town, content, noFixed, { campaign: SEED }).file)));
    // the wilds by the head noun of the place (rules.pulse.place_motifs): wood → forest, ridge → mountain
    assert.equal(pool(stateWith([{ id: 'loc.elder_grove', name: 'Elder Grove', kind: 'wilderness', parent: 'realm.duskreach' }], 'loc.elder_grove')).pool, 'forest');
    assert.equal(pool(stateWith([{ id: 'loc.windy_ridge', name: 'Windy Ridge', kind: 'wilderness', parent: 'realm.duskreach' }], 'loc.windy_ridge')).pool, 'mountain');
    const realm = foldChat(SC.s08_handel.chat.slice(0, 33)).state;
    assert.equal(pool(realm).pool, 'road');
});

test('T2 Dungeons and rooms: a narrated Dungeon stable per root; the room of an ordinary building with rooms is an inside; files missing', () => {
    const den = { id: 'loc.wolf_den', name: 'Wolf Den', kind: 'site', parent: 'realm.duskreach', rooms: true, dungeon: { real: true } };
    const room = (id, root) => ({ id: `${root}.${id}`, name: id, kind: 'interior', parent: root, by: 'dungeon' });
    const s1 = stateWith([den, room('l1_s1', 'loc.wolf_den'), room('l1_s2', 'loc.wolf_den')], 'loc.wolf_den.l1_s1');
    assert.equal(cls(s1).frame, 'dungeon');
    const f1 = chooseBackground(s1, content, PACK, { campaign: SEED }).file;
    assert.ok(['avereth_dungeon_inside.png', 'avereth_dungeon_inside_02.png'].includes(f1), 'under ground the day image');
    const s2 = atHour(stateWith([den, room('l1_s1', 'loc.wolf_den'), room('l1_s2', 'loc.wolf_den')], 'loc.wolf_den.l1_s2'), 23);
    assert.equal(chooseBackground(s2, content, PACK, { campaign: SEED }).file, f1, 'the same family in every section, at night too');
    const seeds = new Set(Array.from({ length: 12 }, (_, i) => chooseBackground(s1, content, PACK, { campaign: i + 1 }).file));
    assert.equal(seeds.size, 2, 'the family of a narrated Dungeon depends on the campaign and its root');
    // its gate: no gate image in the pack, the land outside
    assert.equal(cls(stateWith([den], 'loc.wolf_den')).frame, 'gate');
    assert.equal(pool(stateWith([den], 'loc.wolf_den')).pool, 'outdoors');
    // a mill with rooms (no true Dungeon): its cellar is an inside, never the Dungeon picture
    const mill = { id: 'loc.old_mill', name: 'Old Mill', kind: 'site', parent: 'realm.duskreach', rooms: true };
    const cellar = stateWith([mill, { id: 'loc.old_mill.cellar', name: 'Cellar', kind: 'interior', parent: 'loc.old_mill' }], 'loc.old_mill.cellar');
    assert.equal(cls(cellar).frame, 'inside');
    assert.equal(pool(cellar).pool, 'interior');
    // missing files: the next family of the pool, then the next step; nothing at all: no picture
    const inn = stateWith([{ id: 'loc.ashbridge.golden_goose_inn', name: 'The Golden Goose Inn', parent: 'loc.ashbridge' }], 'loc.ashbridge.golden_goose_inn');
    const only3 = new Set([...PACK].filter((f) => !/^avereth_inn(_02)?(_night)?\.png$/.test(f)));
    assert.equal(chooseBackground(inn, content, only3, { campaign: SEED }).file, 'avereth_inn_03.png');
    const noInn = new Set([...PACK].filter((f) => !/^avereth_inn/.test(f)));
    assert.equal(famOf(chooseBackground(inn, content, noInn, { campaign: SEED }).file)?.replace(/_0\d$/, ''), 'interior');
    assert.equal(chooseBackground(inn, content, ['avereth_default.jpg'], { campaign: SEED }).file, 'avereth_default.jpg');
    assert.equal(chooseBackground(inn, content, [], { campaign: SEED }), null);
});

test('T3 the time of day changes only the variant of the same family: evening → day image (pools), night image, under ground none', () => {
    const inn = stateWith([{ id: 'loc.ashbridge.golden_goose_inn', name: 'The Golden Goose Inn', parent: 'loc.ashbridge' }], 'loc.ashbridge.golden_goose_inn');
    const day = chooseBackground(atHour(inn, 10), content, PACK, { campaign: SEED });
    const eve = chooseBackground(atHour(inn, 20), content, PACK, { campaign: SEED });
    const night = chooseBackground(atHour(inn, 23), content, PACK, { campaign: SEED });
    assert.equal(day.family, eve.family);
    assert.equal(day.family, night.family);
    assert.equal(eve.file, day.file, 'no evening image in a pool: the day image of the family');
    assert.equal(night.variant, 'night');
    assert.equal(chooseBackground(atHour(stateWith([], 'loc.ashbridge'), 20), content, PACK).file, 'avereth_ashbridge_evening.png');
    assert.equal(chooseBackground(atHour(foldChat(BASE.slice(0, 40)).state, 23), content, PACK).file, 'avereth_mossback_warrens_inside.png');
});

// ------------------------------------------------------------------------------------------------ T4: rotation, revisions
let serial = 0;
const reply = (events, text = `scene ${++serial}`) => ({ name: 'Narrator', is_user: false, is_system: false, mes: text, extra: { avereth: { v: 3, events, text_hash: hash32(text), extraction: { status: 'applied' } } } });
const user = (text = `go ${++serial}`) => ({ name: 'Alaric', is_user: true, is_system: false, mes: text, extra: { avereth: { v: 3, events: [], input_hash: hash32(text) } } });
const moveTo = (s0, at, place = null) => ({ t: 'scene.moved', d: { at, location: s0.places[at]?.parent || at, place: place || s0.places[at]?.name || at, reset_present: true } });
const legHalt = (realm, toward) => [{ t: 'scene.moved', d: { at: realm, location: realm, place: realm, reset_present: true } }, { t: 'scene.moved', d: { place: `On the way to ${toward}` } }];
/** The background through the shared projection and the scene history, as the host reads it. */
function viewer(chat, seed = SEED) {
    const projection = createProjection(), history = createSceneHistory();
    return {
        history,
        read: () => {
            const head = projection.current(chat);
            const h = history.update(chat, head, content, { before: (c, i) => projection.before(c, i) });
            return chooseBackground(head.state, content, PACK, { campaign: seed, history: h });
        },
    };
}
const at111 = () => structuredClone(BASE.slice(0, 111));
const s111 = foldChat(BASE.slice(0, 111)).state;

test('T4 three confirmed legs on the same realm node with the same label: three road families; a fourth repeats the first', () => {
    const chat = at111(), v = viewer(chat), seen = [];
    for (let i = 0; i < 4; i++) { chat.push(user(), reply(legHalt('realm.duskreach', 'Marrow Ford'))); seen.push(v.read().family); }
    assert.equal(new Set(seen.slice(0, 3)).size, 3, JSON.stringify(seen));
    assert.equal(seen[3], seen[0], 'the cycle of the seeded order');
    const order = poolOrder(poolAvailable('road', fileIndex(PACK)), `${SEED}|road`);
    assert.deepEqual(seen.slice(0, 3), order, 'the k-th arrival of the pool shows the k-th family of the seeded order');
});

test('T4 a generic pool after another category keeps its own progress: no repeated motif; a revisit of the same narrated place rotates', () => {
    const chat = at111(), v = viewer(chat);
    const kettle = 'loc.ashbridge.the_copper_kettle', hall = 'loc.ashbridge.guild_hall';
    // a day later: the room he took at the Copper Kettle (a guest room while the lodging lasts) is over
    chat.push(user('wait a day'), reply([{ t: 'time.advanced', d: { minutes: 1440, why: 'wait' } }]));
    const shown = [];
    for (const to of [kettle, hall, kettle, hall, kettle]) { chat.push(user(), reply([moveTo(s111, to)])); shown.push(v.read()); }
    const k = shown.filter((x) => x.place === kettle);
    assert.ok(k.every((x) => x.pool === 'inn'), 'its innkeeper is there: an inn (rest patch K3)');
    // the Copper Kettle was an inn before in this history (its first visit at message 73 counts too)
    assert.notEqual(k[0].motif, k[1].motif, 'the revisit rotates (O1-B)');
    assert.notEqual(k[1].motif, k[2].motif);
    assert.ok(shown.filter((x) => x.place === hall).every((x) => x.file === 'avereth_guild_hall.png'), 'a one-image pool shows its image');
    // the outdoors pool: five motifs (road ∪ forest, byte-equal pairs once); consecutive arrivals never repeat a motif
    const wild = 'loc.the_east_road_by_the_fish_cart', motifs = [];
    for (let i = 0; i < 6; i++) { chat.push(user(), reply([moveTo(s111, wild)])); motifs.push(v.read().motif); chat.push(user(), reply([moveTo(s111, hall)])); v.read(); }
    assert.equal(new Set(motifs.slice(0, 5)).size, 5, JSON.stringify(motifs));
    for (let i = 1; i < motifs.length; i++) assert.notEqual(motifs[i], motifs[i - 1]);
    // fixed towns, Dungeons and the player's own picture never rotate on a revisit
    const fixed = [];
    for (let i = 0; i < 3; i++) { chat.push(user(), reply([moveTo(s111, 'loc.ashbridge.verge')])); fixed.push(v.read().file); chat.push(user(), reply([moveTo(s111, kettle)])); v.read(); }
    assert.deepEqual(new Set(fixed), new Set(['avereth_ashbridge.png']));
});

test('T4 revisions: the same history gives the same picture after a reload; swipe A→B→A; regenerate the same arrival; another seed', () => {
    const chat = at111();
    chat.push(user(), reply(legHalt('realm.duskreach', 'Marrow Ford')), user(), reply(legHalt('realm.duskreach', 'Marrow Ford')));
    const v = viewer(chat);
    const A = v.read();
    assert.deepEqual(v.read(), A, 'stable on repeated reads');
    assert.deepEqual(viewer(JSON.parse(JSON.stringify(chat))).read(), A, 'a reload: a new projection of the saved chat');
    // swipe: the last reply becomes another one (a stop in the wilds), then the first again
    const a = chat.at(-1);
    chat[chat.length - 1] = reply([moveTo(s111, 'loc.the_east_road_by_the_fish_cart')]);
    const B = v.read();
    assert.equal(B.pool, 'outdoors');
    chat[chat.length - 1] = a;
    assert.deepEqual(v.read(), A, 'back to A: A\'s picture');
    // regenerate: another text with the same booked arrival
    chat[chat.length - 1] = reply(structuredClone(a.extra.avereth.events), 'a newly told version of the same leg');
    assert.equal(v.read().file, A.file);
    // another campaign seed: the order of the seed
    const files = new Set(Array.from({ length: 16 }, (_, i) => viewer(chat, i + 1).read().family));
    assert.ok(files.size > 1, 'the seed chooses the order');
    assert.equal(viewer(chat, 5).read().family, poolOrder(poolAvailable('road', fileIndex(PACK)), '5|road')[1], 'the second leg of seed 5');
});

test('T4 nothing rotates for a rest, an unplayed message, a stale swipe copy, a refused or drafted move, or a refresh of the HUD', () => {
    const chat = at111();
    chat.push(user(), reply([moveTo(s111, 'loc.the_east_road_by_the_fish_cart')]));
    const v = viewer(chat);
    const first = v.read();
    // a rest: time only (the variant may change, the family does not)
    chat.push(user('rest'), reply([{ t: 'time.advanced', d: { minutes: 600, reason: 'rest' } }]));
    const rested = v.read();
    assert.equal(rested.family, first.family);
    // an unplayed player message that would have moved him, a reply copy whose text no longer matches its record
    const unplayed = user('go to the hall'); unplayed.avereth_unplayed = true; unplayed.extra.avereth.events = [moveTo(s111, 'loc.ashbridge.guild_hall')];
    const stale = reply([moveTo(s111, 'loc.ashbridge.guild_hall')]); stale.mes = 'edited by hand';
    chat.push(unplayed, stale);
    assert.equal(v.read().family, first.family);
    assert.equal(v.read().place, 'loc.the_east_road_by_the_fish_cart');
    // a refused move books no scene event; a draft is never in the chat
    chat.push(user('I fly to the moon'), reply([]));
    assert.equal(v.read().family, first.family);
    // a refresh of the HUD (the same projection head) reads the cached history
    const before = v.history.stats();
    v.read(); v.read();
    assert.equal(v.history.stats().cached, before.cached + 2);
    assert.equal(v.history.stats().updates, before.updates);
});
