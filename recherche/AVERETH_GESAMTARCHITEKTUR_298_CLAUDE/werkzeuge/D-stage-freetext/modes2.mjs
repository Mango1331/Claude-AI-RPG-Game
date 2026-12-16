import fs from 'node:fs';import path from 'node:path';
const roots=['/home/user/Claude-AI-RPG-Game/testrun_10b'];
const files=[];const walk=d=>{for(const f of fs.readdirSync(d)){const p=path.join(d,f);const s=fs.statSync(p);if(s.isDirectory())walk(p);else if(f.endsWith('.jsonl')&&s.size>20000)files.push(p);}};
roots.forEach(walk);
const tot={};let users=0,free=0,hash=0,n=0;const perRun=[];
for(const f of files){let lines;try{lines=fs.readFileSync(f,'utf8').trim().split('\n').map(l=>JSON.parse(l));}catch{continue;}
 const msgs=lines.filter(x=>x.mes!==undefined);if(!msgs.some(m=>m.extra?.avereth))continue;n++;
 const c={free:0,hash:0,roleplay_label:0,roleplay_text:0,hud_free:0};
 for(const m of msgs){if(!m.is_user||m.avereth_inactive)continue;users++;const ai=m.extra?.avereth_action_input;
  if(ai){if(ai.mode==='hud_free')c.hud_free++;else if(ai.text===ai.label||ai.generated)c.roleplay_label++;else c.roleplay_text++;}
  else if(/^\s*#/.test(m.mes))c.hash++;else c.free++;}
 perRun.push([path.relative('/home/user/Claude-AI-RPG-Game/testrun_10b',f).slice(0,70),c]);
 for(const k in c)tot[k]=(tot[k]||0)+c[k];}
console.log('runs',n,'users',users,JSON.stringify(tot));
for(const [f,c] of perRun.slice(-12))console.log(f,JSON.stringify(c));
