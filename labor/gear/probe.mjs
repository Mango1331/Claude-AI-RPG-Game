// Nur lesender Zugriff auf .302. Keine Mechanik an den Spielzustand anschließen.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {loadContentPack} from '../../avereth-engine/src/content.js';
import {gearBases,gearOfferProfile,rankRefusal} from '../../avereth-engine/src/v4/items.js';
import {effectErrors,qualityBudget,passiveTotals,passiveSnapshot,combatPassive,skillCostAmount} from '../../avereth-engine/src/passives.js';
import {rig} from '../../avereth-engine/src/ui/stage/rig.js';
process.chdir(import.meta.dirname);
const c=await loadContentPack(n=>JSON.parse(fs.readFileSync('../../avereth-engine/content/'+n)));
const read=f=>fs.readFileSync(f+'.psv','utf8').trim().split('\n').map(r=>r.split('|'));
const tiers=c.gear.instances.quality.map(q=>q.tier);
const bases=gearBases(c);
assert.equal(new Set(bases.map(b=>b.id)).size,59);
const profiles={};
for(const base of bases) for(const rank of c.rules.ranks.order) for(const [i,quality] of tiers.entries()){
 const p=gearOfferProfile(c,{base:base.id,quality,rank});
 assert.equal(p?.base,base.kind);assert.equal(p.rank,rank);assert.equal(p.quality,quality);
 profiles[[base.id,rank,i]]=p;
}
const unique=rows=>{assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);return rows};
const effects=unique(read('effekte').map(([id,name,theme,text,limit,code])=>{
 const entry={id,name,theme,text,limit};
 if(!code){assert(!id.startsWith('A'));return entry}
 const [key,n,when]=code.split(' '),value=Number(n),cost=['Arcane','Precision','Mobility'].includes(when);
 const effect=cost?{kind:'cost_reduction',resource:key,pct:value,tag:when}:
 ['physical','magical'].includes(key)?{kind:'resist',damage_type:key,pct:value}:
 ['mp','hp','sta'].includes(key)?{kind:'max_bonus',resource:key,value}:
 {kind:key==='PER'?'core_stat_bonus':'stat_bonus',stat:key,value};
 const def={scope:when&&!cost?'combat':'always',effects:[effect],condition:!when||cost?null:
 when==='nah'?{kind:'foe_engaged'}:{kind:'hp_at_most_pct',pct:+when}};
 assert.deepEqual(effectErrors(def,c,qualityBudget(c,'ordinary')),[],id);
 return {...entry,def}
}));
const items=unique(read('stuecke').map(([id,name,typeRank,q,kind,e,origin,place,source,art,note])=>{
 const rank=typeRank, profile=profiles[[kind,rank,q]];
 const slot=profile?.slot??(kind==='mantel'?'clothing':'jewel');
 if(!profile)assert(['mantel','horn','clasp','brooch','ring','amulet'].includes(kind),kind);
 assert(e==='0'||effects.some(x=>x.id===e),id);
 assert(!e.startsWith('A')||origin==='Einzelstück');
 return {id,name,rank,q:+q,kind,e,origin,place,source,art,note,slot,profile:'FE'.includes(rank)?profile:null}
}));
const sword=c.rules.ranks.order.map(r=>tiers.map((_,i)=>profiles[['sword',r,i]].atk));
assert.deepEqual(sword.slice(0,3),[[6,10,14,18,22],[8,14,20,25,31],[10,15,21,25,29]]);
assert(rankRefusal(c,14,profiles['sword,E,0']));assert(!rankRefusal(c,15,profiles['sword,E,0']));
const get=id=>effects.find(e=>e.id===id).def;
const errors=d=>effectErrors(d,c,qualityBudget(c,'ordinary'));
for(const d of [{...get('A01'),scope:'always'},{...get('A06'),scope:'combat'},{...get('A04'),effects:[{kind:'max_bonus',resource:'hp',value:11}]},{...get('A03'),effects:[{kind:'resist',damage_type:'ice',pct:4}]}])assert(errors(d).length);
// Synthetische Quellen nur für die Rechenprobe, keine getragenen Gegenstände.
const sheet={passives:{eins:get('A02'),zwei:get('A06'),drei:get('A01')}};
const current=(hp,close)=>combatPassive(c,{current:{hp},fixed:{max_hp:100,passive:passiveSnapshot(sheet,c)}},()=>close);
assert.equal(current(40,false).stat.MATK,2);assert.equal(current(41,true).stat.MATK,0);
assert.equal(current(40,false).stat.DEF,0);assert.equal(current(41,true).stat.DEF,2);
const costs=['Arcane Bolt','Flame Lance','Arcane Wave'].map(name=>{
 const sk=[...c.skills.values()].find(s=>s.name===name);
 return [name,sk.cost.amount,skillCostAmount(c,sk,1,passiveTotals(sheet,c).cost)];
});
assert.deepEqual(costs.map(x=>x[2]),[10,15,13]);
const over={passives:Object.fromEntries([1,2,3].map(i=>[i,{scope:'always',effects:[{kind:'resist',damage_type:'magical',pct:10}]}]))};
assert.equal(passiveTotals({...over,passives:{...over.passives,extra:get('A03')}},c).resist.magical,30);
const facts={profiles:Object.keys(profiles).length,sword,costs,tiers,items:items.length,definitions:effects.filter(e=>e.def).length};
if(!process.argv.includes('--export'))console.log(facts);
else{
 const portraits={};
 for(const [weapon,role] of Object.entries({sword:'warrior',staff:'mage',bow:'rogue',knife:'rogue',axe:'warrior',club:'warrior',spear:'warrior',focus:'mage',none:'mage'}))
 for(const armor of ['heavy','light','robe','cloth'])for(const shield of [true,false]){
 const key=[weapon,armor,shield].join('-');
 portraits[key]=rig({kind:'pc',archetype:role,weapon:weapon==='none'?'':weapon,armor,shield,look:{hair:'tied',hairColor:'silver',eyes:'amber',cloth:'teal',armor:'bronze'}});
 }
 console.log(JSON.stringify({items,effects,facts,portraits}));
}
