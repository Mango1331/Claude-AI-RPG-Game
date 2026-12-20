import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { fold, applyEvent } from '../../src/state.js';
import { Dice } from '../../src/rng.js';
import { stealthEvents } from '../../src/checks.js';
import { initEncounter, joinHelper, sprintAction, skillAction } from '../../src/combat.js';
import { gearOfferProfile, equipmentComparison, upgradeOver } from '../../src/v4/items.js';
import { previewOutfit } from '../../src/v4/native_actions.js';
import { bookPurchase } from '../../src/v4/trade.js';
import { fitting } from '../../src/ui/stage/counter-fit.js';
import { preview } from '../../src/ui/model/combat_view.js';
import { sheetSprintCost, sheetSneakPct } from '../../src/derived.js';
import { shopChat } from './counter_fixture.js';
import { cases, fixture, probe } from '../../tools/sim/armor_choices.mjs';

const c=await loadProductContent();
const bases=['light_armor','medium_armor','heavy_armor'];
const kit=(label,base)=>fixture(c,cases.find(x=>x[0]===label),base);
const sheet=s=>s.entities.pc.sheet;

test('K5 · armorer purchase, outfit, constrained sprint, replay and revision',()=>{
    const s=foldChat(shopChat(c,'armorer',5000)).state;
    const before=structuredClone(s), log=[];
    const emit=e=>{log.push(e);applyEvent(s,e);};
    const offer=Object.values(s.offers).find(o=>o.id.endsWith('fine'));
    const line=offer.lines[0], gold=line.price_gold;
    const fit=fitting(s,c,line);
    assert.match(fit.notes.join(' '),/whole turn/);
    const id='obj.purchase';
    const buy=bookPurchase(s,emit,{offer,picks:[{line,units:1,gold}],gold,content:c,objectId:()=>id});
    assert.ok(!buy.error);
    const n=log.length;
    const plan=previewOutfit(s,c,[['armor',id]]);
    assert.ok(plan.ok,plan.reason);
    plan.events.forEach(emit);
    assert.equal(sheetSprintCost(sheet(s),c),5);
    assert.equal(sheetSneakPct(sheet(s),c),-35);
    const restored=fold(JSON.parse(JSON.stringify(log)),structuredClone(before));
    assert.deepEqual(sheet(restored),sheet(s));
    assert.equal(sheetSneakPct(sheet(fold(log.slice(0,n),before)),c),0);
    assert.equal(sheet(s).gold,5000-gold);
});

test('K5 · one opposed roll only at tactical range. Empty road, LONG, unseen creature and civilians exempt',()=>{
    const {s}=kit('tower','heavy_armor'), id='foe0';
    const roll=()=>stealthEvents(s,c,new Dice(9256)).check;
    assert.equal(roll().roll,88);
    assert.equal(roll().success,false);
    assert.match(roll().note,/-35%/);
    const dice=new Dice(9256);
    stealthEvents(s,c,dice);
    assert.equal(dice.n,1);
    s.scene.positions[id].band='LONG';
    assert.equal(roll().chance,90.57);
    s.scene.positions[id].band='MEDIUM';
    s.scene.concealed=[id];
    assert.equal(roll().chance,90.57);
    s.scene.concealed=[];
    s.entities[id].kind='npc';
    assert.equal(roll().chance,90.57);
    s.scene.present=[];
    assert.ok(roll().automatic);
});

test('K5 · strength, 4/5 STA boundary and next-turn option in fitting and real sprint',()=>{
    for (const [base,str,cost,quiet] of [
        ['light_armor',14,0,0],['medium_armor',14,2,-10],['heavy_armor',14,5,-35],['heavy_armor',15,3,-20],
    ]) {
        const {s}=kit('trail',base);
        const sh=sheet(s);
        sh.stats.STR=str;
        sh.sta=14;
        assert.deepEqual([sheetSprintCost(sh,c),sheetSneakPct(sh,c)],[cost,quiet]);
        const enc=initEncounter(s,c,new Dice(1),{actor:'pc',target:'foe0',engage:true},
            [{id:'foe0',side:'hostile'}],'armor',{c:true});
        s.encounter=enc;
        s.mode='combat';
        enc.current='pc';
        const selection={id:'run',kind:'sprint',target:'foe0',dir:'away'};
        const project=()=>preview(s,'r',c,{base_revision:'r',encounter:enc.id,selection});
        const p=project();
        assert.equal(p.status,'legal',p.reason);
        assert.equal(p.alternatives.find(a=>a.id==='ranger.power_shot').uses,Number(14-cost>=12));
        const pc=enc.combatants.pc;
        pc.current.sta=4;
        assert.equal(project().status,cost>4?'refused':'legal');
        pc.current.sta=5;
        const r=sprintAction({state:s,content:c,enc,c:true},'pc','away','foe0');
        assert.equal(r.cost?.amount || 0,cost);
        assert.equal(pc.current.sta,5-cost);
    }
    const {s}=kit('trail','light_armor');
    sheet(s).sta=14;
    const p=gearOfferProfile(c,{rank:'F',base:'medium_armor',quality:'common'});
    assert.equal(upgradeOver(s,c,p),null);
    const text=equipmentComparison(s,c,p);
    assert.match(text,/Sprint 0 → 2 STA/);
    assert.match(text,/After sprint .*14 STA.*12 STA/);
});

test('K5 × K4 · an urgent two-band advance can leave enough STA for Guard on a helper next turn',()=>{
    for (const base of bases) {
        const {s}=kit('gorge',base), id='npc.helper';
        sheet(s).sta=10;
        const enc=initEncounter(s,c,new Dice(9),{actor:'pc',target:'foe0',engage:true},
            [{id:'foe0',side:'hostile'}],'help',{c:true});
        s.entities[id]={id,kind:'npc',status:'alive',sheet:structuredClone(sheet(s)),name:'Sera',at:s.scene.at};
        s.scene.present.push(id);
        s.scene.positions[id]={band:'LONG',cover:'none'};
        joinHelper(enc,s,c,{id,via:'agreement'},{c:true});
        const ctx={state:s,content:c,enc,c:true};
        const guard=()=>skillAction(ctx,'pc','warrior.guard',{target:id,validateOnly:true});
        assert.ok(guard().illegal);
        assert.equal(sprintAction(ctx,'pc','closer',id).kind,'sprint');
        // Resource and range check, assuming no intervening moves or refunds.
        assert.equal(!!guard().legal,base!=='heavy_armor');
    }
});

test('K5 · same foe, same check, opposite survival incentives',()=>{
    const results=(label,seed)=>bases.map(base=>probe(c,kit(label,base),'loaded',seed).result);
    assert.deepEqual(results('tower',9256),['won','won','dead']);
    assert.deepEqual(results('pass',9256),['dead','dead','won']);
    assert.deepEqual(results('flight',9118),['escaped','escaped','dead']);
    assert.deepEqual(results('flight',9256),['dead','dead','escaped']);
});
