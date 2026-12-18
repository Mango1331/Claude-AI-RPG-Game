import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { fight } from '../tactics/fight.mjs';
import { choose, develop, offers } from '../progression/develop.mjs';
import { combatInsight } from '../../../src/v4/passive_insight.js';
import { acceptPassive, engineEvidence } from '../../../src/v4/passive_growth.js';
import { applyEvent } from '../../../src/state.js';

const rules = {mastery:true,cadence:true,overflow:true};
const { c: frontier } = await loadEngine({id:'f1',patches:[{target:'rules.json:fe',set:{passives:rules}}]});
const active = (extra={}) => ({...frontier,rules:{...frontier.rules,fe:{passives:{...rules,priority:true,...extra}}}});
const mage = c => createAdventurer(c,{cls:'mage',level:17,kit:'single',prof:1},{seed:4});

// Encounters here isolate the priority order. Real fights below exercise the booking path.
function result(type='elite',gap=0,n=1) {
  const defeated = Array.from({length:n},(_,i)=>'f'+i);
  const damage = Object.fromEntries(defeated.map(k=>[k,20]));
  const pc = {current:{hp:30},fixed:{rank:'E',level:17,actions:{'mage.flame_lance':{prof:2}}}};
  const combatants = {pc};
  for (const id of defeated) combatants[id] = {id,side:'hostile',model:'creature',current:{hp:0},fixed:{type,level:17+gap}};
  return {id:'enc.2', combatants, defeated, career:{damage,personal:damage},
    pp:{used:{'mage.flame_lance':true,'mage.basic_attack':true},offense:{'mage.flame_lance':true},pairs:['mage.basic_attack+mage.flame_lance']}};
}

test('GPT-FE-04: old Frontier stops at used elite or giant, corrected priority skips every existing status', () => {
  const a=mage(frontier);
  for (const [type,gap,key] of [['elite',0,'elite'],['normal',6,'giant'],['normal',1,'pack']]) {
    const enc=result(type,gap,key==='pack'?3:1);
    assert.equal(combatInsight(a.s,active(),enc,{}).key,'insight:'+key);
    for(const status of ['accepted','declined','offered','pending']) {
      const evidence = {['insight:'+key]:{kind:'insight',status,facts:{fight:'enc.1'}}};
      assert.equal(combatInsight(a.s,frontier,enc,evidence),null);
      const next = combatInsight(a.s,active(),enc,evidence);
      assert.equal(next?.key,'insight:cadence',key+' '+status);
      evidence[next.key]=next;
      assert.equal(combatInsight(a.s,active(),enc,evidence),null,'same encounter');
      enc.id='enc.3';
      const last = combatInsight(a.s,active(),enc,evidence);
      assert.equal(last?.key,'insight:practice');
      assert.equal(combatInsight(a.s,active(),{...enc,id:'enc.4'},{...evidence,[last.key]:last}),null);
      enc.id='enc.2';
    }
  }
});

test('GPT-FE-04: simultaneous motives keep priority, one per encounter, never a repeated Rare', () => {
  const a=mage(active());
  a.pc.passives = {prior:{quality:'rare',effects:[]}};
  const evidence={};
  for (const key of ['legend','elite','pack','giant','cadence','practice']) {
    const enc={...result('boss',6,3),id:'enc.'+key};
    const ev=combatInsight(a.s,a.c,enc,evidence);
    assert.equal(ev?.key,'insight:'+key);
    evidence[ev.key]=ev;
    assert.equal(combatInsight(a.s,a.c,enc,evidence),null);
  }
  assert.equal(combatInsight(a.s,a.c,result('boss',6,3),evidence),null);
});

test('two actual elite victories: decline is final, second mixed technique earns a different offer after a reload', () => {
  const a=mage(active({styles:1}));
  function win() {
    let i=0;
    const r=fight(a,{foes:[{anchor:'goblin',type:'elite',level:a.pc.level}],band:'MEDIUM',opening:'foe'},
      {policy:v=>({kind:'attack',skill:i++?'mage.flame_lance':'mage.basic_attack',target:v.foes[0].id})});
    assert.equal(r.outcome,'win');
  }
  win();
  const first=develop(a,{passives:'decline'}).chosen[0];
  assert.equal(first.offer,'dec.passive.insight_elite');
  assert.equal(a.s.growth.evidence['insight:elite'].status,'declined');
  const checkpoint=a.journal.snapshot();
  win();
  const [second]=offers(a);
  assert.equal(second.decision,'dec.passive.insight_cadence');
  const copy=JSON.parse(JSON.stringify(a.s));
  for (const e of acceptPassive(copy,a.c,second.decision).events) applyEvent(copy,e);
  choose(a,'balanced');
  assert.deepEqual(copy.entities.pc.sheet.passives,a.pc.passives);
  a.journal.restore(checkpoint,'replay second win');
  win();
  assert.deepEqual(offers(a)[0],second);
  assert.equal(a.s.growth.evidence['insight:elite'].status,'declined');
});

test('eligibility knobs affect the earned discipline, stronger body and group thresholds, without a new roll', () => {
  const a=mage(active());
  const key = (enc,extra) => combatInsight(a.s,active(extra),enc,{})?.key;
  const e=result('normal');
  assert.equal(key(e,{cadenceLevel:15}),'insight:cadence');
  assert.equal(key(e,{cadenceLevel:18}),'insight:practice');
  e.pp.pairs=[];
  e.combatants.pc.fixed.actions['mage.flame_lance'].prof=1;
  a.pc.skills['mage.flame_lance'].pp=40;
  assert.equal(key(e,{earlyPct:50}),'insight:practice');
  assert.equal(key(e,{earlyPct:100}),undefined);
  e.pp.trial={start:94,low:55};
  assert.equal(key(e,{earlyPct:50}),undefined);
  const giant=result('normal',6);
  assert.equal(key(giant,{rareGap:6}),'insight:giant');
  assert.equal(key(giant,{rareGap:8}),'insight:cadence');
  giant.combatants.f0.model='character';
  assert.equal(key(giant,{rareGap:8}),'insight:giant');
  assert.equal(key(result('normal',1,3),{rareGap:8}),'insight:cadence');
  assert.equal(key(result('normal',2,3),{rareGap:8}),'insight:pack');
});

test('different actual techniques and worn gear distinguish styles, possessions alone never earn a passive', () => {
  const a=mage(active());
  const e=result('normal');
  const name = styles => combatInsight(a.s,active({styles}),e,{})?.base;
  e.pp.pairs=[];
  assert.equal(name(1),'Spell Rhythm');
  e.pp.marks={'mage.flame_lance':['reach']};
  assert.equal(name(1),'Clear Sight');
  e.pp.used['mage.arcane_ward']=true;
  e.pp.trial={start:100,low:76,taken:{magical:20}};
  assert.equal(name(1),'Watch the Spark');
  delete e.pp.used['mage.arcane_ward'];
  a.pc.equipment.weapon={profile:{effects:[{scope:'combat',effects:[{kind:'refund',value:2}]}]}};
  assert.equal(name(1),'Spell Rhythm');
  assert.equal(name(2),'Bright Point');
  delete a.pc.equipment.weapon;
  assert.equal(name(2),'Spell Rhythm');
  e.pp.offense={};
  assert.equal(name(2),undefined);
});

function offer(a,key,effect) {
  const source=engineEvidence(a.s,a.c,{key,quality:'rare',scope:'combat',effects:[effect]});
  assert.deepEqual(source.errors,[]);
  a.journal.book(source.events,{module:'test',cause:'fixture'});
  return offers(a).find(d=>d.kind==='passive');
}
const stat = stat => ({kind:'stat_bonus',stat,value:3});

test('profile-specific consent can reserve a slot and choose a different equal-quality exchange with all four occupied', () => {
  const a=createAdventurer(active({styles:1}),{cls:'warrior',level:5,kit:'single'},{seed:4});
  for (const s of ['DEF','ATK','MDEF']) {
    offer(a,'pre'+s.toLowerCase(),stat(s));
    assert.equal(choose(a,'balanced')[0].answer,'accept');
  }
  offer(a,'fourth',{kind:'crit_pp',value:8});
  const checkpoint=a.journal.snapshot();
  assert.equal(choose(a,'defensive')[0].answer,'decline');
  a.journal.restore(checkpoint,'accept fourth');
  choose(a,'balanced');
  const held=Object.values(a.pc.passives);
  assert.equal(held.length,4);
  const next=offer(a,'next',{kind:'siphon',value:5});
  const before=a.journal.snapshot();
  assert.ok(acceptPassive(a.s,a.c,next.decision).refuse);
  assert.equal(choose(a,'offensive')[0].answer,'decline');
  a.journal.restore(before,'defensive exchange');
  const pick=choose(a,'defensive')[0];
  assert.equal(pick.status,'resolved');
  assert.equal(pick.replace,held[1].id);
  assert.equal(a.pc.passive_history[0].id,pick.replace);
  assert.equal(Object.keys(a.pc.passives).length,4);
});

test('an optional equipment effect cannot suppress an offer, but a player can decline current overlap', () => {
  const a=mage(active({styles:2}));
  for (const k of ['first','second']) {
    offer(a,k,{kind:'crit_pp',value:8});
    choose(a,'balanced');
  }
  a.pc.equipment.weapon={profile:{effects:[{name:'Point',scope:'combat',effects:[{kind:'crit_pp',value:6}]}]}};
  const proposed=offer(a,'third',{kind:'crit_pp',value:6});
  assert.ok(proposed);
  assert.equal(choose(a,'balanced')[0].answer,'decline');
});

test('GPT-FE-04: level 17 E attack after a used elite and after a consumed multi-target pair', () => {
  const withRankE = { ...active(), skills:new Map(frontier.skills) };
  withRankE.skills.set('mage.flame_lance',{...frontier.skills.get('mage.flame_lance'),rank:'E'});
  const a=mage(withRankE);
  const elite=result();
  elite.pp.pairs=[];
  const old={'insight:elite':{status:'declined'}};
  assert.equal(combatInsight(a.s,withRankE,elite,old)?.key,'insight:cadence');
  assert.equal(combatInsight(a.s,withRankE,result('normal',0,2),old)?.key,'insight:pair');
  old['insight:pair']={status:'pending'};
  assert.equal(combatInsight(a.s,withRankE,result('normal',0,2),old)?.key,'insight:cadence');
});
