// Aufruf in avereth-engine: node /pfad/F2-kassen.mjs S_path S_price > /tmp/kassen.json
// Auch für weitere adventure.run-Archive. Jede Zeile geht genau einmal in ihre Strategiegruppe ein.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
const sum=(xs,f=x=>x)=>xs.reduce((s,x)=>s+Number(f(x) || 0),0);
const count=(xs,f)=>xs.filter(f).length;
const by=(xs,k)=>Object.groupBy(xs,k);
const map=(x,f)=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,f(v,k)]));
const quartiles=(xs,f=x=>x)=>{
  const a=xs.map(f).filter(x=>Number.isFinite(x)).sort((a,b)=>a-b);
  if(!a.length)return null;
  return [.25,.5,.75].map(p=>{const z=p*(a.length-1),lo=Math.floor(z);return a[lo]+(z-lo)*(a[Math.ceil(z)]-a[lo])});
};
const interval=(n,d)=>{
  if(!d)return null;
  const z=1.96,t=n/d+z*z/(2*d),l=z*Math.sqrt((n/d)*(1-n/d)/d+z*z/(4*d*d));
  return [-l,l].map(x=>+((t+x)/(1+z*z/d)).toFixed(4));
};
const bucket=r=>[r.variant,r.spec.strategy||r.strategy,r.label].join('/');
const ledger=rs=>map(by(rs.flatMap(r=>Object.entries(r.gold_by)),([k])=>k),vs=>sum(vs,([k,v])=>v));
const modifier=x=>x?.patches?.find(p=>p.target==='rules.json:fe')?.set;
function take(row) {
  const {status,seed,rep,pair,variant,cls,spec,label,gold,inputs,level,deaths,start_gold,start,potions_left,unmet,fe,gold_by,attempts,failed}=row;
  const id=[cls,pair,rep,seed].join('/');
  assert.equal(status,'ok',id);
  assert.equal(gold,start_gold+sum(Object.values(gold_by)),id);
  const items=fe.purchases.filter(p=>p.kind==='potion'), buys=items.filter(p=>p.what==='Healing Potion');
  const equipment=fe.purchases.filter(p=>p.kind==='gear');
  const mp=count(items,x=>x.what==='mp'),sta=count(items,x=>x.what==='sta');
  assert.equal(items.length,buys.length+mp+sta,id);
  const firstPrice=buys[0]?.price;
  const spent=sum(items,x=>x.price);
  const potionNet=start.potions+buys.length-potions_left;
  return {id,variant,cls,spec,label,gold,inputs,level,deaths,gold_by,fe,attempts,failed,
    active:fe.active_minutes,dead:deaths>0,goal:level>=spec.stop_level,hp:buys.length,mp,sta,
    hpCost:sum(buys,x=>x.price),spent,unfilled:unmet?.potions||0,goods:equipment.length,
    firstGear:equipment[0]?.level,firstGearInput:equipment[0]?.input,firstPrice,potionNet,pcFirstDeath:row.first_death?.pc_level,
    left:potions_left,between:row.potions_between,items:fe.actions.item||0,
    error:spent!==-(gold_by.consumable||0),master:equipment.some(x=>x.quality==='exceptional'&&x.rank==='E'&&x.effects?.some(y=>y.startsWith('fe_'))),
    E:equipment.some(x=>x.rank==='E'||x.what.includes('E-Rank')),
    purchase:JSON.stringify(items.map(x=>[x.what,x.price,x.level,x.input]))};
}
function summary(rs){
  const n=rs.length, dead=count(rs,x=>x.dead), buyers=count(rs,x=>x.hp);
  const gear=rs.flatMap(x=>x.fe.gear||[]).filter(x=>x.id.startsWith('fe_'));
  const prices=[...new Set(rs.map(x=>x.firstPrice).filter(Boolean))];
  const reserve=rs[0].spec.strategy_overrides?.reserve ?? (['sofortkaeufer','draufgaenger'].includes(rs[0].spec.strategy)?30:null);
  const paid=rs.flatMap(x=>x.fe.skills.map(s=>({...s,cls:x.cls}))).filter(x=>['material','stone'].includes(x.source));
  return {n,goals:count(rs,x=>x.goal),affected:dead,wilson95:interval(dead,n),deaths:sum(rs,x=>x.deaths),
    classes:map(by(rs,x=>x.cls),xs=>({n:xs.length,dead:count(xs,x=>x.dead),hp:sum(xs,x=>x.hp)})),
    input:quartiles(rs,x=>x.inputs),active:quartiles(rs,x=>x.active),firstDeath:quartiles(rs,x=>x.pcFirstDeath),gold:quartiles(rs,x=>x.gold),
    incomeAndSpend:ledger(rs),potion:{hp:sum(rs,x=>x.hp),mp:sum(rs,x=>x.mp),sta:sum(rs,x=>x.sta),
    hpCost:sum(rs,x=>x.hpCost),spent:sum(rs,x=>x.spent),hpBuyers:buyers,
    hpPrices:prices,reserve,
    hpAffordable:reserve!=null&&prices.length===1 ? quartiles(rs,x=>Math.max(0,Math.floor((x.gold-reserve)/prices[0]))) : null,
    hpNetUsed:sum(rs,x=>x.potionNet),
    between:sum(rs,x=>x.between),combatItems:sum(rs,x=>x.items),hpLeft:sum(rs,x=>x.left),
    targetMiss:count(rs,x=>x.unfilled>0),unreconciled:count(rs,x=>x.error)},
    gear:{customers:count(rs,x=>x.goods),firstLevel:quartiles(rs,x=>x.firstGear),firstInput:quartiles(rs,x=>x.firstGearInput),
      E:count(rs,x=>x.E),master:count(rs,x=>x.master),effects:gear.length,used:count(gear,x=>x.uses>0),causal:count(gear,x=>x.causal>0)},
    learned:map(by(paid,x=>x.cls+'/'+x.id),xs=>({n:xs.length,opportunity:count(xs,x=>x.fights>0),used:count(xs,x=>x.uses>0),uses:sum(xs,x=>x.uses)})),
    phases:map(by(rs.flatMap(x=>Object.entries(x.fe.phases)).filter(([,p])=>p.minutes||Object.keys(p.gold_by).length),([k])=>k),vs=>{
      const xs=vs.map(x=>x[1]);return {n:xs.length,gold:quartiles(xs,x=>x.end_gold),ledger:ledger(xs)};
    })};
}
function contrast(a,b){
  const controls=new Map(a.map(r=>[r.id,r]));
  assert.equal(controls.size,a.length);
  assert.equal(new Set(b.map(r=>r.id)).size,b.length);
  const pairs=b.map(y=>[controls.get(y.id),y]).filter(([x])=>x);
  assert.equal(pairs.length,b.length);
  assert.equal(pairs.length,a.length);
  return {n:pairs.length,risk:{new:count(pairs,([x,y])=>!x.dead&&y.dead),avoided:count(pairs,([x,y])=>x.dead&&!y.dead),both:count(pairs,([x,y])=>x.dead&&y.dead)},
    changedBasket:count(pairs,([x,y])=>x.purchase!==y.purchase),changedHPQuantity:count(pairs,([x,y])=>x.hp!==y.hp),
    changedInput:count(pairs,([x,y])=>x.inputs!==y.inputs),changedGold:count(pairs,([x,y])=>x.gold!==y.gold),
    differences:Object.fromEntries(['hp','mp','sta','spent','potionNet','gold','inputs','active','firstGearInput'].map(k=>[k,quartiles(pairs,([x,y])=>y[k]-x[k])]))};
}
const report={};
for(const name of process.argv.slice(2)){
  const read=file=>readFileSync('tools/sim/results/f2/'+name+'/'+file+'.gz');
  const plan=JSON.parse(gunzipSync(read('plan.json'))), bytes=read('results.jsonl');
  assert.equal(plan.config.task,'adventure.run');
  const digest=createHash('sha256').update(bytes).digest('hex');
  assert(readFileSync('tools/sim/results/f2/'+name+'/SHA256SUMS','utf8').includes(digest+'  results.jsonl.gz'));
  const rows=gunzipSync(bytes).toString().trim().split('\n').map(s=>take(JSON.parse(s)));
  const groups=by(rows,bucket),pairs={};
  const failures=count(rows,x=>x.error);
  if(failures) throw Error(name+' has '+failures+' unreconciled potion budgets');
  const match=(a,b)=>{if(groups[a]&&groups[b])pairs[a+' -> '+b]=contrast(groups[a],groups[b])};
  for(const key of Object.keys(groups)){
    const [arm,strategy,label]=key.split('/');
    if(name==='S_price'){
      if(label==='normal')match(key,arm+'/'+strategy+'/supply');
      if(arm.endsWith('M'))match(key,key.replace('M/','B/'));
      if(arm.startsWith('t1B')||arm.startsWith('t1M'))for(const price of [1.5,2])match(key,key.replace('t1','t'+price));
    } else if(name==='S_path' && arm!=='product') match('product/'+strategy+'/'+label,key);
  }
  report[name]={commit:plan.commit,sha256:digest,n:rows.length,
    variants:Object.fromEntries(plan.config.variants.map(x=>[x?.id||'product',{belt:modifier(x)?.belt,economy:modifier(x)?.economy}])),
    groups:map(groups,summary),pairs};
}
console.log(JSON.stringify(report,null,2));
