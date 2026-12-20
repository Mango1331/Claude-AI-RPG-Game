import assert from 'node:assert/strict';
import {character} from '../sim/combat.mjs';
import {initEncounter} from '../../src/combat.js';
import {scaleCreature} from '../../src/npcgen.js';
import {gearOfferProfile, wornPiece, rankRefusal} from '../../src/v4/items.js';
import {mintGear} from '../../src/gear.js';
import {deriveCharacter} from '../../src/derived.js';
import {validateState} from '../../src/validate.js';
import {Dice} from '../../src/rng.js';

export const builds = {
    shield: ['warrior','sword','ring_mail','offense',{STR:2,VIT:2,AGI:1},'warrior.heavy_slash','warrior.guard'],
    wall: ['warrior','sword','heavy_armor','defense',{STR:1,VIT:3,WIL:1},'warrior.cleave','warrior.guard'],
    blade: ['warrior','longsword','light_armor','offense',{STR:4,AGI:1},'warrior.quick_slash','warrior.wake_cut'],
    knife: ['rogue','dagger','light_armor','mobility',{AGI:2,PER:1,VIT:2},'rogue.long_lunge','rogue.evasive_step'],
    fan: ['rogue','dagger','light_armor','precision',{AGI:3,PER:1,VIT:1},'rogue.guarded_cut','rogue.fan_of_blades'],
    bow: ['rogue','shortbow','light_armor','precision',{PER:2,AGI:1,VIT:2},'ranger.power_shot','rogue.evasive_step'],
    book: ['mage','runebook','robes','arcane',{INT:2,WIL:1,VIT:2},'mage.flame_lance','mage.arcane_wave'],
    staff: ['mage','staff','robes','arcane',{INT:2,WIL:1,VIT:2},'mage.arcane_bolt','mage.arcane_ward'],
    glass: ['mage','runebook','robes','arcane',{INT:1},'mage.flame_lance','mage.arcane_wave']
};

// Fixed specimen levels, not a rule for generating enemies from player level.
export const encounters = {
    tusk: ['MEDIUM',['boar',11,'elite']],
    bear: ['ENGAGED',['bear',10,'elite']],
    pack: ['SHORT',['wolf',9],['wolf',9],['wolf',10,'elite']],
    rear: ['SHORT',['goblin_shaman',10,'normal','MEDIUM'],['boar',10,'elite']],
    gate: ['SHORT',['armored_beast',9,'boss']],
    hunt: ['LONG',['feline',18,'elite']],
    lair: ['ENGAGED',['serpent',17],['bear',17,'elite']],
    den: ['SHORT',['ogre',18,'normal'],['wolf',17,'elite']],
    chief: ['MEDIUM',['boar',18,'boss']],
    horde: ['MEDIUM',...Array.from({length:5},()=>['wolf',14]),['wolf',15,'elite']],
};
export const qualities = ['starter','common','fine','exceptional'];
export function* matrix() {
    for (const [scene,[band,...foes]] of Object.entries(encounters))
        for (const build of Object.keys(builds)) for (const quality of qualities) {
            yield {scene,band,foes,build,quality,level:foes[0][1] > 13 ? 18 : 10};
        }
}

export function fixture(content, cell, profile=builds[cell.build]) {
    const {scene,build,level,quality,band,foes} = cell;
    const [cls,weapon,armor,direction,stats,...skills] = profile;
    const state = character(content,{class:cls,level,stats,skills,...level>=15?{evolution:'normal',direction}:{}});
    const sh = state.entities.pc.sheet;
    if (quality !== 'starter') for (const base of [weapon,armor]) {
        const rank = level>=15 ? 'E' : 'F';
        const p = gearOfferProfile(content,{base,rank,quality});
        assert.ok(p);
        assert.equal(rankRefusal(content,level,p),null);
        const item = mintGear(content,state,p,{kind:'labor',key:[base,quality,rank].join('-')});
        sh.equipment[p.slot] = wornPiece(item,{id:item.piece_id,name:item.title});
    }
    const derived = deriveCharacter(sh,content);
    Object.assign(sh,{hp:derived.maxHp,mp:derived.maxMp,sta:derived.maxSta});
    assert.deepEqual(validateState(state,content),[]);
    const participants = foes.map(([anchor,n,type='normal',at=band],i)=>{
        const id='foe'+i, a=content.anchors.get(anchor);
        state.entities[id] = {id,kind:'creature',name:a.name,anchor,profile:scaleCreature(a,n,type,content),
            status:'alive',location:state.scene.location};
        state.scene.present.push(id);
        state.scene.positions[id]={band:at,cover:'none'};
        state.scene.awareness[id]='aware';
        return {id,side:'hostile'};
    });
    assert.deepEqual(validateState(state,content),[]);
    // Shared input state is read-only throughout the matrix. Each fight has its own encounter and cursor.
    return seed => {
        const dice=new Dice(seed);
        const enc=initEncounter(state,content,dice,{actor:'pc',target:'foe0',engage:true},participants,scene,{c:true});
        enc.trigger_done=true;
        return {enc,state,content,dice,c:true};
    };
}
