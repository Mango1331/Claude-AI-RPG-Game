import fs from 'node:fs'; import path from 'node:path';
const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadContentPack}=await import(ROOT+'/src/content.js');
const items=await import(ROOT+'/src/v4/items.js');
const c=await loadContentPack(async n=>JSON.parse(fs.readFileSync(path.join(ROOT,'content',n),'utf8')));
const ranks=['F','E','D','C','B','A','S'], Q=['crude','common','fine','superior','exceptional'];
const bases=['sword','staff','robes','leathers','chainmail','ring_mail','shield'];
console.log('== gear values and engine price (priceOf) per base/quality/rank');
for (const b of bases){
  for (const r of ranks){
    const row=[];
    for (const q of Q){
      const p=items.gearOfferProfile(c,{base:b,quality:q,rank:r});
      if(!p){row.push('-');continue;}
      const st=['atk','matk','def','mdef'].filter(k=>p[k]).map(k=>k+p[k]).join('/');
      row.push(`${q[0]}:${st} ${items.priceOf(c,p)}g`);
    }
    console.log(b.padEnd(10),r,row.join(' | '));
  }
}
console.log('== restores/scrolls by rank and quality: amount/power, value, price');
for (const n of ['Healing Potion','Mana Potion','Stamina Tonic','Scorchburst Scroll']){
  for (const r of ['F','E','D','S']) for (const q of ['common','fine','superior']){
    const p=items.itemProfile(c,{name:`${q==='common'?'':q+' '}${r}-Rank ${n}`, rank:r});
    console.log(n,r,q,p?.kind,p?.amount??p?.power,'value',p?.value_gold,'price',items.priceOf(c,p));
  }
}
