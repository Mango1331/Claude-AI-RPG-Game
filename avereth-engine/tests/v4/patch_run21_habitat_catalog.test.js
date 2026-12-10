import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';
import { materialise } from '../../src/engine.js';
import { Dice } from '../../src/rng.js';
import { setFactEvents } from '../../src/knowledge.js';
import { defeatTally } from '../../src/v4/guild.js';
import { buildCatalog, extractorCatalog } from '../../src/v4/catalog.js';
import { parseExtraction } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { extractionRequest, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { foldChat, rec } from '../../src/host.js';
import { hash32 } from '../../src/util.js';
import { campaign, inject, say } from './patch8_lib.js';
// Package C (.132): original answers predate the population contract; the documented conversion (tools/replay/contract_c.mjs)
import { contractValue } from '../../tools/replay/contract_c.mjs';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
import { asParsed } from './adapted/answer.js'; // Arch-P3/4 (§13.7.1): an answer the parser already read passes unchanged
import { withAreas } from '../helpers/area_model.js';
import { populationOf } from '../../src/v4/population.js';

const content = await loadProductContent();
const f = JSON.parse(fs.readFileSync(new URL('./fixtures/run21_habitat_catalog.json', import.meta.url)));
const site = 'realm.caelreth.the_mill_road_treeline_east_of_barrowford';
const quest = 'quest.thin_the_mill_road_wolves';
const copy = structuredClone;
// ADAPTED MOCK (Arch-P3): the recorded states hold the old hunting model (the treeline site with its own population);
// carried over to the area model (the treeline a named landscape holding the wolves) as the board would have booked it
const areaState = (st) => withAreas(copy(st));
// ADAPTED MOCK (Arch-P3): the board booked the population as "wolf" and the story named "gray wolf"; the area model counts
// a creature of a population by its species (domain.js sameSpecies), so the story's wolves are named by the population's
// species here (the recorded file is unchanged; the first test also plays the answer as recorded)
const asPopulation = (answer) => ({ ...answer, deltas: answer.deltas.map((d) => (d.type === 'creature.new' && d.species === 'gray wolf' ? { ...d, species: 'wolf' } : d)) });
const world = sample => applyWorld(areaState(sample.state), content, contractValue(asPopulation(copy(sample.answer)), areaState(sample.state), content), { msg: sample.i, prose: sample.prose });
// Mechanikrunde (N1 B, ENT-418): the Run21 family case as recorded – the story's "gray wolf" beside the board's "wolf" is of
// the hunted family (the same head noun and body plan), of no population of its own (family is not population)
const asRecorded = sample => applyWorld(areaState(sample.state), content, contractValue(copy(sample.answer), areaState(sample.state), content), { msg: sample.i, prose: sample.prose });
const on = (s, events = []) => e => { events.push(copy(e)); applyEvent(s, e); };
// ADAPTED MOCK (Arch-P3/4): T90's way is a find (go {new: "the north end of the treeline by the low wall"}, to null) and the
// recorded answer reports where it took him as an arrive at the KNOWN treeline site; tools/extract_adapter.mjs turns an
// arrive at a known id into no line (it reads it as the default arrival of a way to that id), so the old answer would
// report no place at all. In the line contract the same report is the place line of that site, alaric_here (§13.4.3);
// derived here from the original answer, which stays as recorded
const foundAt = (answer) => ({ ...answer, deltas: answer.deltas.map((d) => (d.type === 'arrive' && typeof d.at === 'string' ? { seq: d.seq, type: 'place.reported', place: d.at, alaric_here: true } : d)) });

for (const sample of f.world) test(`Run21 i${sample.i}: original gray wolves inherit the outdoor habitat despite rooms:true`, () => {
    const r = world(sample);
    const ids = r.events.filter(e => e.t === 'entity.created' && e.d.entity.kind === 'creature').map(e => e.d.entity.id);
    assert.ok(ids.length);
    assert.equal(r.state.places[site].rooms, true, 'room navigation stays intact');
    for (const id of ids) {
        const e = r.state.entities[id];
        assert.ok(e.profile.level >= 4 && e.profile.level <= 7, `${id}: level ${e.profile.level}`);
        assert.equal(e.habitat, site); // ADAPTED (Arch-P3, area model): its habitat, the area
    }
    // ADAPTED (Mechanikrunde N1 B, ENT-418): as recorded ("gray wolf" beside the area's "wolf") they are of the area's wolves
    // by their family – the population's window, their own name (until K14: of no population, Arch-P3)
    const asTold = asRecorded(sample);
    for (const id of asTold.events.filter(e => e.t === 'entity.created' && e.d.entity.kind === 'creature').map(e => e.d.entity.id)) {
        const e = asTold.state.entities[id];
        assert.equal(e.habitat, site);
        assert.equal(populationOf(asTold.state, e)?.species, 'wolf');
        assert.equal(e.species, 'gray wolf');
        assert.ok(e.profile.level >= 4 && e.profile.level <= 7, `${id} as told: level ${e.profile.level}`);
    }
});

test('Run21 habitat kills count once through movement, replay and reload; fixed profiles stay fixed', () => {
    // ADAPTED (Mechanikrunde N1 B, ENT-418): played as recorded ("gray wolf"); until K14 the mock asPopulation renamed the
    // story's wolves to the population's "wolf", since a gray wolf was no member and its kill was not credited (red)
    const sample = f.world[1], r = asRecorded(sample), s = r.state, events = [...r.events];
    assert.equal(s.entities['mon.monfeeding_gray_wolf'].species, 'gray wolf', 'the story\'s name stays');
    assert.equal(populationOf(s, s.entities['mon.monfeeding_gray_wolf'])?.species, 'wolf', 'the one wolf population of the area, by family');
    const id = 'mon.monfeeding_gray_wolf', profile = copy(s.entities[id].profile), emit = on(s, events);
    assert.equal(s.entities[id].habitat, site); // ADAPTED (Arch-P3, area model): its habitat, the area
    emit({ t: 'entity.updated', d: { id, set: { at: 'loc.barrowford', left: { at: 'loc.barrowford', turn: s.turn } } } });
    s.entities.pc.sheet.level = 14;
    materialise(s, content, Dice.from(s), emit, id);
    assert.deepEqual(s.entities[id].profile, profile);
    // ADAPTED (Arch-P3): only an end of the engine's combat is credited; booked as the engine books it (its status, the
    // log's order mark, and its fact with the encounter)
    emit({ t: 'entity.status', d: { id, status: 'dead' } });
    setFactEvents(s, { s: id, p: 'status', o: 'dead', source: { kind: 'engine', encounter: 'enc.test' } }).forEach(emit);
    assert.equal(defeatTally(s, content, s.quests[quest])[0].killed, 1);
    const replay = areaState(sample.state); // ADAPTED (Arch-P3, area model): the same carried-over start
    for (const e of JSON.parse(JSON.stringify(events))) applyEvent(replay, e);
    assert.equal(defeatTally(replay, content, replay.quests[quest])[0].killed, 1);
    assert.deepEqual(replay.entities[id], s.entities[id]);
});

test('Run21 habitat guard preserves true Dungeons, foreign species, explicit weak levels and existing profiles', () => {
    const base = world(f.world[1]).state;
    for (const variant of ['true dungeon', 'foreign species', 'elsewhere', 'explicit weak', 'already fixed']) {
        // B1 (.130): a campaign without the F flags is no variant of its own any more (refused by its start build)
        // ADAPTED (Arch-P3, area model): the probe is of the population's species (asPopulation)
        const s = copy(base), id = 'mon.guard_probe';
        const e = { id, kind: 'creature', species: 'wolf', anchor: 'wolf', met_at: site, status: 'alive' };
        if (variant === 'true dungeon') s.places[site].dungeon = { real: true, rank: { min: 'F', max: 'F' }, levels: {}, hidden: [], heard: [] };
        if (variant === 'foreign species') { e.species = 'rat'; e.anchor = 'rat'; }
        if (variant === 'elsewhere') e.met_at = 'loc.barrowford';
        if (variant === 'explicit weak') e.level = 1;
        if (variant === 'already fixed') e.profile = copy(s.entities['mon.monfeeding_gray_wolf'].profile);
        s.entities[id] = e;
        const before = copy(e.profile);
        materialise(s, content, Dice.from(s), on(s), id);
        // ADAPTED (Arch-P3, area model): membership is the habitat's population of its species (population.js
        // populationOf), never of a true Dungeon or of another place; an explicit level and a fixed profile still win
        if (variant === 'explicit weak') assert.equal(e.profile.level, 1, variant);
        else if (variant !== 'already fixed') assert.equal(populationOf(s, e), null, variant);
        if (before) assert.deepEqual(e.profile, before);
    }
});

test('Run21 T90: the active visited hunt site is a valid shared Planner/Extractor reference', () => {
    const s = copy(f.t90.state), planner = buildCatalog(s, content, { c: true }), extractor = extractorCatalog(s, content, { c: true });
    assert.ok(planner.places.some(p => p.id === site));
    assert.ok(extractor.places.includes(site));
    // Arch-P3/4 (§13.4.3, §13.7.2): input only – the arrive at the known site → its place line (foundAt, ADAPTED MOCK above)
    const p = parseExtraction(JSON.stringify(foundAt(f.t90.answer263)), content.deltaVocab, { places: extractor.places, quests: extractor.quests, objects: extractor.objects }, s.last.outcome.expected_keys, { startScene: s.scene.at, sceneRequired: true });
    assert.equal(p.valid, true, p.errors.join('; '));
    assert.equal(p.complete, true);
    // Arch-P3/4 (§13.7.1): input only – the lines the parser read above are not converted a second time (asParsed)
    const r = applyWorld(s, content, asParsed(contractValue(p.value, s, content)), { msg: 180, prose: f.t90.prose, invalid: p.rejected });
    assert.equal(r.state.scene.at, site);
    assert.equal(r.events.filter(e => e.t === 'scene.moved').length, 1);
    assert.equal(r.events.some(e => e.t === 'quest.ready' || e.t === 'coin.changed' || e.t === 'xp.changed'), false);
});

test('Run21 catalog adds only active typed destinations and does not reveal hidden Dungeon rooms', () => {
    const s = copy(f.t90.state), baseline = buildCatalog(s, content, { c: true }).places.map(p => p.id);
    assert.ok(baseline.includes(site));
    s.quests[quest].status = 'completed';
    assert.equal(buildCatalog(s, content, { c: true }).places.some(p => p.id === site), false);
    s.quests[quest].status = 'active';
    s.places['loc.hidden_hunt_room'] = { id: 'loc.hidden_hunt_room', name: 'hidden room', kind: 'interior', parent: site, realm: 'realm.caelreth' };
    s.quests[quest].hunt.at = 'loc.hidden_hunt_room';
    assert.equal(extractorCatalog(s, content, { c: true }).places.includes('loc.hidden_hunt_room'), false);
    delete s.quests[quest].hunt;
    assert.equal(buildCatalog(s, content, { c: true }).places.some(p => p.id === site), false, 'legacy free text adds no invented destination');
});

test('Run21 known target in the catalog does not authorize travel or relax malformed fact subjects', () => {
    const s = copy(f.t90.state), cat = extractorCatalog(s, content, { c: true });
    const opts = { places: cat.places, quests: cat.quests, objects: cat.objects };
    const invalid = copy(f.t90.answer263); invalid.scene = 'loc.invented';
    // Arch-P3/4 (§13.7): an invented envelope scene made the answer invalid → there is no envelope and no scene field any
    // more: the lines read as valid, and the invented id is in none of them
    const read = parseExtraction(JSON.stringify(invalid), content.deltaVocab, opts, s.last.outcome.expected_keys, { startScene: s.scene.at, sceneRequired: true });
    assert.equal(read.valid, true);
    assert.equal(JSON.stringify(read.value).includes('loc.invented'), false);
    const repair = parseExtraction(JSON.stringify(f.t90.answer264), content.deltaVocab, opts, s.last.outcome.expected_keys, { startScene: s.scene.at, sceneRequired: true });
    assert.ok(repair.errors.some(e => e.includes('.s: expected string')));
    const before = s.scene.at;
    s.last.outcome.auth = { c: true, gos: [] }; s.last.outcome.expected_keys = {};
    const r = applyWorld(s, content, contractValue({ scene: site, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: site, with: null, forced_by: null }] }, s, content), { msg: 180, prose: f.t90.prose });
    assert.equal(r.state.scene.at, before);
    // Arch-P3/4 (§13.4.3, §13.7.2, §13.8): refused no_go → the arrive is no line any more (nothing to refuse); the place line
    // of the known site with alaric_here, without a way of his, books no move either
    assert.deepEqual(r.rejected, []);
    const lines = copy(f.t90.state); lines.last.outcome.auth = { c: true, gos: [] }; lines.last.outcome.expected_keys = {};
    const told = applyWorld(lines, content, contractValue(foundAt({ expected: {}, deltas: [{ seq: 1, type: 'arrive', at: site, with: null, forced_by: null }] }), lines, content), { msg: 180, prose: f.t90.prose });
    assert.equal(told.state.scene.at, before);
    assert.equal(told.events.some(e => e.t === 'scene.moved'), false);
});

test('Run21 T90 original response applies once through runtime, reload and a new swipe', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Blink', fProgression: true });
    inject(g, [
        // .127: places the product campaign already has (realm.caelreth) are not created twice (Paket A fold integrity)
        ...['realm.caelreth', 'loc.barrowford', 'loc.barrowford.the_shepherds_house', site].filter(id => !g.state().places[id]).map(id => ({ t: 'place.created', d: { place: copy(f.t90.state.places[id]) } })),
        { t: 'quest.created', d: { quest: copy(f.t90.state.quests[quest]) } },
        { t: 'scene.moved', d: { at: f.t90.state.scene.at, location: 'realm.caelreth', place: 'the shepherds house', reset_present: true } },
    ]);
    await say(g, f.t90.input, ...JSON.parse(f.t90.commands).commands);
    const id = g.chat.push({ mes: f.t90.prose, is_user: false, is_system: false, extra: {}, swipe_id: 0, swipes: [f.t90.prose], swipe_info: [{ extra: {} }] }) - 1;
    processReplyAny(g.chat, id, content);
    const req = extractionRequest(g.chat, id, content);
    assert.ok(req.ids.places.includes(site));
    let calls = 0;
    // The new GO barrier does not ask for an outcome for the unperformed search.
    const answer = copy(f.t90.answer263);
    answer.expected = Object.fromEntries(Object.entries(answer.expected).filter(([k]) => req.expectedKeys[k]));
    // Arch-P3/4 (§13.7, §13.4.3): input only – the runtime reads JSON Lines (an envelope is one dropped line): the answer as
    // its lines, the arrive at the known site as its place line (ADAPTED MOCK foundAt above, derived from the original)
    const llm = async () => { calls++; return toJsonLines(foundAt(answer)); };
    assert.equal((await runExtraction(g.chat, id, content, llm)).applied, true);
    assert.equal(calls, 1, 'the original first response needs no repair');
    assert.equal(rec(g.chat[id]).events.filter(e => e.t === 'extract.applied').length, 1);
    assert.equal(g.state().scene.at, site);
    assert.deepEqual(g.chat[id].swipe_info[0].extra.avereth.events, rec(g.chat[id]).events);
    const reload = JSON.parse(JSON.stringify(g.chat));
    assert.equal(foldChat(reload).state.scene.at, site);
    assert.equal((await runExtraction(reload, id, content, llm)).changed, false);
    assert.equal(calls, 1);
    const original = copy(reload[id].extra);
    reload[id].swipe_id = 1; reload[id].mes = 'Alaric remains at the house.';
    reload[id].extra = {};
    assert.equal(foldChat(reload).state.scene.at, f.t90.state.scene.at, 'old swipe arrival is absent');
    processReplyAny(reload, id, content);
    // ADAPTED MOCK (Arch-P3/4): the other swipe's old envelope as its JSON Lines (tools/extract_adapter.mjs: arrived false → halt)
    const other = await runExtraction(reload, id, content, async () => toJsonLines(JSON.stringify({ scene: 'here', expected: { 1: { done: false, minutes: 0 }, 2: { arrived: false, at: null, with: null } }, deltas: [] })));
    assert.equal(other.applied, true);
    assert.equal(foldChat(reload).state.scene.at, f.t90.state.scene.at);
    reload[id].swipe_id = 0; reload[id].mes = f.t90.prose; reload[id].extra = original;
    assert.equal(rec(reload[id]).text_hash, hash32(f.t90.prose));
    assert.equal(foldChat(reload).state.scene.at, site);
    assert.equal(rec(reload[id]).events.filter(e => e.t === 'extract.applied').length, 1);
});
