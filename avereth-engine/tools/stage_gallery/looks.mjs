import {duel} from './duels.mjs';
import assert from 'node:assert/strict';
import {normalizeLook} from '../../src/ui/stage/look.js';

// Same public result, same name, same gear. Only the costume changes.
// The last three scenes show one Mage before, during and after a journey.
export function fitting(cases) {
    const plum={hair:'curls',hairColor:'blond',eyes:'green',cloth:'plum',armor:'bronze'};
    const ivory={hair:'braid',hairColor:'silver',eyes:'violet',cloth:'ivory',armor:'jade'};
    function take(group,skill,name,look){
        const shot=cases.find(e=>e.group===group && e.name===skill);
        assert.ok(shot,skill);
        const role=shot.result?.cast.find(f=>f.id==='pc')?.role || 'mage';
        assert.deepEqual(normalizeLook(role,look),look);
        return {...shot,group:'Figuren',source:'Kostümprobe · '+skill,name,look};
    }
    return [
        take('Warrior','Cleave','Warrior · Pflaume',plum),
        take('Warrior','Guard','Warrior · Waldgold',{hair:'swept',hairColor:'copper',eyes:'blue',cloth:'pine',armor:'gold'}),
        take('Rogue','Evasive Step','Rogue · Glut',{hair:'tied',hairColor:'silver',eyes:'amber',cloth:'crimson',armor:'obsidian'}),
        take('Rogue','Fan of Blades','Rogue · Mitternacht',{hair:'short',hairColor:'black',eyes:'grey',cloth:'blue',armor:'steel'}),
        take('Mage','Arcane Ward','Mage · Kupfer',{hair:'curls',hairColor:'ash',eyes:'brown',cloth:'teal',armor:'bronze'}),
        take('Mage','Flame Lance','Mage · Elfenbein',ivory),
        take('Reisen','Hinaus zum Markt','Elfenbein · Reise',ivory),
        take('Handel','Verkauf · 49 Gold','Elfenbein · Handel',ivory)
    ];
}

// Fixture equipment is in place before initEncounter freezes the available
// actions. Only the projected silhouette leaves the fixture.
export function gearTrials(content,cases){
    const group='Ausrüstung',output=[];
    function add(name,scene,id,hero,weapon,armor,offhand,look){
        const {result,skill}=duel(content,id,{hero,scene,weapon,armor,offhand});
        const entry={name,group,scene,source:'Ausrüstungsprobe · '+skill.name,result,look};
        output.push(entry);
        return result.cast.find(f=>f.id==='pc');
    }
    const steel='starter_heavy_armor',shield='starter_shield',light='starter_light_armor';
    add('Warrior · Dolch und Schild','quarry','warrior.basic_attack','warrior','starter_dagger_r2',steel,shield);
    add('Rogue · Bogen','forest','weapon.bow_shot','rogue','starter_shortbow',light);
    add('Warrior · Ohne Ausrüstung','road','warrior.basic_attack','warrior',null,null);
    add('Rogue · Keule','warrens','weapon.strike','rogue',{slot:'weapon',family:'heavy_melee',name:'Stoneheart'},steel);
    add('Warrior · Stab','sanctum','weapon.strike','warrior','starter_arcane_staff_r2','starter_light_robes');
    const look=normalizeLook('mage',{hair:'braid',hairColor:'silver',eyes:'violet',cloth:'pine',armor:'jade'});
    const actor=add('Savant · Schwert','road','weapon.strike','mage','starter_longsword',steel,shield,look);
    const hero={id:'pc',kind:'pc',label:actor.label,archetype:actor.archetype,role:'Leybound Savant',
        armor:actor.armor,weapon:actor.weapon,shield:actor.shield};
    actor.role=hero.role;
    for(const [name,source] of [['Savant · Reise','Hinaus zum Markt'],['Savant · Handel','Verkauf · 49 Gold']]){
        const sample=cases.find(e=>e.name===source);
        assert.ok(sample);
        const plate=sample.plate && {...sample.plate,hero};
        output.push({...sample,name,group,source:'Kostümprobe · Leybound Savant',hero,plate,look});
    }
    return output;
}
