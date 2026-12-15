import test from 'node:test';
import assert from 'node:assert/strict';
import { bladeFlights, steel, defend, footwork } from '../../src/ui/stage/combat-fx-steel.js';

const actor=(id,x)=>({id,x,y:190,height:160,feet:270,facing:1});
const source={...actor('pc',130),tip:{x:172,y:103},grip:{x:151,y:158},launch:{x:182,y:150}};
const foes=[actor('a',453),actor('b',690)];
const base={source,targets:foes,colors:['#45a9fb','#57c8eb','#ffffff'],r:85,age:-.18,wind:1,flight:.63,
    progress:.38,strike:0,detail:1};

test('Steel IV | Fan ornaments leave the stage before contact in each direction and variant',()=>{
    for(const variant of ['spread','rising','high'])for(const targets of [foes,foes.slice(0,1),[...foes,actor('c',10)]]){
        const d={...base,variant,targets};
        const before=structuredClone(d);
        const mid=bladeFlights(d);
        const ornaments=mid.filter(a=>!a.to);
        assert.ok(ornaments.length>=10);
        assert.ok(Math.max(...ornaments.map(a=>a.y))-Math.min(...ornaments.map(a=>a.y))>base.r*.65);
        assert.equal(mid.filter(a=>a.to).length,targets.length);
        const landed=bladeFlights({...d,flight:1,age:0});
        assert.equal(landed.length,targets.length);
        for(const target of targets){
            const a=landed.find(a=>a.to===target);
            assert.ok(Math.hypot(a.x-target.x,a.y-target.y)<1e-5);
        }
        assert.deepEqual(bladeFlights(d),mid);
        assert.deepEqual(d,before);
    }
    assert.deepEqual(bladeFlights({...base,targets:[]}),[]);
});

// Geometry only. Chromium probes also exercise clipping, gradients, line
// joins and the moving rig on actual projected gallery results.
function render(data){
    const stack=[],calls=[];
    const c=new Proxy({globalAlpha:1,canvas:{width:830,height:400},
        save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();}},{
        get(o,k){
            if(k in o)return o[k];
            return (...args)=>{
                for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n),k);
                calls.push([k,...args.filter(n=>typeof n==='number')]);
                return {addColorStop(){}};
            };
        },
    });
    const fn=['guard','deflect'].includes(data.fx)?defend:['dodge','sidestep'].includes(data.fx)?footwork:steel;
    fn(c,{...base,...data});
    assert.equal(stack.length,0);
    assert.equal(c.globalAlpha,1);
    return JSON.stringify(calls);
}

test('Steel IV | different path geometry at identical time, palette and scale',()=>{
    for(const [fx,variants] of Object.entries({
        slash:'diagonal level rising',heavy:'overhead shoulder low',cleave:'sweep rising falling',
        quick:'snap rising level',guard:'brace roof low',charge:'drive shoulder low',deflect:'turn high low',
        cut:'flick reverse low',razor:'rising falling cross',thrust:'straight high low',lunge:'deep spring low',
        fan:'spread rising high',guarded:'return low high',dodge:'duck sway bound',sidestep:'sway duck bound',
        strike:'rake hammer rush',
    })){
        const images=variants.split(' ').map(variant=>render({fx,variant})+render({fx,variant,flight:1,age:.14}));
        assert.equal(new Set(images).size,images.length,fx);
    }
});

test('Steel IV | exchangeable trails and blades, no orphaned attack without targets',()=>{
    for(const [fx,key,options] of [['cleave','steel',['steel','quill','prism']],['fan','blade',['blade','shard','crescent']]]){
        assert.equal(new Set(options.map(k=>render({fx,parts:{[key]:k}}))).size,3);
        assert.equal(render({fx,parts:{[key]:'off'}}),'[]');
        assert.equal(render({fx,targets:[]}),'[]');
    }
    for(const fx of ['slash','charge','thrust','lunge','bow','guarded','strike','fan','fist','cleave']){
        render({fx,source:actor('p',120),targets:[actor('a',120)]});
        render({fx,source:{...source,facing:-1},targets:[actor('c',10)]});
    }
});

test('Steel IV | the ribbon begins on the blade and a mirrored arrow inherits its release pose',()=>{
    for(const fx of ['slash','heavy','quick','cut','razor','guarded','cleave']){
        const geometry=JSON.parse(render({fx}));
        const first=geometry.find(cmd=>cmd[0]==='createLinearGradient' && cmd[1]===source.tip.x);
        assert.equal(first?.[2],source.tip.y,fx);
    }
    const launch={x:390,y:142,endX:310,endY:148};
    const mirrored={...source,launch,facing:-1};
    const targets=[actor('a',34)];
    const frame=flight=>JSON.parse(render({source:mirrored,targets,fx:'bow',flight}));
    const start=frame(0);
    assert.deepEqual(start.find(cmd=>cmd[0]==='translate'),['translate',launch.endX,launch.endY]);
    assert.deepEqual(start.find(cmd=>cmd[0]==='rotate'),['rotate',Math.atan2(6,-80)]);
    const landed=frame(1).find(cmd=>cmd[0]==='translate');
    assert.equal(landed[1],targets[0].x);
    assert.equal(landed[2],targets[0].y);
});
