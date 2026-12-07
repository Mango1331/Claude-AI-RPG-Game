// K3. A place the Guild's notice names is the world's place of that name, also by a variant of its name. Original: K1-24046
// M13/M14 (natural A0/K comparison, seed 24046) – the start board lists the land's places by their exact names, among them
// "public roadside verge outside Glassmere" where the campaign starts; the notice "Feral Dog on the Verge Road" gives the
// hunting ground as "the roadside verge outside Glassmere". The comparison was exact: a second place of that name was made
// in the realm and took the feral dog population; the story hunted where Alaric was (the willow bend and the kiln-hut below
// the public verge) and every dog there was refused as "no population of the willow bend" – 16 refused creatures and 23
// dependent claims from M46 on, in both arms the same (A0 replays M46/M48/M50 identically; A0-24042 made the same second
// place). K3: the place book's one name comparison (placesByName: exact, else a variant with or without leading attribute
// words) serves both board paths (hunt habitat, contract site); a landmark, an owner or a word that sets a sibling apart
// keeps another place, and several variants stay the board's ambiguity.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { content, playTurn, recordOf, archivedAnswers } from '../helpers/movement_chain.js';
import { foldChat } from '../../src/host.js';
import { persistView } from '../../src/v4/persist_view.js';
import { validateState } from '../../src/validate.js';
import { attributeVariant, placesByName, placeLabel } from '../../src/v4/place_book.js';
import { populationsAt, creatureContract } from '../../src/v4/population.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/k3_24046_board_originals.json.gz', import.meta.url))));
const VERGE = 'loc.glassmere.verge';
const SECOND = 'realm.caelreth.the_roadside_verge_outside_glassmere';
const DOG = 'quest.feral_dog_on_the_verge_road';

/** M13 played again with its archived planner answer and both archived board answers (the first was refused, as in the run). */
async function boardTurn() {
    const board = (recordOf(F.chat[13]).board?.answers || []).map((c) => ({ purpose: 'board', content: c }));
    assert.equal(board.length, 2);
    return playTurn(F.chat.slice(0, 13), F.chat[13], F.chat[14], { plan: [...archivedAnswers(F.chat[13]), ...board] });
}

test('K1-24046 M13 original: the dog hunt is booked at the public roadside verge where he started, no second verge', async () => {
    const t = await boardTurn();
    const s = foldChat(t.chat).state;
    assert.equal(s.quests[DOG].status, 'listed');
    assert.deepEqual(s.quests[DOG].hunt, { at: VERGE, age: 'adult' });
    assert.deepEqual(s.places[VERGE].population, { anchor: 'wolf', species: 'feral dog', levels: [1, 1] });
    assert.equal(s.places[SECOND], undefined);
    assert.equal(Object.values(s.places).filter((p) => /roadside verge outside glassmere$/.test(placeLabel(p.name))).length, 1);
    // the other hunts of the same notice keep their own new places (no variant of a known place)
    assert.equal(Object.values(s.quests).filter((q) => q.hunt && q.hunt.at !== VERGE).length, 2);
    for (const q of Object.values(s.quests).filter((x) => x.hunt && x.hunt.at !== VERGE)) assert.equal(s.places[q.hunt.at].by, 'guild');
    assert.deepEqual(validateState(s, content), []);
    const reloaded = foldChat(JSON.parse(JSON.stringify(persistView(t.chat)))).state;
    assert.deepEqual(reloaded.places[VERGE], s.places[VERGE]);
    assert.deepEqual(reloaded.quests[DOG], s.quests[DOG]);
});

test('K1-24046 M46: the dog the reply shows below the public verge belongs to the hunt population there', async () => {
    const s = structuredClone(foldChat((await boardTurn()).chat).state);
    // the willow bend and the kiln-hut, as the run made them: sites below the public verge
    const willow = `${VERGE}.the_willow_bend`;
    s.places[willow] = { ...s.places[`${VERGE}.the_charcoal_burners_kiln_hut`], id: willow, name: 'the willow bend', by: 'reply', known: 'visited' };
    assert.deepEqual(populationsAt(s, willow), [VERGE]);
    assert.deepEqual(populationsAt(s, `${VERGE}.the_charcoal_burners_kiln_hut`), [VERGE]);
    const dog = F.m46_creature;
    assert.equal(dog.population, SECOND, 'the archived report named the second verge');
    // the report as K3 offers the population (PLACE ANCESTRY names it by its id): a member, its body plan canonical
    assert.deepEqual(creatureContract(s, content, willow, { ...dog, population: VERGE }), { population: VERGE, life_stage: 'adult', anchor: 'wolf' });
    // the population of another place stays refused: membership is the place's lineage, no wider
    assert.match(creatureContract(s, content, willow, dog).why, /is no population of the willow bend/);
});

test('K3 identity: a leading attribute is the same place; landmark, owner, sibling word or a generic name are not', () => {
    const same = [
        ['public roadside verge outside Glassmere', 'the roadside verge outside Glassmere'],
        ['the stone culvert beneath the north road', 'the culvert beneath the north road'],
        ['the old charcoal-burner\'s hut by the mere', 'the charcoal-burner\'s hut by the mere'],
        ['the roadside verge outside Glassmere', 'the busy public roadside verge outside Glassmere'],
    ];
    for (const [a, b] of same) assert.equal(attributeVariant(a, b), true, `${a} ~ ${b}`);
    const other = [
        ['Hartwell Brickworks', 'the abandoned drying sheds of Hartwell Brickworks'], // landmark: a part of it
        ['the Sleeping Swan', 'the scrap heap behind the Sleeping Swan'], // landmark: by it
        ['the Merchants\' guild hall by the square', 'the guild hall by the square'], // owner
        ['the north road verge outside Glassmere', 'the road verge outside Glassmere'], // a sibling apart
        ['the upper mill pond by the weir', 'the mill pond by the weir'],
        ['the pump house by the mill', 'the house by the mill'], // two significant words: too generic
        ['the 2nd culvert beneath the north road', 'the culvert beneath the north road'],
        ['the long dry dusty roadside verge outside Glassmere', 'the roadside verge outside Glassmere'], // three words added
        ['the roadside verge outside Glassmere', 'the roadside verge outside Glassmere'], // the same name: the exact rule's
        ['the roadside verge outside Glassmere', 'the roadside verge outside Ashbridge'],
    ];
    for (const [a, b] of other) assert.equal(attributeVariant(a, b), false, `${a} ≁ ${b}`);
});

test('K3 placesByName: the exact name first, a town only exactly, several variants are the caller\'s ambiguity', () => {
    const P = (id, name, kind = 'site') => ({ id, name, kind });
    const verge = P('v', 'public roadside verge outside Glassmere');
    const second = P('w', 'the roadside verge outside Glassmere');
    assert.deepEqual(placesByName([verge], 'the roadside verge outside Glassmere'), [verge]);
    assert.deepEqual(placesByName([verge, second], 'the roadside verge outside Glassmere'), [second], 'an exact name wins');
    const wet = P('x', 'wet roadside verge outside Glassmere');
    assert.deepEqual(placesByName([verge, wet], 'the roadside verge outside Glassmere'), [verge, wet]);
    assert.deepEqual(placesByName([P('t', 'Old Ford Market Town', 'settlement')], 'Ford Market Town'), []);
    assert.deepEqual(placesByName([verge], 'the drying sheds of the public roadside verge outside Glassmere'), []);
    assert.deepEqual(placesByName([verge], ''), []);
});
