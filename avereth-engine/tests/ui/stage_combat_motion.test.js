import test from 'node:test';
import assert from 'node:assert/strict';
import {resultView} from '../../src/ui/model/combat_view.js';
import {battleScore,combatResult,stageSlots} from '../../src/ui/stage/combat-timeline.js';
import {playResult} from '../../src/ui/stage/combat-motion.js';

// Minimal projections of the public, committed records in the User32 comparisons.
// No second run of combat or narration and no dependency on a user's ST directory.
const enemy=(hp,max_hp=hp)=>({
    side:'hostile',fixed:{init:5,max_hp,max_mp:90,max_sta:40},
    current:{hp,mp:71,sta:10,defeated:hp===0}
});
const player=(hp=80,mp=56)=>({
    side:'pc',fixed:{init:10,max_hp:80,max_mp:72,max_sta:100},current:{hp,mp,sta:100}
});
const strike=(target,hp_before,hp_after,final)=>({target,hp_before,hp_after,final,defeated:hp_after===0});
function cast(skill,strikes,band='ENGAGED') {
    return {actor:'pc',kind:'attack',round:1,target:strikes[0].target,skill:'mage.'+skill,
        skill_name:skill==='flame_lance'?'Flame Lance':'Arcane Wave',strikes,band};
}
function receipt(combatants,x,records,{ended,before,dead=[],late=[]}={}) {
    const encounter={id:'one',combatants,line:{x}};
    const entities=Object.fromEntries(Object.keys(combatants).map(id=>[id,{id,name:id,kind:'creature'}]));
    entities.pc={id:'pc',name:'Alaric',sheet:{class:'Mage'}};
    const after={entities,scene:{present:Object.keys(combatants),concealed:[]},encounter:ended?null:encounter};
    const outcome={kind:'combat',records,started:{joined_after:late},ended};
    const events=[
        {t:before?'encounter.updated':'encounter.started',d:{encounter}},
        ...dead.map(id=>({t:'entity.status',d:{id,status:'dead'}})),
        ...ended?[{t:'encounter.ended',d:{id:encounter.id}}]:[],
        {t:'outcome.recorded',d:{outcome}}
    ];
    return {state:after,revision:'next',receipt:{before,after,events}};
}

function wolf() {
    const attack=cast('flame_lance',[strike('wolf',23,0,39)]);
    attack.cost={resource:'mp',amount:16,before:72,after:56};
    return receipt({pc:player(),wolf:enemy(0,23)},{pc:0,wolf:0},[
        {round:1,actor:'wolf',kind:'sprint',from:2,via:1,to:0,focus:'pc'},attack
    ],{dead:['wolf'],ended:{defeated:['wolf'],xp_awarded:90}});
}

test('M19 · Ein Zug mit Sprint, Feuerspeer, tödlichem Treffer und Ergebnis trotz beendeter Begegnung',()=>{
    const api=wolf();
    assert.equal(api.state.encounter,null);
    const clone=structuredClone(api);
    const result=combatResult(api),score=battleScore(result),slots=stageSlots(result.cast,score);
    assert.deepEqual(score.map(b=>b.e.kind),['enter','path','attack','end']);
    assert.deepEqual(score.map(b=>b.pose),['guard','run','cast','victory']);
    assert.deepEqual(score[0].enter.map(e=>e.actor),['pc','wolf']);
    const [mage,foe]=result.cast;
    assert.equal(mage.pools.mp.value,72);
    assert.deepEqual(foe.pools,{hp:{value:23,max:23}});
    assert.equal(foe.x,2);
    const track=slots.trips.get(score[1]);
    assert.deepEqual(track.map(e=>e.x),[2,1,0]);
    const [start,middle,end]=track.map(slots.at);
    assert.ok(start>middle && middle>end);
    assert.notEqual(end,slots.at(slots.initial.get('pc')));
    const [hit]=score[2].hits;
    assert.equal(hit.dead,true);
    assert.equal(hit.damage,39);
    assert.equal(hit.before,23);
    assert.equal(hit.after,0);
    assert.match(hit.text,/39 Schaden · HP 23 → 0 · tot/);
    assert.ok(score[2].duration-score[2].contact>1400);
    assert.deepEqual(api,clone);
    assert.deepEqual(combatResult(api),result);
});

test('M33 / M35 · Arcane Wave erfasst nur die gebuchten Treffer des jeweiligen Bands',()=>{
    const first=receipt({pc:player(43,52),a:enemy(6,36),b:enemy(0,30),c:enemy(48)},
        {pc:0,a:0,b:1,c:0},[
            {actor:'c',kind:'attack',move:{from:1,to:0},strikes:[strike('pc',80,66,14)]},
            cast('arcane_wave',[strike('a',36,6,30),strike('b',30,0,30)],'SHORT'),
            {actor:'a',kind:'attack',move:{from:1,to:0},strikes:[strike('pc',66,58,8)]},
            {actor:'c',kind:'attack',strikes:[strike('pc',58,43,15)]}
        ],{dead:['b']});
    const result=combatResult(first);
    const score=battleScore(result);
    assert.deepEqual(result.cast.map(f=>f.x),[0,1,1,1]);
    assert.equal(result.cast[0].pools.hp.value,80);
    assert.deepEqual(score.map(b=>b.pose),['guard','walk','attack','wave','walk','attack','attack']);
    assert.equal(score[3].e.band,'SHORT');
    assert.deepEqual(score[3].hits.map(h=>[h.target,h.after,h.dead]),[['a',6,false],['b',0,true]]);
    const second=receipt({pc:player(28,38),a:enemy(0,36),b:enemy(0,30),c:enemy(19,48)},
        {pc:0,a:0,b:1,c:0},[
            cast('arcane_wave',[strike('a',6,0,33),strike('c',48,19,29)]),
            {actor:'c',kind:'attack',strikes:[strike('pc',43,28,15)]}
        ],{before:first.state,dead:['a']});
    const next=combatResult(second);
    assert.deepEqual(next.cast.map(f=>f.id),['pc','a','c']);
    assert.equal(battleScore(next)[0].e.band,'ENGAGED');
    assert.deepEqual(battleScore(next)[0].hits.map(h=>h.target),['a','c']);
});

test('M55 / M57 · Warden nähert sich stufenweise und schlägt nach dem Zauber zurück',()=>{
    const first=receipt({pc:player(54),warden:enemy(58,116)},{pc:0,warden:0},[
        {actor:'warden',kind:'sprint',from:3,via:2,to:1},
        cast('flame_lance',[strike('warden',116,58,58)],'SHORT'),
        {actor:'warden',kind:'attack',move:{from:1,to:0},strikes:[strike('pc',79,54,25)]}
    ]);
    const result=combatResult(first);
    const score=battleScore(result);
    assert.deepEqual(score.map(b=>b.pose),['guard','run','cast','walk','attack']);
    const {trips}=stageSlots(result.cast,score);
    assert.deepEqual([...trips.values()].map(track=>track.map(e=>e.x)),[[3,2,1],[1,0]]);
    const last=receipt({pc:player(54),warden:enemy(0,116)},{pc:0,warden:0},[
        cast('flame_lance',[strike('warden',58,0,64)])
    ],{before:first.state,dead:['warden'],ended:{defeated:['warden']}});
    const finale=battleScore(combatResult(last));
    assert.deepEqual(finale.map(b=>b.pose),['cast','victory']);
    assert.equal(finale[0].hits[0].dead,true);
    assert.equal(finale[0].hits[0].damage,64);
    assert.equal(finale[0].hits[0].before,58);
});

test('Ein späterer Stand darf keine verborgene Figur oder spätere Werte in die Szene tragen',()=>{
    const api=wolf();
    api.state=structuredClone(api.state);
    api.state.entities.pc.name='Spätere Bezeichnung';
    api.state.scene.concealed.push('wolf');
    const result=combatResult(api);
    assert.deepEqual(result.cast.map(f=>f.label),['Alaric']);
    assert.equal(JSON.stringify(result).includes('wolf'),false);
    assert.deepEqual(battleScore(result).find(b=>b.pose==='cast').hits,[]);
    assert.equal(resultView(api.state,'old',{events:[]}),null);
});

test('Besiegt, tot und kampflos beendet bleiben verschieden',()=>{
    const api=wolf();
    api.receipt.events=api.receipt.events.filter(e=>e.t!=='entity.status');
    const [hit]=battleScore(combatResult(api))[2].hits;
    assert.equal(hit.defeated,true);
    assert.equal(hit.dead,false);
    assert.match(hit.text,/besiegt$/);
    const peace=receipt({pc:player(),other:enemy(70)},{pc:0,other:1},[],{ended:{reason:'negotiated'}});
    assert.equal(battleScore(combatResult(peace)).at(-1).pose,'idle');
});

test('Mehrfachangriff · Teiltreffer gegen dasselbe Ziel behalten ihre HP-Stufen und einmalige Kosten',()=>{
    const attack={actor:'pc',kind:'attack',target:'foe',skill_name:'Doppelschlag',
        cost:{resource:'sta',before:100,after:90,amount:10},
        strikes:[{...strike('foe',22,18,9),absorbed:5},strike('foe',18,12,6)]};
    const api=receipt({pc:player(),foe:enemy(12,22)},{pc:0,foe:0},[attack]);
    const steps=battleScore(combatResult(api)).filter(b=>b.e.kind==='attack');
    assert.deepEqual(steps.map(b=>b.hits[0].after),[18,12]);
    assert.equal(steps.filter(b=>b.e.cost).length,1);
    assert.match(steps[0].hits[0].text,/9 Schaden · 5 absorbiert · HP 22 → 18/);
});

test('Abräumen vor dem nächsten Frame verwirft den Übergang zu den Belohnungen',async()=>{
    let calls=0;
    const api={onBattleEnd:()=>calls++};
    playResult(null,api)();
    await Promise.resolve();
    assert.equal(calls,0);
    playResult(null,api);
    await Promise.resolve();
    assert.equal(calls,1);
});
