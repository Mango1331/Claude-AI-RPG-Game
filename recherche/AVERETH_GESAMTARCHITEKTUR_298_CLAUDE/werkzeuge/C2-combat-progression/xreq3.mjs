import fs from 'node:fs';
import path from 'node:path';
import {loadContentPack} from '/home/user/a0/avereth-engine/src/content.js';
import {extractionRequest} from '/home/user/a0/avereth-engine/src/v4/runtime.js';
import {foldChat} from '/home/user/a0/avereth-engine/src/host.js';
const ROOT='/home/user/a0/avereth-engine';
const content=await loadContentPack(async n=>JSON.parse(fs.readFileSync(path.join(ROOT,'content',n),'utf8')));
const chat=fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l=>JSON.parse(l));
const rows=[];
for(let i=0;i<chat.length;i++){
  const m=chat[i]; const av=m.extra?.avereth;
  if(m.is_user||!av) continue;
  const c=structuredClone(chat.slice(0,i+1));
  c[i].extra.avereth={...c[i].extra.avereth,extraction:{status:'pending'},events:[]};
  const st=foldChat(c,i).state;
  if(!st.encounter) continue;
  const req=extractionRequest(c,i,content);
  if(!req) continue;
  const sys=req.messages[0].content.length, usr=req.messages.slice(1).reduce((n,x)=>n+String(x.content).length,0);
  const u=req.messages.slice(1).map(x=>x.content).join('\n');
  const blocks=['GEAR MARKET','KNOWN CONTRACTS','THREADS','RANGE BANDS NOW','OBJECTS:','KNOWN PERSON CONTINUITY','QUEST OUTCOME CHECK'].filter(b=>u.includes(b)||req.messages[0].content.includes(b));
  rows.push({i,round:st.encounter.round,sys,usr,blocks:blocks.join('|')});
}
console.log(rows);
