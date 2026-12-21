// Mechanikrunde nach dem Naturtest (Fachplan §12.6 Paket 1; ENT-418 N1 B/N2 A/T10, ENT-419 N3 B, ENT-420 N4 B): the world
// hunt's count. Family, not population: the head noun with the content's same-kind words and the same body plan
// (domain.js familyOf/sameFamily); the life stage as the creature carries it (the extractor's, else adult – no reading of
// names); grown ones at or above the window's lower level; anywhere in the hunt's countryside (guild.js huntRegion); each
// end for one contract only (huntAllocation). The protections of Arch-P3 stay (tests/v4/p3h_hunt_area.test.js): an end of
// the engine's combat, his share, after acceptance, once per being. Counter-probes: wolf ≠ wild dog ≠ werewolf, snake ≠
// eel, a body plan alone, another countryside, a corpse, a kill before acceptance, two overlapping contracts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { applyEvent } from '../../src/state.js';
import { setFactEvents } from '../../src/knowledge.js';
import { defeatTally, huntAllocation, huntRegion, goalText, tallyText } from '../../src/v4/guild.js';
import { familyOf, sameFamily } from '../../src/v4/domain.js';
import { populationFor, takeOver } from '../../src/v4/population.js';

const content = await loadProductContent();
const g = await campaign(content);
const START = g.state();
const AREA = 'loc.alderwatch.umland';
const MEADOW = 'loc.alderwatch.umland.hollowpine_meadow';
const FARAWAY = 'loc.asterhall.umland';
const REALM = 'realm.valedorn_crown';

test('N1 B family: head noun with same-kind words and body plan; the counter-probes stay apart', () => {
    const same = [['adder', 'Large Adder'], ['grey wolf', 'Grey She-Wolf'], ['serpent', 'reed snake'], ['serpent', 'reed serpent yearling'],
        ['stag', 'Young Stag'], ['arthropod', 'grey-green shell dam arthropod'], ['feral hound', 'feral dogs'], ['wild boar', 'tusked hog'], ['wolf', 'Dire Wolf']];
    for (const [a, b] of same) assert.ok(sameFamily(content, a, b), `${a} ~ ${b}`);
    const apart = [['wolf', 'wild dog'], ['wolf', 'werewolf'], ['snake', 'eel'], ['serpent', 'reed eel'], ['wolf', 'wolf spider'], ['boar', 'bear'], ['goblin', 'goblin shaman']];
    for (const [a, b] of apart) assert.ok(!sameFamily(content, a, b), `${a} ≁ ${b}`);
    // the body plan is the additional check: the same head on another body plan is not the family
    assert.ok(!sameFamily(content, 'serpent', 'sea serpent', 'serpent', 'aquatic'));
    assert.ok(sameFamily(content, 'serpent', 'reed serpent', 'serpent', 'serpent'));
    assert.equal(familyOf(content, 'viper'), familyOf(content, 'snake'));
});

test('N1 B population ≠ family: a creature joins the one population of its family, keeps its name; two of its family: none', () => {
    const s = structuredClone(START);
    s.places[AREA].populations = [{ species: 'wolf', anchor: 'wolf', levels: [4, 7] }];
    assert.equal(populationFor(s, AREA, 'gray wolf'), null, 'without content (the board\'s identity): not by family');
    const t = takeOver(s, AREA, { species: 'gray wolf', anchor: 'wolf' }, content);
    assert.equal(t.population?.species, 'wolf');
    assert.equal(t.population.by, 'family');
    assert.equal(takeOver(s, AREA, { species: 'wild dog', anchor: 'wolf' }, content).population, null, 'a wild dog is no wolf');
    s.places[AREA].populations.push({ species: 'timber wolf', anchor: 'wolf', levels: [1, 3] });
    assert.equal(takeOver(s, AREA, { species: 'gray wolf', anchor: 'wolf' }, content).population, null, 'two wolf populations: no arbitrary choice');
});

// ------------------------------------------------------------------------------------------------ count and allocation
function world() {
    const s = structuredClone(START);
    const emit = (e) => applyEvent(s, e);
    emit({ t: 'place.updated', d: { id: AREA, set: { populations: [{ species: 'adder', anchor: 'serpent', levels: [1, 1] }] } } });
    emit({ t: 'place.created', d: { place: { id: MEADOW, name: 'Hollowpine Meadow', kind: 'wilderness', parent: AREA, realm: REALM, tags: [] } } });
    return { s, emit };
}
function contract(w, id, { area = AREA, species = 'adder', qty = 1, levels = [1, 1], active = true } = {}) {
    // ADAPTED (Questarchitektur): every Guild contract is a contract v2 (terms_v 2, objectives by block)
    w.emit({ t: 'quest.created', d: { quest: { id, title: id.replace('quest.', ''), kind: 'guild_contract', status: 'listed', taker: null, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, terms_v: 2,
        objectives: [{ id: 'o1', block: 'DEFEAT', verb: 'DEFEAT', what: species, qty, status: 'open' }], proof: [], history: [{ turn: w.s.turn, minute: w.s.clock.minute, status: 'listed' }],
        hunt: { at: area, area, species, anchor: 'serpent', age: 'adult', levels } } } });
    if (active) w.emit({ t: 'quest.status', d: { id, to: 'active', taker: 'pc' } });
}
let n = 0;
function kill(w, more = {}, source = { kind: 'engine', encounter: 'enc.probe' }) {
    const id = `mon.mech_${++n}`;
    w.emit({ t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, species: 'large adder', anchor: 'serpent', status: 'alive', habitat: AREA, at: AREA,
        profile: { level: 1, hp: 10, max_hp: 10 }, created: { turn: w.s.turn, minute: w.s.clock.minute }, ...more } } });
    w.emit({ t: 'entity.status', d: { id, status: 'dead' } });
    setFactEvents(w.s, { s: id, p: 'status', o: 'dead', hard: true, source }).forEach(w.emit);
    return id;
}
const done = (w, id) => defeatTally(w.s, content, w.s.quests[id])[0].done;

test('X-D-31103 shape: a Large Adder killed for "Viper at the Verge" (adder) counts; stronger counts, weaker does not (N3 B)', () => {
    const w = world();
    contract(w, 'quest.viper', { levels: [2, 3] });
    kill(w, { profile: { level: 1, hp: 10, max_hp: 10 } });
    assert.equal(done(w, 'quest.viper'), 0, 'below the window');
    assert.match(tallyText(defeatTally(w.s, content, w.s.quests['quest.viper'])), /not counted: large adder: level 1, below the contract's level 2/);
    kill(w, { profile: { level: 5, hp: 10, max_hp: 10 } });
    assert.equal(done(w, 'quest.viper'), 1, 'above the window: a stronger one counts');
});

test('T10 / N2 A: the life stage the creature carries decides, never its name', () => {
    const w = world();
    contract(w, 'quest.viper', { qty: 3 });
    kill(w, { species: 'adder yearling', life_stage: 'adult' });
    kill(w, { species: 'young adder' });
    kill(w, { species: 'adder', life_stage: 'young' });
    assert.equal(done(w, 'quest.viper'), 2, 'a "yearling" stated adult and a "young adder" with no stage count; one stated young does not');
});

test('N4 B region: anywhere in the hunt\'s countryside, also below it; not another countryside, not the open land, not a Dungeon', () => {
    const w = world();
    contract(w, 'quest.meadow', { area: MEADOW, qty: 5 });
    assert.equal(huntRegion(w.s, MEADOW), AREA);
    kill(w, { habitat: AREA });
    kill(w, { habitat: MEADOW });
    kill(w, { habitat: FARAWAY });
    kill(w, { habitat: REALM });
    assert.equal(done(w, 'quest.meadow'), 2);
    assert.match(goalText(w.s, content, w.s.quests['quest.meadow']), /Any adult adder, level 1\+, counts if killed in your fights in /);
});

test('protections stay: a corpse found, a kill before acceptance and another kind never count', () => {
    const w = world();
    contract(w, 'quest.late', { qty: 5, active: false });
    kill(w);
    w.emit({ t: 'quest.status', d: { id: 'quest.late', to: 'active', taker: 'pc' } });
    kill(w, {}, { kind: 'narration', msg: 3 });
    kill(w, { species: 'reed eel', anchor: 'aquatic' });
    assert.equal(done(w, 'quest.late'), 0);
    const not = defeatTally(w.s, content, w.s.quests['quest.late'])[0].not.join(' | ');
    assert.match(not, /before the contract was taken/);
    assert.match(not, /not killed in a fight of his/);
    assert.doesNotMatch(not, /eel/, 'another kind is no reason worth showing');
});

test('N4 B overlap: two active hunts of one family in one countryside never count one kill twice; the more specific ground first', () => {
    const w = world();
    contract(w, 'quest.general', { qty: 2 });
    contract(w, 'quest.meadow', { area: MEADOW, qty: 1 });
    kill(w, { habitat: MEADOW });
    assert.deepEqual([done(w, 'quest.general'), done(w, 'quest.meadow')], [0, 1], 'its own hunting ground first');
    kill(w, { habitat: MEADOW });
    assert.deepEqual([done(w, 'quest.general'), done(w, 'quest.meadow')], [1, 1], 'the filled one takes no more while another is open');
    kill(w, { habitat: AREA });
    assert.deepEqual([done(w, 'quest.general'), done(w, 'quest.meadow')], [2, 1]);
    const alloc = huntAllocation(w.s, content);
    assert.equal(new Set(alloc.keys()).size, 3, 'each end once');
    assert.match(tallyText(defeatTally(w.s, content, w.s.quests['quest.general'])), /counted for meadow/);
});

test('N4 B overlap after turn-in: the kills of a completed contract stay its own; later kills go to the open one', () => {
    const w = world();
    contract(w, 'quest.first', { qty: 1 });
    contract(w, 'quest.second', { qty: 1 });
    kill(w);
    assert.deepEqual([done(w, 'quest.first'), done(w, 'quest.second')], [1, 0]);
    w.s.turn += 1;
    w.emit({ t: 'quest.status', d: { id: 'quest.first', to: 'completed' } });
    assert.equal(done(w, 'quest.second'), 0, 'the paid kill is not credited again');
    w.s.turn += 1;
    kill(w);
    assert.equal(done(w, 'quest.second'), 1);
});

// ------------------------------------------------------------------------------------------------ T9
test('T9: a living creature that left his scene in this area is offered to the extractor by id; a dead one, one of another area or long gone is not', async () => {
    const { extractorCatalog } = await import('../../src/v4/catalog.js');
    const w = world();
    const s = w.s;
    const mk = (id, { left, ...more }) => {
        w.emit({ t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, species: 'grey she-wolf', anchor: 'wolf', status: 'alive', habitat: AREA,
            profile: { level: 2, hp: 5, max_hp: 20 }, created: { turn: s.turn, minute: s.clock.minute }, ...more } } });
        w.emit({ t: 'entity.updated', d: { id, set: { left } } });
    };
    mk('mon.she_wolf', { left: { at: MEADOW, turn: s.turn, minute: s.clock.minute } });
    mk('mon.far_wolf', { habitat: FARAWAY, left: { at: FARAWAY, turn: s.turn } });
    mk('mon.old_wolf', { left: { at: AREA, turn: s.turn - 40 } });
    mk('mon.dead_wolf', { left: { at: AREA, turn: s.turn } });
    w.emit({ t: 'entity.status', d: { id: 'mon.dead_wolf', status: 'dead' } });
    setFactEvents(s, { s: 'mon.dead_wolf', p: 'status', o: 'dead', hard: true, source: { kind: 'engine', encounter: 'enc.x' } }).forEach(w.emit);
    const text = extractorCatalog(s, content, { c: true }).text;
    const line = text.split('\n').find((l) => l.startsWith('KNOWN CREATURES OF THIS AREA')) || '';
    assert.match(line, /mon\.she_wolf .*wounded yes/);
    for (const id of ['mon.far_wolf', 'mon.old_wolf', 'mon.dead_wolf']) assert.doesNotMatch(line, new RegExp(id.replace('.', '\\.')));
});

test('Hunting · waterfowl use the bird profile without changing named predators or unrelated drakes', async () => {
    const { speciesAnchor } = await import('../../src/content.js');
    const { lootEvents } = await import('../../src/v4/loot.js');
    const { scaleCreature } = await import('../../src/npcgen.js');
    const { parseExtraction } = await import('../../src/v4/extract.js');
    const line = {type:'creature', life:'alive', species:'sand skimmer', ref:'skimmer', here:true, anchor:'bird'};
    assert.equal(parseExtraction(JSON.stringify(line),content.deltaVocab).usable,1);
    const bird = speciesAnchor(content,'mallard drake','aquatic');
    assert.equal(bird.id,'bird');
    assert.equal(speciesAnchor(content,'marsh waterfowl').id,bird.id);
    assert.equal(speciesAnchor(content,'river drake','aquatic').id,'aquatic');
    assert.equal(speciesAnchor(content,'hawk').id,'raptor');
    const w=world(),profile=scaleCreature(bird,1,'normal',content);
    const id=kill(w,{species:'mallard drake',anchor:bird.id,profile});
    const enc={id:'enc.test',combatants:{pc:{id:'pc',current:{hp:10}},[id]:{id,side:'hostile',current:{defeated:true}}}};
    const r=lootEvents(w.s,content,enc);
    assert.deepEqual(r.events.filter(e=>e.t==='object.created').map(e=>e.d.object.material),['feather']);
    w.s.entities[id].looted=true;
    assert.equal(lootEvents(w.s,content,enc).lines.length,0);
});

test('Hunting · whole game is one food unit, trophy materials remain resources', async () => {
    const { itemTraits, useOf } = await import('../../src/v4/items.js');
    const { useItem } = await import('../../src/v4/commands.js');
    const w=world(), id='obj.game', item={id,name:'Dressed wildfowl',kind:'resource',unit:'bird',qty:1,holder:{entity:'pc'}};
    const traits=itemTraits(content,item,w.s.clock.minute);
    assert.equal(traits.use,'food');
    assert.ok(traits.fresh_until>w.s.clock.minute);
    assert.equal(useOf(content,{...item,material:'feather'}),'consumable');
    w.emit({t:'object.created',d:{object:{...item,use:'consumable'}}});
    const result=useItem(w.s,content,w.s.objects[id],{emit:w.emit,c:true});
    assert.match(result.line,/EATS/);
    assert.equal(w.s.objects[id].holder.consumed,'pc');
});
