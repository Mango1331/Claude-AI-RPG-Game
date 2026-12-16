// Fold timing and state-size growth over prefixes of recorded chats (A0 engine, read-only import)
import fs from 'node:fs';
const ENG='/home/user/a0/avereth-engine/src/';
const host=await import(ENG+'host.js');
const file=process.argv[2]; const reps=Number(process.argv[3]||5);
const lines=fs.readFileSync(file,'utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const chat=lines.slice(1);
const N=chat.length;
const out=[];
const steps=[]; for(let k=Math.max(1,Math.floor(N/10)),e=k;e<=N;e+=k) steps.push(e); if(steps.at(-1)!==N) steps.push(N);
for(const end of steps){
  const times=[]; let res;
  for(let r=0;r<reps;r++){ const t=performance.now(); res=host.foldChat(chat,end); times.push(performance.now()-t); }
  times.sort((a,b)=>a-b);
  const s=res.state; const js=JSON.stringify(s);
  const events=chat.slice(0,end).reduce((n,m)=>n+host.messageEvents(m).length,0);
  const count=o=>o==null?0:Array.isArray(o)?o.length:typeof o==='object'?Object.keys(o).length:0;
  const top=Object.entries(s).map(([k,v])=>[k,JSON.stringify(v)?.length||0]).sort((a,b)=>b[1]-a[1]).slice(0,8);
  out.push({end,events,median_ms:+times[Math.floor(reps/2)].toFixed(2),min_ms:+times[0].toFixed(2),state_bytes:js.length,failures:res.failures.length,
    facts:count(s.facts),memories:count(s.memories||s.memory),entities:count(s.entities),objects:count(s.objects),quests:count(s.quests),top});
}
console.log(JSON.stringify({file,N,stats:host.foldStats(),out},null,1));
