import test from 'node:test';
import assert from 'node:assert/strict';
import {weaponAnchors,closeup} from '../../src/ui/stage/combat-contact.js';

test('Grip, point and release follow the live SVG matrix and stage origin',()=>{
    const rig={dataset:{weapon:'sword'},querySelector:selector=>selector.includes('arrow')?
        {getScreenCTM:()=>({e:37,f:44,a:-2,b:.5})}:{getScreenCTM:()=>({a:0,b:1,c:-2,d:0,e:113,f:87})}};
    const face={querySelector:()=>rig};
    const box={x:13,y:7};
    const sword=weaponAnchors(face)(box);
    assert.deepEqual(sword.grip,{x:100,y:80});
    assert.deepEqual(sword.tip,{x:276,y:80});
    rig.dataset.weapon='bow';
    assert.deepEqual(weaponAnchors(face)(box).launch,{x:24,y:37,endX:-146,endY:79.5});
    assert.equal(weaponAnchors({querySelector:()=>null})(box),null);
});

test('Close skeleton contact has no waypoint. Only the intervening figure recedes and all shifts return to zero',()=>{
    const from={f:{weapon:''},place:{x:0},type:'skeleton',height:144,screen:570};
    const to={place:{x:0},screen:225},middle={screen:418},outside={screen:734};
    const b={e:{band:'ENGAGED'},recipe:{fx:'strike'},duration:2190,contact:840};
    const orig=structuredClone([from,to,middle,outside,b]);
    for(const dir of [1,-1]){
        const project=a=>a.screen*dir;
        const frame=t=>closeup(b,t,from,[to],project);
        const meet=frame(840);
        assert.ok(Math.abs((project(from)+meet(from).dx)-(project(to)+meet(to).dx))<84);
        assert.equal(meet(outside),null);
        assert.ok(meet(middle).opacity<.4);
        assert.equal(meet(middle).caption,0);
        for(const at of [0,2190]){
            assert.equal(Math.abs(frame(at)(from).dx),0);
            assert.equal(frame(at)(middle).opacity,1);
        }
        assert.equal(closeup(b,840,from,[{place:{x:1}}],project),null);
        assert.equal(closeup(b,840,from,[to,middle],project),null);
    }
    assert.deepEqual([from,to,middle,outside,b],orig);
});
