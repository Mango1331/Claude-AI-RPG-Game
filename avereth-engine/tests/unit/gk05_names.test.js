// GK-05 (.305, Codekonsolidierung): the stack comparison of goods (trade.js sameStack) compares objects only; the names
// of a contract's thing are compared by sameName (exact after normText) and then by each reader's own identity rule
// (recovery.js namesThing: head word, and for a thing the story did not tie to the contract one further word). Before,
// recovery.js and unlisted.js handed strings to the object comparison. Positive and negative probes; nothing is looser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { sameName, sameStack, sameWords, rateUnits } from '../../src/v4/trade.js';
import { namesThing } from '../../src/v4/recovery.js';

const knife = { spec: { name: "Hessa's gutting knife" } };
const seal = { spec: { name: 'brass survey seal' } };

test('GK-05 sameName: one name exactly (case, quotes and spacing only); never key words', () => {
    assert.ok(sameName("Hessa's gutting knife", "Hessa’s  Gutting KNIFE"));
    assert.ok(!sameName('knife', "Hessa's gutting knife"));
    assert.ok(sameWords('knife', "Hessa's gutting knife"), 'the looser key-word reading would bind it');
    assert.ok(!sameName('gutting knives', 'gutting knife'));
    for (const [a, b] of [[undefined, 'knife'], ['knife', null], ['', ''], ['  ', '  '], [{ name: 'knife' }, { name: 'knife' }]]) assert.ok(!sameName(a, b), JSON.stringify([a, b]));
});

test('GK-05 namesThing: a contract thing by its exact name or its head word and one more of its words', () => {
    assert.ok(namesThing("Hessa's gutting knife", knife));
    assert.ok(namesThing("HESSA'S GUTTING KNIFE", knife));
    assert.ok(namesThing('gutting knife', knife));
    assert.ok(namesThing('the survey seal', seal));
    // negative: the head word alone, another knife, another seal, nothing in common
    assert.ok(!namesThing('a knife', knife));
    assert.ok(!namesThing('kitchen knife', knife));
    assert.ok(!namesThing('a wax seal', seal));
    assert.ok(!namesThing('brass lantern', seal));
    assert.ok(!namesThing('', knife) && !namesThing('knife', {}));
    // a thing the story tied to the contract (for_quest) needs its head word only
    assert.ok(namesThing('a knife', knife, true));
    assert.ok(!namesThing('a spoon', knife, true));
});

test('GK-05 sameStack: stacks of the same goods share a unit rate; another unit or a name string does not', () => {
    const a = { id: 'obj.a', name: 'wolf pelt', kind: 'material', unit: 'pelt', qty: 2, holder: { entity: 'pc' } };
    const b = { id: 'obj.b', name: 'wolf pelt', kind: 'material', unit: 'pelt', qty: 3, holder: { loc: 'loc.x' } };
    assert.ok(sameStack(a, b));
    assert.ok(!sameStack(a, { ...b, unit: 'bundle' }));
    assert.ok(!sameStack(a, { ...b, name: 'fine wolf pelt' }));
    assert.ok(!sameStack('wolf pelt', 'wolf pelt'), 'names are no stacks');
    const objects = { 'obj.a': a, 'obj.b': b, 'obj.c': { ...b, id: 'obj.c', unit: 'bundle' } };
    assert.equal(rateUnits([{ object: 'obj.a', qty: 2 }, { object: 'obj.b', qty: 3 }], (id) => objects[id]), 5);
    assert.equal(rateUnits([{ object: 'obj.a', qty: 2 }, { object: 'obj.c', qty: 3 }], (id) => objects[id]), 0);
});
