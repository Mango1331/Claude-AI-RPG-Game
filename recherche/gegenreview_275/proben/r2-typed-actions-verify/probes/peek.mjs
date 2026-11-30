import fs from 'node:fs';
const ROOT='/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine';
const { rec } = await import(`${ROOT}/src/host.js`);
const f='/home/user/Claude-AI-RPG-Game/testrun_10b/user-20261129-173129-270/originals/chat.jsonl';
const lines=fs.readFileSync(f,'utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const chat=lines.slice(1);
let shown=0;
for (const m of chat){const r=rec(m); if(!r) continue; const ci=r.events.filter(e=>e.t==='cmd.interpreted'); if(ci.length&&shown<2){console.log(JSON.stringify(ci[0]).slice(0,600)); shown++;}}
console.log(chat.length);
