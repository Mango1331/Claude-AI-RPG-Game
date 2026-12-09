// Original User08 .205, M11 board and M19/M21 entry. The fixture keeps the message/event prefix,
// the two physical board answers, the original plans and M22's extraction (main: user-20261122-161817-205).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { speciesAnchor, speciesMatches } from '../../src/content.js';
import { parseBoard } from '../../src/v4/guild.js';
import { foldChat } from '../../src/host.js';
import { boardFor, generateBoard, prepareGenerationAsync, processReplyAny, runExtraction } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { playerTurnV4 } from '../../src/v4/turn.js';

const content = await loadProductContent();
const f = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/user08_205_entry_board.json.gz', import.meta.url))));
const root = 'loc.old_crown_catacombs';
const first = root + '.l1_s1';
function folded(chat) {
    const result = foldChat(chat);
    assert.deepEqual(result.errors, []);
    return result.state;
}
async function play(index, boards = []) {
    const chat = structuredClone(f.chat.slice(0, index + 1));
    delete chat[index].extra.avereth;
    const calls = [];
    await prepareGenerationAsync(chat, content, { llm: async ({purpose}) => {
        calls.push(purpose);
        if (purpose === 'plan') return f.plans[index];
        assert.equal(purpose, 'board');
        assert.ok(boards.length, 'unexpected extra board request');
        return boards.shift();
    }});
    return {chat, calls};
}

for (const index of [19, 21]) test('User08 original entry at M' + index + ' needs reply-bound arrival', async () => {
    const {chat, calls} = await play(index);
    assert.deepEqual(calls, ['plan']);
    const before = folded(chat);
    assert.equal(before.last.outcome.resolutions[0].status, 'authorized');
    assert.equal(before.scene.at, root);
    assert.equal(before.places[first], undefined);
    assert.equal(before.last.outcome.auth.gos[0].within, undefined);
    chat.push({is_user:false, mes:f.chat[22].mes, extra:{}});
    assert.ok(processReplyAny(chat, index + 1, content, {}).extract);
    await runExtraction(chat, index + 1, content, async () => JSON.stringify(f.entryReport));
    assert.equal(chat.at(-1).extra.avereth.extraction.status, 'applied');
    const state = folded(chat);
    assert.equal(state.scene.at, first);
    assert.deepEqual(state.scene.present, folded(f.chat).scene.present);
});

function step(state, changes = {}) {
    const cmd = {...JSON.parse(f.plans[19]).commands[0], ...changes};
    return playerTurnV4(state, content, cmd.quote, {c:true, commands:[cmd], msg:19});
}
test('an unconfirmed entry cannot book the room or the two foes', async () => {
    const {chat} = await play(19);
    chat.push({is_user:false, mes:'Alaric pauses at the threshold.', extra:{}});
    assert.ok(processReplyAny(chat, 20, content, {}).extract);
    const report = {scene:'here', expected:{1:{arrived:false, at:null, with:null, met:null}}, deltas:[]};
    await runExtraction(chat, 20, content, async () => JSON.stringify(report));
    const state = folded(chat);
    assert.equal(chat[20].extra.avereth.extraction.status, 'applied');
    assert.equal(state.scene.at, root);
    assert.equal(state.places[first], undefined);
    assert.deepEqual(state.scene.present, folded(f.chat.slice(0,19)).scene.present);
});
test('entry rejects remote scopes, a different destination, and ordinary exploration at the gate', () => {
    const gate = folded(f.chat.slice(0, 19));
    // Arch-P3/4 (§13.8 habitatPlace / within as habitat scope removed): refused 'invalid local habitat scope' → a within of
    // another town is no scope: his "i enter the dungeon" at the gate is the entry it says; a way to another town is an
    // ordinary way there
    const remote = step(gate, {within:'loc.alderwatch'});
    assert.deepEqual([remote.outcome.resolutions[0].status, remote.outcome.auth.gos.map((g) => g.section?.id)], ['authorized', [first]]);
    const elsewhere = step(gate, {to:'loc.alderwatch'});
    assert.deepEqual([elsewhere.outcome.resolutions[0].status, elsewhere.outcome.auth.gos.map((g) => [g.to, g.mode])], ['authorized', [['loc.alderwatch', 'travel']]]);
    for (const changes of [
        {quote:'I go on to the herb garden', to:{new:'the herb garden'}},
        {quote:'I enter the watch house', to:{new:'the watch house'}},
    ]) {
        const r = step(gate, changes);
        assert.equal(r.outcome.resolutions[0].status, 'refused');
        assert.equal(r.outcome.auth.gos.length, 0);
    }
    const away = folded(f.chat.slice(0, 17));
    assert.notEqual(away.scene.at, root);
    // Arch-P3/4 (§13.4.3): gos 0 → away from the gate the entry words are an open find where he is: no Dungeon section,
    // nothing entered
    const far = step(away);
    assert.deepEqual([far.outcome.auth.gos.length, far.outcome.auth.gos[0].section ?? null], [1, null]);
    const twoSteps = [{seq:1, type:'go', to:'loc.alderwatch', quote:'I return to Alderwatch'},
        {...JSON.parse(f.plans[19]).commands[0], seq:2}];
    const route = playerTurnV4(gate, content, 'I return to Alderwatch and then I enter the dungeon', {c:true, commands:twoSteps});
    assert.equal(route.outcome.auth.gos.length, 1);
    assert.equal(route.outcome.auth.gos[0].to, 'loc.alderwatch');
    assert.equal(route.outcome.resolutions[1].reason, 'invalid local habitat scope');
});
test('entry still requires a free place and consent to a nonwaived fee', () => {
    for (const obstacle of ['fee', 'capacity']) {
        const s = folded(f.chat.slice(0, 19));
        if (obstacle === 'fee') {
            s.dungeons[root].gate.contract_free = false;
            s.dungeons[root].gate.fee_gold = 25;
        } else s.dungeons[root].capacity = 0;
        const r = step(s);
        assert.equal(r.outcome.resolutions[0].reason, obstacle === 'fee' ? 'fee' : 'gate');
        assert.equal(r.outcome.auth.gos.length, 0);
        assert.equal(r.state.entities.pc.sheet.gold, s.entities.pc.sheet.gold);
        assert.equal(r.state.scene.at, root);
    }
});

test('re-entry uses the established first room and its actual passage', () => {
    const s = folded(f.chat.slice(0,19));
    const visited = folded(f.chat);
    s.places[first] = visited.places[first];
    s.links = visited.links;
    const open = step(s, {to:first});
    assert.equal(open.outcome.auth.gos[0].to, first);
    assert.equal(open.state.scene.at, root);
    const link = Object.values(s.links).find(l => l.a === root && l.b === first);
    s.features['feature.door'] = {id:'feature.door', name:'locked door', kind:'obstacle', status:'active', at:root};
    link.feature = 'feature.door';
    const blocked = step(s, {to:first});
    assert.equal(blocked.outcome.resolutions[0].reason, 'blocked');
    assert.equal(blocked.outcome.auth.gos.length, 0);
});

const boardEvents = chat => chat[11].extra.avereth.events.filter(e =>
    ['place.created','quest.created','board.refreshed'].includes(e.t));
test('User08 first board answer books the original five contracts and ten events in one board call', async () => {
    const replay = await play(11, [...f.boards]);
    assert.deepEqual(replay.calls, ['plan','board']);
    const original = f.chat.slice(0,12);
    assert.equal(boardEvents(original).length, 10);
    // .281 Etappe 6 (E1-W3, W3-a; ENT-169, Fachplan E §D1): a new contract to clear a level is booked with the level's
    // reference, the lower bound of its fixed boss span (an F level: 5) and the fixed type standard; the generator's
    // number goes into its audit. The original .205 answer booked the clearance at the generator's level 3. Every other
    // event and contract of the board call is the original's, unchanged
    const w3a = (q) => (q.clear ? { ...q, level: 5, qtype: 'standard', audit: [...(q.audit || []), `quest level ${q.level} ${q.qtype} set to the level's clearance reference 5 standard`] } : q);
    // .281 Etappe 12 (Dungeonreview R1; ENT-351, GPT-DQ-06): a hunting ground the board books is the world's from its
    // publication, unknown to him until a confirmed reading or a legitimate report (guild.js bookBoard, known.js
    // boardPlaceEvents); the original .205 booking made it "reported" at once. Everything else of it is the original's
    const r1 = (e) => (e.t === 'place.created' && e.d.place.by === 'guild' && e.d.place.known === 'reported' ? { ...e, d: { ...e.d, place: { ...e.d.place, known: 'unknown' } } } : e);
    // .282 K3 (S14, ENT-377/384): the first board of the campaign carries an introductory hunt. The original answer had
    // none: the engine's single wolf at the ferry road takes the place of the wolf pack there (its own kind, its own site);
    // every other event and contract is the original's
    const PACK = 'quest.cull_the_ferry_road_wolf_pack', FERRY = 'realm.valedorn_crown.the_south_ferry_road_and_its_verges';
    // ADAPTED (Arch-P3, area model): a fresh hunting ground is booked as a named landscape (kind wilderness, an area)
    // whose population is set by a following place.updated (not a place.created field), and the hunt names its area and
    // that population's species, anchor and levels. Everything else of the original booking is unchanged
    const pops = new Map(boardEvents(original).filter((e) => e.t === 'place.created' && e.d.place.population).map((e) => [e.d.place.id, e.d.place.population]));
    const asArea = (e) => {
        if (e.t !== 'place.created' || !e.d.place.population) return e;
        const { population, ...place } = e.d.place;
        return { ...e, d: { ...e.d, place: { ...place, kind: 'wilderness' } } };
    };
    const areaHunt = (q) => (q.hunt && pops.has(q.hunt.at) ? { ...q, hunt: { ...q.hunt, area: q.hunt.at, ...pops.get(q.hunt.at) } } : q);
    const expected = boardEvents(original).map(r1).map(asArea).map((e) => (e.t === 'quest.created' ? { ...e, d: { ...e.d, quest: areaHunt(w3a(e.d.quest)) } } : e));
    assert.equal(expected.filter((e) => e.t === 'quest.created' && e.d.quest.clear).length, 1, 'one clearance on the board');
    const now = boardEvents(replay.chat);
    const other = (e) => !(e.t === 'quest.created' && /wolf/.test(e.d.quest.id)) && !(e.t === 'place.created' && e.d.place.id === FERRY) && e.t !== 'board.refreshed';
    assert.deepEqual(now.filter(other), expected.filter(other));
    const intro = now.find((e) => e.t === 'quest.created' && e.d.quest.level === 1).d.quest;
    assert.deepEqual([intro.qtype, intro.objectives[0].what, intro.objectives[0].qty, intro.objectives[0].where, intro.payout_gold], ['minor', 'wolf', 1, 'the south ferry road and its verges', 30]);
    assert.ok(!now.some((e) => e.t === 'quest.created' && e.d.quest.id === PACK));
    // ADAPTED (Arch-P3, area model): the ferry road's wolves are a population of that area (its populations list)
    assert.deepEqual(folded(replay.chat).places[FERRY].populations, [{ species: 'wolf', anchor: 'wolf', levels: [1, 1] }]);
    assert.equal(Object.keys(folded(replay.chat).quests).length, 5);
    const quests = folded(replay.chat).quests;
    for (const [id, q] of Object.entries(folded(original).quests)) if (id !== PACK) assert.deepEqual(quests[id], areaHunt(w3a(q)), id);
});

test('an ambiguous species is never auto-corrected; publish only independently valid notices', async () => {
    for (const problem of ['hybrid', 'pike-heron', 'wrong unit', 'second fault', 'duplicate title', 'population', 'quota']) {
        const s = folded(f.chat.slice(0,11));
        const need = boardFor(s, content, JSON.parse(f.plans[11]).commands, {c:true});
        const {listings} = JSON.parse(f.boards[0]);
        const hunt = listings[0];
        if (problem === 'hybrid') {
            hunt.habitat.species = 'wolf turtle';
            hunt.objectives[0].what = 'wolf turtles';
        }
        if (problem === 'pike-heron') {
            hunt.habitat.species = 'marsh pike-heron';
            hunt.habitat.anchor = 'raptor';
            Object.assign(hunt.objectives[0], {what:'marsh pike-herons', unit:'birds'});
        }
        if (problem === 'wrong unit') hunt.objectives[0].unit = 'wolves';
        if (problem === 'second fault') listings[1].level = 100;
        if (problem === 'duplicate title') listings[1].title = hunt.title;
        if (problem === 'population') {
            s.places['loc.test_pond'] = {id:'loc.test_pond', name:hunt.objectives[0].where, kind:'site',
                realm:s.places[need.branch].realm, parent:need.branch, population:{species:'boar', anchor:'boar', levels:[4,7]}};
        }
        if (problem === 'quota') {
            const extra = structuredClone(hunt);
            extra.title = 'Cull the Creek Vipers';
            extra.habitat.species = 'viper';
            extra.habitat.anchor = speciesAnchor(content, 'viper').id;
            extra.objectives[0] = {...hunt.objectives[0], what:'vipers', unit:'vipers', where:'the north creek'};
            listings[4] = extra;
            const corrected = structuredClone(listings);
            corrected[0].habitat.anchor = 'armored_beast';
            const check = parseBoard(JSON.stringify({listings:corrected}), content, need, s);
            assert.deepEqual(check.refused, []);
            assert.match(check.errors[0], /requires 4 hunts/);
        }
        let attempts = 0;
        const result = await generateBoard(async () => ++attempts === 1 ? JSON.stringify({listings}) : 'invalid', s, content, need);
        const ambiguousBoard = problem === 'duplicate title';
        assert.equal(attempts, ambiguousBoard || problem === 'second fault' ? 2 : 1, problem);
        // .282 K3 (S14, ENT-377/384): the first board takes the engine's introductory hunt into its open place (until
        // .281 four notices)
        // (a second fault leaves three notices and the engine's hunt a fourth; where every site of the answer is taken by its
        // notice, the engine's hunt takes the place of the one of an introductory kind)
        const expected = ambiguousBoard ? 0 : ['second fault', 'population', 'quota'].includes(problem) ? 4 : 5;
        assert.equal(result.listings.length, expected, problem);
        assert.ok(result.listings.every(l => l.title !== hunt.title),problem);
    }
});

test('an unlisted species can retain its supplied anchor without providing catalog evidence for a repair', () => {
    assert.equal(speciesAnchor(content, 'moon burrower', 'aquatic').id, 'aquatic');
    assert.deepEqual(speciesMatches(content, 'moon burrower'), []);
});
