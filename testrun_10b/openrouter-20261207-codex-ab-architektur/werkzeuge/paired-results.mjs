import fs from 'node:fs';
import path from 'node:path';
import {localSceneDelta} from '../B1/avereth-engine/src/v4/scene_effects.js';
const d='analysis/extraktorpaare';
const read=p=>fs.readFileSync(p,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const ledger=read('meter/ledger.jsonl'), totals={},table=[];
for(const f of fs.readdirSync(d).filter(f=>/-B[12]\.json$/.test(f)).sort()){
 const x=JSON.parse(fs.readFileSync(path.join(d,f),'utf8')),a=x.arm;
 const rows=x.extraction?.raw?.deltas?.filter(localSceneDelta)||[];
 const explicit=rows.filter(v=>v.stop!=null);
 const invalid=x.rejections.filter(e=>e.rule==='scene_context' && (e.reason.includes('named stop')||e.reason.includes('reported stop')||e.reason.includes('different stops')));
 const attempts=x.calls.flatMap(c=>c.response?.choices?.[0]?.message?.content?[c.response.choices[0].message.content]:[]);
 let raw=0;for(const ans of attempts){try{raw+=(JSON.parse(ans).deltas||[]).filter(v=>v.stop!=null).length;}catch{}}
 const role=x.calls.map(c=>c.purpose);const r={source:x.rid,turn:x.turn,arm:a,go:Object.values(x.expected).filter(v=>v==='go').length,local:rows.length,explicit:explicit.length,missing:rows.length-explicit.length,invalid:invalid.length,rawStops:raw,calls:role.length,repairs:role.filter(v=>v.endsWith('_repair')).length,recoveries:role.filter(v=>v.endsWith('_recovery')).length,applied:x.extraction?.status==='applied'?1:0,cost:x.calls.reduce((s,c)=>s+(c.response.usage?.cost||0),0),scene:x.after.scene,present:x.after.present.join(' '),targets:x.after.targets.join(' ')};
 table.push(r);const s=totals[a]??={pairs:0};s.pairs++;
 for(const k of ['local','explicit','missing','invalid','rawStops','calls','repairs','recoveries','applied','cost'])s[k]=(s[k]||0)+r[k];
}
if(table.length!==20)throw Error('paired set not complete');
for(const [arm,s] of Object.entries(totals)){
 const ls=ledger.filter(r=>r.run==='X-'+arm && !r.releases);
 s.attempts=ls.length;s.non200=ls.filter(r=>r.status!==200).length;
 for(const k of ['prompt','completion','cached','reasoning'])s[k]=ls.reduce((z,r)=>z+(r[k]??0),0);
 if(Math.abs(s.cost-ls.reduce((z,r)=>z+(r.cost??0),0))>1e-8)throw Error('billing mismatch');
}
const fields=Object.keys(table[0]);fs.writeFileSync(d+'/ergebnisse.tsv',[fields.join('\t'),...table.map(r=>fields.map(k=>r[k]).join('\t'))].join('\n')+'\n');
fs.writeFileSync(d+'/summen.json',JSON.stringify(totals,null,2)+'\n');console.log(totals);
