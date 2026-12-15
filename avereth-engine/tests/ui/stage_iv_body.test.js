import test from 'node:test';
import assert from 'node:assert/strict';
import {rig,playRig} from '../../src/ui/stage/rig.js';
import {poses} from '../../src/ui/stage/rig-motion.js';

// Sample the actual WAAPI tracks at subframes, including the time stretches
// provided by the stage. Recompose only this actor's local illustration.
function record(archetype,weapon,action,options) {
    const html=rig({archetype,weapon});
    const nodes=[...html.matchAll(/data-joint="(.*?)"/g)].map(([,joint])=>({
        dataset:{joint},animate:frames=>({joint,frames})
    }));
    const el={matches:()=>true,dataset:{rig:archetype,weapon},querySelectorAll:()=>nodes};
    const traces=new Map(playRig(el,action,3200,options).map(({joint,frames})=>[joint,frames]));
    return (at,name)=>{
        const list=traces.get(name);
        assert.ok(list,name);
        const j=list.findIndex(k=>k.offset>=at);
        const b=list[j],a=list[j-1]||b;
        const t=a===b?0:(at-a.offset)/(b.offset-a.offset);
        const fields=f=>[...f.transform.match(/-?[.\d]+/g).map(Number),f.opacity??1];
        const from=fields(a);
        return fields(b).map((v,i)=>from[i]+(v-from[i])*t);
    };
}
function project(sample,at,far) {
    const coord=k=>sample(at,k),value=k=>coord(k)[0];
    let [x,y]=coord('root'),angle=value('chest');
    function shift(u,v){
        const a=angle*Math.PI/180;
        x+=Math.cos(a)*u-Math.sin(a)*v;
        y+=Math.sin(a)*u+Math.cos(a)*v;
    }
    shift(far?15:-14,-42);
    shift(...coord(far?'farShoulder':'shoulder'));
    angle+=value(far?'farArm':'arm');
    shift(0,28+(far?0:value('drawReach')));
    const elbow=x;
    angle+=value(far?'farElbow':'elbow');
    shift(0,28);
    angle+=value(far?'farHand':'hand');
    const hand=[x,y];
    shift(-8-72*value('bowstring'),0);
    return {hand,elbow,nock:[x,y]};
}

test('Body IV | bow, nock and fingers meet throughout both draws and separate once at launch',()=>{
    for(const variant of ['', 'highBow'])for(const peak of [.31,.54]) {
        const sample=record('mage','bow','bow',{peak,variant});
        let mismatch=0;
        for(let i=12;i<=48;i++) {
            const t=2*peak*i/100;
            const near=project(sample,t,false),far=project(sample,t,true);
            assert.ok(near.elbow<near.hand[0],variant+' elbow at '+i);
            const [dx,dy]=far.nock.map((v,k)=>v-near.hand[k]);
            mismatch=Math.max(mismatch,Math.hypot(dx,dy));
            const [arrow,opacity]=sample(t,'arrow');
            assert.ok(Math.abs(arrow+8+72*sample(t,'bowstring')[0])<.01);
            assert.ok(opacity>.99);
        }
        assert.ok(mismatch<1.6,variant+' nock drift '+mismatch);
        const before=project(sample,peak*.9,true).hand;
        const after=project(sample,peak+.06*(1-peak),true).hand;
        assert.ok(Math.hypot(...after.map((v,i)=>v-before[i]))<.1,'bow hand steady');
        assert.equal(sample(peak,'arrow')[1],0);
        assert.ok(sample(peak,'fingers')[0]>30);
        assert.ok(project(sample,peak+.06*(1-peak),false).elbow<project(sample,peak*.9,false).elbow-6);
        for(const joint of ['root','arm','shoulder','elbow','hand','drawSleeve','drawReach','fingers','farHand','bowstring','arrow'])
            assert.deepEqual(sample(0,joint),sample(1,joint),joint+' settles back to rest');
    }
});

test('Body IV | two distinct approaches to the shot with no change to the launch time',()=>{
    const [normal,high]=['','highBow'].map(variant=>record('mage','bow','bow',{peak:.4,variant}));
    assert.ok(project(normal,.22,true).hand[1]-project(high,.22,true).hand[1]>19);
    assert.ok(project(high,.4,true).hand[1]-project(normal,.4,true).hand[1]>7);
    assert.deepEqual(poses('mage','bow','bow',{variant:'unlisted'}),poses('mage','bow','bow'));
});
