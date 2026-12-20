import {load,setup,choose} from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
import {runCombat,terminal,attackAction,alive} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/combat.js';
import {Dice} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/rng.js';
import {skillOf} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/content.js';
const c=await load();
const b=JSON.parse((await import('node:fs')).readFileSync('/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/baseline.json','utf8'));
for (const id of ['warrior-0-1-wolf-0-1-MEDIUM','warrior-0-10-wolf-0-1-MEDIUM']){
const sc=b.scenarios.find(s=>s.id===id);
const ctx=setup(c,sc,100);
console.log(id,'round',ctx.enc.round,'positions',JSON.stringify(ctx.state.scene.positions),'order',ctx.enc.order||Object.keys(ctx.enc.combatants));
const me=ctx.enc.combatants.pc;const known=Object.keys(me.fixed.actions);console.log('known',known);
const target=Object.values(ctx.enc.combatants).find(x=>x.side==='hostile'&&alive(x));
for(const k of known){const trial={...ctx,enc:structuredClone(ctx.enc),state:structuredClone(ctx.state),dice:new Dice(ctx.dice.seed,ctx.dice.n)};const r=attackAction(trial,'pc',target.id,k,{move:'closer'});console.log(' ',k,r.illegal||'ok');}
console.log('choice',choose(ctx,sc.tactic));
console.log('log',ctx.enc.log.map(r=>[r.actor,r.kind,r.skill,r.band||'']).slice(0,6));
}
