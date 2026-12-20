// Same host campaign through the wagon, a sale, an atlas trip and a second elite.
// The only fork is a JSON save just before Chime. No grants, encounter setup or state edits here.
import test from 'node:test';
import assert from 'node:assert/strict';
import {lastDose, hud, reload, skill} from './k_last_dose_lib.js';
import {content as c, whole, all, HALL, gold, QUIET, withForce, settled} from './chain_lib.js';
import {say, walk, outcomeOf} from './patch8_lib.js';
import {cargoStatus} from '../../src/v4/battlefield.js';
import {cargoReceiver} from '../../src/v4/field_cargo.js';
import {chartedTrip} from '../../src/v4/atlas_access.js';
import {trailAt} from '../../src/v4/trails.js';
import {tradePartners, counterOffers, tradeDraft} from '../../src/trade_input.js';
import {actionPrefix} from '../../src/action_input.js';
import {prepareGenerationAsync} from '../../src/v4/runtime.js';

const slash=skill.guard;
async function fight(g,target) {
    const records=[];
    for(let n=0;n<8 && g.state().entities[target].status==='alive';n++) {
        await hud(g,{kind:'attack',target,skill:slash,approach:true});
        records.push(...outcomeOf(g).records);
    }
    assert.equal(g.state().entities[target].status,'dead');
    assert.deepEqual(outcomeOf(g).ended.defeated,[target]);
    return records;
}

async function orderSword(g) {
    await walk(g,'loc.alderwatch');
    await walk(g,'loc.town.alderwatch.at11');
    const s=g.state(), party=tradePartners(s)[0];
    const fine=l=>l.base==='sword' && l.quality==='fine';
    const offer=counterOffers(s,c,party).find(o=>o.lines.some(fine));
    const line=offer.lines.find(fine);
    assert.equal(line.price_gold,140);
    const draft=tradeDraft(s,c,{kind:'trade.accept',party,offer:offer.id,rows:[{id:line.id,units:1}]});
    assert.ok(draft.routine,draft.reason);
    const input={v:1,id:'buy',revision:1,selection:{id:'select',...draft.selection},mode:'hud_roleplay',
        base_revision:actionPrefix(g.chat),text:draft.label,label:draft.label,tradeRoutine:true};
    g.chat.push({is_user:true,mes:input.text,extra:{avereth_action_input:input}});
    const result=await prepareGenerationAsync(g.chat,g.content,{settings:{planner:true},llm:()=>assert.fail('unexpected model request')});
    assert.equal(result.action,'panels');
    g.chat.push({mes:result.panels.join('\n'),is_user:false,is_system:true,extra:{avereth_panel:true}});
    const bought=Object.values(g.state().objects).find(o=>o.source?.how==='bought' && o.source.offer===offer.id);
    assert.equal(bought.source.paid_each,line.price_gold);
    assert.equal(gold(g),55);
    whole(g,'paid stock');
    return bought.id;
}

async function deliver(g,q) {
    async function command(text,cmd,reply) {
        const r=await say(g,text,cmd);
        if(r.action==='context') await g.reply(reply);
    }
    const {cargoRef:object,stock,secured}=cargoStatus(g.state());
    assert.ok(secured && stock===3);
    await command('I take the sealed case.',{type:'take',object},'Alaric takes the case.');
    assert.equal(cargoStatus(g.state()).phase,'carried');
    await walk(g,HALL);
    const s=g.state(), to=cargoReceiver(s,s.objects[object]);
    await command('I give Maren the sealed case.',{type:'give',object,to},'Maren takes the case.');
    assert.equal(cargoStatus(g.state()).phase,'received');
    assert.equal(gold(g),60);
    await command('I turn in Medicine at Bell Vale.',{type:'quest.turn_in',quest:q.id},'The clerk checks the book.');
    assert.equal(g.state().quests[q.id].receipt.chosenPath,'medicine');
    assert.equal(gold(g),195);
    whole(g,'medicine');
}

async function findChime(g) {
    const before=g.state(), {id:at,option}=chartedTrip(before,c,'Ferryman’s Blue');
    await hud(g,{kind:'go',move:'go',to:option.to,label:option.label,stealth:false});
    assert.equal(g.state().scene.at,at);
    assert.equal(g.state().clock.minute,before.clock.minute+option.minutes);
    assert.equal(g.state().entities.pc.sheet.hp,140);
    assert.equal((await say(g,'#rest 240')).action,'panels');
    assert.equal(g.state().clock.minute,before.clock.minute+option.minutes+240);
    assert.equal(g.state().entities.pc.sheet.hp,175);
    for(let n=0;n<2;n++) {
        const t=trailAt(g.state(),at);
        await hud(g,{kind:'area.explore',at,tracks:true,trailRef:t.id,label:t.label});
    }
    const t=trailAt(g.state(),at);
    assert.equal(t.ref,'mon.cael.chime');
    assert.doesNotMatch(t.text,/Bestiary/);
    return {at,target:t.ref};
}

test('After the Last Dose · one paid sword, one earned insight, four continuations against Chime',async()=>withForce(QUIET,async()=>{
    const {g,q,foe}=await lastDose({style:'guard',seed:21});
    await fight(g,foe);
    const win=g.state(), offer=win.decisions.find(d=>d.evidence==='insight:elite');
    assert.equal(offer.passive.name,'Heart of the Hunt');
    const firstFight=win.growth.evidence[offer.evidence].facts.fight;
    assert.equal(win.entities.pc.sheet.skills[slash].pp,18);
    await deliver(g,q);
    const sword=await orderSword(reload(g));
    const {at,target}=await findChime(reload(g));
    const save=JSON.stringify(g.chat), rng=g.state().rng;
    let rolls;
    for(const fine of [false,true]) for(const learn of [false,true]) {
        g.chat=JSON.parse(save);
        if(learn) await say(g,'#passives accept '+offer.id);
        if(fine) await say(g,'#equip '+sword);
        const start=reload(g).state(), sh=start.entities.pc.sheet;
        assert.deepEqual(start.rng,rng);
        assert.equal(sh.level,9);
        assert.equal(sh.equipment.offhand,'starter_shield');
        assert.equal(fine?sh.equipment.weapon.object:sh.equipment.weapon,fine?sword:'starter_arming_sword');
        assert.equal(!!sh.passives?.[offer.passive.id],learn);
        const records=await fight(g,target);
        const draws=records.flatMap(r=>r.strikes.map(x=>[x.crit_roll,x.variance]));
        rolls??=draws;
        assert.deepEqual(draws,rolls.slice(0,draws.length));
        const hits=records.filter(r=>r.actor==='pc');
        assert.equal(hits.length,fine?3:4);
        assert.ok(hits.every(r=>r.skill===slash && r.raw===(fine?54:48) && r.cost.resource==='sta' && r.cost.amount===7));
        const swarm=records.filter(r=>r.actor===target && r.pattern==='swarm');
        assert.deepEqual(swarm.map(r=>r.strikes.length),fine?[2,2,1]:[2,2,1,1]);
        assert.equal(hits.reduce((n,r)=>n+(r.siphon||0),0),learn?6:0);
        assert.equal(hits.at(-1).refund?.amount||0,learn?3:0);
        const end=reload(g).state(), pc=end.entities.pc.sheet;
        assert.deepEqual([pc.hp,pc.sta],[(fine?76:57)+(learn?6:0),(fine?79:72)+(learn?3:0)]);
        assert.deepEqual([pc.level,pc.xp,pc.skills[slash].pp,pc.gold],[10,445,36,55]);
        assert.deepEqual(settled(g,q),[135]);
        assert.equal(all(g,'passive.gained').length,+learn);
        const marks=end.growth.marks[slash].map(m=>m.fight);
        assert.equal(marks[0],firstFight);
        assert.equal(new Set(marks).size,2);
        assert.match(trailAt(end,at).text,/Bestiary · swarm/);
        whole(g,'Chime · fine '+fine+' · insight '+learn);
    }
}));
