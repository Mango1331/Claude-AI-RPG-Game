const H=await import('/tmp/claude-0/s/406437854696/scratchpad/gd1/kampf/h.mjs');
const c=await H.load();
const foes=[['wolf',1,'normal'],['wolf',3,'normal'],['boar',2,'normal'],['goblin',3,'normal'],['skeleton',3,'normal'],['bear',1,'normal'],['bear',1,'elite'],['armored_beast',1,'normal'],['spirit',1,'normal'],['goblin_shaman',2,'normal'],['ogre',1,'normal'],['bear',1,'boss']];
for(const kit of ['dagger','shield','bow','runebook'])for(const band of ['ENGAGED','MEDIUM','LONG']){let w=0,n=0;const per=[];
 for(const [a,cnt,type] of foes){let fw=0;for(let s=0;s<20;s++){const r=H.run(c,{id:'x',pc:{...H.KITS[kit],level:10},opponent:{anchor:a,level:10,count:cnt,type},band},1000+s,H.policies.smart);delete r.ctx;if(r.outcome==='win'){w++;fw++;}n++;}per.push(a+cnt+(type[0]!=='n'?type[0]:'')+':'+Math.round(fw/20*100));}
 console.log(kit,band,(100*w/n).toFixed(1),per.join(' '));}
