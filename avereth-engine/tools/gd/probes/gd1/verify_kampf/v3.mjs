const H=await import('/tmp/claude-0/s/406437854696/scratchpad/gd1/kampf/h.mjs');
const c=await H.load();
for(const [kit,a,n,t] of [['runebook','bear',1,'boss'],['staff','goblin',3,'normal']]){
 const sc={id:'x',pc:{...H.KITS[kit],level:1},opponent:{anchor:a,level:1,count:n,type:t},band:'MEDIUM'};
 for(const p of ['skill','resource']){const r=H.run(c,sc,1000,H.policies[p]);console.log(kit,a,p,r.outcome,r.rounds,'mp',r.mp,'/',r.maxMp,r.pcActions.join(','));}
}
