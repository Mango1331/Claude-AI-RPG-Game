import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { fight } from '../tactics/fight.mjs';
import { offers } from '../progression/develop.mjs';
import { acceptPassive } from '../../../src/v4/passive_growth.js';
import { run } from '../core/runner.mjs';
import { common } from './series.mjs';
import { thread } from './critical.mjs';

const config = {
  task:'./f2/critical.mjs#criticalTask',variants:[common],throw:true,
  defaults:{cls:'rogue',level:17,kit:['rogue.twin_fang','rogue.evasive_step'],band:'ENGAGED',opening:'ambush',foe:'ogre',trace:'none'},
  grid:{passive:[false,true],weaponFx:[false,true]},pair_ignore:['passive','weaponFx'],
};

test('the synthetic source matches an earned and accepted Rare after a real precision victory', async () => {
  const {c}=await loadEngine(common);
  const a=createAdventurer(c,{cls:'rogue',level:17,kit:'single'},{seed:2});
  const result=fight(a,{foes:[{anchor:'wolf',level:23}],opening:'ambush',band:'ENGAGED'},
    {policy:v=>({kind:'attack',skill:'rogue.piercing_thrust',target:v.foes[0].id})});
  assert.equal(result.outcome,'win');
  const offer=offers(a).find(o=>o.key==='passive:insight:giant');
  assert.equal(offer.name,'Cut the Thread');
  a.journal.book(acceptPassive(a.s,c,offer.decision).events,{module:'critical',cause:'earned'});
  const [earned]=Object.values(a.pc.passives);
  assert.equal(earned.quality,thread.quality);
  assert.equal(earned.scope,thread.scope);
  assert.equal(earned.condition,null);
  assert.deepEqual(earned.effects,thread.effects);
});

test('same Twin Fang rolls and blade, real acceptance/decline and independent weapon pattern', async () => {
  const {rows}=await run(config);
  assert.equal(rows.length,4);
  const [plain,weapon,passive,both]=rows;
  for (const row of rows) {
    const {critical:k,spec:s}=row;
    assert.equal(row.seed,plain.seed);
    assert.equal(k.weapon_atk,plain.critical.weapon_atk);
    assert.equal(k.weapon_base,'dagger');
    assert.equal(k.weapon_pattern,s.weaponFx?'fe_needle':null);
    assert.equal(k.passive_status,s.passive?'accepted':'declined');
    assert.deepEqual(row.fe.passives.map(p=>p.name),s.passive?['Cut the Thread']:[]);
    assert.deepEqual(row.fe.gear.map(p=>p.id),s.weaponFx?['fe_needle']:[]);
    assert.equal(k.first_attack,'rogue.twin_fang');
    assert.ok(k.multi_actions>0);
    assert.equal(k.rolls,row.strikes.pc.n);
    assert.deepEqual(k.hits.slice(0,2).map(h=>h.roll),plain.critical.hits.slice(0,2).map(h=>h.roll));
    assert.equal(k.ambush+k.ambush_double,2);
    assert.equal(k.regular+k.ambush+k.ambush_double,row.strikes.pc.crit);
  }
  assert.deepEqual(rows.map(r=>r.critical.hits[0].chance),[0.21,0.27,0.29,0.35]);
  // Fixed witness: a 23 in round two changes damage only if a source is active.
  assert.deepEqual([plain,weapon,passive,both].map(r=>r.critical.hits[4].mult),[1,1.5,1.75,1.75]);
  assert.ok(both.fe.passives[0].causal>0);
});

test('F hammer and hostile ambush: opening and full-round initiative stay separate', async () => {
  const {rows:[r]}=await run({...config,grid:{},cases:[{
    cls:'warrior',level:8,kit:'single',opening:'foe_ambush',passive:true,weaponFx:true,
  }]});
  assert.equal(r.rank,'F');
  assert.equal(r.critical.weapon_base,'maul');
  assert.equal(r.fe.gear[0].id,'fe_hammer');
  assert.ok(r.critical.pc_init>r.critical.foe_init[0]);
  assert.equal(r.critical.initiative_order[0],'pc');
  assert.equal(r.first_actor,'foe');
  assert.equal(r.strikes.foe.crit_ambush,1);
  assert.equal(r.critical.ambush+r.critical.ambush_double,0);
});
