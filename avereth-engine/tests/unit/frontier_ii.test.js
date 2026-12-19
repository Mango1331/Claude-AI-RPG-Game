// These checks run in the extracted build with the installed rules.json and no laboratory module.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { Dice } from '../../src/rng.js';
import { combatSlot, damagePreview, initEncounter } from '../../src/combat.js';
import { combatSkillInfo } from '../../src/ui/model/combat_view.js';
import { playerTurn } from '../../src/engine.js';
import { foldChat,setRec } from '../../src/host.js';
import { reconcileRevisions,previousRevision } from '../../src/v4/revisions.js';
import { counterOffers,tradeDraft,tradeCommands,boundTradeCommand } from '../../src/trade_input.js';
import { arrivalEvents } from '../../src/v4/arrival.js';
import { coinMove } from '../../src/v4/cash.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { finalizeGrowth,activationsOf } from '../../src/v4/growth.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { engineEvidence,offerPassives,passiveDrafts,passiveOffers } from '../../src/v4/passive_growth.js';
const c = await loadProductContent();
const fe = c.rules.fe;
const id = 'mon.training';
function start(cls,skills,seed=13) {
    const g = new Game(c,{seed});
    g.input(cls);
    g.input(skills);
    assert.deepEqual(g.refold().entities.pc.sheet,g.state.entities.pc.sheet);
    return g.state;
}
function combat(cls,skills,seed) {
    return enterCombat(start(cls,skills,seed));
}
function enterCombat(s) {
    const p=scaleCreature(c.anchors.get('goblin'),10,'normal',c);
    applyEvent(s,{t:'entity.created',d:{entity:{id,kind:'creature',name:null,descriptors:['goblin'],anchor:'goblin',species:'goblin',status:'alive',location:s.scene.location,profile:{...p,hp:p.max_hp}}}});
    applyEvent(s,{t:'scene.entered',d:{id,band:'ENGAGED'}});
    applyEvent(s,{t:'scene.awareness',d:{id,level:'aware'}});
    const e=s.encounter=initEncounter(s,c,Dice.from(s),{actor:'pc',target:id,engage:true},[{id}],'trial',{c:true});
    e.current='pc'; e.round=1; e.turn_index=e.order.indexOf('pc');
    return s;
}
test('Frontier II · active product and all three real two-slot starts',()=>{
    assert.ok(fe.board.danger && fe.economy.lessons && fe.economy.keepE && fe.passives.priority);
    assert.ok(fe.belt && fe.arsenal && fe.combat);
    assert.equal(c.rules.lab_rules,undefined);
    for(const [cls,x,y,a,b] of [
        ['Warrior','Long Measure: Storm Step','Cleave','warrior.stormstep','warrior.cleave'],
        ['Mage','Kiln Walker: Thunderstone','Arcane Wave','mage.thunderstone','mage.arcane_wave'],
        ['Rogue','Twin Fang','Fan of Blades','rogue.twin_fang','rogue.fan_of_blades'],
    ]) {
        const s=start(cls,x+' + '+y);
        const learned=s.entities.pc.sheet.skills;
        assert.ok(learned[a] && learned[b]);
        assert.equal(Object.keys(learned).filter(k=>!c.skills.get(k).basic).length,2);
        assert.equal(combatSkillInfo(s,c,a).amount,c.skills.get(a).cost.amount);
        assert.equal(combatSlot({kind:'skill',skill:'warrior.guard'},c,s),fe.combat.guardMinor?'minor':'major');
    }
});
test('Frontier II · Twin Fang rolls per hit, preview never spends a draw, edit and replay restore the exact save',()=>{
    const s=combat('Rogue','Twin Fang + Evasive Step',7);
    const skill='rogue.twin_fang';
    const before=JSON.stringify(s);
    const preview=damagePreview(s.encounter,c,id,s).find(x=>x.skill===skill);
    assert.ok(preview.crit_chance>0 && preview.crit_chance<=fe.combat.cap/100);
    assert.equal(JSON.stringify(s),before);
    const step=state=>playerTurn(state,c,'Twin Fang',{intent:{kind:'attack',target:id,skill},c:true});
    const t=step(s);
    const hits=t.outcome.records.find(x=>x.actor==='pc').strikes;
    assert.equal(hits.length,2);
    for (const h of hits) {
        assert.ok(h.crit_roll>=1 && h.crit_roll<=100);
        assert.equal(Boolean(h.crit),h.crit_roll<=Math.round(preview.crit_chance*100));
        assert.ok(!h.crit || h.crit.multiplier<=fe.combat.maxMult);
    }
    const replay=step(JSON.parse(before));
    assert.deepEqual(replay.outcome.records,t.outcome.records);
    const copy=JSON.parse(before);
    for(const event of JSON.parse(JSON.stringify(t.events)))applyEvent(copy,event);
    assert.deepEqual(copy.rng,t.state.rng);
    assert.deepEqual(copy.entities.pc.sheet,t.state.entities.pc.sheet);
    assert.equal(JSON.stringify(copy.encounter),JSON.stringify(t.state.encounter));
    const chat=[{mes:'A goblin'},{mes:'Twin Fang',is_user:true}];
    setRec(chat[1],{events:JSON.parse(JSON.stringify(t.events))});
    const read=()=>{
        const f=foldChat(chat,chat.length,{state:s,index:0});
        assert.deepEqual(f.failures,[]);
        return f.state;
    };
    reconcileRevisions(chat);
    assert.ok(read().rng.n>s.rng.n);
    function edit(mes) {
        const rev=previousRevision(chat[0]);
        chat[0].mes=mes;
        reconcileRevisions(chat,0,rev);
    }
    edit('No goblin');
    assert.deepEqual(read().rng,s.rng);
    assert.deepEqual(read().encounter,s.encounter);
    edit('A goblin');
    assert.deepEqual(read().rng,t.state.rng);
    assert.equal(JSON.stringify(read().encounter),JSON.stringify(t.state.encounter));
});

// A controlled setup supplies the venue, the seller and a budget. Stock, prices,
// transfers, activation, benefits and all subsequent player decisions use product code.
function save(state) {
    const initial=structuredClone(state), chat=[];
    return {
        book(events) {
            const message={mes:'step '+chat.length,is_user:true};
            setRec(message,{events});
            chat.push(message);
            for(const e of events) applyEvent(state,e);
        },
        reload() {
            const copy=JSON.parse(JSON.stringify(chat));
            const folded=foldChat(copy,copy.length,{state:initial,index:0});
            assert.deepEqual(folded.failures,[]);
            assert.deepEqual(JSON.parse(JSON.stringify(folded.state)),JSON.parse(JSON.stringify(state)));
            return folded.state;
        },
    };
}

test('Frontier II · Rogue pays for Earth Ward, consumes the stone once and absorbs a hit after reload',()=>{
    const s=start('Rogue','Twin Fang + Evasive Step',7);
    const log=save(s);
    const at='loc.glassmere.market', party='npc.vendor';
    log.book([{t:'place.created',d:{place:{id:at,name:'Glassmere Market',kind:'site',parent:'loc.glassmere',realm:'realm.caelreth'}}}]);
    log.book([...arrivalEvents(s,c,{to:at,party:[]}),
        {t:'entity.created',d:{entity:{id:party,name:'Lysa',kind:'npc',status:'alive',descriptors:['merchant'],location:'loc.glassmere',at,template:'commoner',trade:'arcane'}}},
        {t:'scene.entered',d:{id:party,band:'SHORT'}}]);
    const offer=counterOffers(s,c,party).find(o=>o.lines[0].profile?.source==='stone' && o.lines[0].profile.fn==='ward');
    const line=offer.lines[0];
    const spec={kind:'trade.accept',party,offer:offer.id,rows:[{id:line.id,units:1}]};
    assert.equal(tradeDraft(s,c,spec).ok,false);
    log.book([coinMove(s,{id:'pc',delta:750,why:'test funds',base:s.entities.pc.sheet.gold})]);
    const before=s.entities.pc.sheet.gold;
    const d=tradeDraft(s,c,spec);
    assert.ok(d.ok,d.reason);
    assert.equal(d.selection.total_gold,line.price_gold);
    const command=boundTradeCommand(d.selection,tradeCommands(d.selection)[0],d.label);
    const buy=playerTurnV4(s,c,d.label,{commands:[command],c:true});
    assert.equal(buy.events.filter(e=>e.t==='transaction.completed').length,1);
    log.book(buy.events);
    const object=buy.events.find(e=>e.t==='object.created').d.object.id;
    assert.equal(s.entities.pc.sheet.gold,before-line.price_gold);
    assert.equal(s.objects[object].holder.entity,'pc');
    assert.equal(s.objects[object].source.paid_each,line.price_gold);
    assert.equal(counterOffers(s,c,party).some(o=>o.id===offer.id),false);
    const use=playerTurnV4(log.reload(),c,'Use Earth Ward',{commands:[{seq:1,type:'use',object}],c:true});
    const activation=activationsOf(use.outcome);
    assert.equal(activation[0].object,object);
    const grant=finalizeGrowth(use.state,c,{},activation);
    assert.deepEqual(grant.failed,[]);
    const [{skill,source}]=grant.learned;
    assert.equal(source,'stone');
    assert.ok(!s.entities.pc.sheet.skills[skill]);
    log.book([...use.events,...grant.events]);
    const learned=log.reload();
    assert.equal(learned.entities.pc.sheet.class,'rogue');
    assert.ok(learned.entities.pc.sheet.skills[skill]);
    assert.equal(learned.objects[object].holder.consumed,'pc');
    assert.deepEqual(finalizeGrowth(learned,c,{},activation).events,[]);
    const duel=enterCombat(learned);
    const turn=playerTurn(duel,c,'Earth Ward',{intent:{kind:'skill',skill},c:true});
    const ward=turn.outcome.records.find(r=>r.actor==='pc' && r.skill===skill);
    assert.equal(ward.cost.resource,'mp');
    assert.ok(ward.cost.before>ward.cost.after);
    const hit=turn.outcome.records.flatMap(r=>r.strikes||[]).find(h=>h.target==='pc');
    assert.ok(hit.absorbed>0,JSON.stringify(turn.outcome.records));
    assert.equal(hit.hp_after,Math.max(0,hit.hp_before-(hit.final-hit.absorbed)));
});

test('Frontier II · a fifth Rare waits for explicit replacement, fold removes the old benefit and keeps the new one',()=>{
    const s=start('Rogue','Twin Fang + Evasive Step',7);
    const log=save(s);
    const offer=(key,effect,scope='always')=>{
        const ev=engineEvidence(s,c,{key,quality:'rare',scope,effects:[effect]});
        assert.deepEqual(ev.errors,[]);
        log.book(ev.events);
        log.book(offerPassives(s,c,passiveDrafts(s,c)).events);
        const [decision]=passiveOffers(s);
        assert.equal(decision.evidence,'engine:'+key);
        return decision;
    };
    const accept=(d,suffix='')=>nativeAction(s,c,'#passives accept '+d.id+suffix,1);
    const held=[];
    for(const stat of ['ATK','MATK','DEF','MDEF']) {
        const d=offer('test.'+stat.toLowerCase(),{kind:'stat_bonus',stat,value:2});
        log.book(accept(d).events);
        held.push(d.passive.id);
    }
    const fifth=offer('test.precision',{kind:'crit_pp',value:10},'combat');
    const before=log.reload();
    const refused=accept(fifth);
    assert.ok(!refused.events.some(e=>['passive.lost','passive.gained','decision.closed'].includes(e.t)));
    assert.deepEqual(Object.keys(s.entities.pc.sheet.passives),held);
    const swap=accept(fifth,' replace '+held[0]);
    assert.deepEqual(swap.events.filter(e=>e.t.startsWith('passive.')).map(e=>e.t),['passive.defined','passive.lost','passive.gained']);
    log.book(swap.events);
    const after=log.reload();
    assert.deepEqual(Object.keys(after.entities.pc.sheet.passives),[...held.slice(1),fifth.passive.id]);
    assert.deepEqual(passiveOffers(after),[]);
    assert.equal(engineEvidence(after,c,{key:'test.precision',quality:'rare',scope:'combat',effects:fifth.passive.effects}).events.length,0);
    const info=state=>{
        const s=enterCombat(state), pc=s.encounter.combatants.pc;
        const p=damagePreview(s.encounter,c,id,s).find(x=>x.skill==='rogue.twin_fang');
        return {atk:pc.fixed.atk,crit:Math.round(p.crit_chance*100)};
    };
    const old=info(before), next=info(after);
    assert.equal(next.atk,old.atk-2);
    assert.equal(next.crit,Math.min(fe.combat.cap,old.crit+10));
    assert.ok(next.crit>old.crit);
});
