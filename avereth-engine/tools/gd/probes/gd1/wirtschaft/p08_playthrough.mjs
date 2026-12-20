// Worked play sequence with engine numbers: today vs. with the proposed hunt->material->commission loop.
import fs from 'node:fs'; import path from 'node:path';
const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadContentPack}=await import(ROOT+'/src/content.js');
const items=await import(ROOT+'/src/v4/items.js');
const {contractReward}=await import(ROOT+'/src/v4/quests/core.js');
const {mintGear}=await import(ROOT+'/src/gear.js');
const c=await loadContentPack(async n=>JSON.parse(fs.readFileSync(path.join(ROOT,'content',n),'utf8')));
const hunt=contractReward(c,{level:9,scope:0.5,parts:[{block:'DEFEAT',qty:4,site:{ring:1},pop:{group:[4,4],site:{ring:1}}}]});
console.log('L9 hunt contract, 4 wolves as a pack, ring 1:',hunt);
const supplyMinor=contractReward(c,{level:9,qtype:'minor',scope:0.3,parts:[{block:'SUPPLY',qty:6}]});
const supplyStd=contractReward(c,{level:9,qtype:'standard',scope:0.3,parts:[{block:'SUPPLY',qty:6}]});
console.log('L9 SUPPLY notice (6 wolf fangs) minor/standard scope .3:',supplyMinor,supplyStd);
// loot of 4 F wolves (expected): pelt 1 each (8 g guide), fang 2 each (2 g guide); resale 75 %
console.log('resale today, 4 wolves: pelts', 4*Math.round(8*0.75), '+ fangs', 8*Math.max(1,Math.round(2*0.75)), 'gold');
// commission: superior F bow with a chosen effect (First Blood = ambush_v1, conditional) -> price as the market prices an effect piece
const plain=items.gearOfferProfile(c,{base:'shortbow',quality:'superior',rank:'F'});
const withFx={...plain,effects:[c.equipment.definitions.get('ambush_v1')]};
console.log('superior F shortbow plain', items.priceOf(c,plain), 'g · with First Blood', items.priceOf(c,withFx), 'g');
const armor=items.gearOfferProfile(c,{base:'leathers',quality:'superior',rank:'F'});
console.log('superior F leathers plain', items.priceOf(c,armor), '· with Second Wind', items.priceOf(c,{...armor,effects:[c.equipment.definitions.get('breath_v1')]}));
const e=items.gearOfferProfile(c,{base:'dagger',quality:'superior',rank:'E'});
console.log('superior E dagger', items.priceOf(c,e), '· with Rampart', items.priceOf(c,{...e,effects:[c.equipment.definitions.get('rampart_v1')]}), '· with Split Second (workshop)', items.priceOf(c,{...e,effects:[{id:'fe_needle'}]}));
