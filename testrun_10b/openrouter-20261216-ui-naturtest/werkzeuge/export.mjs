import fs from 'node:fs';
import {gzipSync} from 'node:zlib';
import {read,audit,findings} from './base/avereth-engine/tools/st_live/live/campaign_trace.mjs';
import {foldChat,messageEvents} from './base/avereth-engine/src/host.js';
for(const n of process.argv.slice(2)){
 const rec=read(n+'.gz');
 const report=audit(rec,true);
 const {head,steps}=rec;
 let chat=head.opening,moves=[],out=[],calls=[],offers=[],last=null;
 for(const [i,s] of steps.entries()){
  const screen=JSON.parse(s.calls[0].request.messages[1].content).screen;
  if(screen.panel.includes('AUSHANG · NOVICE · STUFE') || /AUSHANG .*STUFE/.test(screen.panel))
   offers.push({step:i+1,panel:screen.panel,choice:s.action.label,note:s.decision.note});
  moves.push(s.action.label||s.action.text||s.action.kind);
  chat=chat.slice(0,s.patch.from).concat(s.patch.tail);
  const phys=s.calls.slice(1).map(({role,response:r})=>({step:i+1,role,generation:r.generation,input:r.input,output:r.output,ms:r.ms,usd:r.usd}));
  calls.push(...phys);
  if(!s.inputs.length)continue;
  const {state}=foldChat(chat),events=s.patch.tail.flatMap(messageEvents);
  const {level,hp,mp,sta,xp,gold,inventory,stats}=state.entities.pc.sheet;
  const row={turn:out.length+1,step:i+1,index:s.inputs[0],intent:chat[s.inputs[0]].mes,via:s.action.kind==='text'?'text':'hud',moves,
   ms:s.ms,operatorMs:s.calls[0].response.ms,phys,issues:findings(s),note:s.decision.note,events:events.map(e=>e.t),before:last,
   after:{level,hp,mp,sta,xp,gold,inventory,stats,rank:state.guild?.membership?.rank,at:state.scene.at,time:state.clock},
   money:events.filter(e=>e.t==='coin.changed').map(e=>e.d),quests:events.filter(e=>e.t==='quest.status').map(e=>e.d),
   reasons:events.filter(e=>e.t==='delta.rejected').map(e=>e.d.rule),evidence:s.visible.latest?.slice(-250),state:s.state};
  moves=[];last=row.after;out.push(row);
 }
 const save=(ext,obj)=>fs.writeFileSync(n+'.'+ext+'.json',JSON.stringify(obj,null,1));
 save('report',report);save('inputs',out);save('board',offers);save('calls',calls);
 for(const [t,data] of Object.entries({chat,state:foldChat(chat).state,events:chat.flatMap(messageEvents)}))
  fs.writeFileSync(n+'.'+t+'.json.gz',gzipSync(JSON.stringify(data)));
 console.log(n,report.complete,report.inputs,report.steps,report.totals.usd)
}
