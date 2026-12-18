// BAL-III-02: only the public range conditional on a hit is known. A miss cannot remove a threat for sure.
import test from 'node:test';
import assert from 'node:assert/strict';
import { tactical, heuristic } from '../tactics/policies.mjs';
import { viewOf, newMemory } from '../tactics/view.mjs';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { coreSession } from '../tactics/core.mjs';
import { legalOn } from '../tactics/play.mjs';
import { spawn } from '../tactics/situation.mjs';
import { Dice } from '../../../src/rng.js';

const decide = (policy, chance, strikes = 1, area = false) => {
  const view = {
    me: { hp: 5, maxHp: 120, sta: 50 }, canFlee: true, potions: {}, areaMin: 80,
    skills: [{ id: 'hit', attack: true, range: 'ENGAGED' }, ...(area ? [
      { id: 'sweep', attack: true, area: true, range: 'ENGAGED', hitFloor: chance },
    ] : [])],
    foes: (area ? ['a', 'b'] : ['a']).map(id => ({ id, hp: area ? 50 : 8 * strikes, band: 'ENGAGED', maxHit: 35, dealt: 35 })),
  };
  const api = { preview: () => [{ skill: 'hit', min: 20, max: 22, strikes, hit_chance: chance, exp: chance ?? 1 }] };
  return policy({ risk: {} })(view, api);
};

test('a possible miss on a lethal blow, including a multi-hit, can lose the race', () => {
  for (const n of [1, 2]) {
    assert.equal(decide(tactical, 0.5, n).kind, 'flee');
    assert.equal(decide(tactical, 1, n).why, 'finish');
    assert.equal(decide(tactical, null, n).why, 'finish');
    assert.notEqual(decide(heuristic, 0.5, n).why, 'finish');
  }
});

test('high observed area damage cannot guarantee that an area attack removes both foes', () => {
  for (const policy of [tactical, heuristic]) {
    assert.equal(decide(policy, 0.5, 1, true).kind, 'flee');
    assert.equal(decide(policy, 1, 1, true).why, 'finish (area)');
  }
});

test('a certain weaker skill is preferred for a guaranteed finish', () => {
  const v = { me: { hp: 30, maxHp: 100 }, skills: [], foes: [{ id: 'a', hp: 15 }] };
  const api = { preview: () => [
    { skill: 'maybe', min: 40, max: 50, hit_chance: 0.8, exp: 0.8 },
    { skill: 'certain', min: 15, max: 19, hit_chance: 1, exp: 1 },
  ] };
  assert.equal(tactical({ risk: {} })(v, api).skill, 'certain');
});

test('a possible miss on the area attack is visible even without a single-target preview', async () => {
  const { c } = await loadEngine({ id: 'miss', patches: [{ target: 'rules.json:lab_rules',
    set: { hit: { physical: { base: 80, per_point: 0, min: 65, max: 95 } } } }] });
  const a = createAdventurer(c, { cls: 'warrior', level: 8, kit: 'aoe' }, { seed: 1 });
  const v = viewOf(a.s, c, { memory: newMemory() });
  assert.equal(v.skills.find(k => k.id === 'warrior.cleave').hitFloor, 0.8);
});

test('legality checks on the play and core paths do not roll prospective damage', async t => {
  const { c } = await loadEngine();
  const a = createAdventurer(c, { cls: 'warrior', level: 8 }, { seed: 17 });
  const { ids } = spawn(a, { tag: 'check', foes: [{ anchor: 'goblin', level: 7 }], band: 'ENGAGED' });
  const s = coreSession(a.s, c, ids);
  s.open({ kind: 'engage' });
  const attack = { kind: 'attack', skill: 'warrior.basic_attack', target: ids[0] };
  const variance = t.mock.method(Dice.prototype, 'variance');
  assert.equal(legalOn(s.state, c, attack).ok, true);
  assert.equal(s.legal(attack).ok, true);
  assert.equal(variance.mock.callCount(), 0);
});

test('two hits against one target are not observed area damage', async () => {
  const { remember } = await import('../tactics/view.mjs');
  const memory = newMemory();
  const strike = (target, final) => ({ target, final });
  remember(memory, [{ actor: 'pc', strikes: [strike('g', 8), strike('g', 9)] }]);
  assert.equal(memory.areaMin, 0);
  remember(memory, [{ actor: 'pc', strikes: [strike('g', 14), strike('h', 16)] }]);
  assert.equal(memory.areaMin, 14);
});
