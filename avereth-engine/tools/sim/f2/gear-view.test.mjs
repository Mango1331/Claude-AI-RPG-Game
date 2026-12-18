import test from 'node:test';
import assert from 'node:assert/strict';
import {common} from './series.mjs';
import {loadEngine} from '../core/engine.mjs';
import {createAdventurer} from '../core/adventurer.mjs';
import {gearOfferProfile, gearOfferName, equipmentComparison} from '../../../src/v4/items.js';
import {mintGear} from '../../../src/gear.js';
import {gearComparison, fittedSheet} from '../../../src/gear_view.js';
import {passiveSnapshot, combatPassive} from '../../../src/passives.js';
import {previewOnCopy} from '../../../src/v4/commands.js';

const {c}=await loadEngine(common);
const designs=[
  ['fe_needle','dagger','crit_pp',6,15,20,' pp'],
  ['fe_hammer','maul','crit_power',20,40,50,''],
  ['fe_thorn','robes','siphon',4,8,10,'%'],
  ['fe_echo','wand','refund',2,5,6,' MP/STA'],
];

for (const [pattern,base,kind,full,partial,cap,unit] of designs) {
  test('F2 gear: '+pattern+' comparison equals combat, including partial and exhausted headroom',()=>{
    for (const [rank,level] of [['F',7],['E',17]]) for(const carried of [0,partial,cap]) {
      const a=createAdventurer(c,{cls:'rogue',level},{seed:2});
      const plain=gearOfferProfile(c,{base,rank,quality:base==='dagger'&&rank==='F'?'fine':'superior'});
      const profile=mintGear(c,a.s,plain,{kind:'stock',key:pattern,base,label:'Fixture',pattern});
      // Isolated active sources leave either full, partial or no room for an additional gear bonus.
      const inputs=carried===cap ? [cap/2,cap/2] : carried ? [partial] : [];
      a.pc.passives=Object.fromEntries(inputs.map((value,i)=>['source'+i,{
        id:'source'+i,name:'Fixture '+i,scope:'combat',quality:carried===cap?'rare':'legendary',effects:[{kind,value}]
      }]));
      const object={id:'obj.f2_critical',holder:{entity:'pc'},name:gearOfferName(profile),kind:'item',profile,qty:1,use:'equipment'};
      a.journal.book([{t:'object.created',d:{object}}],{module:'test',cause:'fixture'});
      const before=structuredClone(a.s);
      const swap=previewOnCopy(structuredClone(a.s),c,{type:'equip',object:object.id});
      assert.equal(swap.status,'resolved');
      const actual=sheet=>combatPassive(c,{fixed:{passive:passiveSnapshot(sheet,c)}},()=>false)[kind]||0;
      const total=actual(fittedSheet(a.pc,profile)), gain=total-actual(a.pc);
      assert.equal(total,Math.min(cap,carried+full));
      const format=n=>kind==='crit_power'?(n/100).toFixed(2):String(n);
      const expected='Effective +'+format(gain)+unit+' · combined bonus '+format(carried)+' → '+format(total)+unit+
        (gain<full?' · capped at '+format(cap)+unit:'');
      for(const line of [swap.line,equipmentComparison(a.s,c,profile),gearComparison(a.s,c,profile).join(' · ')]) {
        assert.doesNotMatch(line,/NaN|undefined|Infinity/);
        assert(line.includes(expected),line+' ≠ '+expected);
      }
      assert.deepEqual(a.s,before);
    }
  });
}
