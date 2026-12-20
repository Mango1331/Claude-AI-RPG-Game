// Offline economic counterfactual. No content writes, event substitution or tariff hook.
// The live A notices pass through the HUD. B/C touch copies of the pre-payment sheet only.
import assert from 'node:assert/strict';
import {Chat4} from '../tests/v4/harness.js';
import {ALDERWATCH,inject} from '../tests/v4/patch8_lib.js';
import {content as c,HALL} from '../tests/v4/chain_lib.js';
import {playHud} from '../tests/v4/walk_route.js';
import {registrationClerks} from '../src/action_input.js';
import {tradeDraft,counterOffers} from '../src/trade_input.js';
import {awardXp} from '../src/progression.js';
import {applyEvent} from '../src/state.js';

const settings={combatStage:true,combatNarration:'adaptive',travelNarration:'visited'};
async function run(rank,seed,stock) {
    const g=new Chat4(c,{seed,greeting:ALDERWATCH,organicPlaces:true});
    g.start=50;
    await g.player('Warrior');
    await g.player('Bell Ward: Heavy Slash + Guard');
    let s=g.state();
    const act=async(sel,options)=>{s=(await playHud(g.chat,c,settings,sel,options)).state;};
    const walk=to=>act({kind:'go',move:'go',to});
    await walk(HALL);
    await act({kind:'guild.register',clerk:registrationClerks(s,c)[0],fee:20});
    if(rank==='Proven') {
        inject(g,[{t:'level.up',d:{id:'pc',level:15,xp_after:0,favored:[],free_points:70}},
            {t:'guild.promoted',d:{rank,from:'Novice'}}]);
        s=g.state();
    }
    const start=s.clock.minute, gold=s.entities.pc.sheet.gold;
    await act({kind:'board.read',rank});
    const q=Object.values(s.quests).find(x=>x.family==='supply' && x.shown && x.status==='listed' && x.rank===rank);
    assert.ok(q && q.objectives.length===1 && q.objectives[0].block==='SUPPLY');
    const qty=q.objectives[0].qty;
    async function buy() {
        const store=Object.values(s.places).find(p=>p.tags?.includes('trade:general') && p.name.includes('Alderwatch'));
        await walk(store.id);
        const party=s.scene.present.find(x=>x!=='pc' && counterOffers(s,c,x).length);
        const offer=counterOffers(s,c,party).find(o=>o.lines.some(l=>l.what==='Travel Rations'));
        const line=offer.lines.find(l=>l.what==='Travel Rations');
        const d=tradeDraft(s,c,{kind:'trade.accept',party,offer:offer.id,rows:[{id:line.id,units:qty}]});
        assert.ok(d.ok,d.reason);
        await act(d.selection,{text:d.label,label:d.label,tradeRoutine:true});
        await walk(HALL);
    }
    if(stock) await buy();
    const accepted=s.clock.minute;
    await act({kind:'quest.accept',quest:q.id});
    if(!stock) await buy();
    const pre=s, paid=gold-pre.entities.pc.sheet.gold;
    await act({kind:'quest.turn_in',quest:q.id});
    const {pay_gold:gross,xp}=q.settle.full;
    assert.equal(s.quests[q.id].result,'full');
    assert.equal(s.entities.pc.sheet.gold,gold-paid+gross);
    const cases=[];
    for (const factor of [1,1.5]) for (const option of ['A','B','C']) {
        const alt=rank==='Proven' && option!=='A';
        const amount=Math.round((alt?225:xp)*factor);
        const net=(alt && option==='C'?190:gross)-paid;
        const copy=structuredClone(pre);
        const grant=()=>awardXp(copy.entities.pc.sheet,amount,c,'E2 shadow').forEach(e=>applyEvent(copy,e));
        grant();
        const {level,xp:rest}=copy.entities.pc.sheet;
        if(option==='A' && factor===1) assert.deepEqual([level,rest],[s.entities.pc.sheet.level,s.entities.pc.sheet.xp]);
        for(let i=1;i<5;i++) grant();
        cases.push({option,factor,net,cash:gold+net,xp:amount,level,rest,levelFive:copy.entities.pc.sheet.level});
    }
    console.log(JSON.stringify({rank,seed,stock,paid,gold,gross,fromBoard:s.clock.minute-start,
        fromAcceptance:s.clock.minute-accepted,cases}));
}
for (const stock of [false,true]) {
    await run('Novice',7,stock);
    await run('Proven',2,stock);
}
