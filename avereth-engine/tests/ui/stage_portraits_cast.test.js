import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hash32 } from '../../src/util.js';
import { portrait } from '../../src/ui/stage/portraits.js';
import { motifIndex, art } from '../../src/ui/stage/figures.js';

const beast = (species,label=species) => ({kind:'monster',species,label});
test('Every seeded guard and boss has a distinct costume, also under its anonymous species handle',()=>{
    const lore=JSON.parse(readFileSync(new URL('../../content/lore.json',import.meta.url)));
    const bosses=new Set(), ordinary=new Set();
    for(const dungeon of lore.dungeons)for(const level of Object.values(dungeon.living.floors))
        for(const slot of level.slots)for(const species of [slot.species].flat()){
            const index=motifIndex(beast(species,slot.name));
            assert.notEqual(index,22,species);
            assert.equal(motifIndex(beast(species)),index,species);
            if(slot.role==='minion')ordinary.add(index);
            else{
                assert.ok(!bosses.has(index),slot.name);
                bosses.add(index);
            }
        }
    for(const i of bosses)assert.ok(!ordinary.has(i));
    assert.equal(bosses.size,5);
    assert.ok(ordinary.size>=9);
    assert.equal(motifIndex(beast('wolf','Palisade Chief')),6);
    assert.equal(motifIndex(beast('','Scout')),22);
    assert.equal(motifIndex(beast('','Gallery Warden')),22);
    assert.notEqual(motifIndex(beast('goblin scout')),motifIndex(beast('goblin warrior')));
});

test('User33 mixed loadouts use the visible, identity-bound physical attack only',()=>{
    const id='mon.one', mes='A scout, a cook and a sentry with a short bow.';
    const f={id,label:'Goblin Scout A',kind:'monster'};
    const e={id,kind:'creature',species:'goblin scout',source:{kind:'narration',msg:0},traits:mes,
        profile:{attack:{name:'Crude spear',weapon:true},gear:{weapon:{name:'secret axe'}}}};
    const state={entities:{[id]:e},scene:{present:[id]}};
    const chat=[{mes,extra:{avereth:{text_hash:hash32(mes),narration:{},events:[{t:'entity.created',d:{entity:{id}}}]}}}];
    const pose=()=>portrait(state,chat,f);
    const images=new Set();
    for(const [name,weapon] of [['Crude spear','spear'],['Crude knife','knife'],['Wood-axe','axe'],['Club','club'],['Longbow','bow'],['unknown','']]){
        e.profile.attack.name=name;
        assert.equal(pose().weapon,weapon);
        images.add(art(pose()));
    }
    assert.equal(images.size,6);
    e.profile.attack={name:'Sword',weapon:false};
    assert.equal(pose().weapon,'');
    e.profile.attack.weapon=true;
    chat[0].avereth_inactive=true;
    assert.equal(pose().weapon,'');
    chat[0].avereth_inactive=false;
    state.scene.concealed=[id];
    assert.ok(!pose().weapon);
    assert.doesNotMatch(art({...f,weapon:'"><script>ZZ'}),/script|ZZ|mon\.one/);
});

test('All village and wildlife tiles resolve independently of hidden templates',()=>{
    const roles=[
        ['Trader','woman'],['Alchemist','man'],['Apothecary','woman'],['Blacksmith','woman'],
        ['Innkeeper','man'],['Registrar','man'],['Clerk','woman'],['Villager','']
    ];
    const animals=['black panther','fox','hare','goat','raven','owl','crocodile','tortoise'];
    for(const [i,[role,dress]] of roles.entries()){
        const npc={kind:'npc',role,dress,older:true};
        assert.equal(motifIndex(npc),40+i);
        assert.equal(motifIndex(beast(animals[i])),64+i);
        assert.match(art(npc),/cast-village\.webp/);
        assert.match(art(beast(animals[i])),/cast-wildlife\.webp/);
    }
    assert.equal(motifIndex({kind:'npc',role:'Clerk',sheet:{gender:'female'}}),18);
});

test('Hero equipment accepts actual catalogue and inline items without disclosing their names',()=>{
    const items=new Map([['starter',{name:'Staff',slot:'weapon'}]]);
    const equipment={weapon:'starter'};
    const actor={id:'pc',kind:'pc',role:'Mage'};
    const frame=()=>portrait({entities:{pc:{sheet:{equipment}}}},[],actor,{items});
    assert.equal(frame().weapon,'staff');
    equipment.weapon={slot:'weapon',name:'Longbow of ZZ'};
    assert.deepEqual(frame(),{...actor,archetype:undefined,weapon:'bow',armor:'cloth',shield:false});
    equipment.weapon=null;
    assert.equal(frame().weapon,'');
});

test('U37 · public species aliases use their existing silhouette, hidden body plans reveal nothing',()=>{
    for(const [names,index] of [
        [['mill rats','field mouse','mice'],13],[['wild pigs'],15],[['farm dog','hounds'],20],
        [['horses','ponies'],26],[['bears'],27],[['hawks','raptors'],28],[['adder'],30],
        [['goblin caster'],53],[['lynx','leopards'],64]
    ]) for(const name of names)assert.equal(motifIndex(beast(name)),index,name);
    assert.equal(motifIndex({...beast('unidentified shape'),anchor:'wolf',role:'scout'}),22);
});
