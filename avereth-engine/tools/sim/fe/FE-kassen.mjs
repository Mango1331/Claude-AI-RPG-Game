// Aufruf in avereth-engine/ mit extrahiertem Archiv der Rohzeilen unter tools/sim/results/fe/
// node /pfad/FE-kassen.mjs R1_path R2_path R2_invest > /tmp/FE-kassen.json
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const sum=(xs,f)=>xs.reduce((s,x)=>s+(f(x)||0),0);
const med=xs=>{let a=xs.filter(x=>x!=null).sort((a,b)=>a-b),n=a.length;return n?(a[(n-1)>>1]+a[n>>1])/2:null};
const group=(xs,f)=>Object.groupBy(xs,f);
const map=(x,f)=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,f(v)]));
const len=a=>a.length;
const count=(xs,f)=>xs.filter(f).length;
const money=xs=>map(group(xs.flatMap(x=>Object.entries(x.gold_by)),([k])=>k),vs=>sum(vs,([k,v])=>v));
const ranking=xs=>({min:Math.min(...xs),median:med(xs),max:Math.max(...xs)});
const phase=level=>level<8?'F1':level<15?'F2':level<22?'E1':'E2';
const pattern=p=>p.effects?.some(x=>x.startsWith('fe_'));
const masterpiece=p=>pattern(p)&&p.quality==='exceptional'&&p.rank==='E';
const selected=p=>masterpiece(p)&&p.how==='masterpiece';
const freeze=x=>Object.entries(x.fe.actions).filter(([id])=>id.includes('frost_bolt')).reduce((n,[id,v])=>n+v,0);
const learns=x=>x.fe.skills.some(s=>s.id.includes('frost_bolt'));
const spent=x=>-sum(Object.values(x.gold_by),v=>v<0?v:0);
const incoming=x=>sum(Object.values(x.gold_by),v=>v>0?v:0);
const stages=rows=>{
  let out={};
  for(const name of ['F1','F2','E1','E2']){
    const xs=rows.map(x=>x.fe.phases[name]).filter(x=>x&&(x.minutes||Object.keys(x.gold_by).length));
    if(!xs.length) continue;
    const buys=rows.flatMap(x=>x.fe.purchases).filter(x=>phase(x.level)===name);
    out[name]={n:xs.length,money:money(xs),income:sum(xs,incoming),spent:sum(xs,spent),
      end:ranking(xs.map(x=>x.end_gold)),net:med(xs.map(x=>x.end_gold-x.start_gold)),
      purchases:map(group(buys,x=>x.kind),len),patterns:count(buys,pattern)};
  }
  return out;
};
const metrics=xs=>{
  const purchases=xs.flatMap(x=>x.fe.purchases);
  const owning=f=>count(xs,x=>x.fe.purchases.some(f));
  const first=f=>med(xs.map(x=>x.fe.purchases.find(f)?.level));
  const jobs=xs.flatMap(x=>x.contract_log).filter(x=>!x.reverted && x.pay_gross>0);
  return {n:xs.length,goals:count(xs,x=>x.level>=x.spec.stop_level),ended:map(group(xs,x=>x.ended),len),gold:ranking(xs.map(x=>x.gold)),
    money:money(xs),income:sum(xs,incoming),spent:sum(xs,spent),deaths:sum(xs,x=>x.deaths),inputs:med(xs.map(x=>x.inputs)),
    unmetPotion:count(xs,x=>x.unmet?.potions>0),noGear:count(xs,x=>!x.fe.purchases.some(p=>p.kind==='gear')),
    firstGear:first(p=>p.kind==='gear'),firstPattern:first(pattern),
    patterns:owning(pattern),patternCounts:map(group(purchases.filter(pattern),p=>p.effects.find(x=>x.startsWith('fe_'))),len),
    Egear:owning(p=>p.kind==='gear'&&(p.rank==='E'||p.what.includes('E-Rank'))),
    masterpieces:owning(masterpiece),firstMasterpiece:first(masterpiece), selected:owning(selected), firstSelected:first(selected),
    special:map(group(purchases.filter(masterpiece),p=>p.effects.find(x=>x.startsWith('fe_'))),len),
    follow:map(group(xs,x=>x.follow_up?.outcome??'none'),len),
    learnings:map(group(xs,x=>x.cls),ys=>{const frost=ys.flatMap(y=>y.fe.skills.filter(s=>s.id.includes('frost_bolt')).map(s=>y.fe.actions[s.id]||0));return {count:frost.length,used:count(frost,n=>n>0),uses:sum(frost,n=>n)}}),
    refusedEquip:count(purchases,p=>p.equipped===false),potions:count(purchases,p=>p.kind==='potion'),
    books:owning(p=>p.kind==='manual'),stones:owning(p=>p.kind==='study'),learned:count(xs,learns),frostUsers:count(xs,x=>freeze(x)>0),frostUses:sum(xs,freeze),
    cls:map(group(xs,x=>x.cls),ys=>({n:ys.length,gold:med(ys.map(y=>y.gold)),deaths:sum(ys,y=>y.deaths),frostUsers:count(ys,y=>freeze(y)>0),frost:sum(ys,freeze)})),
    jobs:map(group(jobs,x=>x.kind),ys=>({n:ys.length,pay:sum(ys,x=>x.pay),gross:sum(ys,x=>x.pay_gross),minutes:sum(ys,x=>x.minutes)})),stages:stages(xs)};
};
const out={};
for(const key of process.argv.slice(2)){
  const rows=gunzipSync(readFileSync('tools/sim/results/fe/'+key+'/results.jsonl.gz')).toString().trim().split('\n').map(s=>JSON.parse(s));
  if(rows.some(x=>!x.fe)) throw Error('missing metrics '+key);
  out[key]=map(group(rows,x=>x.variant+'/'+(key==='R3_paths'?x.label:x.case.split('|')[0])),metrics);
}
console.log(JSON.stringify(out,null,2));
