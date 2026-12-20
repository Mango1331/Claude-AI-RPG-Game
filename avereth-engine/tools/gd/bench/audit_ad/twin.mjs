// Isolate the prepared critical chance for Twin Fang in the bear cells only.
// During exactly the counter phase cap player crit at the unmodified number.
// This still exceeds both possible creature chances. No skill or gear is changed.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {load,fingerprint} from '../../../sim/combat.mjs';
import {feSkillCrit,runCombat,terminal} from '../../../../src/combat.js';
import {Dice} from '../../../../src/rng.js';
import {start,pick,view} from '../combat/harness.mjs';
import {options} from '../combat/choices.mjs';
import {arm,signal,disarm} from '../combat/signature.mjs';

const c=await load(), original=c.rules.fe.combat;
const raw=JSON.parse(readFileSync(new URL('../combat/pairs.json',import.meta.url)));
const rows=[];
for(const cell of raw.cells.filter(x=>x.style==='dagger'&&x.sc.opponent.anchor==='bear'))for(const p of cell.pairs){
    const sc=cell.sc,ctx=start(c,sc,p.seed);
    while(!signal(ctx)){
        const first=runCombat(ctx,{phase:pick(view(ctx),'protect')});
        assert.equal(first.stopped,'pc_turn');
    }
    const phase=options(view(ctx)).counter;
    assert.equal(phase[0].skill,'rogue.twin_fang');
    assert.equal(phase.length,1);
    const skill=c.skills.get(phase[0].skill);
    const normal=feSkillCrit({...ctx.state,encounter:ctx.enc},c,skill).chance;
    const cap=Math.round(100*normal);
    assert.ok(cap>Math.max(original.elite,original.boss)&&cap<original.cap);
    const modified={...c,rules:{...c.rules,fe:{...c.rules.fe,combat:{...original,cap}}}};
    const pair=[c,modified].map(content=>{
        const sim={...ctx,content,enc:structuredClone(ctx.enc),dice:new Dice(ctx.dice.seed,ctx.dice.n)};
        const ticket=arm(sim,phase);
        assert.ok(ticket.counter);
        const turn=runCombat(sim,{phase});disarm(sim,ticket);
        sim.content=c;
        const hits=turn.records[0].strikes;
        assert.ok(hits.every(x=>x.steps.some(t=>t.includes('+25% prepared'))));
        assert.ok(hits.every(x=>(x.crit?.chance??x.crit_chance)===(content===c?Math.min(original.cap,cap+10)/100:normal)),JSON.stringify({seed:p.seed,cap,normal,hits,usual:content===c}));
        for(const hit of turn.records.filter(x=>x.actor==='foe0').flatMap(x=>x.strikes||[]))
            assert.ok((hit.crit?.chance??hit.crit_chance??0)<normal);
        while(!terminal(sim.enc)){
            assert.ok(sim.enc.round<40);
            const r=runCombat(sim,{phase:pick(view(sim),'protect')});
            assert.ok(!r.illegal);
        }
        const {pc,foe0}=sim.enc.combatants;
        assert.notEqual(pc.current.hp===0,foe0.current.hp===0);
        return {hp:+(100*pc.current.hp/pc.fixed.max_hp).toFixed(3),
            checks:hits.map(h=>h.crit?.chance??h.crit_chance),rolls:hits.map(h=>h.crit_roll),
            critical:hits.filter(h=>h.crit).length};
    });
    const [usual,control]=pair;
    assert.equal(usual.hp,p.out.V2_counter[1]);
    assert.deepEqual(usual.rolls,control.rolls);
    rows.push({seed:p.seed,rank:cell.rank,usual,control});
}
const n=f=>rows.filter(f).length;
const summary={n:rows.length,bothHits:n(x=>x.usual.checks.length===2),
    changedCrit:n(x=>x.usual.critical!==x.control.critical),hpBetter:n(x=>x.usual.hp>x.control.hp),
    hpWorse:n(x=>x.usual.hp<x.control.hp),usualWins:n(x=>x.usual.hp>0),controlWins:n(x=>x.control.hp>0),
    newWins:n(x=>x.usual.hp>0&&x.control.hp===0),lost:n(x=>x.usual.hp===0&&x.control.hp>0)};
writeFileSync(new URL('twin.json',import.meta.url),JSON.stringify({source:fingerprint(),summary,rows},null,1)+'\n');
console.log(summary);
