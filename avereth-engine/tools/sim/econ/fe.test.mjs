// The apprentice purse is synthetic in these narrow offer tests. Careers use normal engine income.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { placeAt } from '../travel/journey.mjs';
import { characterCombatant } from '../../../src/combat.js';
import { combatPassive } from '../../../src/passives.js';
import { feCrit } from '../../../src/fe_combat.js';
import { contractReward } from '../../../src/v4/quests/core.js';
import { coinMove } from '../../../src/v4/cash.js';
import { STRATEGIES } from './sim/strategies.mjs';
import { econModel } from './model.mjs';
import { town } from './career.mjs';
import { enterMarket, gearOnOffer, hudTrade, shelfPrice, equipObject } from './shop.mjs';

const { c: ref } = await loadEngine();
const economy = { market: true, tuition: true, reward: true, potion: 2 };
const { c } = await loadEngine({id:'economy-test',patches:[{target:'rules.json:fe',set:{combat:{},economy}}]});
const player = (level, pack = c, cls = 'rogue') => {
  const a = createAdventurer(pack, { cls, level }, { seed: 387, profile: 'natürlich' });
  placeAt(a, 'loc.glassmere');
  a.journal.book([coinMove(a.s, {id:'pc',delta:2000,why:'fixture',base:a.pc.gold})], {module:'test',cause:'fixture'});
  return a;
};
const lines = a => {
  const { merchants } = enterMarket(a);
  return gearOnOffer(a, [merchants.smith, merchants.arcane, merchants.armor]);
};
test('F/E city catalogue: predictable stock by location, admission by rank, pieces stay sold', () => {
  assert(!lines(player(15,ref)).some(x => x.profile.rank === 'E'));
  const early = lines(player(1));
  assert(early.some(x => x.profile.base === 'light_armor'));
  assert(early.some(x => x.profile.base === 'shield'));
  assert(!early.some(x => x.profile.rank === 'E'));
  const a = player(15);
  const items = lines(a), gear = items.find(x => x.profile.rank === 'E' && x.profile.effects?.some(e => e.id === 'fe_needle'));
  assert(gear);
  assert.deepEqual(lines(a),items);
  const buy = () => hudTrade(a, gear.party, gear.offer, [{id:gear.line,units:1}], 'gear');
  const g = a.pc.gold, sale = buy();
  assert(sale.ok);
  assert.equal(g - a.pc.gold,gear.price);
  assert.deepEqual(a.s.objects[sale.created[0]].profile,gear.profile);
  assert(!buy().ok);
  assert.equal(g - a.pc.gold,gear.price);
});
test('F/E cost and work: shelf unit price, two distinct capture routes, ordinary hunt unaltered', () => {
  function price(pack) { const a=player(1,pack); return shelfPrice(a,enterMarket(a).merchants.herbs,'hp'); }
  assert.equal(price(c), 2*price(ref));
  const terms = ring => ({level:12,scope:0.7,parts:[{block:'BRING',animal:{},site:{ring}}]});
  const old = contractReward(ref,terms(0)), local = contractReward(c,terms(0)), road = contractReward(c,terms(2));
  assert.equal(old.pay_gold,525);
  assert(local.pay_gold < road.pay_gold && road.pay_gold < old.pay_gold && local.xp < old.xp);
  const normal = {level:5,parts:[{block:'DEFEAT',qty:1}]};
  assert.deepEqual(contractReward(c,normal),contractReward(ref,normal));
});
test('F/E tuition: paid Skill Stone grants the real Skill and costs the stone, next visits keep it unique', async () => {
  const a = player(15), model = await econModel();
  const run = { purchases:[],sales:[],worn_later:[],targets:[],refused:[],unmet:{},assumptions:new Set() };
  const study = () => town(a,model,{...STRATEGIES.beobachtet,comfort:0,investment:'study'},run);
  const skills = Object.keys(a.pc.skills).length, gold=a.pc.gold;
  study();
  const buy = run.purchases.find(x => x.kind==='study');
  assert(buy,JSON.stringify(run));
  assert.equal(a.pc.gold,gold-buy.price);
  assert.equal(Object.keys(a.pc.skills).length,skills+1);
  assert(a.pc.skills[buy.learned]);
  assert(!Object.values(a.s.objects).some(o=>o.profile?.source==='stone'&&o.holder?.entity==='pc'));
  study();
  assert.equal(run.purchases.filter(x => x.kind==='study').length,1);
});
test('F/E manual: purchase alone grants no skill. A real study session consumes time and awards LP', async () => {
  const a = player(5,c,'mage'), model = await econModel();
  const run = { purchases:[],sales:[],worn_later:[],targets:[],refused:[],unmet:{},assumptions:new Set() };
  const study = () => town(a,model,{...STRATEGIES.beobachtet,comfort:0,investment:'manual'},run);
  const skills = Object.keys(a.pc.skills).length, gold=a.pc.gold;
  study();
  assert.equal(gold-a.pc.gold,120);
  assert.equal(Object.keys(a.pc.skills).length,skills);
  const minute=a.minute;
  study();
  assert.equal(run.refused.length,0,JSON.stringify(run.refused));
  assert(a.minute-minute>=120);
  assert(Object.values(a.s.growth.goals).some(g => g.lp>0));
  assert.equal(gold-a.pc.gold,120);
});
test('F/E R2: Quarry Bell can carry its own crit chance, with identical price and a retained R1 control',async()=>{
  const { c: r2 } = await loadEngine({id:'economy-maul',patches:[
    {target:'rules.json:fe',set:{combat:{},economy:{...economy,maul:true}}}
  ]});
  for (const [level, rank, price] of [[5,'F',400],[18,'E',930]]) {
    const hammer = a => lines(a).filter(x=>x.profile.rank === rank && x.profile.effects?.some(y=>y.id === 'fe_hammer'));
    const control = hammer(player(level,c,'warrior'));
    assert.equal(control[0].profile.family,'melee');
    const a=player(level,r2,'warrior'), offers=hammer(a);
    assert.equal(offers.length,1);
    const [item]=offers;
    assert.equal(item.price,price);
    assert.equal(control[0].price,price);
    assert.equal(item.profile.family,'heavy_melee');
    const purchase=hudTrade(a,item.party,item.offer,[{id:item.line,units:1}],'gear');
    assert(purchase.ok);
    assert(equipObject(a,'weapon',purchase.created[0]).ok);
    const who=characterCombatant(a.s,'pc',r2,'ally');
    assert.equal(who.fixed.weapon_family,'heavy_melee');
    const edge=combatPassive(r2,who,()=>false);
    const crit=feCrit(r2,who,{edge, skill:r2.skills.get('warrior.basic_attack')});
    assert(crit.sources.includes('heavy_melee'));
    assert(crit.chance>=0.04);
    assert.equal(crit.mult,2.2);
  }
});

test('F/E R3: master stock requires a real master, E access and money. Scholars also buy a technique',async()=>{
  const { c: r3 } = await loadEngine({id:'economy-master',patches:[
    {target:'rules.json:fe',set:{combat:{},economy:{...economy,maul:true,masterpiece:true}}}
  ]});
  const model=await econModel(), master={master:true};
  const pieces=(a,market) => {
    const {merchants:m}=enterMarket(a,market);
    return gearOnOffer(a,[m.smith,m.arcane,m.armor]).filter(o=>o.profile.quality==='exceptional' &&
      o.profile.effects?.some(e=>e.id.startsWith('fe_')));
  };
  assert.equal(pieces(player(12,r3),master).length,0);
  assert.equal(pieces(player(23,r3),{}).length,0);
  assert.equal(pieces(player(23,c),master).length,0);
  const poor=createAdventurer(r3,{cls:'warrior',level:23},{seed:387,profile:'natürlich'});
  placeAt(poor,'loc.glassmere');
  const offers=pieces(poor,master), money=poor.pc.gold;
  assert.deepEqual(offers.map(x=>x.price).sort((a,b)=>a-b),[885,1480,1480,1480]);
  const [expensive]=offers;
  assert(!hudTrade(poor,expensive.party,expensive.offer,[{id:expensive.line,units:1}],'gear').ok);
  assert.equal(poor.pc.gold,money);
  assert.deepEqual(pieces(poor,master),offers);
  for(const investment of ['patron','scholar']) {
    const a=player(23,r3,'warrior'), run={purchases:[],sales:[],worn_later:[],targets:[],refused:[],unmet:{},assumptions:new Set()};
    const strategy={...STRATEGIES.sofortkaeufer,investment,potion_stock:0,sell:0,comfort:0};
    const shop=()=>town(a,model,strategy,run,master);
    const initial=a.pc.gold;
    shop();
    if(investment==='scholar'){
      assert(a.pc.skills[run.purchases[0].learned]);
      assert.equal(a.pc.gold,initial-800);
      a.journal.book([coinMove(a.s,{id:'pc',delta:800,why:'fixture',base:a.pc.gold})],{module:'test',cause:'fixture'});
      shop();
    }
    const buy=run.purchases.at(-1);
    assert.equal(buy.how,'masterpiece');
    assert.equal(buy.quality,'exceptional');
    assert(buy.equipped && buy.effects.includes('fe_hammer'));
    assert.equal(initial-a.pc.gold,buy.price);
    assert.equal(pieces(a,master).length,3);
    assert.deepEqual(run.refused,[]);
  }
});
