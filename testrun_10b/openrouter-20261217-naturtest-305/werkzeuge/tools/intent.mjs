// Per free-text input: what the planner booked, dropped, refused; clarifications, failures, overreach (offline).
import fs from 'node:fs';
import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
const rows=[];
for (const f of process.argv.slice(2)) { const r=read(f), name=f.split('/').pop().replace('.gz','');
 let chat=structuredClone(r.head.opening);
 for (const [i,s] of r.steps.entries()) { chat=chat.slice(0,s.patch.from).concat(s.patch.tail);
  if (s.action.kind!=='text' || !s.inputs.length) continue;
  const ev=s.patch.tail.flatMap(m=>m.extra?.avereth?.events||[]);
  const it=ev.find(e=>e.t==='cmd.interpreted')?.d; const res=ev.filter(e=>e.t==='cmd.resolved').map(e=>e.d);
  const reply=s.patch.tail.filter(m=>!m.is_user).map(m=>m.mes).join('\n');
  const typed=chat[s.inputs[0]]?.extra?.avereth_action_input?.selection?.kind||null;
  rows.push({run:name,step:i+1,text:s.action.text,hudDraft:typed,
   planned:(it?.commands||[]).map(c=>c.type), dropped:(it?.dropped||[]).map(d=>d.type+':'+d.rule), source:it?.source||null, failed:!!it?.failed||/NOT EXECUTED — planner failed/.test(reply),
   resolved:res.map(c=>c.type+':'+c.status+(c.reason?':'+c.reason:'')), clarify:/\[SYSTEM \/\/ CLARIFY\]/.test(reply), contradiction:/HUD-Auswahl und Text widersprechen/.test(reply),
   overreach:ev.filter(e=>e.t==='overreach.noted').map(e=>e.d.kind+': '+e.d.what), extractFailed:ev.some(e=>e.t==='extract.failed'),
   combat:ev.some(e=>e.t==='outcome.recorded'&&e.d.outcome?.kind==='combat'), reply:reply.slice(0,700)}); } }
fs.writeFileSync(process.env.OUT||'/dev/stdout',JSON.stringify(rows,null,1));
