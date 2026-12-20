// P5: Does the approach matter? Open engage vs true ambush (opening action), and start band.
const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
import {load,character,C,Dice,policies,KITS,stats,knownSkills,smart} from './h.mjs';
const {scaleCreature}=await import(ROOT+'/src/npcgen.js');
const c=await load();
function mk(scn,seed,{ambush=false}={}){
 const s=character(c,scn.pc);const ids=[];const a=c.anchors.get(scn.opponent.anchor);
 for(let i=0;i<scn.opponent.count;i++){const id='foe'+i;s.entities[id]={id,kind:'creature',name:a.name,anchor:a.id,profile:scaleCreature(a,scn.opponent.level,scn.opponent.type||'normal',c),status:'alive',location:s.scene.location};ids.push(id);}
 for(const id of ids){s.scene.positions[id]={band:scn.band,cover:'none'};s.scene.awareness[id]=ambush?'unaware':'aware';}
 const dice=new Dice(seed);
 const ctx0={state:s,content:c,dice,c:true};
 // the opening attack: the kit's strongest single attack that reaches with at most a step
 const trigger={actor:'pc',target:ids[0],...(ambush?{}:{engage:true})};
 const enc=C.initEncounter(s,c,dice,trigger,ids.map(id=>({id,side:'hostile'})),'x',{c:true});
 const ctx={...ctx0,enc};
 if(ambush){const act=smart(ctx);const one=act.phase?act.phase.find(x=>x.kind==='attack'):act; if(one.kind!=='attack'){return null;} Object.assign(enc.trigger,{skill:one.skill,target:one.target,move:one.move});}
 else enc.trigger_done=true;
 return ctx;
}
function fight(scn,seed,opt){const ctx=mk(scn,seed,opt);if(!ctx)return null;let r=C.runCombat(ctx,null);if(r.illegal)return {illegal:r.illegal};let s=0;
 while(!C.terminal(ctx.enc)&&s++<120){const x=C.runCombat(ctx,policies.smart(ctx));if(x.illegal)C.runCombat(ctx,policies.basic(ctx));}
 const pc=ctx.enc.combatants.pc;return {win:!pc.current.defeated,hp:(pc.fixed.max_hp-pc.current.hp)/pc.fixed.max_hp,rounds:ctx.enc.round};}
const scen=[['shield',5,'goblin',3],['longsword',5,'boar',2],['runebook',10,'skeleton',3],['dagger',5,'wolf',3],['bow',10,'bear',1,'elite'],['staff',10,'ogre',1],['dagger',10,'goblin',2],['bow',5,'goblin_shaman',2]];
for(const [kit,L,a,n,type] of scen)for(const band of ['ENGAGED','SHORT','MEDIUM','LONG']){
 const scn={pc:{...KITS[kit],level:L},opponent:{anchor:a,level:L,count:n,type:type||'normal'},band};
 const res={};for(const amb of [false,true]){const rs=[];for(let s=0;s<40;s++){const r=fight(scn,500+s,{ambush:amb});if(r&&!r.illegal)rs.push(r);}
  res[amb?'amb':'open']=rs.length?`win ${Math.round(100*rs.filter(r=>r.win).length/rs.length)}% hp-${Math.round(100*stats(rs.map(r=>r.hp)).mean)}% r${stats(rs.map(r=>r.rounds)).mean}`:'n/a';}
 console.log(`${kit} L${L} vs ${a}x${n}${type?'-'+type:''} @${band.padEnd(7)} open: ${res.open.padEnd(28)} ambush: ${res.amb}`);
}
