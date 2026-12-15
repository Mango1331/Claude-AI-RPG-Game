// One independent public report per destination, starting from the same
// state. Resolve its approved parent when geography alone is ambiguous.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const mod=p=>import(pathToFileURL(resolve(process.argv[2],p)).href);
const {campaign}=await mod('tests/v4/patch8_lib.js');
const {parseExtraction,worldVocab}=await mod('src/v4/extract.js');
const {applyWorld}=await mod('src/v4/world.js');
const {loadProductContent}=await mod('tests/helpers.js');
const {atlasPlaces,fixedAddress,knownRisk,riskWords}=await mod('src/v4/geography.js');
const {visitEvents}=await mod('src/v4/known.js');
const {applyEvent}=await mod('src/state.js');
const c=await loadProductContent();
const s=structuredClone((await campaign(c)).state());
s.last={outcome:{auth:{c:true},c:true}};
const {guildDestination,settlementOf}=await mod('src/v4/domain.js');
const {indexSheets,projectAtlas}=await mod('src/ui/stage/world/projection.js');
const {readFileSync}=await import('node:fs');
const plate=id=>JSON.parse(readFileSync(resolve(process.argv[2],'src/ui/stage/world/plates',id+'.json')));
const world=plate('world');
const stock=indexSheets(world,world.filter(p=>p.realm).map(p=>plate(p.id)));
const cache=new Map(),existingHalls=[];
function read(row) {
  if(cache.has(row.id))return cache.get(row.id);
  const local=['ward','service','site'].includes(row.type);
  const [base,parent]=local?read(atlasPlaces.get(row.up)):[s,null];
  const d={type:'place',name:row.name,kind:row.kind,known:'told',how:'map',...(parent?{parent:parent.id}:{})};
  const parsed=parseExtraction(JSON.stringify(d),worldVocab(c.deltaVocab,base),{places:Object.keys(base.places)}, {}, {state:base});
  assert.deepEqual(parsed.rejected,[]);
  const result=applyWorld(structuredClone(base),c,parsed.value,{msg:50});
  const state=result.state;
  let p=Object.values(state.places).find(p=>fixedAddress(state,p.id)===row);
  // A hall already in the engine is identified via its town and its
  // operating branch. Do not require a second campaign place for its pin.
  if(!p && row.detail==='guild'){
    const town=settlementOf(base,parent.id);
    const id=guildDestination(base,row.name,town,{allowNew:true})?.id;
    assert.ok(id && s.places[id].tags.includes('guild_hall'));
    assert.equal(Object.keys(state.places).length,Object.keys(base.places).length);
    p=state.places[id];
    state.scene.at=id;
    assert.equal(projectAtlas(state,c,stock).links.get(id),row.id);
    existingHalls.push(id);
  }
  if(!p)throw Error('Missing '+row.id+' '+row.name+' '+JSON.stringify(result.rejected).slice(0,200));
  assert.deepEqual(state.entities,s.entities);
  assert.deepEqual(state.dungeons,s.dungeons);
  if(row.type==='wild'){
    assert.equal(knownRisk(p),null);
    const visited=structuredClone(state);
    for(const e of visitEvents(visited,p.id))applyEvent(visited,e);
    assert.ok(knownRisk(visited.places[p.id]));
    assert.ok(knownRisk({...p,reports:[{by:'npc.witness',how:'told',danger:riskWords[row.risk]}]}));
    assert.equal(knownRisk({...p,reports:[{how:'rumor',danger:riskWords[row.risk]}]}),null);
  }
  if(['ward','city','village','wild'].includes(row.type))cache.set(row.id,[state,p]);
  return [state,p];
}
let fails=0;
const counts={};
for(const row of atlasPlaces.values()){
 if(row.type==='realm')continue;
 try{read(row);counts[row.type]=(counts[row.type]||0)+1;}
 catch(e){if(++fails<18)console.error(row.id,e.message.slice(0,202));}
}
console.log(JSON.stringify({counts,existingHalls,fails},null,2));
assert.equal(fails,0);
