import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const {foldChat,messageEvents}=await import(pathToFileURL(resolve('src/host.js')));
const raw=readFileSync(process.argv[2]);
const chat=(raw[0]===31?gunzipSync(raw):raw).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const who='npc.foray.22';
let state;
for(let i=0;i<chat.length;i++){
 state=foldChat(chat,i+1,i?{state,index:i}:null).state;
 if(i<96)continue;
 const e=state.entities[who],m=state.party?.members?.[who];
 const changes=messageEvents(chat[i]).filter(o=>o.d?.id===who || o.d?.who===who || o.t==='scene.moved');
 console.log(JSON.stringify({M:i,here:state.scene.at,mode:m?.mode,wait:m?.at,entityAt:e?.at,hp:e?.sheet?.hp,status:e?.status,
 escaped:m?.lastContact?.escaped,visible:state.scene.present.includes(who),changes:changes.map(o=>o.t)}));
}
