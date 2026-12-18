import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { fight } from '../tactics/fight.mjs';
import { choose, develop, offers } from '../progression/develop.mjs';
import { combatPassive, passiveSnapshot, passiveGain, passiveDefErrors } from '../../../src/passives.js';
import { acceptPassive, engineEvidence, trialEvidence } from '../../../src/v4/passive_growth.js';
import { applyEvent } from '../../../src/state.js';

const { c } = await loadEngine({ id: 'insights', patches: [{ target:'rules.json:fe', set:{ passives:{} } }] });
const player = (cls='mage', prof=1) => createAdventurer(c, { cls, level:5, kit:'single', prof }, { seed:4 });
function won(adv, level) {
  const r = fight(adv,{ foes:[{ anchor:'wolf', level }], band:'MEDIUM', opening:'foe' });
  assert.equal(r.outcome, 'win');
}

test('F/E earned offer alone changes nothing, decline sticks, reload reproduces the decision and its exact effect', () => {
  const a = player();
  won(a, 8);
  assert.deepEqual(develop(a, 'balanced').chosen, [], 'an untouched victory against a +3 wolf alone is not Rare');
  won(a, 10);
  const old = a.journal.snapshot();
  const offer = offers(a).find(o => o.kind === 'passive');
  assert.equal(offer.quality, 'rare');
  assert.equal(Object.keys(a.pc.passives || {}).length, 0);
  assert.equal(choose(a, {passives:'decline'})[0].status, 'resolved');
  assert.equal(a.s.growth.evidence['insight:giant'].status, 'declined');
  assert.deepEqual(offers(a), []);
  a.journal.restore(old, 'repeat decision');
  assert.deepEqual(offers(a).find(o => o.kind === 'passive'), offer);
  const pending = JSON.parse(JSON.stringify(a.s));
  assert.equal(choose(a,'balanced')[0].status,'resolved');
  const booking = acceptPassive(pending,c,offer.decision);
  for (const e of booking.events) applyEvent(pending,e);
  assert.deepEqual(pending.entities.pc.sheet.passives, a.pc.passives);
  assert.equal(passiveSnapshot(a.pc,c).combat[0].effects[0].kind, 'crit_pp');
  a.journal.restore(old,'rewind');
  assert.equal(Object.keys(a.pc.passives || {}).length, 0);
});

test('F/E expertise needs an actual trained attack and a personal result. No award from a death, surrender or ally kill', () => {
  const a = player('rogue',2);
  won(a,5);
  const [picked] = develop(a,'balanced').chosen;
  assert.equal(picked.name,'Steady Point');
  won(a,5);
  assert.equal(develop(a,'balanced').chosen.filter(d=>d.kind==='passive').length,0);
  const enc = { id:'ins_test', defeated:['foe'], career:{damage:{foe:40}, personal:{foe:19}},
    pp:{used:{'rogue.piercing_thrust':true},offense:{'rogue.piercing_thrust':true}},
    combatants:{pc:{current:{hp:30},fixed:{rank:'E',level:15}},
      foe:{id:'foe', side:'hostile',fixed:{type:'boss',level:18},current:{hp:0}}} };
  assert.deepEqual(trialEvidence(a.s,c,enc), []);
  enc.career.personal.foe=20;
  enc.combatants.foe.current.surrendered=true;
  assert.deepEqual(trialEvidence(a.s,c,enc), []);
  enc.combatants.foe.current.surrendered=false;
  enc.combatants.pc.current.defeated=true;
  assert.deepEqual(trialEvidence(a.s,c,enc), []);
  enc.combatants.pc.current.defeated=false;
  assert.equal(trialEvidence(a.s,c,enc)[0].d.evidence.quality, 'rare');
  const b = player();
  won(b,10);
  develop(b,'balanced');
  const legend = trialEvidence(b.s,c,enc)[0].d.evidence;
  assert.equal(legend.quality, 'legendary');
  assert.equal(legend.effects.length,3);
  assert.equal(legend.condition.pct,50);
});

test('F/E four slots stay player-owned. Only an explicit atomic exchange of one held passive can admit Rare', () => {
  const a = player('warrior',2);
  won(a,5);
  develop(a,'balanced');
  for (const [i,stat] of ['DEF','MDEF','ATK'].entries()) {
    a.journal.book(engineEvidence(a.s,c,{ key:'test'+i, quality:'rare', effects:[{kind:'stat_bonus', stat, value:2}] }).events,{module:'test',cause:'fixture'});
    develop(a,'balanced');
  }
  assert.equal(Object.keys(a.pc.passives).length,4);
  const incoming = engineEvidence(a.s,c,{key:'next',quality:'rare',scope:'combat',effects:[{kind:'refund',value:3}]});
  a.journal.book(incoming.events,{module:'test',cause:'fixture'});
  const o = offers(a).find(o=>o.kind==='passive');
  assert.ok(acceptPassive(a.s,c,o.decision).refuse);
  const [choice] = choose(a,'balanced');
  assert.equal(choice.status,'resolved');
  assert.equal(a.pc.passive_history[0].quality,'ordinary');
  assert.equal(a.pc.passive_history[0].id,choice.replace);
  assert.equal(Object.keys(a.pc.passives).length,4);
});

test('F/E active budget shared by class, personal and worn effects, inactive bonus and unowned gear give none', () => {
  const effect = (value) => ({ scope:'combat', effects:[{kind:'crit_pp',value}] });
  const sheet = { evolution:{trait:effect(5)}, passives:{one:{...effect(10),condition:{kind:'hp_at_most_pct',pct:50}}},
    equipment:{weapon:{profile:{effects:[effect(6)]}}} };
  function total(hp) {
    return combatPassive(c,{fixed:{max_hp:100, passive:passiveSnapshot(sheet,c)},current:{hp}},()=>false).crit_pp;
  }
  assert.equal(total(100),11);
  assert.equal(total(50),20);
  assert.deepEqual(passiveGain(sheet,c,{...effect(8),id:'two'}),[5]);
  delete sheet.equipment.weapon;
  assert.equal(total(50),15);
  const probe = { ...effect(7),id:'dyn.passive_probe',name:'Probe',description:'Effect',quality:'ordinary',origin:{kind:'test'},rank:'F' };
  assert.ok(passiveDefErrors(probe,c).some(s=>s.includes('1-6')));
});
