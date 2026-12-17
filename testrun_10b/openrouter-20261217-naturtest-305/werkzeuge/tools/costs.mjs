// Cost per run/phase/role from the ledger, mapped to recordings by campaign id (offline).
import fs from 'node:fs'; import path from 'node:path';
import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
const files=[...fs.readdirSync('rec').filter(f=>f.endsWith('.gz')).map(f=>'rec/'+f)];
const tech=[]; const walk=d=>{for(const f of fs.readdirSync(d)){const p=path.join(d,f); if(fs.statSync(p).isDirectory()) walk(p); else if(p.endsWith('.gz')) tech.push(p);}}; walk('technisch');
const map={};
for (const f of [...files,...tech]) { try { const h=read(f).head.campaign; const k=h.person+'-'+h.id.slice(0,8); (map[k]??=[]).push(path.basename(f,'.gz')+(f.startsWith('technisch')?' (technisch)':'')); } catch(e) {} }
const acc=fs.readFileSync('account.jsonl','utf8').trim().split('\n').map(JSON.parse);
const meta=Object.fromEntries(acc.filter(r=>r.reserve!==undefined).map(r=>[r.id,r]));
const per={}, role={}, phase={};
for (const r of acc.filter(r=>r.usd!==undefined)) { const m=meta[r.id]||{}; const c=m.campaign||'?';
  const run=(map[c]||[c]).join('+'); const real=(map[c]||[]).filter(n=>!n.includes('(technisch)')); const ph=!real.length?'Vorlauf/technisch':/^B\d/.test(real[0])?'B':'A';
  const x=(per[run]??={usd:0,calls:0,roles:{}}); x.usd+=r.usd; x.calls++; x.roles[m.role]=(x.roles[m.role]||0)+r.usd;
  const y=(role[m.role]??={usd:0,calls:0,prompt:0,completion:0,reasoning:0,cached:0}); y.usd+=r.usd; y.calls++; for(const k of ['prompt','completion','reasoning','cached']) y[k]+=r.usage?.[k]||0;
  const z=(phase[ph]??={usd:0,calls:0}); z.usd+=r.usd; z.calls++; }
const rnd=o=>JSON.parse(JSON.stringify(o,(k,v)=>typeof v==='number'&&!Number.isInteger(v)?+v.toFixed(6):v));
console.log(JSON.stringify(rnd({phase,role,perRun:per}),null,1));
