// .277 K3 (decision E1-B): Alaric comes from Earth. A new campaign knows his spot, his start city with its Guild hall and
// its realm; the world's other places exist and become known by a report, the Guild's board or his own arrival (events,
// so a deleted source takes the knowledge with it). One knowledge for "Wege & Ziele", #go, free text and the models.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say, GO, ALDERWATCH, CATA, progressionBoard } from './patch8_lib.js';
import { foldChat } from '../../src/host.js';
import { knownPlace, knownPlaceIds } from '../../src/v4/place_book.js';
import { travelOptions, travelById } from '../../src/v4/travel_options.js';

const content = await loadProductContent();
async function organic(opts = {}) {
    const g = new Chat4(content, { greeting: ALDERWATCH, planner: true, organicPlaces: true, ...opts });
    await g.player('Mage');
    await g.player('Flame Lance + Focused Ward');
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
const destinations = (s) => travelOptions(s, content).options.filter((o) => o.kind === 'go').map((o) => o.to);

test('E1-B start: his spot, Alderwatch with its Guild hall and his realm; the world\'s other places exist, unknown to him', async () => {
    const g = await organic();
    const s = g.state();
    // Arch-Paket 2 (§13.3.4): and the Umland of his city, the country around it
    assert.deepEqual(knownPlaceIds(s).sort(), ['loc.alderwatch', 'loc.alderwatch.guild_hall', 'loc.alderwatch.umland', 'loc.alderwatch.verge', 'realm.valedorn_crown']);
    assert.equal(s.places['loc.crownheart.umland'].known, 'unknown', 'another city\'s Umland is not known before the city');
    for (const id of ['loc.crownheart', 'loc.glassmere', 'loc.asterhall', CATA, 'loc.crownheart.guild_hall', 'realm.caelreth']) {
        assert.ok(s.places[id], `${id} exists`);
        assert.equal(knownPlace(s, id), false, id);
    }
    assert.deepEqual(destinations(s).filter((id) => !['loc.alderwatch', 'loc.alderwatch.guild_hall'].includes(id)), [], 'nothing beyond his city to choose');
    assert.equal(travelById(s, content, CATA), null, '#go of a place he does not know: no turn');
});

test('a report of a place of the world names that place (no second one); it and its Guild hall are known by report', async () => {
    const g = await organic();
    const count = Object.keys(g.state().places).length;
    await say(g, 'I ask the carter about the capital.', { type: 'other', what: 'ask about the capital', quote: 'I ask the carter about the capital.' });
    await g.reply('"Crownheart lies three days north on the crown road," the carter says.', {
        deltas: [{ type: 'place.reported', place: { new: { name: 'Crownheart', kind: 'settlement', parent: 'realm.valedorn_crown' } }, by: null, how: 'told', where: 'three days north on the crown road', false: null }] });
    const s = g.state();
    assert.equal(Object.keys(s.places).length, count, 'no new place');
    assert.equal(s.places['loc.crownheart'].known, 'reported');
    assert.ok(knownPlace(s, 'loc.crownheart.guild_hall'));
    const o = travelOptions(s, content).options.find((x) => x.to === 'loc.crownheart');
    assert.equal(o.sub, 'Hauptstadt · nur durch Bericht bekannt');
    // the report is in the reply's record: without it he does not know Crownheart
    assert.equal(foldChat(g.chat, g.chat.length - 1).state.places['loc.crownheart'].known, 'unknown');
});

test('the Guild\'s board tells where its contracts lie; a re-narrated reading keeps them, deleting the reading removes them', async () => {
    const g = await organic({ fProgression: true });
    g.listings = progressionBoard('Old Crown Catacombs');
    await say(g, 'I walk to the Guild hall.', GO('loc.alderwatch.guild_hall', 'I walk to the Guild hall.'));
    await g.reply('He goes to the hall.', { expected: { 1: { arrived: true, at: 'loc.alderwatch.guild_hall', with: null } } });
    assert.equal(g.state().places[CATA].known, 'unknown');
    await say(g, 'I read the board.', { type: 'board.read', rank: null, quote: 'I read the board.' });
    const reading = g.chat.length - 1;
    assert.equal(g.state().places[CATA].known, 'reported');
    assert.ok(g.state().places[CATA].reports.at(-1).where.startsWith("the Guild's notice"));
    assert.ok(destinations(g.state()).includes(CATA));
    await g.reply('He reads the notices.', {});
    assert.equal(g.state().places[CATA].known, 'reported', 'the reply (also a swipe of it) changes nothing');
    assert.equal(foldChat(g.chat, reading).state.places[CATA].known, 'unknown', 'without the reading he does not know it');
});

test('free text names a place he does not know yet: the GO is to that place (never a new one of its name); arriving makes it known', async () => {
    const g = await organic();
    const count = Object.keys(g.state().places).length;
    await say(g, 'I go and look for the old catacombs I heard the carters mention.', GO({ new: 'Old Crown Catacombs' }, 'I go and look for the old catacombs'));
    const go = g.state().last.outcome.auth.gos[0];
    assert.equal(go.to, CATA);
    await g.reply('He finds the old crown catacombs.', { expected: { 1: { arrived: true, at: CATA, with: null } } });
    const s = g.state();
    assert.equal(s.scene.at, CATA);
    assert.equal(s.places[CATA].known, 'visited');
    assert.equal(Object.keys(s.places).filter((id) => !id.startsWith(`${CATA}.`)).length, count, 'no second place of its name');
    assert.ok(knownPlace(s, CATA));
});

test('the models are told only of places he knows; the place this turn sets off for is named to them', async () => {
    const { buildCatalog, extractorCatalog } = await import('../../src/v4/catalog.js');
    const g = await organic();
    const ids = (c) => (c.places || []).map((p) => (typeof p === 'string' ? p : p.id));
    const start = buildCatalog(g.state(), content, { c: true });
    assert.ok(!ids(start).some((id) => ['loc.crownheart', CATA].includes(id)), ids(start).join(','));
    assert.ok(!start.valid_places.includes(CATA));
    const going = extractorCatalog(g.state(), content, { c: true, extraPlaces: [CATA] });
    assert.ok(ids(going).includes(CATA), 'his own destination can be named');
});
