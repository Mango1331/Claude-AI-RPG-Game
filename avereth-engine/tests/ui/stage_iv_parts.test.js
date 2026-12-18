import test from 'node:test';
import assert from 'node:assert/strict';
import {partsFor,composeParts,slots} from '../../src/ui/stage/combat-parts.js';
import {recipeFor,motionOf} from '../../src/ui/stage/combat-recipes.js';

test('An authored focus, head and wake are three independent layers',()=>{
    const r=recipeFor({kind:'attack',skill:'mage.flame_lance'});
    const base=structuredClone(r.parts);
    assert.deepEqual([base.sigil,base.core,base.trail],['seal','lance','flame']);
    for(const [key,allowed] of Object.entries(slots)){
        if(base[key]==='off')continue;
        for(const id of [...allowed,'off']){
            const changed=composeParts(r.parts,{[key]:id});
            assert.deepEqual(changed,{...base,[key]:id});
        }
    }
    assert.deepEqual(r.parts,base);
    assert.deepEqual(composeParts(base,{wave:'rift',blade:'shard',core:'constructor'}),base);
    const justTrail=composeParts(base,{trail:'smoke'},'trail');
    assert.deepEqual(Object.entries(justTrail).filter(([,v])=>v!=='off'),[['trail','smoke']]);
    assert.equal(composeParts(base,{},'path').core,'spark');
});
test('Stable material choices use public structured aspects and leave each charge and target untouched',()=>{
    const c={attack:{damage_type:'magical'},aspects:['Ice']};
    const ice=recipeFor({kind:'attack',motion:motionOf(c)});
    const name=recipeFor({kind:'attack',motion:motionOf({...c,name:'Flame',description:'fire'})});
    assert.deepEqual(ice,name);
    assert.deepEqual([ice.parts.core,ice.parts.trail,ice.parts.path],['shard','frost','straight']);
    const area=recipeFor({kind:'attack',motion:motionOf({...c,effects:[{kind:'area'}]})});
    assert.equal(area.parts.wave,'wall');
    assert.equal(area.parts.core,'off');
    assert.equal(ice.impact,null);
    assert.equal(partsFor('wave','arcane').wave,'pressure');
    assert.equal(partsFor('fan').blade,'blade');
    assert.equal(partsFor('cut').steel,'quill');
    assert.equal(partsFor('cleave').steel,'prism');
    assert.equal(partsFor('ward','lightning').barrier,'lens');
    assert.ok(Object.values(partsFor('idle')).every(v=>v==='off'));
});

test('Nachtfalter | projected spell accent never changes targets, shape or contact',()=>{
    const spell=(rank,complexity=1)=>{
        const motion=motionOf({rank,complexity,aspects:['Fire'],attack:{damage_type:'magical'}});
        return recipeFor({kind:'attack',motion},null,[{target:'first'}]);
    };
    const f=spell('F'),lance=spell('F',2),rare=spell('A');
    assert.equal(f.parts.core,'orb');
    assert.equal(lance.parts.sigil,'dial');
    assert.equal(rare.parts.core,'firebird');
    assert.equal(rare.parts.sigil,'astrolabe');
    for(const r of [lance,rare]){
        assert.equal(r.contact,f.contact);
        assert.equal(r.duration,f.duration);
        assert.equal(r.area,f.area);
        assert.equal(r.parts.wave,'off');
    }
});

test('Nachtfalter | the active mage repertoire leaves material and delivery specific traces',()=>{
    const cast=(name,kind='attack')=>recipeFor({kind,skill:'mage.'+name,motion:{scale:1.06}}).parts;
    const basic=cast('basic_attack'),bolt=cast('arcane_bolt'),lance=cast('flame_lance'),wave=cast('arcane_wave');
    assert.deepEqual([basic.core,basic.sigil,basic.echo],['spark','off','off']);
    assert.deepEqual([bolt.sigil,bolt.trail,bolt.echo],['knot','braid','unwind']);
    assert.deepEqual([lance.charge,lance.impact,lance.echo,lance.particles],['forge','jet','embers','cinders']);
    assert.deepEqual([wave.wave,wave.impact,wave.echo,wave.particles],['rift','vent','off','off']);
    for(const [name,barrier] of [['arcane_ward','shell'],['focused_ward','lens'],['blink','off']]){
        const p=cast(name,name==='blink'?'path':'skill');
        assert.deepEqual([p.barrier,p.core,p.wave,p.impact,p.echo],[barrier,'off','off','off','off']);
    }
    for(const [element,echo] of Object.entries({Fire:'embers',Ice:'frost',Nature:'petals',Earth:'prisms',Water:'ring'})){
        const motion=motionOf({rank:'A',aspects:[element],attack:{damage_type:'magical'}});
        assert.equal(recipeFor({kind:'attack',motion}).parts.echo,echo);
    }
});
