// P2: How many real options does a PC turn offer? Enumerate legal phases, roll out with the smart policy, compare values.
import fs from 'node:fs';
import {load,setup,C,Dice,smart,knownSkills,hostiles,KITS} from './h.mjs';
const c=await load();
const clone=ctx=>({...ctx,enc:structuredClone(ctx.enc),state:structuredClone(ctx.state),dice:new Dice(ctx.dice.seed,ctx.dice.n)});
function legal(ctx,act){const t=clone(ctx);const r=C.runCombat(t,act);return !(r.illegal||r.stopped==='illegal');}
function options(ctx){
 const ks=knownSkills(ctx),foes=hostiles(ctx);const atk=ks.filter(k=>k.attack),non=ks.filter(k=>!k.attack);
 const minors=[...non.map(k=>({kind:'skill',skill:k.id})),{kind:'move',dir:'away'},{kind:'move',dir:'closer'}];
 const opts=[];
 for(const k of atk)for(const t of foes){
  opts.push({kind:'attack',skill:k.id,target:t.id});
  opts.push({kind:'attack',skill:k.id,target:t.id,move:'closer'});
  for(const m of minors){opts.push({phase:[m,{kind:'attack',skill:k.id,target:t.id}]});opts.push({phase:[{kind:'attack',skill:k.id,target:t.id},m]});}
 }
 for(const k of non)opts.push({kind:'skill',skill:k.id});
 opts.push({kind:'move',dir:'away'},{kind:'move',dir:'closer',target:foes[0]?.id},{kind:'sprint',dir:'away'},{kind:'flee'},{kind:'hold'});
 const seen=new Set(),out=[];
 for(const o of opts){if(!legal(ctx,o))continue;
  // dedupe by resulting state fingerprint (same effect = same option)
  const t=clone(ctx);C.runCombat(t,o);const fp=JSON.stringify(Object.values(t.enc.combatants).map(x=>[x.current.hp,x.current.sta,x.current.mp,x.current.effects?.map(e=>e.kind+e.value+e.pct),t.enc.line?.x?.[x.id]]));
  if(seen.has(fp))continue;seen.add(fp);out.push(o);}
 return out;
}
function rollout(ctx,K=8){let v=0;for(let k=0;k<K;k++){const t={...clone(ctx),dice:new Dice(ctx.dice.seed+7919*(k+1),ctx.dice.n)};let s=0;while(!C.terminal(t.enc)&&s++<80){const r=C.runCombat(t,smart(t));if(r.illegal)break;}
 const pc=t.enc.combatants.pc;v+= pc.current.defeated?-1: pc.current.escaped?-0.5: (pc.current.hp/pc.fixed.max_hp);}return v/K;}
const label=o=>o.phase?o.phase.map(x=>x.skill||x.kind+(x.dir?':'+x.dir:'')).join('+'):(o.skill||o.kind)+(o.move?'+step':'')+(o.dir?':'+o.dir:'');
const scen=[
 ['shield L5 vs goblin x3',{...KITS.shield,level:5},['goblin',5,3]],
 ['longsword L5 vs boar x2',{...KITS.longsword,level:5},['boar',5,2]],
 ['dagger L5 vs bear elite',{...KITS.dagger,level:5},['bear',5,1,'elite']],
 ['runebook L10 vs skeleton x3',{...KITS.runebook,level:10},['skeleton',10,3]],
 ['staff L10 vs ogre',{...KITS.staff,level:10},['ogre',10,1]],
 ['bow L10 vs goblin_shaman x2',{...KITS.bow,level:10},['goblin_shaman',10,2]],
];
const res=[];
for(const [name,pc,[a,L,n,type]] of scen){
 for(const seed of [11,12]){
 const sc={id:'x',pc,opponent:{anchor:a,level:L,count:n,type:type||'normal'},band:'MEDIUM'};
 const ctx=setup(c,sc,seed);ctx.enc.trigger_done=true;C.runCombat(ctx,null);
 let turn=0;
 while(!C.terminal(ctx.enc)&&turn<12){turn++;
  const opts=options(ctx);const vals=opts.map(o=>{const t=clone(ctx);C.runCombat(t,o);return {o:label(o),v:+rollout(t).toFixed(3)};}).sort((x,y)=>y.v-x.v);
  const best=vals[0].v;const near=vals.filter(x=>best-x.v<=0.03).length;const pick=label(smart(ctx));
  const pickV=vals.find(x=>x.o===pick)?.v;
  res.push({name,seed,turn,nOpts:opts.length,nearBest:near,best:vals[0].o,bestV:best,worstV:vals.at(-1).v,median:vals[Math.floor(vals.length/2)].v,smartPick:pick,smartV:pickV,top:vals.slice(0,5)});
  console.log(name,'s'+seed,'T'+turn,'opts',opts.length,'near-best',near,'best',vals[0].o,best,'| smart',pick,pickV,'| median',vals[Math.floor(vals.length/2)].v,'worst',vals.at(-1).v);
  C.runCombat(ctx,smart(ctx));
 }}
}
fs.writeFileSync('p2.json',JSON.stringify(res,null,1));
