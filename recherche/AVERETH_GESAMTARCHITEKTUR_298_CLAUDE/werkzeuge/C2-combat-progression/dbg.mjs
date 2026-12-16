import {load,setup,choose} from '/home/user/a0/avereth-engine/tools/sim/combat.mjs';
import {runCombat,attackAction} from '/home/user/a0/avereth-engine/src/combat.js';
import {Dice} from '/home/user/a0/avereth-engine/src/rng.js';
import fs from 'node:fs';
const c=await load();
const cfg=JSON.parse(fs.readFileSync('/home/user/a0/avereth-engine/tools/sim/baseline.json','utf8'));
const sc=cfg.scenarios.find(s=>s.id==='warrior-0-1-wolf-0-1-MEDIUM');
const ctx=setup(c,sc,7);
let r=runCombat(ctx,null); console.log('first',r.stopped, r.records.length);
const me=ctx.enc.combatants.pc; console.log(Object.keys(me.fixed.actions), ctx.enc.line?.x);
for(const sk of Object.keys(me.fixed.actions)){const trial={...ctx,enc:structuredClone(ctx.enc),state:structuredClone(ctx.state),dice:new Dice(ctx.dice.seed,ctx.dice.n)};const x=attackAction(trial,'pc','foe0',sk,{move:'closer'});console.log(sk,x.illegal||'ok');}
const x=attackAction({...ctx,enc:structuredClone(ctx.enc),state:structuredClone(ctx.state),dice:new Dice(ctx.dice.seed,ctx.dice.n)},'pc','foe0','warrior.basic_attack',{});console.log('nomove',x.illegal||'ok');
console.log(choose(ctx,sc.tactic));
