// IMM T5/T6 (Fachplan IMM §6.2–§6.6, §11.1; O4-B = ENT-388): the music and the ambient sound of a situation. Every row of
// both tables on archived and targeted states, the fight (running, pending, of this turn, in one message), a boss only by
// evidence (a guard is elite, a defeated boss no longer counts), the lock above everything, water only by the place's name,
// a campfire and rain only by a current structured record of the place (no rest, no hidden or dead fire, no negated, past
// or old weather), a fight never changes the ambient sound.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { atmosphereSituation } from '../../src/ui/model/atmosphere.js';
import { musicCategory, ambientCategory, channelChoice, availableTracks, startTrack, trackFile, audioChoice } from '../../src/ui/model/audio_select.js';
import { MEDIA_CATALOG as C } from '../../src/ui/model/media_catalog.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const U21 = gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const MAN = JSON.parse(fs.readFileSync(new URL('../../tools/media/avereth_media_manifest.json', import.meta.url), 'utf8')).files;
const FILES = { music: MAN.filter((f) => f.kind === 'music').map((f) => `assets/bgm/${f.name}`), ambient: MAN.filter((f) => f.kind === 'ambient').map((f) => `assets/ambient/${f.name}`) };
const BASE = SC.s01_stadt.chat;
const atHour = (s, h) => { const x = structuredClone(s); x.clock.minute = Math.floor(x.clock.minute / 1440) * 1440 + h * 60; return x; };
const sitOf = (s, chat = null) => atmosphereSituation(s, content, { chat });
const both = (s, chat = null) => { const x = sitOf(s, chat); return [musicCategory(x).cat, ambientCategory(x).cat]; };
function stateWith(places, scene, from = BASE.slice(0, 111)) {
    const s = foldChat(from).state;
    for (const p of places) s.places[p.id] = { tags: [], by: 'reply', realm: 'realm.duskreach', ...p };
    s.scene.at = scene; s.scene.place = s.places[scene].name;
    return s;
}
const P = (id, name, kind = 'site', parent = 'loc.ashbridge') => ({ id, name, kind, parent });
const verge = foldChat(BASE.slice(0, 2)).state;

test('T5/T6 a lore town: settlement music and village sound by day and evening; night music and crickets at night', () => {
    assert.deepEqual(both(atHour(verge, 10)), ['settlement', 'settlement']);
    assert.deepEqual(both(atHour(verge, 20)), ['settlement', 'settlement'], 'the evening like the day');
    assert.deepEqual(both(atHour(verge, 23)), ['night', 'outdoor_night']);
    const village = foldChat(SC.s02_gildenbrett.chat.slice(0, 15)).state; village.scene.at = 'loc.marrows_ford';
    const [vm, va] = both(atHour(village, 10));
    assert.equal(vm, 'village');
    assert.ok(['river', 'water'].includes(va), 'Marrow\'s Ford: a ford is water (rules.pulse.place_motifs) before the village sound');
    const market = foldChat(BASE.slice(0, 111)).state;
    assert.deepEqual(both(atHour(market, 14)), ['market', 'settlement']);
    assert.deepEqual(both(atHour(market, 23)), ['night', 'outdoor_night'], 'night before the market');
});

test('T5/T6 inside: Guild hall, taproom (also at night), a guest room of an inn (night: night music), smithy, rooms of quiet', () => {
    const hall = foldChat(BASE.slice(0, 7)).state;
    assert.deepEqual(both(atHour(hall, 10)), ['guild', 'interior']);
    assert.deepEqual(both(atHour(hall, 23)), ['guild', 'interior'], 'the Guild hall keeps its music at night');
    const inn = P('loc.ashbridge.golden_goose_inn', 'The Golden Goose Inn'), room = P('loc.ashbridge.golden_goose_inn.room_3', 'Room 3', 'interior', 'loc.ashbridge.golden_goose_inn');
    assert.deepEqual(both(atHour(stateWith([inn], inn.id), 10)), ['inn', 'interior']);
    assert.deepEqual(both(atHour(stateWith([inn], inn.id), 23)), ['inn', 'interior'], 'a taproom stays lively at night');
    assert.deepEqual(both(atHour(stateWith([inn, room], room.id), 20)), ['inn', null], 'the room of an inn: its music, no sound');
    assert.deepEqual(both(atHour(stateWith([inn, room], room.id), 23)), ['night', null]);
    assert.deepEqual(both(atHour(stateWith([P('loc.ashbridge.iron_forge', 'Iron Forge Smithy')], 'loc.ashbridge.iron_forge'), 10)), ['settlement', 'smith']);
    for (const [p, why] of [[P('loc.ashbridge.chapel_of_dawn', 'Chapel of the Dawn'), 'temple'], [P('loc.ashbridge.old_library', 'The Old Library'), 'library'], [P('loc.hermits_hut', "the Hermit's Hut", 'site', 'realm.duskreach'), 'cottage']]) {
        assert.equal(ambientCategory(sitOf(atHour(stateWith([p], p.id), 10))).cat, null, `${why}: silence`);
    }
    assert.equal(musicCategory(sitOf(atHour(stateWith([P('loc.hermits_hut', "the Hermit's Hut", 'site', 'realm.duskreach')], 'loc.hermits_hut'), 10))).cat, 'wilderness');
    const kettle = foldChat(BASE.slice(0, 73)).state; // the Copper Kettle at 19:30, a narrated building of the lore town
    assert.deepEqual(both(kettle), ['settlement', 'interior']);
});

test('T5/T6 on the road and in the wilds; Dungeon and gate; water only by the place\'s name, the same sound at the same place', () => {
    const realm = foldChat(SC.s08_handel.chat.slice(0, 33)).state;
    assert.deepEqual(both(atHour(realm, 10)), ['road', 'forest']);
    assert.deepEqual(both(atHour(realm, 20)), ['road_evening', 'forest']);
    assert.deepEqual(both(atHour(realm, 23)), ['night', 'outdoor_night']);
    const grove = stateWith([P('loc.elder_grove', 'Elder Grove', 'wilderness', 'realm.duskreach')], 'loc.elder_grove');
    assert.deepEqual(both(atHour(grove, 10)), ['wilderness', 'forest']);
    const lake = stateWith([P('loc.still_lake', 'Still Lake', 'wilderness', 'realm.duskreach')], 'loc.still_lake');
    const w = ambientCategory(sitOf(atHour(lake, 10))).cat;
    assert.ok(['river', 'water'].includes(w));
    assert.equal(ambientCategory(sitOf(atHour(lake, 23))).cat, w, 'water beats the night; the same sound at the same place');
    assert.equal(ambientCategory(sitOf(atHour(stateWith([P('loc.old_quay', 'Old Quay', 'wilderness', 'realm.duskreach')], 'loc.old_quay'), 10))).cat, 'water', 'a harbour');
    // a "water" word elsewhere in the story or the realm decides nothing: a plain clearing
    assert.equal(ambientCategory(sitOf(atHour(stateWith([P('loc.sunny_clearing', 'Sunny Clearing', 'wilderness', 'realm.duskreach')], 'loc.sunny_clearing'), 10))).cat, 'forest');
    const inside = foldChat(BASE.slice(0, 40)).state, gate = foldChat(BASE.slice(0, 17)).state;
    assert.deepEqual(both(inside), ['dungeon', 'dungeon']);
    assert.deepEqual(both(atHour(gate, 10)), ['dungeon', 'forest'], 'the gate is the land outside for the sound');
    const sel = ambientCategory(sitOf(inside));
    assert.equal(sel.key, 'loc.mossback_warrens');
    const tracks = availableTracks('ambient', 'dungeon', FILES.ambient);
    assert.equal(tracks.length, 2);
    const deeper = foldChat(BASE.slice(0, 46)).state;
    assert.equal(startTrack('ambient', ambientCategory(sitOf(deeper)), tracks, { campaign: 7 }), startTrack('ambient', sel, tracks, { campaign: 7 }), 'one Dungeon, one sound');
});

test('T5 fights: running, pending, of this turn (one message), a boss only by evidence, return after the turn; the ambient sound stays', () => {
    // a running fight in Mossback (goblins): fight music, the Dungeon sound unchanged
    const running = foldChat(BASE.slice(0, 21)).state;
    assert.equal(running.encounter?.phase, 'ACTIVE');
    const r = sitOf(running, BASE.slice(0, 21));
    assert.equal(musicCategory(r).cat, 'combat');
    assert.equal(ambientCategory(r).cat, ambientCategory({ ...r, combat: null }).cat, 'a fight never changes the sound');
    // a running fight with a boss (s07, the Catacombs' lord), then the same fight with the boss defeated: combat
    const boss = foldChat(SC.s07_kampf.chat.slice(0, 77)).state;
    assert.equal(musicCategory(sitOf(boss, SC.s07_kampf.chat.slice(0, 77))).cat, 'boss');
    const beaten = structuredClone(boss);
    for (const c of Object.values(beaten.encounter.combatants)) if (c.fixed?.type === 'boss') c.current.defeated = true;
    assert.equal(musicCategory(sitOf(beaten, SC.s07_kampf.chat.slice(0, 77))).cat, 'combat');
    const guard = structuredClone(boss);
    for (const c of Object.values(guard.encounter.combatants)) if (c.fixed?.type === 'boss') c.fixed.type = 'elite';
    assert.equal(musicCategory(sitOf(guard, SC.s07_kampf.chat.slice(0, 77))).cat, 'combat', 'a guard (elite) is no boss');
    // User21 message 37: the Glimmer Queen fought and killed in one message: boss music for that answer, then the return
    for (const n of [38, 39]) {
        const s = foldChat(U21.slice(0, n)).state;
        assert.equal(s.encounter, null, 'the fight is over in the state');
        const sit = sitOf(s, U21.slice(0, n));
        assert.equal(sit.combat.kind, 'boss');
        assert.equal(sit.combat.fightKey, 'enc.t16');
        assert.equal(musicCategory(sit).cat, 'boss');
    }
    assert.equal(sitOf(foldChat(U21.slice(0, 40)).state, U21.slice(0, 40)).combat, null, 'the next turn without a fight event');
    // a fight of this turn without a boss (s01 message 26/27), and one that ended in this turn after a boss fought earlier
    assert.equal(musicCategory(sitOf(foldChat(BASE.slice(0, 27)).state, BASE.slice(0, 27))).cat, 'combat');
    assert.equal(musicCategory(sitOf(foldChat(SC.s10_charakter.chat.slice(0, 83)).state, SC.s10_charakter.chat.slice(0, 83))).cat, 'boss');
    // a pending attack: fight; by a visible boss creature: boss; a concealed one: fight
    const calm = structuredClone(foldChat(BASE.slice(0, 7)).state);
    calm.pending_combat = [{ by: 'mon.test_boss' }];
    assert.equal(sitOf(calm).combat.kind, 'fight');
    calm.entities['mon.test_boss'] = { id: 'mon.test_boss', kind: 'creature', status: 'alive', profile: { type: 'boss' } };
    calm.scene.present = [...calm.scene.present, 'mon.test_boss'];
    assert.equal(sitOf(calm).combat.kind, 'boss');
    calm.scene.concealed = ['mon.test_boss'];
    assert.equal(sitOf(calm).combat.kind, 'fight');
});

test('T5 the lock holds its title in every situation, the fight included; a hand choice holds until the category changes', () => {
    const running = foldChat(BASE.slice(0, 21)).state, calm = atHour(verge, 10);
    const lock = 'avereth_music_tavern_old_tower_inn';
    for (const s of [running, calm]) {
        const c = channelChoice('music', sitOf(s, BASE.slice(0, 21)), FILES.music, { lock });
        assert.deepEqual([c.track, c.held, c.row], [lock, 'lock', 1]);
    }
    const hand = { cat: 'settlement', track: 'avereth_music_settlement_town_theme_rpg' };
    assert.equal(channelChoice('music', sitOf(calm), FILES.music, { hand }).track, hand.track);
    assert.equal(channelChoice('music', sitOf(atHour(verge, 23)), FILES.music, { hand }).cat, 'night', 'another category: the hand choice is over');
    assert.equal(channelChoice('ambient', sitOf(calm), FILES.ambient, { lock: lock }).held, null, 'a music title locks no ambient channel');
});

test('T5/T6 titles: the fight\'s title stable per fight; the start title per campaign; only listed files; the OGG copy first when playable', () => {
    const t = availableTracks('music', 'combat', FILES.music);
    assert.equal(t.length, 2);
    const a = startTrack('music', { cat: 'combat' }, t, { campaign: 3, fightKey: 'enc.t10' });
    assert.equal(startTrack('music', { cat: 'combat' }, t, { campaign: 3, fightKey: 'enc.t10' }), a);
    assert.ok(new Set(Array.from({ length: 12 }, (_, i) => startTrack('music', { cat: 'combat' }, t, { campaign: 3, fightKey: `enc.t${i}` }))).size === 2);
    assert.deepEqual(availableTracks('music', 'combat', ['assets/bgm/avereth_music_combat_medieval_battle.mp3']), ['avereth_music_combat_medieval_battle']);
    assert.deepEqual(availableTracks('music', 'boss', []), []);
    assert.equal(channelChoice('music', sitOf(atHour(verge, 10)), []).track, null, 'no file: no title, silence');
    const road = 'avereth_music_road_exploration';
    assert.equal(trackFile(road, ['assets/bgm/avereth_music_road_exploration.wav']), 'avereth_music_road_exploration.wav');
    const both2 = ['assets/bgm/avereth_music_road_exploration.wav', 'assets/bgm/avereth_music_road_exploration.ogg'];
    assert.equal(trackFile(road, both2), 'avereth_music_road_exploration.ogg');
    assert.equal(trackFile(road, both2, (ext) => ext !== 'ogg'), 'avereth_music_road_exploration.wav', 'Safari before 18.4: the original');
    const choice = audioChoice(sitOf(atHour(verge, 10)), FILES, { campaign: 1 });
    assert.equal(choice.music.label, 'Stadt');
    assert.equal(choice.ambient.label, 'Siedlung');
    assert.equal(C.tracks[choice.music.track].cat, 'settlement');
});

test('T6 O4-B: a campfire only as a visible, burning feature of a place out in the land; rain only by a current, plain weather fact of the place, outside', () => {
    const grove = () => stateWith([P('loc.elder_grove', 'Elder Grove', 'wilderness', 'realm.duskreach')], 'loc.elder_grove');
    const s = atHour(grove(), 21);
    assert.equal(sitOf(s).camp, false, 'a rest alone is no fire');
    const fire = (over = {}) => ({ id: 'feat.camp', at: 'loc.elder_grove', name: 'campfire', kind: 'hazard', status: 'active', ...over });
    s.features = { 'feat.camp': fire() };
    assert.equal(ambientCategory(sitOf(s)).cat, 'camp');
    for (const over of [{ hidden: true }, { status: 'disabled' }, { status: 'destroyed' }, { name: 'cold campfire' }, { name: 'the ashes of a campfire' }, { at: 'loc.ashbridge.guild_hall' }]) {
        s.features = { 'feat.camp': fire(over) };
        assert.equal(sitOf(s).camp, false, JSON.stringify(over));
    }
    const town = foldChat(BASE.slice(0, 2)).state;
    town.features = { 'feat.camp': fire({ at: town.scene.at }) };
    assert.equal(sitOf(town).camp, false, 'no campfire sound in a settlement');
    // rain
    const r = atHour(grove(), 10), now = r.clock.minute;
    const weather = (o, over = {}) => ({ 'f.weather.test': { id: 'f.weather.test', s: 'loc.elder_grove', p: 'weather', o, since: { turn: r.turn, minute: now - 30 }, until: null, ...over } });
    r.facts = { ...r.facts, ...weather('light rain') };
    assert.equal(ambientCategory(sitOf(r)).cat, 'rain');
    r.features = { 'feat.camp': fire() };
    assert.equal(ambientCategory(sitOf(r)).cat, 'rain', 'rain before the fire');
    for (const [o, over] of [['no rain today', {}], ['the rain has stopped', {}], ['clear and dry', {}], ['heavy rain', { until: { turn: r.turn, minute: now } }], ['heavy rain', { since: { minute: now - 2000 } }], ['rainbow over the hills', {}]]) {
        r.facts = { ...r.facts, ...weather(o, over) };
        assert.notEqual(ambientCategory(sitOf(r)).cat, 'rain', `${o} ${JSON.stringify(over)}`);
    }
    const hall = foldChat(BASE.slice(0, 7)).state;
    hall.facts = { ...hall.facts, 'f.w': { id: 'f.w', s: hall.scene.at, p: 'weather', o: 'pouring rain', since: { minute: hall.clock.minute }, until: null } };
    assert.equal(ambientCategory(sitOf(hall)).cat, 'interior', 'inside: no rain');
});
