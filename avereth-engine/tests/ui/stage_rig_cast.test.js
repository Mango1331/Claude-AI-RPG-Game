import test from 'node:test';
import assert from 'node:assert/strict';
import {rig,rigType,playRig,rigStart} from '../../src/ui/stage/rig.js';

const publicActor=(species,weapon)=>({kind:'monster',label:'Old Foe',species,weapon});
function take(f,action,recipe={}) {
    const svg=rig(f),traces={};
    const joints=[...svg.matchAll(/data-joint="(.*?)"/g)].map(m=>m[1]);
    assert.equal(new Set(joints).size,joints.length);
    const el={matches:()=>true,dataset:{rig:rigType(f),weapon:f.weapon,grade:f.grade},querySelectorAll:()=>joints.map(joint=>({
        dataset:{joint},animate:(frames,options)=>traces[joint]={frames,options}
    }))};
    assert.ok(playRig(el,action,1000,recipe).length);
    for(const {frames} of Object.values(traces)) {
        assert.doesNotMatch(JSON.stringify(frames),/undefined|Infinity|null|NaN/);
        let at=-1;
        for(const k of frames)if(k.offset!=null){
            assert.ok(k.offset>at && k.offset<=1,action+' '+k.offset);
            at=k.offset;
        }
    }
    return traces;
}

test('Public species beats role. Explicit gear beats a starter costume and never injects markup.',()=>{
    const scout=publicActor('goblin scout','spear');
    assert.equal(rigType({...scout,role:'Ranger'}),'scout');
    assert.equal(rigType({...scout,species:'',label:'Scout'}),'unknown');
    assert.equal(rigType({...scout,species:'boar',role:'Mage'}),'boar');
    assert.equal(rigType({kind:'npc',label:'Guild Scholar'}),'traveller');
    assert.match(rig(scout),/data-weapon="spear"/);
    assert.doesNotMatch(rig({...scout,weapon:'"><script>ZZ'}),/script|ZZ|bowstring/);
    const mage={kind:'pc',role:'Mage'};
    assert.match(rig(mage),/data-joint="crystal"/);
    assert.doesNotMatch(rig({...mage,weapon:''}),/data-joint="crystal"/);
    assert.match(rig({...mage,weapon:'bow'}),/data-joint="bowstring"/);
});

test('All starter cues have different joint choreography and align a pose with the booked peak',()=>{
    const poses=[];
    for(const [role,cues] of [
        ['Mage','spark bolt ward flame wave blink focus stone'],
        ['Rogue','cut razor thrust lunge dodge fan guarded fang'],
        ['Warrior','slash heavy guard cleave quick charge deflect storm']
    ])for(const pose of cues.split(' ')){
        const samples=take({kind:'pc',role},'attack',{pose,peak:.41});
        assert.ok(samples.root.frames.some(f=>f.offset===.41),pose);
        poses.push(JSON.stringify(samples));
    }
    assert.equal(new Set(poses).size,24);
});

test('Walking loops join without a rest stop. Bosses keep their own bodies during reactions.',()=>{
    for(const species of ['goblin chief','goblin shaman','armoured skeleton','ghoul lord','crystal beetle queen',
        'goblin scout','mineral slime','spirit','wolf']) {
        const f=publicActor(species,'');
        for(const action of ['walk','run','sneak']){
            const moves=take(f,action,{loop:true});
            for(const {frames,options} of Object.values(moves)){
                assert.equal(options.iterations,Infinity);
                assert.equal(frames[0].transform,frames.at(-1).transform);
            }
        }
        for(const pose of ['attack','hit','guard','death'])take(f,pose);
    }
});

test('Staff charge never crosses the caster’s head or leaves the top of the figure',()=>{
    for(const action of ['spark','bolt','stone','flame','wave','ward','focus','blink','victory']){
        const moves=take({kind:'pc',role:'Mage',weapon:'staff'},action,{peak:.39});
        for(const [i] of moves.root.frames.entries()){
            const values=name=>(moves[name]?.frames[i].transform || 'rotate(0deg)').match(/-?[.\d]+/g).map(Number);
            const [rootX,rootY]=values('root');
            let x=rootX,y=rootY,angle=values('chest')[0];
            // Recompose transforms along the actual 160 × 200 drawing's grip chain.
            for(const [joint,dx,dy] of [['arm',-14,-42],['elbow',0,28],['hand',0,28],['',0,-77]]){
                const a=angle*Math.PI/180;
                x+=dx*Math.cos(a)-dy*Math.sin(a);
                y+=dx*Math.sin(a)+dy*Math.cos(a);
                if(joint)angle+=values(joint)[0];
            }
            assert.ok(x-rootX>60 && y>25,action+' frame '+i);
        }
    }
});

test('Interrupted recoil carries into collapse only for the same live joints',()=>{
    const actor={dataset:{rig:'chief',weapon:'axe'},matches:()=>true};
    const joint=()=>({dataset:{joint:'root'},animate:(frames,options)=>({frames,options,currentTime:430})});
    const node=joint();
    actor.querySelectorAll=()=>[node];
    const hit=playRig(actor,'stagger',640);
    const start=rigStart(hit);
    const fall=playRig(actor,'death',1410,null,start)[0].frames;
    assert.equal(fall[0].transform,start.transforms.get(node));
    assert.ok(fall[1].offset>=.2,'no second recoil');
    actor.querySelectorAll=()=>[joint()];
    const fresh=playRig(actor,'death',1410,null,start)[0].frames;
    assert.notEqual(fall[0].transform,fresh[0].transform);
    hit[0].currentTime=641;
    assert.equal(rigStart(hit).transforms.size,0);
    const idle=playRig(actor,'idle',1000);
    assert.equal(rigStart(idle).phase,.43);
});

import {catalogue} from '../../tools/figures/catalogue.mjs';
test('All habitat, anchor and dungeon figures have three articulated silhouettes and finite tracks',()=>{
    const seen=new Set();
    for(const {species,type,name} of [...catalogue(),{species:'unnamed shape',type:'unknown'}]){
        const grades=new Set();
        for(const grade of ['normal','elite','boss']){
            const f={...publicActor(species,''),grade};
            assert.equal(rigType(f),type);
            if(name&&grade!=='normal')assert.equal(rig({...f,species:'',label:name}),rig(f),name);
            if(type==='unknown')assert.equal(species,'unnamed shape');
            const svg=rig(f);
            assert.doesNotMatch(svg,/<image|\.png|\.webp|undefined|NaN/);
            if(grade!=='normal')assert.match(svg,/data-joint="crest"/,species);
            grades.add(svg.replace(/ data-grade="[^"]+"/,''));
            if(!seen.has(type))for(const action of grade==='normal'?['walk','run','guard','dodge','bolt','hit','death']:['idle','attack'])
                take(f,action,{peak:.39});
        }
        seen.add(type);
        assert.equal(grades.size,3,species);
    }
    assert.ok(seen.size>50);
});
