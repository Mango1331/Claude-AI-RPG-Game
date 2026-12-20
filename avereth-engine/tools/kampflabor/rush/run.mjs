// Run in avereth-engine with node tools/kampflabor/rush/run.mjs.
// Tests the actual GD5 Elite Boar tactic, without experimental hooks.
import assert from 'node:assert/strict';
import {load, setup} from '../../sim/combat.mjs';
import {initEncounter, orderedPhase, runCombat, terminal, distance} from '../../../src/combat.js';
import {Dice} from '../../../src/rng.js';

const content=await load();
const builds={
    shield:['warrior','warrior.heavy_slash','warrior.guard'],
    book:['mage','mage.flame_lance','mage.arcane_wave'],
    bow:['rogue','ranger.power_shot','rogue.reedline_shot']
};
const target='foe0';
const toward={kind:'move',dir:'closer',target};
const away={kind:'move',dir:'away',target};
const guard={kind:'skill',skill:'warrior.guard'};
const count=24;

function start(build,level,health) {
    const [cls,main,second]=builds[build];
    const {state}=setup(content,{id:'rush',band:'MEDIUM',pc:{level,class:cls,skills:[main,second]},
        opponent:{anchor:'boar',type:'elite',level:11}},1);
    state.scene.present.push(target);
    state.entities.pc.sheet.hp=Math.floor(state.entities.pc.sheet.hp*health);
    return (seed,rush)=>{
        const dice=new Dice(seed);
        const s=structuredClone(state);
        if (rush) s.entities[target].tactic='rush';
        const enc=initEncounter(s,content,dice,{actor:'pc',target,engage:true},[{id:target,side:'hostile'}],'rush',{c:true});
        enc.trigger_done=true; // no predeclared opening attack
        assert.equal(enc.combatants[target].fixed.tactic==='rush',rush);
        return {state:s,content,enc,dice,c:true};
    };
}

function play(x,act) {
    const r=runCombat(x,act);
    assert.ok(!r.illegal,r.illegal);
    assert.ok(['terminal','pc_turn'].includes(r.stopped));
    if (process.argv.includes('--example')) {
        const events=r.records.map(k=>[k.actor, k.rush || k.skill || k.kind, k.dir, k.strikes?.map(h=>h.hp_after-h.hp_before).join('/')].filter(Boolean).join(' '));
        const {pc,foe0}=x.enc.combatants;
        console.log(events.join(' | '), '→',distance(x.enc,'pc',target),pc.current.hp,foe0.current.hp);
    }
    return r.records;
}

function fight(x,build,response,follow) {
    const {enc}=x, pc=()=>enc.combatants.pc;
    const atk={kind:'attack',target,skill:builds[build][1]};
    const melee=build==='shield';
    const scripted=!['plain','auto'].includes(response);
    const legal=phase=>!orderedPhase(x,phase,{preview:true}).illegal;
    const reply={
        close:[toward,atk],
        back:melee?[away]:[atk,away],
        stay:melee?[guard]:[atk],
    };
    const seen=play(x,null);
    let answered=false,slot='none',postHP=null,turns=0;
    while (!terminal(enc)) {
        assert.ok(++turns<=20,'unexpected stalemate');
        const ready=enc.combatants[target].current.rush==='ready';
        let phase;
        if (ready) {
            assert.equal(answered,false);
            assert.equal(distance(enc,'pc',target),'SHORT');
            assert.ok(seen.some(r=>r.rush==='prepare'));
            if (scripted) phase=reply[response];
            answered=true;
        }
        if (!phase) {
            // Fixed policies spend their minor slot from the start. In the
            // response pairs this choice starts only after the fixed reply.
            const extra=melee ? guard : away;
            const candidates=(!scripted || answered) && follow==='minor' ? [[atk,extra]] : [];
            phase=[...candidates,[atk],[toward,atk],[toward]].find(legal);
        }
        assert.ok(phase && legal(phase));
        assert.ok(phase.some(a=>a.kind==='attack') || (ready && melee));
        const records=play(x,{phase});
        if (ready) {
            slot=records.find(r=>r.rush)?.rush || 'ended';
            postHP=pc().current.hp;
        }
        seen.push(...records);
    }
    const foe=enc.combatants[target];
    if (scripted) assert.ok(answered);
    if (response==='plain') assert.ok(!answered);
    assert.ok(foe.current.defeated || pc().current.defeated);
    assert.ok(!foe.current.surrendered && !foe.current.escaped);
    assert.equal(seen.filter(r=>r.rush==='prepare').length,Number(answered));
    const own=seen.filter(r=>r.actor==='pc');
    const cost=k=>own.reduce((n,r)=>n+(r.cost?.resource===k?r.cost.amount:0),0);
    return {win:Number(foe.current.defeated),hp:pc().current.hp,sta:cost('sta'),mp:cost('mp'),
        shots:own.reduce((n,r)=>n+(r.ammo?.used||0),0),turns,slot,postHP};
}

if (process.argv.includes('--example')) {
    const create=start('bow',8,0.5);
    for (const response of ['plain','close','stay','back','auto']) {
        console.log(response);
        fight(create(4,response!=='plain'),'bow',response,'minor');
    }
    process.exit(0);
}

const header=['build','level','startHPpct','follow','response','n','wins','HPafter','HPend','STA','MP','arrows','turns','stop','miss','charge','earlyEnd','winVsClose','lossVsClose','hpBetterVsClose','hpWorseVsClose'];
const rows=[header.join(',')];
for (const build of Object.keys(builds)) for (const level of [8,10]) for (const health of [1,0.5]) {
    const create=start(build,level,health);
    for (const follow of ['press','minor']) {
        let close;
        for (const response of ['plain','auto','close','stay','back']) {
            const runs=Array.from({length:count},(_,i)=>fight(create(i+1,response!=='plain'),build,response,follow));
            if (response==='close') close=runs;
            if (response==='back' && follow==='press' && build!=='shield') {
                for (const [i,r] of runs.entries()) for (const key of ['hp','sta','mp','shots','turns','win'])
                    assert.equal(r[key],close[i][key]);
            }
            const total=k=>runs.reduce((sum,r)=>sum+r[k],0);
            const mean=k=>+(total(k)/count).toFixed(2);
            const relative=(k,dir)=>!close?'':runs.filter((r,i)=>(r[k]-close[i][k])*dir>0).length;
            rows.push([build,level,100*health,follow,response,count,total('win'),runs.every(x=>x.postHP!==null)?mean('postHP'):'',
                ...['hp','sta','mp','shots','turns'].map(mean),
                ...['stop','miss','charge','ended'].map(slot=>runs.filter(r=>r.slot===slot).length),
                relative('win',1),relative('win',-1),relative('hp',1),relative('hp',-1)].join(','));
        }
    }
}
console.log(rows.join('\n'));
