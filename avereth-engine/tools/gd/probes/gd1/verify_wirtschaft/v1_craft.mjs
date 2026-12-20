import fs from 'node:fs'; import path from 'node:path';
const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadContentPack}=await import(ROOT+'/src/content.js');
const items=await import(ROOT+'/src/v4/items.js');
const c=await loadContentPack(async n=>JSON.parse(fs.readFileSync(path.join(ROOT,'content',n),'utf8')));
for (const name of ['fine wolf-fang dagger','masterwork boar-tusk spear','runed bone sword','fine dagger','exceptional sword','dagger']) {
  for (const balance of [false,true]) {
    const p=items.itemProfile(c,{name,balance});
    console.log(name.padEnd(28),'balance',balance, p?.quality, 'atk',p?.atk,'value',p?.value_gold,'price',p?items.priceOf(c,p):null);
  }
}
const t=items.itemTraits(c,{name:'fine wolf-fang dagger',balance:true},0);
console.log('traits balance true', JSON.stringify(t.profile));
