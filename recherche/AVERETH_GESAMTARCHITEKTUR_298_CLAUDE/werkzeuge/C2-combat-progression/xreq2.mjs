import fs from 'node:fs';
import path from 'node:path';
import {loadContentPack} from '/home/user/a0/avereth-engine/src/content.js';
import {extractionRequest} from '/home/user/a0/avereth-engine/src/v4/runtime.js';
const ROOT='/home/user/a0/avereth-engine';
const content=await loadContentPack(async n=>JSON.parse(fs.readFileSync(path.join(ROOT,'content',n),'utf8')));
const chat=fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l=>JSON.parse(l));
for(let i=0;i<chat.length;i++){
  const m=chat[i]; const av=m.extra?.avereth;
  if(m.is_user||!av) continue;
  if(!JSON.stringify(av.hud||'').includes('avereth-combat-hud')) continue;
  const c=structuredClone(chat.slice(0,i+1));
  c[i].extra.avereth={...c[i].extra.avereth,extraction:{status:'pending'},events:[]};
  const req=extractionRequest(c,i,content);
  console.log('reply',i,req.messages.map(x=>x.role+':'+String(x.content).length).join(' '));
  if(process.argv[3]){ fs.writeFileSync('xreq_'+i+'.txt', req.messages.map(x=>'### '+x.role+'\n'+x.content).join('\n\n')); }
  break;
}
