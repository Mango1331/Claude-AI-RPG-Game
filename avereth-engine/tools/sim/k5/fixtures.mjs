import assert from 'node:assert/strict';
import { character } from '../combat.mjs';
import { Dice } from '../../../src/rng.js';
import { initEncounter, runCombat, terminal, endEncounterEvents } from '../../../src/combat.js';
import { applyEvent } from '../../../src/state.js';
import { defineSkill, learnSkill } from '../../../src/skills.js';
import { developSkill } from '../../../src/skill_composer.js';
import { scaleCreature } from '../../../src/npcgen.js';
import { offerClass, classDrafts, acceptClass } from '../../../src/v4/class_growth.js';
import { linkBook, selectLink } from '../../../src/v4/links.js';

export function book(s,r) {
    assert.ok(!r.errors?.length && !r.refuse,r.refuse || r.errors?.join(', '));
    for (const e of r.events) applyEvent(s,e);
}

export function recruit(c, bow=false) {
    const skills=bow?['rogue.reedline_shot','ranger.power_shot']:['warrior.heavy_slash','warrior.guard'];
    const s=character(c,{class:bow?'rogue':'warrior',level:15,skills,
        stats:bow?{AGI:1,PER:2,INT:1,WIL:1,VIT:2}:{STR:2,INT:2,VIT:2,WIL:1}});
    let spell='mage.thunderstone';
    if (!bow) {
        const {def}=developSkill(s,c,c.skills.get('mage.arcane_bolt'),'cover',{origin:{kind:'stone'}});
        book(s,defineSkill(s,c,def));
        spell=def.id;
    }
    book(s,learnSkill(s,c,'pc',spell));
    return {s,ids:[skills[0],spell]};
}

export function fight(c,base,seed,foes=[['boar',15,'ENGAGED']],name='foe',budget={}) {
    const s=structuredClone(base);
    Object.assign(s.entities.pc.sheet,budget);
    const actors=foes.map(([anchor,level,band,type='normal'],i)=>{
        const id=name+i;
        s.entities[id]={id,kind:'creature',name:c.anchors.get(anchor).name,anchor,
            profile:scaleCreature(c.anchors.get(anchor),level,type,c),status:'alive',location:s.scene.location};
        s.scene.present.push(id);
        s.scene.awareness[id]='aware';
        s.scene.positions[id]={band,cover:'none'};
        return {id,side:'hostile'};
    });
    const dice=new Dice(seed);
    const enc=initEncounter(s,c,dice,{actor:'pc',target:actors[0].id,engage:true},actors,'trial.'+seed,{c:true});
    enc.trigger_done=true;
    const x={state:s,content:c,dice,enc,c:true};
    runCombat(x,null);
    return x;
}

// Keep the real fight-to-growth events. Experience, refills and gear are
// controlled fixtures, so all paired branches begin at the same level.
export function train(c,{s,ids},n,name='danger'+n) {
    const ctx=fight(c,s,700+n,[['boar',12+Math.min(n,3),'ENGAGED']],name);
    let i=0;
    while (!terminal(ctx.enc)) {
        assert.ok(i<10);
        const turn=runCombat(ctx,{phase:[{kind:'attack',skill:ids[i++%2],target:name+'0'}]});
        assert.ok(!turn.illegal,turn.illegal);
    }
    assert.ok(ctx.enc.combatants[name+'0'].current.defeated);
    const {events}=endEncounterEvents(ctx.state,c,ctx.enc);
    const progress=events.filter(e=>['career.recorded','growth.noted','growth.evidence','skill.progress'].includes(e.t));
    book(s,{events:progress});
    return {ctx,progress};
}

export function trained(c,bow=false,direction='hybrid') {
    const setup=recruit(c,bow);
    const {s}=setup;
    for (let n=1;n<=3;n++) train(c,setup,n);
    const pair=linkBook(s,c)[0];
    assert.ok(pair.key,pair.note);
    book(s,offerClass(s,c,classDrafts(s,c)));
    const offer=s.decisions.find(d=>d.kind==='class').options.find(o=>o.direction===direction);
    assert.ok(offer);
    book(s,acceptClass(s,c,offer.id));
    applyEvent(s,selectLink(s,c,pair.key).event);
    return setup;
}
