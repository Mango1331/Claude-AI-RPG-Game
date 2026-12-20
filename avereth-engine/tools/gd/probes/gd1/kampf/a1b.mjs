import fs from 'node:fs';
const rows=JSON.parse(fs.readFileSync('p1.json'));
const by=(f)=>{const g={};for(const r of rows)(g[f(r)]??=[]).push(r);return g;};
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
console.log('Per level (all kits, foes):');
for(const [L,g] of Object.entries(by(r=>r.L))){const sm=g.filter(r=>r.pol==='smart');
 console.log(L,'cells0/100',(g.filter(r=>r.win===0||r.win===1).length/g.length*100).toFixed(0)+'%','smartWin',(avg(sm.map(r=>r.win))*100).toFixed(0)+'%','rounds',avg(sm.map(r=>r.rounds.mean)).toFixed(1),'roundsSD',avg(sm.map(r=>r.rounds.sd)).toFixed(2),'hp%',avg(sm.filter(r=>r.win===1).map(r=>r.hp.mean)).toFixed(1),'hpSD',avg(sm.map(r=>r.hp.sd)).toFixed(1),'staLeft',avg(sm.map(r=>r.staLeft.mean)).toFixed(0),'mpLeft',avg(sm.filter(r=>['runebook','staff'].includes(r.kit)).map(r=>r.mpLeft.mean)).toFixed(0));}
console.log('\nPer kit, smart win% by level:');
for(const [k,g] of Object.entries(by(r=>r.kit))){const line=[1,5,10,15,22].map(L=>{const s=g.filter(r=>r.L===L&&r.pol==='smart');return L+':'+(avg(s.map(r=>r.win))*100).toFixed(0);});console.log(k.padEnd(10),line.join(' '));}
console.log('\nPer foe, smart win% by level (avg over kits):');
for(const [k,g] of Object.entries(by(r=>r.foe))){const line=[1,5,10,15,22].map(L=>{const s=g.filter(r=>r.L===L&&r.pol==='smart');return L+':'+(avg(s.map(r=>r.win))*100).toFixed(0)+'/'+avg(s.map(r=>r.rounds.mean)).toFixed(1)+'r';});console.log(k.padEnd(20),line.join('  '));}
console.log('\nPolicy comparison (avg win% over all cells):');
for(const [p,g] of Object.entries(by(r=>r.pol)))console.log(p.padEnd(10),(avg(g.map(r=>r.win))*100).toFixed(1),'hp%',avg(g.map(r=>r.hp.mean)).toFixed(1),'rounds',avg(g.map(r=>r.rounds.mean)).toFixed(2));
// how many groups where the policy matters (>=20pp win spread among non-basic policies)
const G=by(r=>r.kit+'|'+r.L+'|'+r.foe);let m=0,mHP=0,tot=0;for(const g of Object.values(G)){tot++;const nb=g.filter(r=>r.pol!=='basic');const w=nb.map(r=>r.win);if(Math.max(...w)-Math.min(...w)>=0.2)m++;const h=nb.map(r=>r.hp.mean);if(Math.max(...h)-Math.min(...h)>=15)mHP++;}
console.log('\ngroups',tot,'non-basic policies differ >=20pp win:',m,' differ >=15pp HP loss:',mHP);
