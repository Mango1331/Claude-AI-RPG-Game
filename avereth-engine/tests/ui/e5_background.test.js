// E5 (UI masterplan §6.7, D6, F7) with Fachplan IMM §5 (Build .283): the background of the confirmed active state from
// archived game states, with the file names of the user's media pack (tools/media/avereth_media_manifest.json). The chain
// (own picture of the place, a Dungeon's gate apart from its inside, own picture of a place it lies in, function, fixed
// town, known capital, kind, default), the variants of the time of day inside one family, the player's own list per
// campaign, and the pick among the files he has. Pure: no state is changed, nothing hidden decides.
//
// Deliberate changes against the E5 stems of .272–.282 (Fachplan IMM §4.3, §5.1; previously asserted here):
//   * the start verge, streets and gates of Ashbridge, Alderwatch and Glassmere show the town's own family, not the street
//   * an unmarked building of a town (Meg's Supply) is an inside (interior pool), not the street; The Copper Kettle, whose
//     innkeeper is there, is an inn (rest patch K3, IMM report §8.1; the shared trade reading placeTrade is unchanged)
//   * stems are families: the evening of a pool shows the day image of the same family (only the fixed towns have one)
//   * no "any Dungeon gate" stem: the gate of a Dungeon without an image of its own shows the land outside
//   * the size of the town is no fallback below an inside: inside → interior, then the default
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { backgroundSteps, pickBackground, chooseBackground, placeKey, fixedPlace, manualFor } from '../../src/ui/model/background.js';
import { MEDIA_CATALOG as C } from '../../src/ui/model/media_catalog.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url)))).chat;
const PACK = new Set(JSON.parse(fs.readFileSync(new URL('../../tools/media/avereth_media_manifest.json', import.meta.url), 'utf8')).files.filter((f) => f.kind === 'background').map((f) => f.name));
const seedOf = (chat) => chat[0]?.extra?.avereth?.events?.find((e) => e.t === 'campaign.started')?.d?.seed ?? null;
const at = (chat, n) => foldChat(chat, n).state;
const steps = (s, opt = {}) => backgroundSteps(s, content, opt).map((c) => c.stem || c.family || c.pool);
const pick = (s, opt = {}, files = PACK) => chooseBackground(s, content, files, opt)?.file ?? null;
const atHour = (s, h) => { const x = structuredClone(s); x.clock.minute = Math.floor(x.clock.minute / 1440) * 1440 + h * 60; return x; };
const famFiles = (pool) => C.pools[pool].flatMap((f) => [C.families[f].day, C.families[f].night].filter(Boolean).map((x) => `${x}.png`));

test('E5/IMM: a fixed town by day: its verge shows the town; the Guild hall, the market district and a stall by their function', () => {
    assert.deepEqual(steps(at(SC.s02_gildenbrett.chat, 5)), ['alderwatch', 'street', 'avereth_default'], 'without the town\'s family: the street pool, never another town');
    assert.equal(pick(at(SC.s02_gildenbrett.chat, 5)), 'avereth_alderwatch.png');
    assert.deepEqual(steps(at(SC.s02_gildenbrett.chat, 10)), ['guild_hall', 'interior', 'avereth_default']);
    assert.equal(pick(at(SC.s02_gildenbrett.chat, 10)), 'avereth_guild_hall.png');
    assert.deepEqual(steps(at(SC.s01_stadt.chat, 111)), ['market', 'ashbridge', 'street', 'avereth_default']);
    assert.ok(famFiles('market').includes(pick(at(SC.s01_stadt.chat, 111), { campaign: seedOf(SC.s01_stadt.chat) })));
    assert.deepEqual(steps(at(SC.s08_handel.chat, 55)), ['market', 'interior', 'avereth_default']);
    // the Copper Kettle (no trade word in its name; its innkeeper is there): an inn by the cosmetic K3 reading, not the street
    assert.deepEqual(steps(at(SC.s01_stadt.chat, 73)), ['inn', 'interior', 'avereth_default']);
    assert.deepEqual(steps(at(SC.s06_dungeon.chat, 20)), ['interior', 'avereth_default'], "Meg's Supply: an unmarked building is an inside");
});

test('E5/IMM: a Dungeon: its gate and its inside apart, the lore Dungeon\'s own family first; no town picture inside', () => {
    assert.deepEqual(steps(at(SC.s10_charakter.chat, 89)), ['old_crown_catacombs_gate', 'outdoors', 'avereth_default']);
    assert.equal(pick(at(SC.s10_charakter.chat, 89)), 'avereth_old_crown_catacombs_gate.png');
    assert.deepEqual(steps(at(SC.s10_charakter.chat, 59)), ['old_crown_catacombs_inside', 'dungeon_inside', 'avereth_default']);
    assert.equal(pick(at(SC.s10_charakter.chat, 59)), 'avereth_old_crown_catacombs_inside.png');
    assert.equal(pick(at(SC.s01_stadt.chat, 37)), 'avereth_mossback_warrens_inside.png');
    // without the lore Dungeon's file: a family of the general Dungeon pool, never a town picture
    const noOwn = new Set([...PACK].filter((f) => !/old_crown/.test(f)));
    assert.match(pick(at(SC.s10_charakter.chat, 59), {}, noOwn), /^avereth_dungeon_inside(_02)?\.png$/);
});

test('E5/IMM: on the road (the named halt of .270, the realm halt), in the wilds; a narrated village', () => {
    assert.deepEqual(steps(at(SC.s05_pulse_halt.chat, 25)), ['road', 'avereth_default']);
    const realm = at(SC.s08_handel.chat, 33);
    assert.equal(realm.places[realm.scene.at].kind, 'realm', 'the realm halt: on the way');
    assert.match(realm.scene.place, /^On the way to /);
    assert.deepEqual(steps(realm), ['road', 'avereth_default']);
    assert.ok(famFiles('road').includes(pick(realm)));
    assert.deepEqual(steps(at(SC.s08_handel.chat, 36)), ['outdoors', 'avereth_default']);
    assert.deepEqual(steps(at(SC.s01_stadt.chat, 85)), ['outdoors', 'avereth_default']);
    const village = at(SC.s02_gildenbrett.chat, 15);
    village.scene.at = 'loc.marrows_ford';
    assert.deepEqual(steps(village), ['story_settlement', 'avereth_default']);
    assert.ok(['avereth_village.png', 'avereth_town.png', 'avereth_town_02.png'].includes(pick(village, { campaign: 7 })));
});

test('E5/IMM: the time of day chooses the variant inside the family (night 22–6, evening 19–22); pools have no evening image', () => {
    const hall = at(SC.s02_gildenbrett.chat, 10);
    assert.equal(pick(atHour(hall, 23)), 'avereth_guild_hall_night.png');
    assert.equal(pick(atHour(hall, 3)), 'avereth_guild_hall_night.png');
    assert.equal(pick(atHour(hall, 20)), 'avereth_guild_hall.png', 'evening: the day image of the same family');
    assert.equal(pick(atHour(hall, 7)), 'avereth_guild_hall.png');
    const verge = at(SC.s02_gildenbrett.chat, 5);
    assert.equal(pick(atHour(verge, 20)), 'avereth_alderwatch_evening.png');
    assert.equal(pick(atHour(verge, 23)), 'avereth_alderwatch_night.png');
    // a converted file of the same stem is the same variant (any extension, any case)
    assert.equal(pick(atHour(hall, 23), {}, ['avereth_guild_hall.jpg', 'avereth_guild_hall_night.webp']), 'avereth_guild_hall_night.webp');
    assert.equal(pick(atHour(hall, 23), {}, ['avereth_guild_hall.jpg']), 'avereth_guild_hall.jpg');
    assert.equal(pick(atHour(hall, 23), {}, ['Avereth_Guild_Hall_01_Night.PNG']), 'Avereth_Guild_Hall_01_Night.PNG', 'a historical alias of the same family');
});

test('E5: the player\'s own picture of the place comes first; lore and engine places keep their key in every campaign', () => {
    const hall = at(SC.s02_gildenbrett.chat, 10);
    assert.ok(fixedPlace(hall, content, 'loc.alderwatch.guild_hall'));
    assert.equal(placeKey(hall, content, 'loc.alderwatch.guild_hall', seedOf(SC.s02_gildenbrett.chat)), 'loc.alderwatch.guild_hall');
    const manual = { 'loc.alderwatch.guild_hall': 'my_hall.png' };
    assert.deepEqual(steps(hall, { manual }).slice(0, 2), ['my_hall', 'guild_hall']);
    assert.equal(backgroundSteps(hall, content, { manual })[0].why, 'manual');
    assert.equal(pick(hall, { manual }, [...PACK, 'my_hall.png']), 'my_hall.png');
    // the same lore place in another campaign: the same picture
    const other = at(SC.s05_pulse_halt.chat, 8);
    assert.equal(other.scene.at, 'loc.alderwatch.guild_hall');
    assert.equal(steps(other, { manual, campaign: seedOf(SC.s05_pulse_halt.chat) })[0], 'my_hall');
    // a missing file of his choice changes nothing: the next existing one is shown
    assert.equal(pick(hall, { manual }), 'avereth_guild_hall.png');
});

test('E5: a place the story made is the player\'s own picture only within its campaign (two campaigns)', () => {
    const kettle = at(SC.s01_stadt.chat, 74), A = seedOf(SC.s01_stadt.chat), B = seedOf(SC.s09_party.chat);
    const id = kettle.scene.at;
    assert.equal(fixedPlace(kettle, content, id), false);
    assert.equal(placeKey(kettle, content, id, A), `${A}:${id}`);
    const manual = { [`${A}:${id}`]: 'kettle.jpg' };
    assert.equal(manualFor(kettle, content, id, { manual, campaign: A }), 'kettle.jpg');
    assert.equal(steps(kettle, { manual, campaign: A })[0], 'kettle');
    // his own picture keeps its time-of-day files (19:30: the evening one first)
    assert.equal(pick(kettle, { manual, campaign: A }, ['kettle.jpg', 'kettle_evening.png']), 'kettle_evening.png');
    assert.equal(pick(kettle, { manual, campaign: A }, ['kettle.jpg']), 'kettle.jpg');
    // another campaign whose story made a place of the same id: not his picture there
    assert.equal(manualFor(kettle, content, id, { manual, campaign: B }), null);
    assert.ok(!steps(kettle, { manual, campaign: B }).some((x) => /kettle/.test(x)));
    // a plain key is no key of a generated place
    assert.ok(!steps(kettle, { manual: { [id]: 'kettle.jpg' }, campaign: A }).some((x) => /kettle/.test(x)));
});

test('E5: a picture of a place this one lies in (outside a Dungeon) before the generic ones; never across the gate of a Dungeon', () => {
    const street = at(SC.s01_stadt.chat, 111);
    const town = 'loc.ashbridge';
    assert.ok(street.places[town], 'the town of the scene');
    const manual = { [placeKey(street, content, town, seedOf(SC.s01_stadt.chat))]: 'ashbridge.png' };
    assert.equal(steps(street, { manual, campaign: seedOf(SC.s01_stadt.chat) })[0], 'ashbridge', 'his picture of the town before the generic ones');
    // the gate's own picture does not cover its inside
    const inside = at(SC.s10_charakter.chat, 59);
    assert.ok(!steps(inside, { manual: { 'loc.old_crown_catacombs': 'gate.png' } }).includes('gate'));
    assert.equal(steps(at(SC.s10_charakter.chat, 89), { manual: { 'loc.old_crown_catacombs': 'gate.png' } })[0], 'gate');
});

test('E5: pure and blind to hidden things: no state change; the hidden features of a room decide nothing', () => {
    // U20 at 31: the unfound trap of l1_s2 is where he stands (review of .275: the states checked before held nothing hidden)
    let hiddenSeen = 0;
    for (const [chat, n] of [[U20, 31], [U20, 53], [SC.s07_kampf.chat, 81], [SC.s01_stadt.chat, 74]]) {
        const s = at(chat, n), copy = structuredClone(s);
        hiddenSeen += Object.values(s.features || {}).filter((f) => f.hidden && f.at === s.scene?.at).length;
        const a = backgroundSteps(s, content, { campaign: seedOf(chat) });
        const p = pick(s, { campaign: seedOf(chat) });
        assert.deepEqual(s, copy, 'no change of the state');
        const bare = structuredClone(s);
        for (const pl of Object.values(bare.places || {})) { delete pl.features; delete pl.traps; }
        bare.features = {};
        bare.links = Object.fromEntries(Object.entries(bare.links || {}).filter(([, l]) => !l.hidden && !l.feature));
        assert.deepEqual(backgroundSteps(bare, content, { campaign: seedOf(chat) }), a, 'the same without hidden features');
        assert.equal(pick(bare, { campaign: seedOf(chat) }), p);
    }
    assert.ok(hiddenSeen > 0, 'a hidden feature where he stands was checked');
});

test('E5: the pick: the first step with a file wins; jpg before png before webp; any case; nothing when he has none', () => {
    const c = [{ stem: 'avereth_market', why: 'trade' }, { stem: 'avereth_city', why: 'size' }, { stem: 'avereth_default', why: 'default' }];
    assert.equal(pickBackground(c, ['Avereth_City.PNG', 'avereth_default.jpg']).file, 'Avereth_City.PNG');
    assert.equal(pickBackground(c, ['avereth_market.webp', 'avereth_market.jpg']).file, 'avereth_market.jpg');
    assert.equal(pickBackground(c, ['avereth_market.gif', 'tavern.jpg']), null);
    assert.equal(pickBackground(c, new Set()), null);
    // no place: only the default
    assert.deepEqual(backgroundSteps({ scene: {}, places: {}, clock: { minute: 600 } }, content).map((x) => x.stem), ['avereth_default']);
    assert.deepEqual(backgroundSteps(null, content).map((x) => x.stem), ['avereth_default']);
    assert.equal(chooseBackground(at(SC.s02_gildenbrett.chat, 10), content, []), null, 'no file: the layer stays off');
});
