import {learnSkill} from '../../../../src/skills.js';
import {applyEvent} from '../../../../src/state.js';
import {fixture} from '../../profiles.mjs';
import {make,sites as river,heroes} from '../ufer.mjs';
import {kit} from '../arsenal/duel.mjs';
import {validateState} from '../../../../src/validate.js';
import assert from 'node:assert/strict';

export const sites={...river,knot:['Der Schwarm',10,null,null,1,1]};
export const fighters={...heroes,fan:'Rogue · Klingenfächer',reed:'Rogue · Reedline',frost:'Rogue · Frost & Dolch',barbed:'Rogue · Widerhaken & Dolch'};
export function sample(c,scene,hero,quality) {
    const [,level,,,,y]=sites[scene];
    const build=heroes[hero]||hero==='fan'?hero:'bow';
    let {state}=scene==='knot' ? fixture(c,{scene,level,build,quality,band:'SHORT',
        foes:[['arthropod',10,'elite'],['arthropod',10,'elite']]})(0) : make(c,scene,build,quality)(0,'plain');
    if (hero==='reed') {
        const study=learnSkill(state,c,'pc','rogue.reedline_shot','ufer');
        assert.deepEqual(study.errors,[]);
        study.events.forEach(e=>applyEvent(state,e));
    } else if (['barbed','frost'].includes(hero)) {
        assert.equal(quality,'common');
        const {s}=kit(c,{scene:level===10?'ford':'veil',build:'swift',armor:'light_armor',sort:hero,opening:'open',sta:36});
        for (const id of ['foe0','foe1']) {
            s.entities[id]=state.entities[id];
            s.scene.positions[id]=state.scene.positions[id];
        }
        state=s;
    }
    assert.deepEqual(validateState(state,c),[]);
    return {scene,y,state};
}
