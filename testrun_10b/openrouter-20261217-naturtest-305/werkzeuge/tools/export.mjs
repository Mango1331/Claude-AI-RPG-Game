// Offline analysis export of one recording (no network): per-input table, trade ledger, combat voices, end state.
import fs from 'node:fs';
import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
import {foldChat,messageEvents} from '/home/user/a0/avereth-engine/src/host.js';
const [file,out]=process.argv.slice(2);
const r=read(file);
let chat=structuredClone(r.head.opening);
const rows=[], trade=[], combat=[], issues=[];
const evOf=m=>m.extra?.avereth?.events||[];
for (const [i,s] of r.steps.entries()) {
  const before=chat; chat=chat.slice(0,s.patch.from).concat(s.patch.tail);
  const ev=s.patch.tail.flatMap(evOf);
  const roles=s.calls.map(c=>c.role);
  const plan=s.calls.filter(c=>c.role==='plan').map(c=>c.response.text.slice(0,900));
  const inputs=s.inputs.map(k=>({mes:chat[k].mes.slice(0,400),typed:chat[k].extra?.avereth_action_input?.selection?.kind||null}));
  const cmds=ev.filter(e=>e.t==='cmd.resolved').map(e=>[e.d.type,e.d.status,e.d.reason||''].join(':'));
  const coin=ev.filter(e=>e.t==='coin.changed');
  const tx=ev.filter(e=>['transaction.completed','offer.created','offer.closed','coin.changed','object.transferred','item.sold','item.bought','loot.sold'].includes(e.t)||/^(trade|offer|transaction|sale|purchase)\./.test(e.t));
  if (tx.length) trade.push({step:i+1,action:s.action.kind==='text'?s.action.text.slice(0,200):s.action.label?.split('\n')[0],events:tx});
  const fight=ev.filter(e=>e.t==='outcome.recorded' && (e.d.outcome?.records||[]).some(x=>x.strikes||x.actor));
  if (fight.length && s.inputs.length) combat.push({step:i+1,voice:roles.includes('narrator')?'C_erzaehlt':roles.includes('comment')?'B_kommentar':'A_mechanisch',
    comment:roles.includes('comment'),commentMs:s.calls.filter(c=>c.role==='comment').map(c=>c.response.ms),
    panel:(s.visible.latest||'').slice(0,160),ms:s.ms,calls:roles.length-roles.filter(x=>x==='player').length,
    tokens:s.calls.filter(c=>c.role!=='player').reduce((a,c)=>a+c.response.tokens,0),ended:fight.some(e=>e.d.outcome?.ended),pcDead:fight.some(e=>e.d.outcome?.ended?.pc_dead)});
  const flags=[...new Set(ev.filter(e=>['extract.failed','delta.rejected','cmd.expired'].includes(e.t)).map(e=>e.t))];
  if (s.unsent) flags.push('unsent');
  if (s.inputs.length || s.unsent) rows.push({step:i+1,kind:s.action.kind==='text'?'text':'hud',action:s.action.kind==='text'?s.action.text:(s.action.label||'').split('\n')[0]+(s.action.value!==undefined?' ='+s.action.value:''),
    note:String(s.decision.note||'').slice(0,240),inputs,plan,cmds,roles:roles.join(','),flags,unsent:s.unsent||null,
    events:Object.entries(ev.reduce((a,e)=>(a[e.t]=(a[e.t]||0)+1,a),{})).map(([k,v])=>k+(v>1?'×'+v:'')).join(' '),
    coin:coin.map(e=>e.d.delta+' '+(e.d.why||'')).join('; '),quest:ev.filter(e=>e.t==='quest.status').map(e=>e.d.id.replace('quest.','')+':'+e.d.from+'>'+e.d.to).join('; '),
    reply:(s.visible.latest||'').replace(/\s+/g,' ').slice(0,500),ms:s.ms});
}
const {state}=foldChat(chat);
const pc=state.entities?.pc?.sheet||{};
const allEv=chat.flatMap(messageEvents);
const count=t=>allEv.filter(e=>e.t===t).length;
const summary={file,campaign:r.head.campaign,complete:!!r.end,steps:r.steps.length,
  inputs:rows.filter(x=>x.inputs.length).length,inputEntries:r.steps.reduce((a,s)=>a+s.inputs.length,0),
  hud:rows.filter(x=>x.kind==='hud'&&x.inputs.length).length,text:rows.filter(x=>x.kind==='text'&&x.inputs.length).length,unsent:rows.filter(x=>x.unsent).length,
  localSteps:r.steps.filter(s=>s.local).length,pcDead:allEv.some(e=>e.t==='outcome.recorded'&&e.d.outcome?.ended?.pc_dead),
  level:pc.level,xp:pc.xp,gold:pc.gold,hp:pc.hp,cls:pc.class,status:state.entities?.pc?.status,skills:Object.keys(pc.skills||{}),equipment:pc.equipment,inventory:pc.inventory,party:allEv.filter(e=>e.t==='party.member').map(e=>e.d.who+':'+e.d.mode),guild:state.guild?.membership?.rank??null,
  extractFailed:count('extract.failed'),deltaRejected:count('delta.rejected'),questStatus:allEv.filter(e=>e.t==='quest.status').map(e=>e.d.id.replace('quest.','')+':'+e.d.to),
  combatInputs:combat.length,voices:combat.reduce((a,c)=>(a[c.voice]=(a[c.voice]||0)+1,a),{}),
  eventTypes:allEv.reduce((a,e)=>(a[e.t]=(a[e.t]||0)+1,a),{}),
  calls:r.steps.flatMap(s=>s.calls).reduce((a,c)=>{const m=a[c.role]??={n:0,usd:0,tokens:0,ms:0,length:0,empty:0};m.n++;m.usd+=c.response.usd;m.tokens+=c.response.tokens;m.ms+=c.response.ms;if(c.response.finish==='length')m.length++;if(!c.response.text.trim())m.empty++;return a},{}),
  elapsedMin:Math.round(r.steps.reduce((a,s)=>a+s.ms,0)/600)/100};
fs.writeFileSync(out+'.inputs.json',JSON.stringify(rows,null,1));
fs.writeFileSync(out+'.trade.json',JSON.stringify(trade,null,1));
fs.writeFileSync(out+'.combat.json',JSON.stringify(combat,null,1));
fs.writeFileSync(out+'.summary.json',JSON.stringify(summary,null,1));
fs.writeFileSync(out+'.state.json',JSON.stringify(state));
console.log(JSON.stringify({...summary,eventTypes:undefined,calls:undefined}));
