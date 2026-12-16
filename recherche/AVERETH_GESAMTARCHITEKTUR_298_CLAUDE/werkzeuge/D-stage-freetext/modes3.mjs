import fs from 'node:fs';import path from 'node:path';
const files=[];const walk=d=>{for(const f of fs.readdirSync(d)){const p=path.join(d,f);const s=fs.statSync(p);if(s.isDirectory())walk(p);else if(f.endsWith('.jsonl')&&s.size>20000)files.push(p);}};
walk('/home/user/Claude-AI-RPG-Game/testrun_10b');
for(const f of files){let lines;try{lines=fs.readFileSync(f,'utf8').trim().split('\n').map(l=>JSON.parse(l));}catch{continue;}
 const hf=lines.filter(m=>m.is_user&&m.extra?.avereth_action_input?.mode==='hud_free');
 if(hf.length)console.log(path.relative('/home/user/Claude-AI-RPG-Game/testrun_10b',f).slice(0,60),hf.length,hf.map(m=>m.extra.avereth_action_input.selection.kind+'|'+(m.extra?.avereth?.build||'')).join(','));}
