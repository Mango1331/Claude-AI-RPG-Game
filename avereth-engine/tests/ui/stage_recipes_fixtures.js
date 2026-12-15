// Synthetic examples for tests and the local gallery only. Each is also
// validated through the real definition path in stage_recipes.test.js.
export {motionOf as demoMotion} from '../../src/ui/stage/combat-recipes.js';

const base = {
    activation:'action',origin:{kind:'self_development'},rank:'F',complexity:1,
    tags:['Arcane'],category:'Offensive',target:'enemy',cost:{resource:'mp',amount:8},
    range:{band:'MEDIUM'},effects:[],
    attack:{base:7,scaling:[{stat:'INT',coef:1.5}],damage_type:'magical'},
};
export const demoDefinitions = [
    {...base,id:'dyn.ember_seed',name:'Ember Seed',description:'A glowing seed of fire.',aspects:['Fire']},
    {...base,id:'dyn.frost_arc',name:'Frost Arc',description:'A crest of ice.',aspects:['Ice'],
        complexity:2,cost:{resource:'mp',amount:14},effects:[{kind:'area',shape:'target_band',shared_rolls:true}]},
    {...base,id:'dyn.twin_needles',name:'Twin Needles',description:'Two precise jabs.',aspects:['Wind'],
        tags:['Precision'],category:'Offensive / Multi-Hit',cost:{resource:'sta',amount:7},range:{band:'ENGAGED'},
        attack:{base:4,scaling:[{stat:'AGI',coef:.7}],damage_type:'physical',strikes:2,share:.5}},
    {id:'dyn.storm_shell',name:'Storm Shell',description:'A shell of stormlight.',aspects:['Lightning'],
        activation:'action',origin:{kind:'self_development'},rank:'F',complexity:1,
        tags:['Arcane','Defense'],category:'Defensive',target:'self',cost:{resource:'mp',amount:9},
        effects:[{kind:'barrier',base:5,stat:'WIL',coef:1,until:'destroyed_or_own_next_turn'}]},
];
// Only fields used by presentation are needed by the standalone gallery.
export const demoSkills = demoDefinitions.map(d=>({...d,dynamic:true,strikes:d.attack?.strikes || 1}));
