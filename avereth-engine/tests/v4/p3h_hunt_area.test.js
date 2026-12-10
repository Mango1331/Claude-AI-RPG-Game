// Arch-Paket 3 (Spec P3-H; plan §13.3.4, §13.4.5, §13.8, §13.9): the area model of world hunts.
//   Kill credit (guild.js huntCredit through defeatTally): a creature's end counts for a world hunt only when ALL hold –
//   the contract population's species (domain.js sameSpecies), its life stage, its level window, its habitat the contract's
//   area, an end of the engine's combat (or a flight from it where the count rule allows driving off) after the contract
//   went active, the party's creditable share, and once per being. A corpse found, a kill by others and a death the story
//   tells outside a fight never count. Each condition is probed positive and negative on one otherwise valid kill.
//   Place resolution: an explicitly named parent wins over a similarly named place elsewhere (the Codex toll-house
//   counter-probe, recherche AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md: "the stone toll house by the river"
//   under loc.glassmere never binds to loc.asterhall's toll house) – for a contract's site (contract_terms.js siteOf) and a
//   hunt's ground (guild.js huntGround).
//   Board: the hunting ground is an area, one population per species there (guild.js bookBoard).
//   Quarry (quarry.js, K3 simplified): the found animal is the engine's, its habitat the area, its life stage the contract's.
//   Removed: no PLACE ANCESTRY block, no area delta, no population on a creature.
//   ADAPTED (Mechanikrunde nach dem Naturtest, ENT-418–420): the species is the hunted family (N1 B: head noun with the
//   content's same-kind words and the same body plan), the window has only its lower level for grown ones (N3 B), the
//   habitat is any area of the hunt's countryside (N4 B); each end counts for one contract only (huntAllocation).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { applyEvent } from '../../src/state.js';
import { setFactEvents } from '../../src/knowledge.js';
import { Dice } from '../../src/rng.js';
import { defeatTally, huntGround, bookBoard } from '../../src/v4/guild.js';
import { today } from '../../src/v4/domain.js';
import { populationsOf, populationOf, habitatOf } from '../../src/v4/population.js';
import { findIndividual, quarryTrail } from '../../src/v4/quarry.js';
import { parseExtraction } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { extractorCatalog } from '../../src/v4/catalog.js';
import * as terms from '../../src/v4/contract_terms.js';

const content = await loadProductContent();
const g = await campaign(content);
const START = g.state();
const AREA = 'loc.alderwatch.umland';
const OTHER = 'loc.alderwatch.umland.hartwood';
const REALM = 'realm.valedorn_crown';
const BOARS = { species: 'wild boar', anchor: 'boar', levels: [4, 7] };
const QUEST = 'quest.thin_the_boars';

/** A state with the boars of Alderwatch's countryside and his active contract to kill five of them (age: its stage). */
function world({ age = 'adult', count_rule = null, active = true } = {}) {
    const s = structuredClone(START);
    const emit = (e) => applyEvent(s, e);
    emit({ t: 'place.updated', d: { id: AREA, set: { populations: [{ ...BOARS }] } } });
    emit({ t: 'place.created', d: { place: { id: OTHER, name: 'the Hartwood', kind: 'wilderness', parent: AREA, realm: REALM, tags: [], populations: [{ ...BOARS }] } } });
    emit({ t: 'quest.created', d: { quest: { id: QUEST, title: 'Thin the Boars', kind: 'guild_contract', status: 'listed', taker: null, rank: 'Novice', level: 5, qtype: 'standard',
        objectives: [{ id: 'o1', verb: 'DEFEAT', what: 'wild boars', qty: 5, status: 'open' }], proof: [], history: [{ turn: s.turn, minute: s.clock.minute, status: 'listed' }],
        hunt: { at: AREA, area: AREA, ...structuredClone(BOARS), age }, ...(count_rule ? { count_rule } : {}) } } });
    if (active) emit({ t: 'quest.status', d: { id: QUEST, to: 'active', taker: 'pc' } });
    return { s, emit };
}
let n = 0;
/** A creature met here (its values: a boar of the area, level 5, grown, unless changed). */
function creature(w, more = {}) {
    const id = `mon.probe_${++n}`;
    w.emit({ t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, species: 'wild boar', anchor: 'boar', status: 'alive', habitat: AREA, at: AREA, met_at: AREA,
        profile: { level: 5, hp: 30, max_hp: 30 }, created: { turn: w.s.turn, minute: w.s.clock.minute }, ...more } } });
    return id;
}
/** Its end as the engine's combat books it (engine.js persistCombat): status, the order mark, the fact with its encounter. */
function engineKill(w, id, { source = { kind: 'engine', encounter: 'enc.probe' }, party = null } = {}) {
    if (party) w.emit({ t: 'entity.updated', d: { id, set: { party_resolution: party } } });
    w.emit({ t: 'entity.status', d: { id, status: 'dead' } });
    setFactEvents(w.s, { s: id, p: 'status', o: 'dead', hard: true, source }).forEach(w.emit);
}
const counted = (w) => defeatTally(w.s, content, w.s.quests[QUEST])[0];
const credit = (setup, end = engineKill, opts = {}) => {
    const w = world(opts);
    const id = creature(w, setup);
    end(w, id);
    return counted(w).done;
};

// ------------------------------------------------------------------------------------------------ kill credit
test('P3-H credit: a boar of the contract population killed in the engine\'s fight after acceptance counts once', () => {
    const w = world();
    const id = creature(w);
    engineKill(w, id);
    assert.deepEqual(counted(w), { what: 'wild boars', qty: 5, done: 1, killed: 1, driven: 0 });
    // once per being: its death booked again changes nothing
    engineKill(w, id);
    w.emit({ t: 'entity.status', d: { id, status: 'dead' } });
    assert.equal(counted(w).done, 1);
});

test('P3-H credit, species: the hunted family (N1 B) counts – the head noun with its same-kind words and the same body plan; another kind or its body plan alone do not', () => {
    assert.equal(credit({ species: 'wild boar' }), 1);
    assert.equal(credit({ species: 'Wild Boar' }), 1, 'the same words');
    // ADAPTED (Mechanikrunde N1 B, ENT-418): until K14 a more general name and another boar of the body plan were no member
    assert.equal(credit({ species: 'boar' }), 1, 'a more general name of the family');
    assert.equal(credit({ species: 'tusked boar' }), 1, 'another boar of the same body plan');
    assert.equal(credit({ species: 'wild hog' }), 1, 'a same-kind word (hog = boar)');
    assert.equal(credit({ species: 'boar sow' }), 1, 'an individual word after the head');
    assert.equal(credit({ species: 'boar', anchor: 'deer' }), 0, 'the head noun on another body plan');
    assert.equal(credit({ species: 'wild pig rooter', anchor: 'boar' }), 0, 'the body plan alone');
    assert.equal(credit({ species: 'wolf', anchor: 'wolf' }), 0);
});

test('P3-H credit, life stage: as the contract states it; a narrated creature is adult unless stated young', () => {
    assert.equal(credit({}), 1, 'no stage given: adult');
    assert.equal(credit({ life_stage: 'adult' }), 1);
    assert.equal(credit({ life_stage: 'young' }), 0, 'a young boar for a hunt of the grown animals');
    assert.equal(credit({ life_stage: 'young' }, engineKill, { age: 'young' }), 1, 'a hunt of the young');
    assert.equal(credit({ life_stage: 'adult' }, engineKill, { age: 'young' }), 0);
});

test('P3-H credit, level: within the contract\'s window and above it counts; below it does not', () => {
    // ADAPTED (Mechanikrunde N3 B, ENT-419): a stronger one counts (until K14 level 8 did not)
    for (const level of [4, 5, 7, 8, 12]) assert.equal(credit({ profile: { level, hp: 30, max_hp: 30 } }), 1, `level ${level}`);
    for (const level of [1, 3]) assert.equal(credit({ profile: { level, hp: 30, max_hp: 30 } }), 0, `level ${level}`);
    assert.equal(credit({ profile: null }), 0, 'no values: no level in the window');
    // a hunt of the young keeps its whole window (its own condition)
    assert.equal(credit({ life_stage: 'young', profile: { level: 8, hp: 30, max_hp: 30 } }, engineKill, { age: 'young' }), 1, 'the young: not windowed by the grown ones\' window');
});

test('P3-H credit, habitat: a creature whose habitat lies in the hunt\'s countryside (N4 B)', () => {
    assert.equal(credit({ habitat: AREA }), 1);
    // ADAPTED (Mechanikrunde N4 B, ENT-420): until K14 the Hartwood's boars were another population's, not this hunt's
    assert.equal(credit({ habitat: OTHER }), 1, 'the Hartwood lies in the countryside the hunt clears');
    assert.equal(credit({ habitat: 'loc.asterhall.umland' }), 0, 'another town\'s countryside');
    assert.equal(credit({ habitat: REALM }), 0, 'the open land');
    assert.equal(credit({ habitat: null }), 0, 'met in no area (a Dungeon, a town)');
});

test('P3-H credit, engine end: a death the story tells outside a fight, a corpse found, an engine fact without a fight never count', () => {
    assert.equal(credit({}, (w, id) => engineKill(w, id, { source: { kind: 'narration', msg: 7 } })), 0, 'a narrated death');
    assert.equal(credit({}, (w, id) => engineKill(w, id, { source: { kind: 'engine' } })), 0, 'an engine fact of no fight');
    // a corpse found: the creature is booked dead as the story found it
    const w = world();
    const id = creature(w, { status: 'dead' });
    setFactEvents(w.s, { s: id, p: 'status', o: 'dead', source: { kind: 'narration', msg: 7 } }).forEach(w.emit);
    assert.equal(counted(w).done, 0, 'a corpse found');
    w.emit({ t: 'entity.status', d: { id, status: 'dead' } });
    assert.equal(counted(w).done, 0, 'still no fight of his');
});

test('P3-H credit, party share: a kill the party resolved counts; one resolved by others without him or his party does not', () => {
    assert.equal(credit({}, (w, id) => engineKill(w, id, { party: { members: ['pc'] } })), 1);
    assert.equal(credit({}, (w, id) => engineKill(w, id, { party: { members: [] } })), 0, 'a kill by others');
    assert.equal(credit({}, (w, id) => engineKill(w, id, { party: { members: [], observedAfterFlight: true } })), 1);
});

test('P3-H credit, after acceptance: a death before the contract went active never counts', () => {
    const w = world({ active: false });
    const before = creature(w);
    engineKill(w, before);
    w.emit({ t: 'quest.status', d: { id: QUEST, to: 'active', taker: 'pc' } });
    assert.equal(counted(w).done, 0);
    engineKill(w, creature(w));
    assert.equal(counted(w).done, 1);
});

test('P3-H credit, drive-off: a boar that fled his fight counts only where the contract\'s count rule allows it', () => {
    const flee = (w, id, encounter = 'enc.probe') => w.emit({ t: 'entity.updated', d: { id, set: { fled: { turn: w.s.turn, ...(encounter ? { encounter } : {}) } } } });
    const w = world({ count_rule: 'killed_or_fled' });
    flee(w, creature(w));
    assert.deepEqual([counted(w).done, counted(w).driven], [1, 1]);
    flee(w, creature(w), null);
    assert.equal(counted(w).done, 1, 'gone without a fight of his');
    flee(w, creature(w, { habitat: 'loc.asterhall.umland' }));
    assert.equal(counted(w).done, 1, 'not of the hunt\'s countryside');
    const kill = world({ count_rule: 'killed' });
    flee(kill, creature(kill));
    assert.equal(counted(kill).done, 0, 'a contract to kill');
});

// ------------------------------------------------------------------------------------------------ the toll-house probe
const GLASSMERE = { branch: 'loc.glassmere', rank: 'Novice', missing: 5, day: null, have: [], c: true, profile: terms.VARIABLE_BOARD_PROFILE, progression: true, minimum: 4 };
function tollHouse() {
    const s = structuredClone(START);
    applyEvent(s, { t: 'place.created', d: { place: { id: 'loc.asterhall.toll_house', name: 'the toll house by the river', kind: 'site', parent: 'loc.asterhall', realm: 'realm.caelreth', tags: [], known: 'visited' } } });
    return s;
}
const reach = (name, parent) => ({ family: 'reach', title: 'The Toll House Ledger', client: 'Glassmere Wardens', rank: 'Novice', level: 2, qtype: 'minor', payout_gold: 40,
    task: 'Go to the toll house by the river and see whether its ledger is still kept.', desired_end_state: 'Someone of the Guild has been at the toll house.',
    anchors: [{ key: 'a1', kind: 'site', name, parent, desc: null, scope: null }], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null });

test('P3-H toll-house probe (contract site): an explicitly named parent wins over a similarly named place elsewhere', () => {
    const s = tollHouse();
    const need = { ...GLASSMERE, day: today(s) };
    for (const name of ['the stone toll house by the river', 'the toll house by the river']) {
        const r = terms.variableListingWhy(s, content, need, reach(name, 'loc.glassmere'));
        assert.equal(r.why, null, name);
        const site = r.plan.sites.a1;
        assert.notEqual(site.place, 'loc.asterhall.toll_house', name);
        assert.equal(site.fresh?.parent, 'loc.glassmere', `${name}: a new place under Glassmere`);
    }
    // without a parent the known place of the land is that place (no second one of its name)
    assert.equal(terms.variableListingWhy(s, content, need, reach('the toll house by the river', null)).plan.sites.a1.place, 'loc.asterhall.toll_house');
});

test('P3-H toll-house probe (hunting ground): the parent a notice names bounds the place it hunts at', () => {
    const s = tollHouse();
    const need = { ...GLASSMERE, day: today(s) };
    const named = huntGround(s, need, 'the toll house by the river, Glassmere');
    assert.equal(named.why, undefined);
    assert.notEqual(named.at, 'loc.asterhall.toll_house');
    assert.match(named.area, /^loc\.glassmere/, 'an area of Glassmere');
    const near = huntGround(s, need, 'the toll house by the river near Glassmere');
    assert.notEqual(near.at, 'loc.asterhall.toll_house');
    assert.match(near.area, /^loc\.glassmere/);
    // the place's own name alone: the known toll house of Asterhall, hunted in its town's countryside
    const known = huntGround(s, need, 'the toll house by the river');
    assert.deepEqual([known.at, known.area], ['loc.asterhall.toll_house', 'loc.asterhall.umland']);
});

// ------------------------------------------------------------------------------------------------ the board
const listing = (title, species, where, levels = [4, 7]) => ({ title, client: 'Farmers', rank: 'Novice', level: levels[0], qtype: 'standard', payout_gold: 60,
    desired_end_state: `The ${species}s are thinned.`, objectives: [{ verb: 'DEFEAT', what: `${species}s`, qty: 3, unit: null, where }], proof: [],
    habitat: { species, anchor: species === 'wolf' ? 'wolf' : 'boar', min_level: levels[0], max_level: levels[1], life_stage: 'adult' } });

test('P3-H board: a new hunting ground is an area of its own in the countryside; one population per species there', () => {
    const s = structuredClone(START);
    const need = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, day: today(s), have: [], c: true, progression: true, minimum: 4 };
    const events = [];
    const ids = bookBoard(s, content, need, [listing('Boars of the Long Copse', 'wild boar', 'the Long Copse near Alderwatch'), listing('More Boars', 'wild boar', 'the Long Copse near Alderwatch'), listing('Wolves of the Copse', 'wolf', 'the Long Copse near Alderwatch')], (e) => { events.push(e); applyEvent(s, e); });
    assert.equal(ids.length, 3);
    const created = events.filter((e) => e.t === 'place.created').map((e) => e.d.place);
    assert.equal(created.length, 1, 'one place for the three notices');
    const copse = created[0];
    assert.deepEqual([copse.kind, copse.parent, copse.population], ['wilderness', AREA, undefined]);
    assert.deepEqual(populationsOf(s, copse.id).map((p) => p.species), ['wild boar', 'wolf'], 'one population per species');
    for (const id of ids) assert.equal(s.quests[id].hunt.area, copse.id);
    assert.deepEqual(s.quests[ids[0]].hunt, { at: copse.id, area: copse.id, species: 'wild boar', anchor: 'boar', age: 'adult', levels: [4, 7] });
    // a site of a hunting area is that area's ground: the notice for it hunts the area's population
    assert.equal(habitatOf(s, copse.id), copse.id);
});

// ------------------------------------------------------------------------------------------------ the quarry
test('P3-H quarry: the animal his search finds is the engine\'s, of the area and of the contract\'s life stage', () => {
    for (const age of ['adult', 'young']) {
        const w = world({ age });
        w.s.scene = { ...w.s.scene, at: 'loc.alderwatch.verge', present: ['pc'] };
        const q = { population: `${AREA}#wild boar`, area: AREA, species: 'wild boar', anchor: 'boar', age, hunt: QUEST, goal: 'individual' };
        if (habitatOf(w.s, w.s.scene.at) !== AREA) w.s.scene.at = AREA;
        const found = findIndividual(w.s, content, q, Dice.from(w.s), w.emit);
        assert.equal(found?.kind, 'contact', age);
        const animal = w.s.entities[found.ref];
        assert.deepEqual([animal.habitat, animal.life_stage, animal.source.kind, animal.source.why], [AREA, age, 'engine', 'hunt']);
        assert.equal(populationOf(w.s, animal).key, q.population);
        assert.ok(animal.profile.level >= 4 && animal.profile.level <= 7 || age === 'young');
        // the one live member here is the quarry again, never a twin
        assert.deepEqual(findIndividual(w.s, content, q, Dice.from(w.s), w.emit), found);
        // a trail is the engine's sign of that population, from here
        const trail = quarryTrail(w.s, { ...q, goal: 'evidence' }, w.emit);
        assert.equal(w.s.threads[trail.ref].quarry, q.population);
    }
});

// ------------------------------------------------------------------------------------------------ removed
test('P3-H removed: no area delta, no PLACE ANCESTRY, no population on a creature the story reports', () => {
    assert.ok(!content.deltaVocab.deltas.some((d) => d.type === 'area'));
    const s = structuredClone(START);
    const cat = extractorCatalog(s, content, { c: true });
    const answer = { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'creature.new', ref: 'boar', species: 'wild boar', anchor: 'boar', count: 1, present: true, band: 'MEDIUM', desc: [], population: AREA }] };
    const p = parseExtraction(JSON.stringify(answer), content.deltaVocab, { places: cat.places, quests: cat.quests, objects: cat.objects }, {}, { startScene: s.scene.at, sceneRequired: false });
    const told = (p.value?.deltas || []).find((d) => d.type === 'creature.new');
    assert.ok(!told || told.population === undefined, 'the parser keeps no population of a creature');
});
