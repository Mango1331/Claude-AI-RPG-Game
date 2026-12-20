// Experiment A "Material als Schlüssel": expected kills until 3 units of a key part (a part with qty max <= 3), per body plan.
// Experiment B "Ein Goldmaß": current product rows against one rank curve G(R) = G_F * 2.5^R (ENT-112 orientation),
// anchored at today's F values; shows where today's rows leave the curve.
import fs from 'node:fs'; import path from 'node:path';
const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadContentPack}=await import(ROOT+'/src/content.js');
const items=await import(ROOT+'/src/v4/items.js');
const {contractReward}=await import(ROOT+'/src/v4/quests/core.js');
const c=await loadContentPack(async n=>JSON.parse(fs.readFileSync(path.join(ROOT,'content',n),'utf8')));
const L=c.monsters.loot;
console.log('== A: key parts (bulk parts with max qty >= 4 excluded; only_if organs marked *)');
for (const [anchor,spec] of Object.entries(L.anchors)){
  const mats=(Array.isArray(spec)?spec:spec.materials||[]);
  const keys=mats.map(m=>{const avg=(m.qty[0]+m.qty[1])/2; return `${m.key}${m.only_if?'*':''} avg ${avg}/kill -> ${avg?Math.ceil(3/avg):'-'} kills for 3`;});
  if (keys.length) console.log(anchor.padEnd(14), keys.join(' · '));
}
const R=['F','E','D','C','B','A','S'];
const mid=(r)=>{const b=c.rules.ranks.bands.find(x=>x.rank===r);return Math.round((b.min+b.max)/2);};
const GF=contractReward(c,{level:mid('F'),scope:0.5,parts:[{block:'DEFEAT',qty:1,site:{ring:1}}]}).pay_gold;
console.log('\n== B: today vs. one curve G(R)=G_F*2.5^R, G_F =',GF,'(F mid hunt contract)');
const rows=[
 ['contract mid',r=>contractReward(c,{level:mid(r),scope:0.5,parts:[{block:'DEFEAT',qty:1,site:{ring:1}}]}).pay_gold],
 ['sword fine',r=>items.priceOf(c,items.gearOfferProfile(c,{base:'sword',quality:'fine',rank:r}))],
 ['sword exceptional',r=>items.priceOf(c,items.gearOfferProfile(c,{base:'sword',quality:'exceptional',rank:r}))],
 ['sword fine ATK',r=>items.gearOfferProfile(c,{base:'sword',quality:'fine',rank:r}).atk],
 ['sword exc. ATK',r=>items.gearOfferProfile(c,{base:'sword',quality:'exceptional',rank:r}).atk],
 ['healing potion',r=>items.priceOf(c,items.itemProfile(c,{name:`${r}-Rank Healing Potion`,rank:r}))],
 ['wolf pelt value',r=>Math.round(8*3**R.indexOf(r))],
];
console.log('rank | G(R) | '+rows.map(x=>x[0]).join(' | '));
for (const [i,r] of R.entries()){
  const G=Math.round(GF*2.5**i);
  console.log([r,G,...rows.map(([n,f])=>{const v=f(r); return n.includes('ATK')?v:`${v} (${(v/G).toFixed(2)}G)`;})].join(' | '));
}
