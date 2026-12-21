import assert from 'node:assert/strict';
import {resolve} from 'node:path';
const load=p=>import(resolve(process.cwd(),p));
const {loadProductContent}=await load('tests/helpers.js');
const {localInitiative}=await load('src/v4/local_danger.js');
const {atlasPlaces}=await load('src/v4/geography.js');
const {localInitiative:old}=await import(resolve(process.argv[2]||'/workspace/fpass/deal/avereth-engine','src/v4/pulse_encounter.js'));
const c=await loadProductContent();
const sites=[...atlasPlaces.values()].filter(r=>r.type==='wild');
for (const level of [1,5,15,20,30]) {
 const out={level,sites:sites.length,danger:0,old:0,now:0,pack:0,either:0,safe:0,concealed:0};
 for(const p of sites){
  const at=p.id,s={scene:{at},places:{[at]:{id:at,kind:p.kind,atlas:at}},entities:{pc:{sheet:{level}}}};
  const pulse={governs:true,frame:'wild',exposure:'scene',rolled:true,open:false};
  const ctx={resolutions:[{seq:1,status:'resolved'}],auth:{pulse}},ordered=[{type:'other',seq:1}];
  const before=old(s,c,ctx,ordered,pulse),now=localInitiative(s,c,ctx,ordered);
  if(p.risk>=3)out.danger++;
  if(before)out.old++;
  if(now){
    out.now++;
    if(p.risk<3)out.safe++;
    if(now.groups.some(g=>g.count>1))out.pack++;
    if(now.groups.length>1)out.either++;
  }
  if(level===5 && at==='vale-09a')assert.ok(now.groups.some(g=>g.species==='leaf wolf'));
  s.scene.concealed=['pc'];
  if(localInitiative(s,c,ctx,ordered))out.concealed++;
 }
 assert.equal(out.safe+out.concealed,0);
 console.log(JSON.stringify(out));
}
