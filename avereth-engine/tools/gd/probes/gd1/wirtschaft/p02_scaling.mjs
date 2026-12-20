// Probe: how the gold sources and sinks scale over ranks F..S (product A0 .324 data, no change)
import fs from 'node:fs'; import path from 'node:path';
const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadContentPack}=await import(ROOT+'/src/content.js');
const items=await import(ROOT+'/src/v4/items.js');
const {contractReward}=await import(ROOT+'/src/v4/quests/core.js');
const c=await loadContentPack(async n=>JSON.parse(fs.readFileSync(path.join(ROOT,'content',n),'utf8')));
const R=['F','E','D','C','B','A','S'];
const bands=c.rules.ranks.bands;
const L=c.monsters.loot;
// expected resale value per kill of an anchor (materials only, no special organs), at rank r
const expect=(anchor,r)=>{const spec=L.anchors[anchor];const mats=Array.isArray(spec)?spec:spec?.materials||[];
  return mats.filter(m=>!m.only_if).reduce((n,m)=>{const q=(m.qty[0]+m.qty[1])/2;const v=Math.max(1,Math.round(m.value_gold*L.rank_value_factor**R.indexOf(r)));return n+q*Math.max(1,Math.round(v*0.75));},0);};
console.log('rank | lvl | contract hunt mid (scope .5) | std quest xp | wolf kill resale | boar | bear | sword common/fine/sup | heavy chain fine | heal pot common | lodging');
for (const r of R){
  const b=bands.find(x=>x.rank===r); const lv=Math.round((b.min+b.max)/2);
  const hunt=contractReward(c,{level:lv,scope:0.5,parts:[{block:'DEFEAT',qty:1,site:{ring:1}}]});
  const sw=['common','fine','superior'].map(q=>items.priceOf(c,items.gearOfferProfile(c,{base:'sword',quality:q,rank:r}))).join('/');
  const ch=items.priceOf(c,items.gearOfferProfile(c,{base:'chainmail',quality:'fine',rank:r}));
  const hp=items.priceOf(c,items.itemProfile(c,{name:`${r}-Rank Healing Potion`,rank:r}));
  console.log([r,lv,hunt.pay_gold,hunt.xp,expect('wolf',r),expect('boar',r),expect('bear',r),sw,ch,hp,7].join(' | '));
}
// contract pay by level 1..104 sampled
console.log('\ncontract (DEFEAT, ring1, scope .5) pay/xp by level:');
for (const lv of [1,3,5,7,9,11,13,14,15,17,20,25,29,30,40,45,60,75,90,104]) { const x=contractReward(c,{level:lv,scope:0.5,parts:[{block:'DEFEAT',qty:1,site:{ring:1}}]}); console.log(lv, x.pay_gold, x.xp); }
