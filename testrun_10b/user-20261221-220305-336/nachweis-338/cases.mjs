import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const {E}=process.env, load=n=>import(E+'/'+n+'.js');
const {rec,foldChat}=await load('src/host');
const {validateState}=await load('src/validate');
const {playerTurnV4,replyTurnV4}=await load('src/v4/turn');
const c=await (await load('tests/helpers')).loadProductContent();
const {validateActionSelection}=await load('src/action_input');
const {playerTurn}=await load('src/engine');
const read=k=>gunzipSync(fs.readFileSync(process.env.P+'/live/'+k+'/chat.jsonl.gz')).toString().trim().split('\n').map(l=>JSON.parse(l));
const fold=a=>{const f=foldChat(a);assert.deepEqual(f.errors,[]);assert.deepEqual(validateState(f.state,c),[]);return f.state};
const b=read('b3').slice(0,15),st=fold(b.slice(0,14));
const raw=JSON.parse(fs.readFileSync(process.env.P+'/live/b3/6.json')).response.choices[0].message.content;
const {parseExtraction}=await load('src/v4/extract');
const ids={places:Object.keys(st.places),objects:Object.keys(st.objects),quests:Object.keys(st.quests)};
const p=parseExtraction(raw,c.deltaVocab,ids,{}, {state:st});
const reply=replyTurnV4(st,c,p.value,{msg:14,prose:b[14].mes});
rec(b[14]).events=reply.events;assert.deepEqual(fold(b),reply.state);
for(const [k,h] of [['a3',read('a3').slice(0,13)],['b3',b],['u42',JSON.parse(fs.readFileSync('fixture.json'))]]) {
 const s=fold(h); fs.writeFileSync(k+'.json',JSON.stringify(h));
 const actors=s.scene.present.filter(id=>s.entities[id].kind==='creature'),target=actors[0];
 console.log(k,actors.map(id=>[id,s.entities[id].group,s.entities[id].threat,s.scene.awareness[id],s.scene.positions[id]?.band,s.pending_intents[id]]));
 for (const skill of ['mage.flame_lance','mage.arcane_wave']) {
   const sel={id:'proof',kind:'attack',skill,target,approach:false,aim:'target',band:s.scene.positions[target].band};
   if(skill==='mage.flame_lance'){delete sel.band;delete sel.aim;}
   const v=validateActionSelection(sel,s,c); assert.ok(v.ok);
   const r=playerTurn(s,c,'I attack.',{c:true,msg:h.length,intent:v.mapped.intent});
   const enc=r.state.encounter;
   console.log(skill,JSON.stringify({hud:v.preview,order:enc?.order,intents:enc?.intents,records:r.outcome.records.map(t=>[t.actor,t.kind,t.why]),illegal:r.outcome.illegal}));
   assert.deepEqual(validateState(r.state,c),[]);
   if(process.env.BASELINE)continue;
   assert.equal(r.outcome.illegal,null);
   assert.deepEqual([...enc.order].sort(),["pc",...actors].sort());
   assert.equal(v.preview.responders,actors.length);
   const hits=skill==="mage.arcane_wave" && k!=="u42"?actors:[target];
   assert.deepEqual(v.preview.targets,hits);
   const pc=r.outcome.records.find(t=>t.actor==="pc");
   console.log("strike",pc.strikes?.map(x=>x.target)??[pc.target]);
   if(k==="u42")assert.deepEqual(r.outcome.records.slice(0,r.outcome.records.indexOf(pc)).filter(t=>t.kind==="sprint").map(t=>t.actor).sort(),actors.slice(1).sort());
   assert.deepEqual(pc.strikes?.map(x=>x.target)??[pc.target],skill==="mage.arcane_wave"?actors:[target]);
   for(const id of actors)assert.ok(["attack","sprint"].includes(r.outcome.records.find(t=>t.actor===id)?.kind));
 }
}
