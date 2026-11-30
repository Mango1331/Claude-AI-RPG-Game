// E5 (UI masterplan §6.7, D6, F7): the background of the confirmed active state from archived game states. The order of
// the candidates (own picture of the place, Dungeon gate apart from its inside, own picture of a place it lies in, Guild
// hall, trade, road and wilds, kind and size, default), the time-of-day variants first, the player's own list per
// campaign, and the pick among the files he has. Pure: no state is changed, nothing hidden decides.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { backgroundCandidates, pickBackground, placeKey, fixedPlace, manualFor } from '../../src/ui/model/background.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url)))).chat;
const seedOf = (chat) => chat[0]?.extra?.avereth?.events?.find((e) => e.t === 'campaign.started')?.d?.seed ?? null;
const at = (chat, n) => foldChat(chat, n).state;
const stems = (s, opt = {}) => backgroundCandidates(s, content, opt).map((c) => c.stem);
const atHour = (s, h) => { const x = structuredClone(s); x.clock.minute = Math.floor(x.clock.minute / 1440) * 1440 + h * 60; return x; };

test('E5: a town by day: street, Guild hall, market, a stall inside; the size of the settlement; the default last', () => {
    assert.deepEqual(stems(at(SC.s02_gildenbrett.chat, 5)), ['avereth_street', 'avereth_city', 'avereth_default']);
    assert.deepEqual(stems(at(SC.s02_gildenbrett.chat, 10)), ['avereth_guild_hall', 'avereth_street', 'avereth_city', 'avereth_default']);
    assert.deepEqual(stems(at(SC.s01_stadt.chat, 111)), ['avereth_market', 'avereth_street', 'avereth_city', 'avereth_default']);
    assert.deepEqual(stems(at(SC.s08_handel.chat, 55)), ['avereth_market', 'avereth_interior', 'avereth_city', 'avereth_default']);
});

test('E5: a Dungeon: its gate and its inside apart (this Dungeon first, then any Dungeon); no town picture inside', () => {
    assert.deepEqual(stems(at(SC.s10_charakter.chat, 89)), ['avereth_old_crown_catacombs_gate', 'avereth_dungeon_gate', 'avereth_default']);
    assert.deepEqual(stems(at(SC.s10_charakter.chat, 59)), ['avereth_old_crown_catacombs_inside', 'avereth_dungeon_inside', 'avereth_default']);
    assert.deepEqual(stems(at(SC.s01_stadt.chat, 37)), ['avereth_mossback_warrens_inside', 'avereth_dungeon_inside', 'avereth_default']);
});

test('E5: on the road (the named halt of .270, the realm halt), in the wilds; a village', () => {
    assert.deepEqual(stems(at(SC.s05_pulse_halt.chat, 25)), ['avereth_road', 'avereth_default']);
    const realm = at(SC.s08_handel.chat, 33);
    assert.equal(realm.places[realm.scene.at].kind, 'realm', 'the realm halt: on the way');
    assert.match(realm.scene.place, /^On the way to /);
    assert.deepEqual(stems(realm), ['avereth_road', 'avereth_default']);
    assert.deepEqual(stems(at(SC.s08_handel.chat, 36)), ['avereth_wilderness', 'avereth_default']);
    assert.deepEqual(stems(at(SC.s01_stadt.chat, 85)), ['avereth_wilderness', 'avereth_default']);
    const village = at(SC.s02_gildenbrett.chat, 15);
    village.scene.at = 'loc.marrows_ford';
    assert.deepEqual(stems(village), ['avereth_village', 'avereth_default']);
});

test('E5: evening and night variants first on every step; the hour of the clock decides (19–22 evening, 22–6 night)', () => {
    assert.deepEqual(stems(at(SC.s01_stadt.chat, 74)), ['avereth_street_evening', 'avereth_street', 'avereth_city_evening', 'avereth_city', 'avereth_default_evening', 'avereth_default']);
    const hall = at(SC.s02_gildenbrett.chat, 10);
    assert.deepEqual(stems(atHour(hall, 23)).slice(0, 2), ['avereth_guild_hall_night', 'avereth_guild_hall']);
    assert.deepEqual(stems(atHour(hall, 3)).slice(0, 2), ['avereth_guild_hall_night', 'avereth_guild_hall']);
    assert.deepEqual(stems(atHour(hall, 20)).slice(0, 2), ['avereth_guild_hall_evening', 'avereth_guild_hall']);
    assert.deepEqual(stems(atHour(hall, 7)).slice(0, 1), ['avereth_guild_hall']);
    // the file of the variant is used when the player has it; else the plain one
    const night = backgroundCandidates(atHour(hall, 23), content);
    assert.equal(pickBackground(night, ['avereth_guild_hall.jpg', 'avereth_guild_hall_night.webp']).file, 'avereth_guild_hall_night.webp');
    assert.equal(pickBackground(night, ['avereth_guild_hall.jpg']).file, 'avereth_guild_hall.jpg');
});

test('E5: the player\'s own picture of the place comes first; lore and engine places keep their key in every campaign', () => {
    const hall = at(SC.s02_gildenbrett.chat, 10);
    assert.ok(fixedPlace(hall, content, 'loc.alderwatch.guild_hall'));
    assert.equal(placeKey(hall, content, 'loc.alderwatch.guild_hall', seedOf(SC.s02_gildenbrett.chat)), 'loc.alderwatch.guild_hall');
    const manual = { 'loc.alderwatch.guild_hall': 'my_hall.png' };
    assert.deepEqual(stems(hall, { manual }).slice(0, 2), ['my_hall', 'avereth_guild_hall']);
    assert.equal(backgroundCandidates(hall, content, { manual })[0].why, 'manual');
    // the same lore place in another campaign: the same picture
    const other = at(SC.s05_pulse_halt.chat, 8);
    assert.equal(other.scene.at, 'loc.alderwatch.guild_hall');
    assert.equal(stems(other, { manual, campaign: seedOf(SC.s05_pulse_halt.chat) })[0], 'my_hall');
    // a missing file of his choice changes nothing: the next existing one is shown
    assert.equal(pickBackground(backgroundCandidates(hall, content, { manual }), ['avereth_guild_hall.png']).file, 'avereth_guild_hall.png');
});

test('E5: a place the story made is the player\'s own picture only within its campaign (two campaigns)', () => {
    const kettle = at(SC.s01_stadt.chat, 74), A = seedOf(SC.s01_stadt.chat), B = seedOf(SC.s09_party.chat);
    const id = kettle.scene.at;
    assert.equal(fixedPlace(kettle, content, id), false);
    assert.equal(placeKey(kettle, content, id, A), `${A}:${id}`);
    const manual = { [`${A}:${id}`]: 'kettle.jpg' };
    assert.equal(manualFor(kettle, content, id, { manual, campaign: A }), 'kettle.jpg');
    assert.deepEqual(stems(kettle, { manual, campaign: A }).slice(0, 2), ['kettle_evening', 'kettle']);
    // another campaign whose story made a place of the same id: not his picture there
    assert.equal(manualFor(kettle, content, id, { manual, campaign: B }), null);
    assert.ok(!stems(kettle, { manual, campaign: B }).some((x) => /kettle/.test(x)));
    // a plain key is no key of a generated place
    assert.ok(!stems(kettle, { manual: { [id]: 'kettle.jpg' }, campaign: A }).some((x) => /kettle/.test(x)));
});

test('E5: a picture of a place this one lies in (outside a Dungeon); never across the gate of a Dungeon', () => {
    const street = at(SC.s01_stadt.chat, 111);
    const town = 'loc.ashbridge';
    assert.ok(street.places[town], 'the town of the scene');
    const manual = { [placeKey(street, content, town, seedOf(SC.s01_stadt.chat))]: 'ashbridge.png' };
    const list = stems(street, { manual, campaign: seedOf(SC.s01_stadt.chat) });
    assert.equal(list[0], 'ashbridge', 'his picture of the town before the generic ones');
    // the gate's own picture does not cover its inside
    const inside = at(SC.s10_charakter.chat, 59);
    assert.ok(!stems(inside, { manual: { 'loc.old_crown_catacombs': 'gate.png' } }).includes('gate'));
    assert.equal(stems(at(SC.s10_charakter.chat, 89), { manual: { 'loc.old_crown_catacombs': 'gate.png' } })[0], 'gate');
});

test('E5: pure and blind to hidden things: no state change; the hidden features of a room decide nothing', () => {
    // U20 at 31: the unfound trap of l1_s2 is where he stands (review of .275: the states checked before held nothing hidden)
    let hiddenSeen = 0;
    for (const [chat, n] of [[U20, 31], [U20, 53], [SC.s07_kampf.chat, 81], [SC.s01_stadt.chat, 74]]) {
        const s = at(chat, n), copy = structuredClone(s);
        hiddenSeen += Object.values(s.features || {}).filter((f) => f.hidden && f.at === s.scene?.at).length;
        const a = backgroundCandidates(s, content, { campaign: seedOf(chat) });
        assert.deepEqual(s, copy, 'no change of the state');
        const bare = structuredClone(s);
        for (const p of Object.values(bare.places || {})) { delete p.features; delete p.traps; }
        bare.features = {};
        bare.links = Object.fromEntries(Object.entries(bare.links || {}).filter(([, l]) => !l.hidden && !l.feature));
        assert.deepEqual(backgroundCandidates(bare, content, { campaign: seedOf(chat) }), a, 'the same without hidden features');
    }
    assert.ok(hiddenSeen > 0, 'a hidden feature where he stands was checked');
});

test('E5: the pick: the first candidate with a file wins; jpg, png, webp; any case; nothing when he has none', () => {
    const c = [{ stem: 'avereth_market', why: 'trade' }, { stem: 'avereth_city', why: 'size' }, { stem: 'avereth_default', why: 'default' }];
    assert.equal(pickBackground(c, ['Avereth_City.PNG', 'avereth_default.jpg']).file, 'Avereth_City.PNG');
    assert.equal(pickBackground(c, ['avereth_market.webp', 'avereth_market.jpg']).file, 'avereth_market.jpg');
    assert.equal(pickBackground(c, ['avereth_market.gif', 'tavern.jpg']), null);
    assert.equal(pickBackground(c, new Set()), null);
    // no place: only the default
    assert.deepEqual(backgroundCandidates({ scene: {}, places: {}, clock: { minute: 600 } }, content).map((x) => x.stem), ['avereth_default']);
    assert.deepEqual(backgroundCandidates(null, content).map((x) => x.stem), ['avereth_default']);
});
