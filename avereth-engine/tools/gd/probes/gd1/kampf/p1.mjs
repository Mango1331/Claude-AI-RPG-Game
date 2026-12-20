import fs from 'node:fs';
import {load,run,policies,KITS,stats} from './h.mjs';
const c=await load();
const kits=['shield','longsword','runebook','staff','dagger','bow'];
const levels=[1,5,10,15,22];
const foes=[['wolf',1,'normal'],['wolf',3,'normal'],['boar',2,'normal'],['goblin',3,'normal'],['skeleton',3,'normal'],['bear',1,'normal'],['bear',1,'elite'],['armored_beast',1,'normal'],['spirit',1,'normal'],['goblin_shaman',2,'normal'],['ogre',1,'normal'],['bear',1,'boss']];
const pols=['basic','skill','defensive','resource','smart'];
const N=30,rows=[];
for(const kit of kits)for(const L of levels)for(const [a,n,type] of foes){
 const sc={id:'x',pc:{...KITS[kit],level:L},opponent:{anchor:a,level:L,count:n,type},band:'MEDIUM'};
 const byPol={};
 for(const p of pols){const rs=[];for(let s=0;s<N;s++){const r=run(c,sc,1000+s,policies[p]);delete r.ctx;rs.push(r);}byPol[p]=rs;}
 for(const p of pols){const rs=byPol[p];const w=rs.filter(r=>r.outcome==='win').length,l=rs.filter(r=>r.outcome==='loss').length;
  rows.push({kit,L,foe:`${a}x${n}${type!=='normal'?'-'+type:''}`,pol:p,win:w/N,loss:l/N,rounds:stats(rs.map(r=>r.rounds)),hp:stats(rs.map(r=>+(r.hpPct*100).toFixed(1))),staLeft:stats(rs.map(r=>Math.round(100*r.sta/r.maxSta))),mpLeft:stats(rs.map(r=>r.maxMp?Math.round(100*r.mp/r.maxMp):100)),crits:rs.reduce((a,r)=>a+r.crits,0)/N,acts:[...new Set(rs.flatMap(r=>r.pcActions))]});}
 // paired: outcome divergence between policies
 const best=pols.map(p=>[p,byPol[p].filter(r=>r.outcome==='win').length]).sort((a,b)=>b[1]-a[1]);
 process.stdout.write('.');
}
fs.writeFileSync('p1.json',JSON.stringify(rows));
console.log('\nrows',rows.length);
