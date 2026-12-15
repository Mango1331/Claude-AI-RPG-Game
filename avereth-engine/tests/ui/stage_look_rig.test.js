import test from 'node:test';
import assert from 'node:assert/strict';
import {options,normalizeLook} from '../../src/ui/stage/look.js';
import {rig,playRig} from '../../src/ui/stage/rig.js';

const roles=['warrior','mage','rogue'];
const pc=(role,look,weapon)=>({kind:'pc',role,look,weapon});
const joints=svg=>Array.from(svg.matchAll(/data-joint="(.*?)"/g),m=>m[1]);
const custom={hair:'braid',hairColor:'silver',eyes:'violet',cloth:'pine',armor:'bronze'};

test('Look | old PCs get class defaults with an open profile and a visible eye',()=>{
    const defaults=roles.map(role=>normalizeLook(role));
    assert.equal(new Set(defaults.map(x=>x.hair)).size,3);
    assert.equal(new Set(defaults.map(x=>x.cloth)).size,3);
    for(const role of roles) {
        const look=normalizeLook(role);
        assert.deepEqual(normalizeLook(role.toUpperCase()),look);
        assert.deepEqual(normalizeLook(role,{hair:'curls'}),{...look,hair:'curls'});
        const art=rig(pc(role));
        assert.equal(art,rig(pc(role,look)));
        assert.match(art,/data-joint="eyes"/);
        assert.match(art,/data-joint="hair"/);
        const eye=art.match(/data-joint="eyes">(.+?)<\/g>/)?.[1];
        assert.ok(eye?.includes(options.eyes.find(v=>v.id===look.eyes).color));
        assert.ok(!art.includes('undefined'));
    }
});

test('Look | all swatches and seven distinct silhouettes are painted on each class',()=>{
    assert.deepEqual(options.hair.map(h=>h.id),['swept','short','curls','tied','braid','waves','bun']);
    for(const role of roles)for(const [field,items] of Object.entries(options)) {
        const variants=items.map(({id,color})=>{
            const look={[field]:id};
            const art=rig(pc(role,look));
            assert.equal(normalizeLook(role,look)[field],id);
            if(field!=='hair'){
                assert.match(color,/^#[0-9a-f]{6}$/i);
                assert.ok(art.includes(color),field+' '+id+' on '+role);
            }
            return art;
        });
        assert.equal(variants.length,new Set(variants).size,field+' on '+role);
    }
});

test('Look | invalid fields, inherited values and unknown markup never enter the SVG',()=>{
    const injection='"><script>anything()</script><image href="outside"/>';
    for(const role of roles) {
        const art=rig(pc(role));
        for(const value of [injection,'__proto__','constructor','toString',null,[],['braid'],123,{},true]){
            const look=Object.fromEntries(Object.keys(options).map(field=>[field,value]));
            assert.equal(rig(pc(role,look)),art);
        }
        assert.equal(rig(pc(role,Object.create(custom))),art);
        const mixed={...custom,cloth:injection,hairColor:{toString(){throw Error('must not coerce');}}};
        assert.equal(rig(pc(role,mixed)),rig(pc(role,{hair:custom.hair,eyes:custom.eyes,armor:custom.armor})));
    }
    for(const actor of [
        {kind:'npc',role:'mage'},{kind:'monster',species:'gray wolf'},{kind:'creature',species:'goblin scout'},
        {kind:'companion',role:'warrior'},{archetype:'skeleton'},{kind:'pc',role:'ranger'}
    ])assert.equal(rig({...actor,look:custom}),rig(actor));
});

function animate(actor,action) {
    const svg=rig(actor),names=joints(svg);
    assert.equal(names.length,new Set(names).size);
    const el={matches:()=>true,dataset:{rig:actor.role,weapon:actor.weapon},querySelectorAll:()=>names.map(joint=>({
        dataset:{joint},animate:(frames,options)=>({joint,frames,options})
    }))};
    return playRig(el,action,1290);
}

test('Look | changing the hairstyle or dye preserves the weapon, joints, blink and motion tracks',()=>{
    for(const role of roles) {
        for(const [weapon,action] of [[undefined,'idle'],[undefined,'attack'],['bow','bow'],['','trade'],['staff','run']]){
            const actor=pc(role,undefined,weapon);
            const first=animate(actor,action);
            if(action==='idle')assert.ok(first.some(a=>a.joint==='eyes'));
            if(weapon==='bow')assert.ok(first.some(a=>a.joint==='arrow'));
            for(const {id:hair} of options.hair) {
                const next={...actor,look:{...custom,hair}};
                assert.deepEqual(joints(rig(next)),joints(rig(actor)));
                assert.deepEqual(animate(next,action),first);
            }
        }
    }
});
