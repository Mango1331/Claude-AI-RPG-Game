// Hostlauf mit lokalen Antworten und verstärkter Testfigur. Keine Balanceprobe.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const mod=p=>import(pathToFileURL(resolve(process.argv[2],p)).href);
const {campaign,inject,hero,walk,say,GO,ahead,room,slotDelta,delve,fightAll,living}=await mod('tests/v4/patch8_lib.js');
const {parseExtraction,worldVocab}=await mod('src/v4/extract.js');
const {applyWorld}=await mod('src/v4/world.js');
const {loadProductContent}=await mod('tests/helpers.js');
const {atlasPlaces}=await mod('src/v4/geography.js');
const {foldChat}=await mod('src/host.js');
const {designs}=await mod('src/v4/regional_dungeons.js');
const c=await loadProductContent();
// The standard hero fixture and a deliberately overpowered technical control.
// Both use starting equipment and only the single-target attack from fightAll.
console.log('probe,ziel,ebene,teile,begegnungen,individuen,sonderrolle,credit,neu_geladen,letzter_kontakt');
for (const boost of [false,true]) test:
for(const [id,design] of Object.entries(designs)) {
 const g=await campaign(c);
 const {name}=atlasPlaces.get(id);
 const s=structuredClone(g.state());
 s.last={outcome:{auth:{c:true},c:true}};
 const read=parseExtraction(JSON.stringify({type:'place',name,kind:'site',known:'told',how:'map'}),worldVocab(c.deltaVocab,s),{places:Object.keys(s.places)}, {}, {state:s});
 assert.deepEqual(read.rejected,[]);
 const applied=applyWorld(s,c,read.value,{msg:50});
 assert.deepEqual(applied.rejected,[]);
 const root=Object.values(applied.state.places).find(p=>p.atlas===id).id;
 inject(g,applied.events.filter(e=>e.t.startsWith('place.')));
 const mode=boost?'Kontrolle':'L40';
 if(boost) {for(let j=0;j<3;j++)hero(g,99);} else hero(g);
 await walk(g,root,{text:'*I go to '+name+'*',prose:design.theme});
 assert.equal(g.state().scene.at,root);
 for(const n of Object.keys(design.floors).map(Number)) {
  const level=()=>living(g,root).run.floors[n];
  let contact='';
  const fight=async()=>{
    const s=g.state();
    const foes=s.scene.present.map(k=>s.entities[k]).filter(e=>e.kind==='creature' && e.status!=='dead');
    if(foes.length)contact=foes.map(e=>e.species+' L'+e.profile.level).join(' + ');
    try {await fightAll(g); return true;}
    catch(e){
       if(boost || e.message!=='Alaric died' || g.state().entities.pc.status!=='dead')throw e;
       assert.equal(foldChat(JSON.parse(JSON.stringify(g.chat))).state.entities.pc.status,'dead');
       assert.ok(!level().cleared);
       console.log([mode,name,n,level().parts,'','','','gefallen','OK',contact].join(','));
       return false;
    }
  };
  if(n>1){
   await say(g,'*I go down the stair*',GO({new:'down the stair'},'I go down the stair'));
   const a=ahead(g,root);
   const sl=a?.turn===g.state().turn && a.floor===n && a.slot;
   await g.reply('The stair takes him down.',{expected:{1:{arrived:true,at:room('Lower den'),with:null}},deltas:sl?[slotDelta(sl)]:[]});
   assert.equal(g.state().places[g.state().scene.at].level,n);
   if(!await fight())continue test;
  }
  for(let i=0;i<16 && !level().cleared;i++) {
   await delve(g,'Gallery '+n+'.'+i,{root});
   if(!await fight())continue test;
  }
  const f=level();
  assert.equal(f.cleared?.credit,'pc',name);
  const loaded=foldChat(JSON.parse(JSON.stringify(g.chat))).state;
  assert.deepEqual(loaded.dungeons[root].run.floors[n],JSON.parse(JSON.stringify(f)));
  const ids=f.slots.flatMap(sl=>sl.entities);
  assert.equal(ids.length,f.slots.reduce((a,b)=>a+b.roster.length,0));
  assert.equal(ids.length,new Set(ids).size);
  const group=ids.map(k=>loaded.entities[k]);
  assert.ok(group.every(e=>e.status==='dead' && e.looted));
  const roles=group.filter(e=>e.type!=='normal');
  assert.equal(roles.length,1);
  console.log([mode,name,n,f.parts,f.slots.length,ids.length,roles[0].type,f.cleared.credit,'OK',contact].join(','));
 }
}
