import assert from 'node:assert/strict';
import {playerTurn,startCampaign,openCommitted} from '../../../../src/engine.js';
import {fold,applyEvent} from '../../../../src/state.js';
import {selectClass,selectSkills} from '../../../../src/creation.js';
import {assignStat,awardXp} from '../../../../src/progression.js';
import {Dice} from '../../../../src/rng.js';
import {coinMove} from '../../../../src/v4/cash.js';
import {resolveCommands,recoveryEvents} from '../../../../src/v4/commands.js';
import {arrivalFloor,travelTimeEvents,arrivalEvents} from '../../../../src/v4/arrival.js';
import {chartedTrip} from '../../../../src/v4/atlas_access.js';
import {populationsOf} from '../../../../src/v4/population.js';
import {combatClock} from '../../../../src/v4/combat_director.js';
import {acceptClass} from '../../../../src/v4/class_growth.js';
import {build,view,pick,label,requireValid,result} from '../combat/harness.mjs';
import {options} from '../combat/choices.mjs';
import {signal,arm,disarm} from '../combat/signature.mjs';
import {c,put,reload,sheet} from '../craft/game.mjs';
import {standardWindow,classWindow} from '../growth/path.mjs';
import {clue,contact} from './trail.mjs';

export const sites=[
    ['F1',5,'Clovermeet','honey fox'], ['F2',12,'Pale Wicks','peat boar'],
    ['E1',18,'Crownless Horns','frost worm'], ['E2',26,'Bleak Halo','white bear'],
    ['E2b',27,'The Outer Shell','reed bulwark'],
];
export const fork=w=>({...w,s:structuredClone(w.s),log:w.log.slice()});
export function rest(w,minutes=600) {
    put(w,{t:'time.advanced',d:{minutes,why:'rest'}},...recoveryEvents(w.s,c,minutes,'rest').events);
    w.inputs++;
}
export function grow(w,d=false) {
    const std=standardWindow(w.s,c), test=classWindow(w.s,c);
    const paths=o=>o.offers.map(x=>x.id);
    const chosen=d ? test : std;
    const goal=build(w.style,15,'balanced').direction;
    const choice=chosen.offers.find(x=>x.id==='class.e.'+goal)||chosen.offers[0];
    assert.ok(choice);
    put(w,...chosen.events);
    const accepted=acceptClass(w.s,c,choice.id);
    assert.ok(!accepted.refuse,accepted.refuse);
    put(w,...accepted.events); w.inputs++;
    return {std:paths(std),test:paths(test),choice:choice.id};
}
export function travel(w,id,minutes) {
    const s=w.s;
    const cost=minutes??arrivalFloor(s,c,s.scene.at,id);
    assert.ok(cost>0,'route '+s.scene.at+' / '+id);
    put(w,{t:'turn.begun',d:{turn:s.turn+1,input:'Go to '+s.places[id].name}},
        ...travelTimeEvents(s,c,cost));
    put(w,...arrivalEvents(s,c,{to:id}));
    assert.equal(s.scene.at,id);
    w.inputs++; return cost;
}
export function begin(site,seed,style,extra=0,funds=null) {
    const [band,level,name,species]=site;
    const city=band.startsWith('E2')?'Glassmere, Caelreth':'Alderwatch, Valedorn Crown';
    const log=startCampaign(c,{seed,firstMessage:'Location: outside '+city});
    const w={s:fold(log),log,style,inputs:0},s=w.s;
    const b=build(style,level,'balanced');
    put(w,...selectClass(s,c,b.class).events); put(w,...selectSkills(s,c,b.skills).events);
    assert.equal(s.mode,'story',style);
    put(w,...awardXp(sheet(w),50*level*(level-1)+extra,c,'GD3 entry'));
    for(const [k,v] of Object.entries(b.stats)) put(w,...assignStat(sheet(w),k,v*(level-1),c).events);
    assert.equal(sheet(w).free_points,0);
    if(funds!==null) put(w,coinMove(s,{id:'pc',delta:funds-sheet(w).gold,why:'GD3 entry'}));
    if(level>=15) grow(w);
    rest(w); w.inputs=0;
    const trip=chartedTrip(s,c,name);
    assert.ok(trip,name);
    put(w,...trip.events);
    const minutes=travel(w,trip.id,trip.option.minutes);
    const p=populationsOf(s,trip.id).find(x=>x.species===species);
    assert.ok(p,species);
    return Object.assign(w,{p,minutes,seed,band});
}
const bind=(w,dice)=>e=>put(w,dice.n!==w.s.rng.n?{...e,rng_to:dice.n}:e);
export function search(w,how={}) {
    const {s,p}=w;
    // Scripted explicit action selection, never inferred from ordinary search text.
    if(how.follow!==undefined) assert.equal(typeof how.follow,'boolean');
    const chosen=how.follow?clue(s,c,p.key,how.rule):null;
    if(how.follow) assert.ok(chosen);
    const bound=chosen?{...how,ref:chosen.id}:how;
    const phrase=(how.stronger?'stronger ':'')+p.species;
    const cmd={seq:1,type:'activity',kind:'search',what:phrase,quote:chosen?'I follow the oversized tracks and search for the lone elite '+p.species:'I search for '+phrase};
    const minute=s.clock.minute;
    put(w,{t:'turn.begun',d:{turn:s.turn+1,input:cmd.quote}});
    const dice=Dice.from(s), emit=bind(w,dice);
    const ctx=resolveCommands(s,c,[cmd],emit,{c:true,text:cmd.quote,dice});
    const check=ctx.searchChecks[0];
    assert.ok(check?.hunt && check.success && check.search && check.at===p.area &&
        !check.found && !check.quarry && check.roll===null,JSON.stringify(check));
    // Controlled reply: contact here. No claim that a free search guarantees a find in A0.
    if(minute===s.clock.minute) put(w,{t:'time.advanced',d:{minutes:10,why:'search'}});
    w.inputs++;
    const found=contact(s,c,p.key,bound,dice,emit);
    assert.ok(found,p.key);
    return found;
}
export function fight(w,found,policy='off') {
    const {s}=w, index=w.log.length;
    const start=sheet(w).level, log=[],steps=[],group=[];
    for(const id of found.ids) {
        const {level,type}=s.entities[id].profile;
        group.push([level,type,s.entities[id].variation||'-']);
        put(w,{t:'scene.awareness',d:{id,level:'aware'}},{t:'combat.pending',d:{by:id}});
    }
    const dice=Dice.from(s);
    let last=openCommitted(s,c,dice,bind(w,dice),{c:true});
    assert.equal(last?.kind,'started');
    log.push(...last.records);
    let response=null, moves=0;
    while(s.encounter) {
        assert.ok(steps.length<50);
        assert.equal(s.encounter.current,'pc');
        const x=view({state:s,content:c,c:true,enc:structuredClone(s.encounter)});
        const cue=signal(x), choices=cue?options(x):{};
        const phase=policy==='flee' && log.some(r=>r.actor==='pc' && r.strikes?.length) ? [{kind:'flee'}] :
            choices[policy] || pick(x,'protect');
        const attack=phase.find(a=>a.kind==='attack')||phase[0];
        const intent=attack.kind==='flee'?attack:{...attack,phase};
        const ticket=arm(x,phase,['safe','counter'].includes(policy)?'v2':'off');
        if(cue) response=[label(phase),ticket?.danger??null,ticket?.counter??null];
        const out=playerTurn({...s,encounter:x.enc},c,label(phase),{intent,c:true});
        last=out.outcome;
        assert.ok(last?.kind==='combat' && !last.illegal && !last.records.some(x=>x.illegal),JSON.stringify(last?.illegal));
        const update=out.events.find(e=>e.t==='encounter.updated');
        disarm({enc:update.d.encounter},ticket);
        put(w,...out.events);
        log.push(...last.records); steps.push(label(phase)); moves+=phase.length; w.inputs++;
    }
    assert.ok(last.ended);
    put(w,combatClock(last));
    const events=w.log.slice(index);
    const end=events.findLast(e=>e.d?.encounter?.combatants).d.encounter;
    const r=requireValid(result({...end,log}));
    assert.equal(s.entities.pc.status==='dead',r.outcome==='dead');
    assert.equal(events.filter(e=>e.t==='encounter.ended').length,1);
    const value=Object.values(s.objects).filter(o=>o.holder?.entity==='pc' && o.kind==='resource')
        .reduce((v,o)=>v+(o.value_gold||0)*o.qty,0);
    const specials=events.filter(e=>e.t==='object.created' && e.d.object.source?.how==='special_reward');
    return {group,start,end:sheet(w).level,outcome:r.outcome,hp:+r.hp.toFixed(1),mp:sheet(w).mp,sta:sheet(w).sta,
        arrows:r.arrows,steps,moves,response,xp:last.ended.xp_awarded,
        pp:events.filter(e=>e.t==='skill.progress').reduce((n,e)=>n+e.d.gained,0),value,
        special:specials.map(e=>e.d.object.name),inputs:w.inputs,minute:s.clock.minute};
}
export {c,put,applyEvent,reload,sheet,clue};
