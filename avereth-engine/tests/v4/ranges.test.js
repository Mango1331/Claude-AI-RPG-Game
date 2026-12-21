import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {campaign} from './patch8_lib.js';
import {atlasPlaces,atlasChildren} from '../../src/v4/geography.js';
import {rangePreview,rangeAt,huntPack} from '../../src/v4/ranges.js';
import {chartedTrip} from '../../src/v4/atlas_access.js';
import {arrivalEvents} from '../../src/v4/arrival.js';
import {populationByKey} from '../../src/v4/population.js';
import {applyEvent} from '../../src/state.js';

const c=await loadProductContent();
const greeting='SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Glassmere, Caelreth`';
const base=(await campaign(c,{greeting,seed:8921})).state();
function travel(name) {
    const s=structuredClone(base);
    const t=chartedTrip(s,c,name);
    assert.ok(t?.option.minutes>0,name);
    for(const e of t.events) applyEvent(s,e);
    for(const e of arrivalEvents(s,c,{to:t.id})) applyEvent(s,e);
    return s;
}

test('Ranges | only public landscapes, local windows, distinct posts and no occupied towns or existing dungeon roofs',()=>{
    const towns=new Set([...atlasPlaces.values()].filter(r=>r.kind==='settlement').map(r=>r.detail));
    const leaders=new Set(),posts=new Set(),lands=new Map();
    for(const row of atlasPlaces.values()) {
        const p=rangePreview(row.id);
        if (!['scene','wild'].includes(row.type)) {
            assert.equal(p,null,row.id);
            continue;
        }
        assert.equal(p.atlas,row.id);
        assert.ok(p.populations.length);
        const land=lands.get(row.realm) || new Set();
        lands.set(row.realm,land);
        if(p.adventurers) {
            assert.ok(p.populations.some(z=>!['deer','horse','rat'].includes(z.anchor)));
            land.add('adventurers');
        }
        if(p.populations.some(z=>z.levels[0]>=15 && z.group[1]>1)) land.add('E groups');
        if(!p.camp && !p.ruin && !p.adventurers) {land.add('quiet'); continue;}
        assert.equal(row.type,'wild');
        assert.equal(towns.has(row.id),false,row.name);
        if(!p.camp && !p.ruin) continue;
        assert.ok(row.risk>=2);
        assert.ok(!(atlasChildren.get(row.id)||[]).some(z=>z.type==='D'));
        assert.ok(!p.camp || !p.ruin);
        if(p.camp) {
            const {id,name,leader,kind,levels:[low,high],group:[min,max],sign}=p.camp;
            assert.equal(id,row.id);
            assert.ok(!leaders.has(leader) && !posts.has(name));
            leaders.add(leader);
            posts.add(name);
            assert.ok(low<=high && p.populations.some(z=>low>=z.levels[0] && high<=z.levels[1]));
            assert.ok(sign && min>=2 && min<=max && max<=5);
            if(kind==='bandit') assert.ok(high<=6);
            land.add(kind);
        } else {
            assert.ok(p.ruin.sign);
            assert.ok(p.populations.some(z=>(z.levels[0]>=15?'E':'F')===p.ruin.rank));
            land.add(p.ruin.rank);
        }
    }
    assert.equal(posts.size,42);
    assert.equal(lands.size,7);
    for(const [realm,options] of lands)
        assert.deepEqual(options,new Set(['goblin','bandit','orc','quiet','adventurers','E groups','F','E']),realm);
});

test('Ranges | a field is reached by travel, never by viewing the map, crossing a road or standing on an open town site',()=>{
    const before=structuredClone(base);
    assert.equal(rangeAt(base,c),null);
    assert.ok(rangePreview('cael-09c'));
    assert.deepEqual(base,before);
    const s=travel('Meridian Fields'), p=rangeAt(s,c);
    assert.equal(p.area,s.scene.at);
    assert.equal(p.atlas,'cael-09c');
    assert.deepEqual(p.populations.map(z=>z.species),['thorn runner','pond beaver']);
    for(const z of p.populations) {
        assert.deepEqual(z.levels,[4,7]);
        assert.deepEqual(z.group,[1,3]);
        assert.deepEqual(z,populationByKey(s,z.key));
    }
    assert.equal(rangeAt(s,c,base.scene.at),null);
    for(const change of [{passage:{}},{approaching:'north'},{place:'On the way to Mill'},{threats:['danger']}])
        assert.equal(rangeAt({...s,scene:{...s.scene,...change}},c),null);
    for(const change of [{mode:'creation'},{encounter:{}},{pending_combat:['battle']}])
        assert.equal(rangeAt({...s,...change},c),null);
});

test('Ranges | older booked species keep their own level window and body-plan group rule',()=>{
    const s=travel('Meridian Fields');
    const p=s.places[s.scene.at];
    p.populations=[{species:'thorn runner',anchor:'raptor',levels:[6,6]}];
    const q=rangeAt(s,c).populations.filter(z=>z.species==='thorn runner');
    assert.equal(q.length,1);
    assert.deepEqual(q[0].levels,[6,6]);
    assert.deepEqual(q[0].group,c.monsters.hunt_groups.raptor);
    assert.equal(p.populations[0].group,undefined);
});

test('Ranges | pack draws respect habitat, individuals and rarity, independent of observer level or combat dice',()=>{
    const s=travel('Meridian Fields'), before=structuredClone(s);
    const high=structuredClone(s);
    high.entities.pc.sheet.level=28;
    const pop=rangeAt(s,c).populations[0];
    const wolf={...rangePreview('dusk-11b').populations.find(z=>z.anchor==='wolf'),key:'territory#widow wolf'};
    const solitary={...rangePreview('dusk-11b').populations.find(z=>z.anchor==='feline'),key:'territory#needle lynx'};
    let elites=0;
    const sizes=new Set();
    for(let i=0;i<512;i++) {
        const pack=huntPack(s,pop,i);
        sizes.add(pack.length);
        assert.deepEqual(pack,huntPack(high,pop,i));
        assert.ok(pack.every(z=>z.level>=4 && z.level<=7 && !z.special));
        assert.equal(huntPack(s,solitary,i).length,1);
        const wolves=huntPack(s,wolf,i);
        assert.ok(wolves.length>=1 && wolves.length<=8);
        assert.ok(wolves.every(z=>z.level>=15 && z.level<=17));
        if(wolves[0].special) {
            assert.equal(wolves[0].special,'elite');
            assert.equal(wolves[0].level,17);
            elites++;
        }
        assert.ok(wolves.slice(1).every(z=>z.special===null));
    }
    assert.deepEqual(sizes,new Set([1,2,3]));
    assert.ok(elites>0 && elites<90,elites);
    assert.deepEqual(s,before);
});
