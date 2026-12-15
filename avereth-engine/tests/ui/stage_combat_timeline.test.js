import test from 'node:test';
import assert from 'node:assert/strict';
import {battleScore, stageSlots} from '../../src/ui/stage/combat-timeline.js';

test('User33 M29/M43 | C moves first but A, B and C retain their shared-lane order at both ends',()=>{
    for (const x of [1,2]) {
        const ids=['pc','a','b','c'];
        const cast=ids.map(id=>({id,x:id==='pc'?0:x}));
        const score=battleScore({cast,timeline:['c','a','b'].flatMap(actor=>[
            {kind:'path',actor,from:x,via:x===2?1:null,to:0,when:'before'},
            {kind:x===2?'sprint':'move',actor}
        ])});
        const slots=stageSlots(cast,score);
        const positions=new Map(slots.initial);
        const order=()=>ids.slice().sort((a,b)=>slots.at(positions.get(a))-slots.at(positions.get(b)));
        assert.deepEqual(order(),ids);
        assert.equal(slots.trips.size,3);
        assert.deepEqual([...slots.trips.keys()].map(b=>b.e.actor),['c','a','b']);
        for (const [b,trip] of slots.trips) {
            assert.deepEqual(trip.map(p=>p.x),x===2?[2,1,0]:[1,0]);
            if (x===2) assert.equal(trip[1].slot,0,'no extra space reserved for nonconcurrent waypoints');
            positions.set(b.e.actor,trip.at(-1));
            assert.equal(new Set([...positions.values()].map(slots.at)).size,4);
        }
        assert.deepEqual(order(),ids);
        assert.deepEqual(ids.map(id=>positions.get(id).slot),[0,1,2,3]);
        assert.deepEqual(slots.initial.get('pc'),positions.get('pc'));
    }
});
