// Aggregate self time (and inclusive time) per function from a .cpuprofile
import fs from 'node:fs';
const p=JSON.parse(fs.readFileSync(process.argv[2]));
const byId=new Map(p.nodes.map(n=>[n.id,n]));
const parent=new Map(); for(const n of p.nodes) for(const c of n.children||[]) parent.set(c,n.id);
const dt=p.timeDeltas; const self=new Map();
for(let k=0;k<p.samples.length;k++){ const id=p.samples[k]; self.set(id,(self.get(id)||0)+(dt[k]||0)); }
const key=n=>`${n.callFrame.functionName||'(anon)'} ${n.callFrame.url.replace(/^.*avereth-engine\//,'').replace(/^file:\/\/.*E-performance\//,'harness/')}:${n.callFrame.lineNumber+1}`;
const S=new Map(), I=new Map(); let total=0;
for(const [id,t] of self){ total+=t; const n=byId.get(id); S.set(key(n),(S.get(key(n))||0)+t);
  const seen=new Set(); let c=id; while(c!=null){ const kk=key(byId.get(c)); if(!seen.has(kk)){ I.set(kk,(I.get(kk)||0)+t); seen.add(kk);} c=parent.get(c);} }
const top=(m,n)=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>`${(v/1000).toFixed(0).padStart(6)} ms ${(100*v/total).toFixed(1).padStart(5)}%  ${k}`).join('\n');
console.log('total sampled',(total/1000).toFixed(0),'ms\nTOP SELF\n'+top(S,Number(process.argv[3]||30)));
const filt=process.argv[4]?new RegExp(process.argv[4]):/src\//;
console.log('\nTOP INCLUSIVE (filtered '+filt+')\n'+top(new Map([...I].filter(([k])=>filt.test(k))),Number(process.argv[3]||30)));
