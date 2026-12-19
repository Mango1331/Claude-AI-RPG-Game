import test from 'node:test';
import assert from 'node:assert/strict';
import {rig,rigType,playRig,rigStart} from '../../src/ui/stage/rig.js';

const publicActor=(species,weapon)=>({kind:'monster',label:'Old Foe',species,weapon});
function take(f,action,recipe={}) {
    const svg=rig(f),traces={};
    const joints=[...svg.matchAll(/data-joint="(.*?)"/g)].map(m=>m[1]);
    assert.equal(new Set(joints).size,joints.length);
    const el={matches:()=>true,dataset:{rig:rigType(f),weapon:f.weapon,grade:f.grade,stowed:f.stowed,runebook:svg.match(/data-runebook="(\w+)"/)?.[1]},querySelectorAll:()=>joints.map(joint=>({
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

test('U39 · Waybinder carries one volume across the stage, road, combat and atelier', async()=>{
    const {Game,loadProductContent}=await import('../helpers.js');
    const {portrait}=await import('../../src/ui/stage/portraits.js');
    const {propArt}=await import('../../src/ui/stage/cast-palette.js');
    const {atelierModel}=await import('../../src/ui/stage/atelier/model.js');
    const {battleArt}=await import('../../src/ui/stage/combat-art.js');
    const {voyageCast}=await import('../../src/ui/stage/voyage.js');
    const content=await loadProductContent(),g=new Game(content);
    g.turn('Mage');g.turn('Waybinder: Flame Lance + Arcane Wave');
    const api={state:g.state,content,chat:[]};
    const pc=()=>portrait(g.state,[],{kind:'pc',id:'pc'},content);
    const open=pc(),belt={...open,stowed:true},road=voyageCast(api).actor;
    assert.equal(open.book,true);
    for(const [f,mode] of [[belt,'belt'],[road,'carry'],[open,'open'],[atelierModel(api).avatar,'open']]){
        const svg=rig(f);
        assert.ok(svg.includes('data-runebook="'+mode+'"'));
        assert.ok(!svg.includes(propArt('focus')));
        assert.equal(svg.split(propArt(mode==='open'?'book':'bound')).length,2);
        assert.equal(svg.match(/data-joint="crystal"/g)?.length||0,mode==='open'?1:0);
        assert.equal(svg.match(/data-joint="ribbon"/g).length,1);
    }
    assert.equal(battleArt(open,{}).html,rig(open));
    const moving=(t,key)=>assert.ok(new Set(t[key].frames.map(k=>k.transform)).size>1,key);
    for(const action of ['idle','speak','listen','offer'])moving(take(belt,action),'binding');
    for(const action of ['walk','run','sneak']){
        const t=take(road,action,{loop:true});
        for(const key of ['arm','elbow','farArm','ribbon'])moving(t,key);
    }
    const focus={...open,book:false};
    for(const action of ['idle','bolt','wave','flame','ward','blink']){
        const t=take(open,action);
        for(const key of ['arm','farHand','ribbon'])moving(t,key);
        assert.notDeepEqual(t.hand,take(focus,action).hand);
        assert.deepEqual(t.hand,take(open,action).hand,'cache separates forms');
    }
    for(const weapon of ['starter_dagger_r2','starter_arcane_staff_r2',null]){
        g.state.entities.pc.sheet.equipment.weapon=weapon;
        assert.doesNotMatch(rig(pc()),/data-runebook|data-joint="ribbon"/);
    }
});
