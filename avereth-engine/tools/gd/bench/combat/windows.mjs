// Ex post sensitivity of ten actual decision points. Change only dice AFTER
// the displayed cue. These continuations are not additional natural encounters.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {load} from '../../../sim/combat.mjs';
import {runCombat} from '../../../../src/combat.js';
import {Dice} from '../../../../src/rng.js';
import {start,view,pick,play,requireValid,label} from './harness.mjs';
import {options} from './choices.mjs';
import {signal,arm,disarm} from './signature.mjs';

const content=await load();
const read=file=>JSON.parse(readFileSync(new URL(file,import.meta.url)));
const {cells}=read('./pairs.json');
const windows=[];
for(const seed of new Set(read('./mirror.json').map(t=>t.seed))) {
    const cell=cells.find(c=>c.pairs.some(r=>r.seed===seed));
    const ctx=start(content,cell.sc,seed);
    while(!signal(ctx)) {
        const step=runCombat(ctx,{phase:pick(view(ctx),'protect')});
        assert.equal(step.stopped,'pc_turn');
    }
    const choices=options(view(ctx));
    assert.ok(choices.safe && choices.counter);
    const bad=[...choices.counter,...choices.counter];
    // Double attacks have no valid phase and gain nothing. Rejecting a
    // declaration leaves the window available to the player.
    const before=structuredClone(ctx.enc), rolls=ctx.dice.n;
    assert.equal(arm(ctx,bad),null);
    assert.ok(runCombat(ctx,{phase:bad}).illegal);
    assert.deepEqual(ctx.enc,before);
    assert.equal(ctx.dice.n,rolls);
    const rows=[];
    for (let k=0;k<64;k++) {
        const future=710000+windows.length*100+k;
        const row=[future];
        for (const phase of [choices.safe,choices.counter]) {
            const x={...ctx,enc:structuredClone(before),dice:new Dice(future)};
            const ticket=arm(x,phase);
            const first=runCombat(x,{phase});
            disarm(x,ticket);
            assert.ok(!first.illegal);
            const end=requireValid(play(x,y=>pick(y,'protect')));
            assert.ok(['won','dead'].includes(end.outcome));
            row.push(+end.hp.toFixed(3));
        }
        rows.push(row);
    }
    const stats=[1,2].map(i=>({wins:rows.filter(row=>row[i]>0).length,
        meanHp:+(rows.reduce((s,row)=>s+row[i],0)/rows.length).toFixed(2)}));
    const report={seed,style:cell.style,safe:label(choices.safe),counter:label(choices.counter),stats};
    console.log(report);
    windows.push({...report,rows});
}
writeFileSync(new URL('./windows.json',import.meta.url),JSON.stringify({fields:['freshSeed','safeHp%','counterHp%'],windows},null,1)+'\n');
