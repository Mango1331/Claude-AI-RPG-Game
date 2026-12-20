import fs from 'node:fs';
const rows=JSON.parse(fs.readFileSync('/tmp/claude-0/s/406437854696/scratchpad/gd1/kampf/p1.json'));
console.log('rows',rows.length);
const ext=rows.filter(r=>r.win===0||r.win===1).length; console.log('0/100 cells',ext, (ext/rows.length).toFixed(3));
// excluding trivial: cells where all policies 100% win
const byPol={};for(const r of rows){(byPol[r.pol]??=[]).push(r);}
for(const [p,rs] of Object.entries(byPol)){const m=rs.reduce((a,r)=>a+r.rounds.mean,0)/rs.length,sd=rs.reduce((a,r)=>a+r.rounds.sd,0)/rs.length,w=rs.reduce((a,r)=>a+r.win,0)/rs.length,hsd=rs.reduce((a,r)=>a+r.hp.sd,0)/rs.length;console.log(p,'rounds',m.toFixed(2),'sd',sd.toFixed(2),'win',(w*100).toFixed(1),'hpsd',hsd.toFixed(2), 'ext',rs.filter(r=>r.win===0||r.win===1).length/rs.length);}
// distribution of rounds mean
const rm=rows.map(r=>r.rounds.mean).sort((a,b)=>a-b);console.log('round means min/med/max',rm[0],rm[rm.length>>1],rm.at(-1));
const rsd=rows.map(r=>r.rounds.sd).sort((a,b)=>a-b);console.log('round sd med/p90/max',rsd[rsd.length>>1],rsd[Math.floor(rsd.length*.9)],rsd.at(-1));
// cells with win=1 and win=0 share
console.log('win1',rows.filter(r=>r.win===1).length,'win0',rows.filter(r=>r.win===0).length);
// smart, L10 kit wins
for(const k of ['shield','longsword','runebook','staff','dagger','bow']){const rs=rows.filter(r=>r.kit===k&&r.L===10&&r.pol==='smart');console.log(k,(rs.reduce((a,r)=>a+r.win,0)/rs.length*100).toFixed(1), rs.map(r=>r.foe+':'+r.win.toFixed(2)).join(' '));}
// resource vs skill identical?
let same=0,diff=0;for(const r of rows.filter(r=>r.pol==='resource')){const s=rows.find(x=>x.pol==='skill'&&x.kit===r.kit&&x.L===r.L&&x.foe===r.foe);if(s.win===r.win&&s.rounds.mean===r.rounds.mean&&s.hp.mean===r.hp.mean)same++;else diff++;}console.log('resource==skill',same,diff);
// sta/mp left smart
for(const k of ['shield','longsword','runebook','staff','dagger','bow']){const rs=rows.filter(r=>r.kit===k&&r.pol==='smart'&&r.win>0);console.log(k,'sta',(rs.reduce((a,r)=>a+r.staLeft.mean,0)/rs.length).toFixed(0),'mp',(rs.reduce((a,r)=>a+r.mpLeft.mean,0)/rs.length).toFixed(0));}
