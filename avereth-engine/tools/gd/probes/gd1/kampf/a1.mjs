import fs from 'node:fs';
const rows=JSON.parse(fs.readFileSync('p1.json'));
const key=r=>`${r.kit}|${r.L}|${r.foe}`;
const groups={};for(const r of rows)(groups[key(r)]??=[]).push(r);
// 1) win table per kit/level/foe with best and worst policy
let out=[];
let decisive=0,all=0,allSame=0,zeroOrHundred=0,cells=0;
const polWins={};
for(const [k,g] of Object.entries(groups)){
 const ws=g.map(r=>r.win);const mx=Math.max(...ws),mn=Math.min(...ws);
 all++; if(mx-mn>=0.2)decisive++; if(mx===mn)allSame++;
 for(const r of g){cells++;if(r.win===0||r.win===1)zeroOrHundred++;}
 const sm=g.find(r=>r.pol==='smart');
 out.push(`${k.padEnd(38)} win ${g.map(r=>r.pol.slice(0,3)+':'+Math.round(r.win*100)).join(' ')} | rounds(smart) ${sm.rounds.mean}±${sm.rounds.sd} | hp%(smart) ${sm.hp.mean}±${sm.hp.sd} | sta ${sm.staLeft.mean} mp ${sm.mpLeft.mean}`);
}
console.log(out.join('\n'));
console.log({groups:all,policySpread20pct:decisive,identicalAcrossPolicies:allSame,cells,cells0or100:zeroOrHundred});
