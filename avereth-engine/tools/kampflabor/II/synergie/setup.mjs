import assert from 'node:assert/strict';
import {character} from '../../../sim/combat.mjs';
import {initEncounter,runCombat,endEncounterEvents,terminal} from '../../../../src/combat.js';
import {classDrafts,offerClass,acceptClass,classPaths} from '../../../../src/v4/class_growth.js';
import {combination} from '../../../../src/v4/skill_growth.js';
import {definePassive,gainPassive} from '../../../../src/passives.js';
import {learnSkill,defineSkill} from '../../../../src/skills.js';
import {developSkill} from '../../../../src/skill_composer.js';
import {applyEvent} from '../../../../src/state.js';
import {validateState} from '../../../../src/validate.js';
import {scaleCreature} from '../../../../src/npcgen.js';
import {Dice} from '../../../../src/rng.js';
import {earned} from './link.mjs';

export const builds={
    sword:['warrior',['warrior.heavy_slash','warrior.guard'],{STR:2,INT:2,VIT:2,WIL:1},'piercing','hybrid'],
    iron:['warrior',['warrior.heavy_slash','warrior.guard'],{STR:2,INT:2,VIT:2,WIL:1},'piercing','offense'],
    blade:['rogue',['rogue.guarded_cut','rogue.evasive_step'],{AGI:3,INT:2,VIT:2},'mage.arcane_bolt','hybrid'],
    bow:['rogue',['rogue.reedline_shot','ranger.power_shot'],{AGI:1,PER:2,INT:1,WIL:1,VIT:2},'mage.thunderstone','hybrid']
};
export const scenes={
    shell:[['armored_beast',15,'ENGAGED']],
    hide:[['boar',15,'SHORT','elite']],
    hex:[['goblin_shaman',15,'MEDIUM','elite']],
    knot:[['skeleton',14,'ENGAGED'],['goblin_shaman',14,'MEDIUM']],
    hunt:[['feline',16,'MEDIUM','elite']],
};
export const budgets={full:{},tired:{sta:19,mp:24},hurt:{hp:125}};

export function scene(state,c,foes,id,budget={}) {
    const s=structuredClone(state);
    Object.assign(s.entities.pc.sheet,budget);
    const actors=foes.map(([anchor,level,band,type='normal'],i)=>{
        const id='foe'+i;
        s.entities[id]={id,kind:'creature',name:c.anchors.get(anchor).name,anchor,
            profile:scaleCreature(c.anchors.get(anchor),level,type,c),status:'alive',location:s.scene.location};
        s.scene.present.push(id);
        s.scene.awareness[id]='aware';
        s.scene.positions[id]={band,cover:'none'};
        return {id,side:'hostile'};
    });
    return seed=>{
        const dice=new Dice(seed);
        const enc=initEncounter(s,c,dice,{actor:'pc',target:'foe0',engage:true},actors,id,{c:true});
        enc.trigger_done=true;
        const x={state:s,content:c,dice,enc,c:true};
        assert.equal(runCombat(x,null).stopped,'pc_turn');
        return x;
    };
}

export function recruit(c,build,passive=false) {
    const [cls,skills,stats,magic,direction]=builds[build];
    const s=character(c,{class:cls,level:15,skills,stats});
    const initial=structuredClone(s), log=[];
    const book=r=>{
        assert.ok(!r.errors?.length && !r.refuse,r.refuse || r.errors?.join(', '));
        for (const e of r.events) {applyEvent(s,e);log.push(e);}
    };
    let spell=magic;
    if (magic==='piercing') {
        const d=developSkill(s,c,c.skills.get('mage.arcane_bolt'),'cover',{origin:{kind:'probe'}});
        assert.deepEqual(d.errors,[]);
        book(defineSkill(s,c,d.def));
        spell=d.def.id;
    }
    book(learnSkill(s,c,'pc',spell,'laboratory loadout'));
    const ids=[skills[0],spell];
    const key=[...ids].sort().join('+');
    assert.equal(combination(s,c,key),null);
    const training=[];
    // The setup fixes level, equipment, recovery and XP. Only these actual fights
    // can earn the class/skill records. Preserve those events and proficiency.
    for (let n=1;n<=3;n++) {
        const x=scene(s,c,[['boar',12+n,'ENGAGED']],'trial.'+n)(700+n);
        let turn=0;
        while (!terminal(x.enc)) {
            assert.ok(turn<10);
            const r=runCombat(x,{phase:[{kind:'attack',skill:ids[turn++%2],target:'foe0'}]});
            assert.ok(!r.illegal,r.illegal);
        }
        assert.ok(x.enc.combatants.foe0.current.defeated && !x.enc.combatants.pc.current.defeated,build);
        const out=endEncounterEvents(x.state,c,x.enc);
        book({events:out.events.filter(e=>['career.recorded','growth.noted','growth.evidence','skill.progress'].includes(e.t))});
        const path=classPaths(s).find(p=>p.id==='hybrid');
        assert.equal(path.earned,n>=2);
        assert.equal(!!earned(s,c,ids),n>=3);
        training.push({id:x.enc.id,turns:turn,hybrid:path.n,pair:s.growth.pairs[key].length});
    }
    book(offerClass(s,c,classDrafts(s,c)));
    const offer=s.decisions.find(d=>d.kind==='class').options.find(o=>o.direction===direction);
    assert.ok(offer);
    book(acceptClass(s,c,offer.id));
    if (passive) {
        const p={id:'dyn.passive_close_well',name:'Close Well',description:'Restore a small share of wounds dealt in close combat.',
            rank:'F',origin:{kind:'probe'},quality:'ordinary',scope:'combat',condition:{kind:'foe_engaged'},
            effects:[{kind:'siphon',value:4}]};
        book(definePassive(s,c,p));
        book(gainPassive(s,c,'pc',p.id,'laboratory loadout'));
    }
    assert.deepEqual(validateState(s,c),[]);
    for (const e of JSON.parse(JSON.stringify(log))) applyEvent(initial,e);
    assert.deepEqual(JSON.parse(JSON.stringify(initial)),JSON.parse(JSON.stringify(s)));
    return {state:s,ids,training};
}
