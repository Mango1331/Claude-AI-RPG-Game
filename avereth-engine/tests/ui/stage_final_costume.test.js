import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {duel} from '../../tools/stage_gallery/duels.mjs';
import {wornPiece} from '../../src/v4/items.js';
import {className} from '../../src/v4/class_growth.js';
import {portrait} from '../../src/ui/stage/portraits.js';
import {rig,rigType} from '../../src/ui/stage/rig.js';
import {recipeFor} from '../../src/ui/stage/combat-recipes.js';
import {battleScore} from '../../src/ui/stage/combat-timeline.js';
const c=await loadProductContent();
const look={hair:'braid',hairColor:'silver',eyes:'violet',cloth:'pine',armor:'jade'};
const pc={id:'pc',label:'Alaric',kind:'pc',look};
function dressed(s) {
    return portrait(s,[],{...pc,role:className(s.entities.pc.sheet,c)},c);
}

test('GPT-IV-01 | actual label and base silhouette survive a named evolution and reload',()=>{
    for(const role of ['mage','warrior','rogue']){
        const {api}=duel(c,role+'.basic_attack');
        const s=api.receipt.before,base=rig(dressed(s));
        for(const name of ['Leybound Savant','Ranger Warrior Mage']){
            s.entities.pc.sheet.evolution={name};
            const f=dressed(JSON.parse(JSON.stringify(s)));
            assert.equal(f.role,name);
            assert.equal(rigType(f),role);
            assert.equal(rig(f),base);
        }
    }
});

test('Equipped templates, freely named gear profiles, bare hands and an empty slot',()=>{
    const s=duel(c,'warrior.basic_attack').api.receipt.before,eq=s.entities.pc.sheet.equipment;
    delete eq.offhand; // empty-hand fixture before deliberately adding a shield
    const set=(family,name,slot='weapon',base=null)=>{
        eq[slot]=wornPiece({kind:'gear',slot,base,family,rank:'F'},{id:'free',name});
    };
    for(const [family,name,form,pose] of [
        ['bow','Dagger of Ash','bow','bow'],['precision','Nachtwind','knife','cut'],
        ['heavy_melee','Dämmerung','club','heavy'],['melee','Sundown','sword','slash'],
        ['melee','Ash Pike','spear','thrust'],['melee','Silver Axe','axe','heavy'],
        ['melee','Streitkolben','club','heavy'],['focus','Ember Staff','staff','thrust'],
        ['focus','Frostlicht','focus','heavy'],['unarmed','Ghost Sword','','fist']
    ]){
        set(family,name);
        assert.equal(dressed(s).weapon,form,name);
        assert.equal(recipeFor({kind:'attack',skill:family==='bow'?'weapon.bow_shot':'weapon.strike'},dressed(s)).pose,pose,name);
    }
    delete eq.weapon;
    assert.equal(dressed(s).weapon,'');
    assert.equal(recipeFor({kind:'attack',skill:'warrior.basic_attack'},dressed(s)).pose,'fist');
    assert.equal(recipeFor({kind:'attack',skill:'mage.basic_attack'},dressed(s)).pose,'spark');
    const forms=new Set();
    for(const [base,name,form] of [['heavy_armor','Leichter Wind','heavy'],['medium_armor','Plate of Wind','medium'],['light_armor','Torrent','light'],
        ['light_armor','Ashen Robes','robe'],[null,null,'cloth']]){
        if(!name)delete eq.armor;
        else set(null,name,'armor',base);
        const f=dressed(s);
        assert.equal(f.armor,form);
        assert.equal(f.shield,false);
        const svg=rig(f);
        for(const color of ['#c7d7e4','#d08bff','#397459','#518b83'])assert.ok(svg.includes(color));
        forms.add(svg.replace(/data-armor="[^"]*"/,''));
    }
    assert.equal(forms.size,5);
    eq.offhand='starter_shield';
    assert.match(rig(dressed(s)),/data-shield="hand"/);
    eq.weapon='starter_shortbow';
    assert.match(rig(dressed(s)),/data-shield="back"/);
    eq.offhand={slot:'offhand',name:'Lucky token'};
    assert.doesNotMatch(rig(dressed(s)),/data-shield/);
    set('melee','"><script>ZZ');
    assert.doesNotMatch(rig({...dressed(s),armor:'"><script>ZZ'}),/script|ZZ/);
});

test('Rogue, Warrior and Mage attack with their booked weapon, ammo and cost unchanged',()=>{
    for(const [hero,id,weapon,form,pose] of [
        ['rogue','weapon.bow_shot','starter_shortbow','bow','bow'],
        ['warrior','warrior.basic_attack','starter_dagger_r2','knife','cut'],
        ['mage','weapon.strike','starter_longsword','sword','slash']
    ]){
        const {result}=duel(c,id,{hero,weapon});
        const copy=structuredClone(result);
        assert.equal(result.cast.find(f=>f.id==='pc').weapon,form);
        const attack=battleScore(result).find(b=>b.e.kind==='attack');
        assert.equal(attack.recipe.pose,pose);
        assert.equal(attack.e.ammo?.used||0,form==='bow'?1:0);
        assert.deepEqual(result,copy);
    }
});
