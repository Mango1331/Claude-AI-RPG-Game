// Focused paired controls for two one-shot reactions and a single real wagon.
// Run with node tools/sim/k3.mjs. No campaign changes and no provider.
import assert from 'node:assert/strict';
import {setup,load} from './combat.mjs';
import {creatureCombatant,initEncounter,runCombat,terminal} from '../../src/combat.js';
import {secureChoice} from '../../src/v4/monster_patterns.js';
import {establishAnchorEvents} from '../../src/v4/anchors.js';
import {placeWagon} from '../../src/v4/field_cargo.js';
import {applyEvent} from '../../src/state.js';
import {Dice} from '../../src/rng.js';

const c=await load();
const hold={kind:'hold'}, away={kind:'move',dir:'away',target:'foe0'};
function go(x,a) {
    const r=runCombat(x,a);
    assert.ok(!r.illegal,r.illegal);
    return r;
}
function fork(x) {
    return {...x,enc:structuredClone(x.enc),dice:new Dice(x.dice.seed,x.dice.n)};
}
const seeds=Array.from({length:32},(_,i)=>64200+i);
console.log('stances: anchor, level, ATK, committed %, HP loss in contact / one step, survived out of 32 each');
for(const [anchor,level,tactic] of [['bear',17,'sweep'],['feline',3,'spring']]) {
    const totals=new Map();
    for(const seed of seeds) {
        const x=setup(c,{id:'opening',pc:{class:'warrior',level,skills:['warrior.heavy_slash','warrior.guard']},
            band:'ENGAGED',opponent:{anchor,level,type:'elite'}},seed);
        x.state.entities.foe0.tactic=tactic;
        const foe=x.enc.combatants.foe0;
        foe.fixed.tactic=creatureCombatant(x.state,'foe0').fixed.tactic;
        x.enc.trigger_done=true;
        go(x,null);
        const hp=x.enc.combatants.pc.current.hp;
        for(const pct of [100,120]) {
            const row=totals.get(pct) || [anchor,level,foe.fixed.atk,pct,0,0,0,0];
            for(const [i,a] of [hold,away].entries()) {
                const y=fork(x);
                // Only change the declared pre-DEF power. Same slot, same dice, same decision.
                for(const b of y.enc.pending.foe0.branchTable) if(b.pct===120) b.pct=pct;
                go(y,a);
                const left=y.enc.combatants.pc.current.hp;
                row[4+i]+=hp-left;
                row[6+i]+=Number(left>0);
            }
            totals.set(pct,row);
        }
    }
    for(const row of totals.values()) console.log(row.join(','));
}
const hero={class:'rogue',level:7,skills:['ranger.power_shot','rogue.evasive_step']};
const shot={kind:'attack',target:'foe0',skill:'weapon.bow_shot'};
const power={...shot,skill:'ranger.power_shot'};
const close={...away,dir:'closer'};
function opening(seed) {
    const x=setup(c,{id:'wagon',pc:hero,band:'MEDIUM',opponent:{anchor:'wolf',type:'elite',level:7}},seed);
    const s=x.state, at='bank', id='anchor.w.vale.thorn';
    const emit=e=>applyEvent(s,e);
    s.scene.at=at;
    s.places[at]={id:at,atlas:'vale-09c'};
    s.scene.present=['pc','foe0'];
    Object.assign(s.entities.foe0,{threat:false,special:id,tactic:'raid'});
    establishAnchorEvents(s,{id,kind:'being',place:at,owner:{kind:'world'},origin:'content',spec:{name:'Thornjaw'}})
        .events.forEach(emit);
    emit({t:'anchor.bound',d:{id,ref:'foe0',at,how:'search'}});
    placeWagon(s,id,'foe0',emit);
    x.enc=initEncounter(s,c,x.dice,{actor:'pc',target:'foe0',engage:true},[{id:'foe0'}],'bank',{c:true});
    x.enc.trigger_done=true;
    go(x,{phase:[shot,away]});
    return x;
}
const totals=new Map();
let offered=0;
for(const seed of seeds) {
    const x=opening(seed);
    const secure=secureChoice(x.state,x.enc);
    if(!secure) continue;
    offered++;
    const tactics={hold,close,closeAndShoot:{phase:[close,shot]},secure,shot,power,secureThenPower:secure};
    for(const [key,first] of Object.entries(tactics)) {
        const y=fork(x);
        const row=totals.get(key) || [key,0,0,0,0,0,0];
        let turns=0, contact=false;
        while(!terminal(y.enc)) {
            const r=go(y,turns===0?first:turns===1 && key==='secureThenPower'?power:shot);
            contact ||= r.records.some(r=>r.actor==='foe0' && r.kind==='attack');
            assert.ok(++turns<=10);
        }
        const pc=y.enc.combatants.pc;
        const win=y.enc.combatants.foe0.current.defeated;
        row[1]+=Number(win);
        row[2]+=Number(win && y.enc.field.stock>0);
        row[3]+=Number(win && y.enc.field.stock>0 && !contact);
        row[4]+=pc.current.hp;
        row[5]+=turns;
        row[6]+=pc.fixed.max_sta-pc.current.sta;
        totals.set(key,row);
    }
}
console.log('L7 bow: offers',offered,'of',seeds.length);
console.log('answer, wins, wins with doses, among those without receiving a melee attack, total HP left, turns after opening, STA used');
for(const row of totals.values()) console.log(row.join(','));
