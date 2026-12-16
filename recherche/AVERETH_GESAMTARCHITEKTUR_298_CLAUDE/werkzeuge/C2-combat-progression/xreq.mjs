import fs from 'node:fs';
import path from 'node:path';
import {loadContentPack} from '/home/user/a0/avereth-engine/src/content.js';
import {extractionRequest} from '/home/user/a0/avereth-engine/src/v4/runtime.js';
const ROOT='/home/user/a0/avereth-engine';
const content=await loadContentPack(async n=>JSON.parse(fs.readFileSync(path.join(ROOT,'content',n),'utf8')));
const file=process.argv[2];
const chat=fs.readFileSync(file,'utf8').trim().split('\n').map(l=>JSON.parse(l));
const out=[];
for(let i=0;i<chat.length;i++){
  const m=chat[i]; const av=m.extra?.avereth;
  if(m.is_user||!av) continue;
  const combat=JSON.stringify(av.hud||'').includes('avereth-combat-hud');
  const c=structuredClone(chat.slice(0,i+1));
  c[i].extra.avereth={...c[i].extra.avereth,extraction:{status:'pending'},events:[]};
  let req=null,err=null;
  try{req=extractionRequest(c,i,content);}catch(e){err=String(e.message).slice(0,120);}
  if(!req){out.push({i,combat,err:err||'null'});continue;}
  const chars=req.messages.reduce((n,x)=>n+String(x.content).length,0);
  out.push({i,combat,chars,neg:!!req.negotiation});
}
const ok=out.filter(x=>x.chars);
const med=a=>{a=[...a].sort((x,y)=>x-y);return a.length?a[Math.floor(a.length/2)]:null};
console.log('replies',out.length,'built',ok.length,'errors',out.filter(x=>!x.chars).slice(0,3));
console.log('combat median chars',med(ok.filter(x=>x.combat).map(x=>x.chars)),'n',ok.filter(x=>x.combat).length);
console.log('story median chars',med(ok.filter(x=>!x.combat).map(x=>x.chars)),'n',ok.filter(x=>!x.combat).length);
