import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { fight } from '../tactics/fight.mjs';
import { develop } from '../progression/develop.mjs';
import { engineEvidence } from '../../../src/v4/passive_growth.js';
import { adventureTask } from '../adventure/tasks.mjs';
import { careerMetrics } from '../adventure/telemetry.mjs';

const {c} = await loadEngine({id:'measurement',patches:[{target:'rules.json:fe',set:{combat:{},passives:{}}}]});
const fixture = () => {
  const a = createAdventurer(c,{cls:'rogue',level:7,kit:'single'},{seed:28});
  a.loadouts = new WeakMap();
  const start = { level:7, gold:a.pc.gold, minute:a.minute };
  const measure = () => careerMetrics(a,{contracts:[],developments:[],effort:{},idle_minutes:0,minutes:a.minute-start.minute},start);
  return {a,measure};
};

test('a failed optional crit during guaranteed ambush does not trigger a critical passive', () => {
  const {a,measure} = fixture();
  const {events,errors} = engineEvidence(a.s,c,{key:'test',quality:'rare',scope:'combat',effects:[{kind:'crit_pp',value:6}]});
  assert.equal(errors?.length || 0,0,JSON.stringify(errors));
  a.journal.book(events,{module:'test',cause:'fixture'});
  develop(a,{passives:'accept'});
  const x = fight(a,{foes:[{anchor:'rat',level:1}],opening:'ambush',band:'ENGAGED'},{keepRecords:true});
  const hit = x.records.find(r=>r.actor==='pc' && r.strikes)?.strikes[0];
  assert.ok(hit?.crit?.kind==='ambush' && hit.crit_roll>Math.round(hit.crit.chance*100),JSON.stringify(hit));
  const p = measure().passives[0];
  assert.equal(p.uses,0);
  assert.equal(p.possible,1);
  assert.equal(p.causal,0);
});

test('actual level events separate a mid-journey crossing from the end of the contract, including D', async () => {
  for (const level of [14,29]) {
    const row = await adventureTask.run({cls:'mage',level,max_contracts:3,idle_days:0,stop_level:level+1},{c,seed:27});
    const p = row.fe.checkpoints.find(q => q.level === level + 1);
    assert.ok(p.inputs > 0 && p.inputs < row.inputs);
    assert.equal(p.minute,p.active_minutes+p.idle_minutes);
    assert.ok(p.minute < row.minutes && p.gold < row.gold);
    assert.ok(row.level > p.level);
    assert.equal(row.fe.checkpoints.at(-1).inputs,row.inputs);
    assert.equal(row.fe.checkpoints.at(-1).active_minutes,row.fe.active_minutes);
  }
});

test('same earned state reaches each fixed trial and a rest cannot reset the original career', async () => {
  const x = {cls:'mage',level:14,max_contracts:3,idle_days:0};
  const trial = {foes:[{anchor:'bear',level:15,type:'elite'}],preload:{foes:[{anchor:'wolf',level:7}]}};
  const control = await adventureTask.run(x,{c,seed:28});
  const {trials,...row} = await adventureTask.run({...x,trials:[{id:'one',...trial},{id:'two',...trial,rest_hours:0}]},{c,seed:28});
  assert.deepEqual(row,control);
  const [a,b] = trials;
  assert.equal(a.preload.outcome,'win');
  assert.deepEqual(a.loaded,b.loaded);
  assert.deepEqual(b.loaded,b.rested);
  assert.deepEqual(a.loaded.before,a.preload.after);
  assert.ok(a.rested.rest_minutes > 0 && a.rested.rest_minutes <= 480);
  assert.ok(a.rested.hp_before > a.loaded.hp_before);
});

test('equipped gear keeps the base item, removing just its conditional effect respects the shared cap', () => {
  for (const cap of [false,true]) {
    const {a,measure} = fixture();
    if (cap) {
      // Synthetic cap probe only. No acquisition probability is inferred from this sheet.
      a.pc.passives = {limit:{name:'Full',scope:'always',effects:[{kind:'stat_bonus',stat:'ATK',value:10}]}};
    }
    const effect = c.equipment.definitions.get('ambush_v1');
    const item = {...c.items.get(a.pc.equipment.weapon),object:'fixture',profile:{rank:'F',effects:[effect]}};
    a.journal.book([{t:'item.equipped',d:{id:'pc',slot:'weapon',item}}],{module:'test',cause:'fixture'});
    const before = a.journal.snapshot();
    assert.equal(measure().gear[0].fights,0);
    fight(a,{foes:[{anchor:'rat',level:1}],opening:'ambush',band:'ENGAGED'});
    const [row] = measure().gear;
    assert.equal(row.fights,1);
    assert.equal(row.possible,1);
    assert.equal(row.uses,cap ? 0 : 1);
    assert.equal(row.causal,cap ? 0 : 1);
    const weapon = measure().gear_base.find(x => x.slot === 'weapon');
    assert.equal(weapon.changed.ATK,1);
    a.journal.restore(before);
    assert.equal(measure().gear[0].possible,0);
  }
});

test('late E fork keeps the original path untouched and skips missing E checkpoints',async()=>{
  for (const level of [24,14]) {
    const input={cls:'mage',level,max_contracts:3,idle_days:0,stop_level:level===14?14:32};
    const control=await adventureTask.run(input,{c,seed:27});
    const {trials,trial_start,...r}=await adventureTask.run({...input,trials_from:24,
      trials:[{id:'one',foes:[{anchor:'spirit',level:24,count:2}]}]},{c,seed:27});
    assert.deepEqual(r,control);
    if(level===24){
      assert.equal(trial_start.level,24);
      assert.equal(trials[0].loaded.pc_level,24);
      assert.equal(trials[0].rested.pc_level,24);
    }else{
      assert.equal(trial_start,null);
      assert.equal(trials[0].skipped,'no E checkpoint');
    }
  }
});
