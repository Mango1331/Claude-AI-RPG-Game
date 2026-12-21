// From the experiment's avereth-engine directory: node --input-type=module < /path/to/ranges.mjs
import {atlasPlaces} from './src/v4/geography.js';
import {rangePreview} from './src/v4/ranges.js';
import {rangeSigns} from './src/ui/stage/wild.js';
const areas=[],totals={};
for(const row of atlasPlaces.values()){
 const p=rangePreview(row.id);
 if(!p) continue;
 const {populations:ps,camp,ruin,adventurers}=p, signs=rangeSigns(row.id);
 const f=ps.some(x=>x.levels[0]<15), e=ps.some(x=>x.levels[1]>=15), eg=ps.some(x=>x.levels[0]>=15&&x.group[1]>1);
 for(const id of [row.realm,'all']){
  const t=totals[id]??={areas:0,profiles:0,F:0,E:0,both:0,packs:0,Epacks:0,camps:0,ruins:0,hunters:0,noSpecial:0};
  t.areas++;t.profiles+=ps.length;t.F+=+f;t.E+=+e;t.both+=+(f&&e);
  t.packs+=+signs.includes('pack');t.Epacks+=+eg;t.camps+=+!!camp;t.ruins+=+!!ruin;t.hunters+=+adventurers;
  t.noSpecial+=+(!camp&&!ruin&&!adventurers);
 }
 areas.push({id:row.id,realm:row.realm,type:row.type,name:row.name,biome:row.biome,risk:row.risk,signs,
  populations:ps.map(({species,anchor,levels,group})=>({species,anchor,levels,group})),camp,ruin});
}
console.log(JSON.stringify({totals,species:new Set(areas.flatMap(p=>p.populations.map(o=>o.species))).size,areas},null,1));
