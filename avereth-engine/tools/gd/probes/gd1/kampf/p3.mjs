// P3: Integer thresholds. Hits-to-kill (HTK) at variance 0.90 vs 1.10, PC best single attack vs equal-level foe,
// and foe hits-to-kill-PC. Uses the engine's own derived snapshot from setup().
import {load,setup,C,knownSkills,KITS} from './h.mjs';
const c=await load();
const foes=['rat','wolf','boar','goblin','skeleton','bear','armored_beast','spirit','ogre','slime','goblin_shaman'];
let det=0,tot=0;const lines=[];
for(const kit of ['shield','longsword','runebook','staff','dagger','bow'])for(const L of [1,5,10,15,22]){
 const row=[];
 for(const a of foes){
  const sc={id:'x',pc:{...KITS[kit],level:L},opponent:{anchor:a,level:L,count:1},band:'ENGAGED'};
  const ctx=setup(c,sc,1);const pc=ctx.enc.combatants.pc,f=ctx.enc.combatants.foe0;
  // best attack raw
  let best=0,bestName='';
  for(const k of knownSkills(ctx).filter(k=>k.attack&&!k.effects?.some(e=>e.kind==='area'))){
    const at=k.attack;let raw=at.base;for(const t of at.scaling)raw+=pc.fixed.stats[t.stat]*t.coef;raw+=(at.uses==='MATK'?pc.fixed.matk:pc.fixed.atk)*(at.share||0);
    const def=at.damage_type==='magical'?f.fixed.mdef:f.fixed.def;const per=Math.max(raw/(k.strikes||1)-def,raw/(k.strikes||1)*0.1)*(k.strikes||1);
    if(per>best){best=per;bestName=k.name;}}
  const gap=0; // equal level
  const lo=Math.ceil(f.fixed.max_hp/Math.max(1,Math.round(best*1.1))),hi=Math.ceil(f.fixed.max_hp/Math.max(1,Math.round(best*0.9)));
  tot++;if(lo===hi)det++;
  // foe vs pc
  const fa=f.fixed.atk,pdef=(f.fixed.attack.damage_type==='magical'?pc.fixed.mdef:pc.fixed.def);
  const fd=Math.max(fa-pdef,fa*0.1);const fk=Math.ceil(pc.fixed.max_hp/Math.max(1,Math.round(fd)));
  row.push(`${a}:${lo===hi?lo:lo+'-'+hi}/${fk}`);
 }
 lines.push(`${kit.padEnd(9)} L${String(L).padEnd(2)} ` + row.join(' '));
}
console.log('Format foe: PC-HTK (var 1.1..0.9) / foe hits needed on PC (avg variance)');
console.log(lines.join('\n'));
console.log('deterministic HTK (same at var .9 and 1.1):',det,'/',tot);
