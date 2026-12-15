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
