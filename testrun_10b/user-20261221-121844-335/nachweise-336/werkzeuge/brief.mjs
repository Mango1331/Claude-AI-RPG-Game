import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const {E,O}=process.env, load=n=>import(E+'/'+n+'.js');
const {rec,foldChat}=await load('src/host');
const {validateState}=await load('src/validate');
const {applyWorld}=await load('src/v4/world');
const {parseExtraction}=await load('src/v4/extract');
const {prepareGenerationAsync}=await load('src/v4/runtime');
const {actionPrefix}=await load('src/action_input');
const {loadProductContent}=await load('tests/helpers');
const c=await loadProductContent();
const a=gunzipSync(fs.readFileSync(O+'/originale/chat.original.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const checked=chat=>{let f=foldChat(chat);assert.deepEqual(f.errors,[]);assert.deepEqual(validateState(f.state,c),[]);return f.state};
for(const i of [27,31,41,60,64]){
 const chat=structuredClone(a.slice(0,i+1)),m=chat.at(-1),s=checked(chat);
 console.log(i,'gold',s.gold,s.entities.pc.sheet.gold,'clerk',JSON.stringify(s.entities['npc.clerkglassmereguild']?.descriptors),JSON.stringify(s.entities['npc.clerkglassmereguild']?.name));
 delete m.extra.avereth;m.is_system=false;
 const result=await prepareGenerationAsync(chat,c,{settings:{planner:true,combatNarration:'adaptive',combatStage:true}});
 console.log(i,result.action,typeof result.context);
 if(result.context)fs.writeFileSync('brief'+i,typeof result.context==='string'?result.context:JSON.stringify(result.context,null,2))
}
