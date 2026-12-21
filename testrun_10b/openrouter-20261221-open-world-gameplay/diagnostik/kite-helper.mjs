import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
const mod=p=>import(pathToFileURL(path.resolve(p)));
const {foldChat}=await mod('src/host.js');
const {joinableHelpers,helperRefusal}=await mod('src/v4/fight_help.js');
const {playerTurn}=await mod('src/engine.js');
const {validateActionSelection}=await mod('src/action_input.js');
const {validateState}=await mod('src/validate.js');
const {loadProductContent}=await mod('tests/helpers.js');
const c=await loadProductContent();
const chat=[];
for(const s of gunzipSync(fs.readFileSync(process.argv[2])).toString().trim().split('\n').map(l=>JSON.parse(l))){
 if(s.opening) chat.push(...s.opening);
 if(s.patch) chat.splice(s.patch.from,Infinity,...s.patch.tail);
 if(chat.length>61) break;
}
const s=foldChat(chat,61).state;
const a=chat[61].extra.avereth_action_input.selection;
const choice=validateActionSelection(a,s,c);
assert.ok(choice.ok);
const target=a.steps.at(-1).target;
const id='npc.foray.26';
const r=playerTurn(s,c,chat[61].mes,{msg:61,c:true,intent:choice.mapped.intent});
const enc=r.events.find(e=>e.t==='encounter.started').d.encounter;
assert.deepEqual(validateState(r.state,c),[]);
console.log(JSON.stringify({message:61,awareness:s.scene.awareness[id],canAsk:!helperRefusal(s,id),target,
 eligible:joinableHelpers(s,[target]).map(x=>x.id),order:enc.order,side:enc.combatants[id]?.side||null}));
