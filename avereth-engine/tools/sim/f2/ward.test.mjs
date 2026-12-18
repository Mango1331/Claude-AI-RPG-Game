import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tactical} from '../tactics/policies.mjs';

test('An attack in reach breaks a cycle of standalone defences, even with two ranks of ward',()=>{
  const risk={fleeAt:0.15,potionAt:0.3};
  const defend=id=>({id,defensive:true,guard:{barrier:36},cost:{amount:10,resource:'mp'},slot:'major'});
  const view={me:{hp:300,maxHp:300,mp:500},round:3,rejected:[],areaMin:0,canFlee:true,
    potions:{hp:0},potionIds:{},skills:[{id:'mage.flame_lance',attack:true,range:'MEDIUM'},defend('ward'),defend('ward_ii')],
    foes:[{id:'target',hp:160,band:'MEDIUM',meanHit:32,maxHit:32,dealt:32,struckLastRound:true}]};
  const api={preview:()=>[{skill:'mage.flame_lance',min:36,max:40,strikes:1}],legal:act=>({ok:!act.phase})};
  const choose=tactical({risk});
  assert.deepEqual(Array.from({length:4},()=>choose(view,api).skill),['ward','mage.flame_lance','ward','mage.flame_lance']);
  const both=tactical({risk});
  for (let i=0;i<3;i++) assert.equal(both(view,{...api,legal:()=>({ok:true})}).phase.length,2);
});
