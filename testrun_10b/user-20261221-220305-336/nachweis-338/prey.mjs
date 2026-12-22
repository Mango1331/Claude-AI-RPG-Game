import fs from 'node:fs';
import assert from 'node:assert/strict';
const load=n=>import(process.env.E+'/'+n+'.js');
const {foldChat}=await load('src/host');
const {playerTurn}=await load('src/engine');
const {scaleCreature}=await load('src/npcgen');
const {validateActionSelection}=await load('src/action_input');
const c=await (await load('tests/helpers')).loadProductContent();
const s=foldChat(JSON.parse(fs.readFileSync('fixture.json'))).state;
const [target,mate,other]=s.scene.present.filter(id=>s.entities[id].kind==='creature');
for(const id of [target,mate,other]){
 const e=s.entities[id];
 Object.assign(e,{anchor:'deer',species:'deer',group:id===other?'another':'herd',threat:false,profile:scaleCreature(c.anchors.get('deer'),1,'normal',c)});
 s.pending_intents[id]='hold';
}
const v=validateActionSelection({id:'proof',kind:'attack',skill:'mage.flame_lance',target,approach:false},s,c);
assert.ok(v.ok);
const r=playerTurn(s,c,'I attack.',{c:true,msg:11,intent:v.mapped.intent});
console.log(v.preview,r.outcome.records.map(t=>[t.actor,t.kind,t.why,t.from,t.to,t.dir]));
assert.equal(v.preview.responders,2);
assert.equal(r.outcome.records.find(t=>t.actor===mate)?.dir,'away');
assert.equal(r.outcome.records.find(t=>t.actor===mate)?.why,'startled herd');
assert.ok(!r.outcome.records.some(t=>t.actor===other));
