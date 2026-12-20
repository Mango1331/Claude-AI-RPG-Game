import {load,setup,C,smart,KITS} from './h.mjs';
const c=await load();
const sc={id:'x',pc:{...KITS.runebook,level:10},opponent:{anchor:'ogre',level:10,count:1,type:'elite'},band:'MEDIUM'};
for(const mode of ['off','dodge']){
const ctx=setup(c,sc,300);ctx.enc.trigger_done=true;let r=C.runCombat(ctx,null);
const show=r=>r.records.map(x=>`${x.actor}:${x.skill||x.kind}${x.dir?'/'+x.dir:''}${x.change?'['+x.change+']':''}${x.strikes?'('+x.strikes.map(s=>s.final+'→'+s.hp_after).join(',')+')':''}${x.why?' {'+x.why+'}':''}`).join(' | ');
console.log('==',mode,'init:',show(r));
let s=0;while(!C.terminal(ctx.enc)&&s++<10){let act=smart(ctx);
 if(mode==='dodge'&&ctx.enc.round%3===2){const one=act.phase?act.phase.find(x=>x.kind==='attack'):act;act={phase:[{kind:'attack',skill:one.skill,target:one.target},{kind:'move',dir:'away'}]};}
 r=C.runCombat(ctx,act);console.log('R'+ctx.enc.round,JSON.stringify(act).slice(0,120),'=>',r.illegal||'',show(r),'pcHP',ctx.enc.combatants.pc.current.hp);}
}
