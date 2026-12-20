import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {campaign} from './patch8_lib.js';
import {nativeAction} from '../../src/v4/native_actions.js';
import {playerTurnV4} from '../../src/v4/turn.js';
const c=await loadProductContent();
const base=(await campaign(c,{seed:7})).state();
base.clock.minute=1095;
const pause=(s,parts)=>playerTurnV4(s,c,'I take a break',{c:true,msg:20,commands:parts.map((minutes,i)=>({
    type:'activity',kind:'rest',minutes,seq:i+1,quote:'I take a break'
}))});
const rolls=r=>r.events.filter(e=>e.t==='pulse.rolled');
test('A pre-planned evening including its night has one decision, cut mapped to the right step',()=>{
    let late=0;
    for(let i=1;i<=128;i++) {
        const s=structuredClone(base);
        s.rng.seed=s.meta.seed=i;
        const a=pause(s,[480]), b=pause(s,[15,60,405]);
        assert.equal(rolls(b).length,1);
        assert.equal(a.state.clock.minute,b.state.clock.minute);
        assert.equal(rolls(a)[0].d.phase,rolls(b)[0].d.phase);
        if(rolls(b)[0].d.interrupt?.seq>1) {
            assert.equal(b.state.pulse.pause,null);
            late++;
        }
    }
    assert.ok(late>0);
});
test('Repeated positive pauses continue a block even across days, no new hourly rolls',()=>{
    let s=structuredClone(base), count=0;
    for (const m of [60,60,360,1440,1440]) {
        const r=nativeAction(s,c,'#rest '+m,20);
        assert.ok(!rolls(r)[0]?.d.interrupt);
        count+=rolls(r).length;
        s=r.state;
    }
    assert.equal(count,1);
    assert.equal(s.clock.minute,base.clock.minute+3360);
});
