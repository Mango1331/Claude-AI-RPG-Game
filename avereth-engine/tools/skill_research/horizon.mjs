// Falsification attempt. Compare two first actions with two time horizons.
// Deliberately fixed attack policy afterwards. No opening, XP, loot, host or encounter selection.
import assert from 'node:assert/strict';
import {load, setup, fingerprint} from '../sim/combat.mjs';
import {alive, runCombat, terminal} from '../../src/combat.js';

const c=await load();
const pc={class:'mage',level:4,skills:['mage.arcane_ward','mage.flame_lance'],stats:{INT:1,WIL:1,AGI:1}};
function play(spec,seed,ward) {
    const ctx=setup(c,spec,seed), actor=ctx.enc.combatants.pc;
    const initial=actor.current.mp;
    const actions=[];
    let before, first, absorbed=0, prefix;
    while (!terminal(ctx.enc) && actions.length<40) {
        const foe=Object.values(ctx.enc.combatants).find(f=>f.side==='hostile' && alive(f));
        const act=ward && !actions.length ? {kind:'skill',skill:'mage.arcane_ward'} :
            {kind:'attack',target:foe.id,skill:'mage.flame_lance'};
        const res=runCombat(ctx,act);
        assert.ok(!res.illegal,res.illegal);
        assert.ok(!res.records.some(r=>r.illegal));
        assert.ok(['pc_turn','terminal'].includes(res.stopped));
        const i=res.records.findIndex(x=>x.actor==='pc');
        assert.ok(i>=0,'cell must reach its decision');
        assert.equal(res.records[i].skill,act.skill);
        if (!actions.length) {
            first=actor.current.hp;
            prefix=res.records.slice(0,i);
            const hits=prefix.flatMap(x=>x.strikes||[]).filter(x=>x.target==='pc');
            before=hits.at(-1)?.hp_after??actor.fixed.max_hp;
        }
        for(const hit of res.records.flatMap(x=>x.strikes||[])) if(hit.target==='pc') absorbed+=hit.absorbed;
        actions.push(act.skill);
    }
    assert.ok(terminal(ctx.enc));
    assert.equal(actor,ctx.enc.combatants.pc);
    assert.ok(Number.isFinite(absorbed) && Number.isFinite(before));
    assert.ok(!actor.current.escaped);
    return {before,first,absorbed,prefix,hp:actor.current.hp,mpSpent:initial-actor.current.mp,actions:actions.length};
}
const results=[];
for (const count of [1,2,3]) {
    const spec={pc,opponent:{anchor:'wolf',level:4,count},band:'ENGAGED',id:'wolves.'+count};
    const pairs=[];
    for (let seed=1;seed<=32;seed++) {
        const hit=play(spec,seed,false), shield=play(spec,seed,true);
        assert.deepEqual(hit.prefix,shield.prefix);
        assert.equal(hit.before,shield.before);
        pairs.push({hit,shield});
    }
    const compare=key=>Object.fromEntries([['better',1],['equal',0],['worse',-1]].map(([label,sign])=>
        [label,pairs.filter(({hit,shield})=>Math.sign(shield[key]-hit[key])===sign).length]));
    const summary={count,wardHpAfterFirst:compare('first'),wardHpFinal:compare('hp')};
    for (const k of ['hit','shield']) {
        const rows=pairs.map(p=>p[k]);
        const totals=Object.fromEntries(['before','first','hp','absorbed','mpSpent','actions'].map(key=>
            [key,rows.reduce((n,r)=>n+r[key],0)]));
        summary[k]={totals,survived:rows.filter(r=>r.hp>0).length};
    }
    results.push(summary);
}
console.log(JSON.stringify({pc,seedRange:[1,32],source:fingerprint(),results},null,2));
