import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createCharacter } from '../core/character.mjs';
import { starterPool } from '../../../src/content.js';
import { scaleCreature } from '../../../src/npcgen.js';

const fe = { arsenal: {}, foes: { carapace: 8 } };
const spec = { id: 'choices', patches: [{ target:'rules.json:fe', set:fe }] };
test('New techniques are choices with a slot cost. They never enter the product pool or grant a free skill.', async () => {
  const product = (await loadEngine()).c;
  const { c } = await loadEngine(spec);
  for (const id of ['warrior.stormstep','mage.thunderstone','rogue.twin_fang']) {
    const cls = id.split('.')[0];
    const kit = [id, starterPool(product, cls, { ruleset:2 })[0]];
    assert.equal(product.skills.has(id), false);
    assert.throws(() => createCharacter(product, {cls, kit}, 42), /Pool/);
    const make = kit => createCharacter(c, {cls, kit}, 42).state.entities.pc.sheet;
    assert.equal(Object.hasOwn(make('aoe').skills, id), false);
    assert.ok(make(kit).skills[id]);
    assert.throws(() => make([...kit,starterPool(product,cls,{ruleset:2})[1]]), /exactly/);
  }
});
test('Spell shell changes a real body plan, without respawning it at player level', async () => {
  const {c} = await loadEngine(spec);
  const a = c.anchors.get('ogre');
  const normal = (await loadEngine()).c;
  assert.ok(scaleCreature(a,5,'normal',c).mdef > scaleCreature(a,5,'normal',normal).mdef);
  assert.deepEqual(scaleCreature(c.anchors.get('wolf'),5,'normal',c), scaleCreature(c.anchors.get('wolf'),5,'normal',normal));
});
test('The sweeping club can threaten SHORT. Its movement, damage and the original encounter remain unchanged.', async () => {
  const {c} = await loadEngine({id:'sweep', patches:[{target:'rules.json:fe',set:{foes:{reach:true}}}]});
  const p = (await loadEngine()).c;
  const spawn = pack => scaleCreature(pack.anchors.get('ogre'),12,'elite',pack);
  const old = spawn(p), next = spawn(c);
  assert.equal(old.attack.range,'ENGAGED');
  assert.equal(next.attack.range,'SHORT');
  assert.deepEqual({...next,attack:old.attack},old);
});

test('Fixed after-career probe respects the world levels and leaves the career ledger untouched', async () => {
  const { adventureTask } = await import('../adventure/tasks.mjs');
  const ctx = {c:(await loadEngine(spec)).c,seed:75};
  const base = {cls:'mage',level:4,max_contracts:1,fallback:'wait'};
  const ref = await adventureTask.run(base,ctx);
  const {follow_up,...same} = await adventureTask.run({...base,follow_up:{foes:[{anchor:'ogre',level:9},{anchor:'wolf',level:3}]}},ctx);
  assert.deepEqual(follow_up.foes,['ogre@9','wolf@3']);
  assert.ok(follow_up.strikes.pc.n + follow_up.strikes.foe.n > 0);
  assert.deepEqual(same,ref);
});
