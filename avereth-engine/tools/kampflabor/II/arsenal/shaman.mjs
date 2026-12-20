import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {load} from '../../../sim/combat.mjs';
import {attackAction,terminal,distance} from '../../../../src/combat.js';
import {noteUse} from '../../../../src/skills.js';
import {kit,start,choose,step,sorts,builds,armors} from './duel.mjs';

// Probe only the creature's first shot. The canonical turn loop explicitly declares
// move:'closer' here, even when the shot is legal from the current band.
// Verify that reconstructing exactly that declaration reproduces every reference opening.
function opening(run,close) {
    const {ctx}=run, {enc}=ctx;
    assert.ok(enc.ambush && enc.round===0 && enc.trigger.actor==='foe0');
    const r=attackAction(ctx,'foe0','pc',null,{opening:true,autoNormalMove:true,...close&&{move:'closer'}});
    assert.ok(!r.illegal);
    r.note='Opening Action (true Ambush, critical multiplier at least ×1.5)';
    enc.opening=enc.trigger_done=true;
    enc.log.push(r);
    noteUse(ctx,r);
    step(run,null);
    ctx.state.scene={...ctx.state.scene,concealed:[]};
}

function finish(run) {
    const {enc}=run.ctx;
    while(!terminal(enc)) {
        assert.ok(enc.round<40 && enc.current==='pc');
        step(run,choose(run));
    }
    const pc=enc.combatants.pc.current;
    const outcome=pc.defeated?'D':pc.escaped?'F':Object.values(enc.combatants)
        .every(f=>f.id==='pc'||f.current.defeated)?'W':'other';
    assert.ok(['W','D'].includes(outcome));
    return {outcome,hp:pc.hp,swaps:enc.log.filter(r=>r.kind==='switch_weapon').length};
}

const c=await load(),rows=[];
for(const build of Object.keys(builds)) for(const armor of armors) for(const sort of sorts) {
    const f=kit(c,{scene:'veil',opening:'surprised',build,armor,sort,sta:36});
    const row={build,armor,sort};
    for(const mode of ['approach','hold']) for(const policy of ['reload','draw']) {
        const name=mode+'_'+policy;
        const outcomes=[];
        for(let seed=11021;seed<=11044;seed++) {
            const run=start(f,seed,policy);
            if(mode==='approach') {
                step(run,null);
                const control=start(f,seed,policy);
                opening(control,true);
                assert.deepEqual(run.ctx.enc,control.ctx.enc);
                assert.deepEqual(run.ctx.dice,control.ctx.dice);
            } else opening(run,false);
            assert.equal(distance(run.ctx.enc,'foe0','pc'),mode==='approach'?'ENGAGED':'SHORT');
            outcomes.push(finish(run));
        }
        row[name]=outcomes.map(x=>x.outcome).join('');
        row[name+'_hp']=outcomes.reduce((n,x)=>n+x.hp,0);
        row[name+'_swaps']=outcomes.reduce((n,x)=>n+x.swaps,0);
    }
    rows.push(row);
}
writeFileSync(new URL('shaman.csv',import.meta.url),
    [Object.keys(rows[0]),...rows.map(r=>Object.values(r))].map(r=>r.join(',')+'\n').join(''));
for(const k of Object.keys(rows[0]).slice(3))
    console.log(k,rows.reduce((n,r)=>n+(typeof r[k]==='string'?[...r[k]].filter(x=>x==='W').length:r[k]),0));
