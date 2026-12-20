import {prepareGenerationAsync,extractionRequest,processReplyAny} from '../../src/v4/runtime.js';
import {rec,foldChat} from '../../src/host.js';
import {readTurn} from '../../src/ir.js';
import {guardCommands} from '../../src/v4/agency.js';
import {campaign} from './patch8_lib.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from '../../tools/sim/combat.mjs';
import {loadProductContent} from '../helpers.js';
import {applyEvent} from '../../src/state.js';
import {arrivalEvents} from '../../src/v4/arrival.js';
import {chartedTrip} from '../../src/v4/atlas_access.js';
import {trailAt} from '../../src/v4/trails.js';
import {playerTurnV4,replyTurnV4} from '../../src/v4/turn.js';
import {withContentSkills,planContext,parsePlan,mapPlan} from '../../src/v4/planner.js';
import {buildCatalog} from '../../src/v4/catalog.js';
import {playerTurn} from '../../src/engine.js';
import {runCombat,orderedPhase,attackAction,terminal} from '../../src/combat.js';
import {placeActor} from '../../src/party_line.js';
import {availableActions,validateActionSelection} from '../../src/action_input.js';
import {visiblePatterns,secureChoice,raidReference} from '../../src/v4/monster_patterns.js';
import {cargoStatus,wagonRef,fieldProblems} from '../../src/v4/battlefield.js';
const c=await loadProductContent();
const bow={class:'rogue',level:7,skills:['ranger.power_shot','rogue.evasive_step']};
const soldier={class:'warrior',level:7,skills:['warrior.heavy_slash','warrior.guard']};
const hold={kind:'hold'};
const place='Bell Vale', id='mon.vale.thorn';
const shot={kind:'attack',skill:'weapon.bow_shot',target:id};
const toward={kind:'move',dir:'closer',target:id};
async function hunt(pc=bow,history=[]) {
    let s=(await campaign(c,{seed:7})).state();
    s.entities.pc.sheet=setup(c,{id:'bank',pc,band:'MEDIUM',opponent:{anchor:'wolf',type:'elite',level:7}},8101).state.entities.pc.sheet;
    history.push({t:'entity.updated',d:{id:'pc',set:{sheet:structuredClone(s.entities.pc.sheet)}}});
    const trip=chartedTrip(s,c,place),at=trip.id;
    for(const e of trip.events) {applyEvent(s,e);history.push(e);}
    for(const e of arrivalEvents(s,c,{to:at})) {applyEvent(s,e);history.push(e);}
    const t=trailAt(s,at);
    for(let i=0;i<2;i++) {
        const text='I follow the '+t.sign;
        const r=playerTurnV4(s,c,text,{c:true,msg:s.turn+20,commands:[{seq:1,type:'activity',kind:'search',what:t.sign,quote:text}]});
        const response=replyTurnV4(r.state,c,{expected:{},deltas:[]},{prose:'A trail.'});
        history.push(...r.events,...response.events);
        s=response.state;
    }
    assert.equal(trailAt(s,at).ref,id);
    assert.equal(s.entities[id].threat,false);
    assert.equal(cargoStatus(s).stock,3);
    return s;
}
const history=[];
const original=await hunt(bow,history);
const act=(s,intent)=>playerTurn(s,c,intent.kind,{msg:s.turn+20,c:true,intent});
test('Bell Vale • sighting, shot, explicit rope, refold and unchanged cargo',()=>{
    const r=act(original,shot);
    const s=r.state;

    const secure=secureChoice(s);
    assert.equal(secure?.anchorRef,wagonRef);
    assert.ok(s.entities[id].patternSpent);
    assert.equal(cargoStatus(s).stock,2);
    const options=availableActions(s,c);
    assert.equal(options.actions.find(a=>a.kind==='secure').intentId,secure.intentId);
    const draft={...secure,id:'rope'};
    const check=validateActionSelection(draft,s,c);
    assert.ok(check.ok,check.reason);
    assert.equal(check.preview.objectiveDelta.kind,'secure');
    const ctx=withContentSkills(planContext(s,c,buildCatalog(s,c,{c:true})),c,s);
    const quote='I secure the wagon rope';
    const command={seq:1,type:'secure',quote};
    const parsed=parsePlan(JSON.stringify({commands:[command]}),c.commandVocab,ctx,quote);
    assert.deepEqual(parsed.errors,[]);
    assert.deepEqual(mapPlan(parsed.commands,ctx,c,quote,s).intent,check.mapped.intent);
    const together=mapPlan([command,{seq:2,type:'move',dir:'away',target:id,quote:'step away'}],ctx,c,quote+' and step away',s);
    assert.deepEqual(together.intent.phase,[check.mapped.intent,away]);
    const booked=act(s,check.mapped.intent);
    assert.deepEqual(booked.outcome.records.map(r=>r.kind),['secure','hold']);
    assert.equal(booked.outcome.records[1].branch,'secured');
    assert.equal(cargoStatus(booked.state).stock,2);
    assert.ok(!validateActionSelection(draft,booked.state,c).ok);
    const copy=structuredClone(original);
    for(const e of [...r.events,...booked.events]) applyEvent(copy,e);
    assert.deepEqual(copy,booked.state);
});
const away={kind:'move',dir:'away',target:id};
const retreat={...shot,phase:[shot,away]};
const open=act(original,retreat).state;
const tie=secureChoice(open);
const power={...shot,skill:'ranger.power_shot'};
test('Same real bow opening • rope, close in, allow grab, ignore, immediate kill',()=>{
    const [plan]=visiblePatterns(open);
    assert.deepEqual([plan.patternRef,plan.stock,plan.healing],['raid',2,24]);
    assert.equal(open.encounter.combatants[id].current.band,'SHORT');
    const before=JSON.stringify(open), fresh=intent=>act(JSON.parse(before),intent);
    const secure=fresh(tie);
    assert.equal(secure.state.encounter.combatants[id].current.band,'SHORT');
    const finished=act(secure.state,power);
    assert.ok(!finished.state.encounter);
    assert.equal(finished.state.entities[id].status,'dead');
    assert.equal(cargoStatus(finished.state).stock,2);
    assert.equal(finished.state.entities.pc.sheet.hp,open.entities.pc.sheet.hp);
    const close=fresh(toward);
    assert.equal(close.outcome.records[1].branch,'attack');
    assert.equal(cargoStatus(close.state).stock,2);
    assert.ok(close.state.entities.pc.sheet.hp<open.entities.pc.sheet.hp);
    const ignored=fresh(shot);
    const raid=ignored.outcome.records.at(-1);
    assert.deepEqual([raid.kind,raid.stolen,raid.healed],['steal',2,24]);
    assert.deepEqual(raid.fieldImpact,{anchorRef:wagonRef,before:2,after:0,spent:2});
    assert.equal(cargoStatus(ignored.state).stock,0);
    assert.equal(ignored.state.entities.pc.sheet.hp,open.entities.pc.sheet.hp);
    assert.deepEqual(fieldProblems(ignored.state),[]);
    assert.equal(ignored.state.encounter.combatants[id].current.hp,raid.before+raid.healed);
    assert.equal(ignored.state.encounter.combatants[id].current.uncreditedHeal,24);
    const letThrough=fresh(hold);
    assert.equal(letThrough.outcome.records.at(-1).stolen,2);
    assert.ok(letThrough.state.encounter.combatants[id].current.hp>raid.after);
    const victory=fresh(power);
    assert.equal(victory.outcome.records.length,1);
    assert.equal(victory.state.entities[id].status,'dead');
    assert.equal(cargoStatus(victory.state).stock,2);
    assert.equal(JSON.stringify(open),before);
});

function trial() {
    const x=setup(c,{id:'bank',pc:bow,band:'MEDIUM',opponent:{anchor:'wolf',type:'elite',level:7}},8101);
    x.state=structuredClone(open);
    x.enc=x.state.encounter;
    return x;
}
test('Ordered action and stale selection • both banks, before or after a step. Securing does not block shots',()=>{
    const x=trial(), enc=x.enc;
    const plan={...tie,id:'rope'}, step={...away,id:'move'};
    assert.ok(!validateActionSelection({...plan,anchorRef:'other'},x.state,c).ok);
    assert.ok(!validateActionSelection({...plan,intentId:'old'},x.state,c).ok);
    assert.ok(!validateActionSelection({...plan,stock:3},x.state,c).ok);
    assert.ok(!validateActionSelection({id:'combo',kind:'phase',steps:[plan,{...shot,id:'shot'}]},x.state,c).ok);
    for(const steps of [[step,plan],[plan,step]]) {
        const check=validateActionSelection({id:'combo',kind:'phase',steps},x.state,c);
        assert.ok(check.ok,check.reason);
    }
    const before=JSON.stringify(x.state);
    assert.equal(orderedPhase(x,[tie,away],{preview:true}).records[0].objectiveDelta.intentId,tie.intentId);
    assert.equal(JSON.stringify(x.state),before);
    for(const pos of [-2,3]) {
        placeActor(enc,'pc',pos);
        assert.ok(!orderedPhase(x,[tie],{preview:true}).illegal);
    }
    placeActor(enc,'pc',-2);
    assert.ok(orderedPhase(x,[away,tie]).illegal);
    assert.equal(enc.line.x.pc,-2);
    assert.ok(!orderedPhase(x,[tie,away]).illegal);
    assert.equal(enc.line.x.pc,-3);
    assert.ok(!secureChoice(x.state));
    const r=runCombat(x,hold);
    assert.equal(r.records.at(-1).branch,'secured');
    const other=trial();
    placeActor(other.enc,id,1);
    assert.ok(!orderedPhase(other,[tie]).illegal);
    const hit=attackAction(other,'pc',id,shot.skill);
    assert.equal(hit.strikes[0].fieldImpact.spent,1);
    assert.equal(other.enc.field.stock,1);
});
test('One remaining dose • shooting it stops the grab at the real price of the last dose',()=>{
    for(const initial of [1,2]) {
        const x=trial();
        x.enc.field.stock=initial;
        placeActor(x.enc,id,1);
        const r=runCombat(x,shot);
        assert.equal(r.records[0].strikes[0].fieldImpact.spent,1);
        assert.equal(r.records[1].branch,initial===1?'lost':'steal');
        assert.equal(r.records[1].healed || 0,initial===1?0:12);
        assert.equal(x.enc.field.stock,0);
        assert.ok(!x.enc.pending);
        assert.ok(!r.records[1].strikes);
    }
});
test('Closing the object or outranging the grab spends it, even in contact',()=>{
    for(const invalidate of [e=>e.field.stock=0,e=>e.field.anchorRef='other',e=>delete e.field,
        e=>e.field.interactions=[],e=>placeActor(e,id,3)]) {
        const x=trial();
        placeActor(x.enc,'pc',0);
        invalidate(x.enc);
        assert.equal(visiblePatterns(x.state).length,0);
        const r=runCombat(x,hold);
        assert.equal(r.records[1].branch,'lost');
        assert.ok(!r.records[1].strikes);
    }
});
test('Finite recovery • cap at missing HP. Reference independent of character. Never count renewed damage twice',()=>{
    const ref=setup(c,{id:'reference',pc:soldier,band:'ENGAGED',opponent:{anchor:'wolf',type:'elite',level:7}},3);
    ref.dice.variance=()=>1;
    assert.equal(attackAction(ref,'pc','foe0','warrior.basic_attack').strikes[0].final,raidReference);
    const x=trial(), foe=x.enc.combatants[id];
    foe.current.hp=foe.fixed.max_hp-3;
    assert.equal(runCombat(x,hold).records.at(-1).healed,3);
    const actual=trial(), max=actual.enc.combatants[id].fixed.max_hp;
    runCombat(actual,hold);
    assert.equal(actual.enc.combatants[id].current.uncreditedHeal,24);
    const next=runCombat(actual,shot);
    assert.equal(next.records[0].strikes[0].recoveredDamage,24);
    assert.equal(actual.enc.combatants[id].current.uncreditedHeal,0);
    for(let i=0;i<5 && !terminal(actual.enc);i++) runCombat(actual,shot);
    assert.equal(actual.enc.career.damage[id],max);
    assert.equal(actual.enc.career.personal[id],max);
    assert.equal(actual.enc.defeated.filter(x=>x===id).length,1);
    assert.equal(actual.enc.log.filter(r=>r.kind==='steal').length,1);
});
test('Guard eligibility and reachable second answer are required at publication',()=>{
    for(const change of [e=>e.field.stock=0,e=>e.combatants[id].current.hp=e.combatants[id].fixed.max_hp,
        e=>placeActor(e,'pc',-3),e=>placeActor(e,id,3),e=>delete e.field,e=>e.field.interactions=[]]) {
        const x=trial();
        delete x.enc.pending;
        delete x.enc.combatants[id].current.patternSpent;
        delete x.state.entities[id].patternSpent;
        change(x.enc);
        runCombat(x,null);
        assert.ok(!x.enc.pending);
    }
});

async function transcript() {
    const g=await campaign(c,{seed:7});
    rec(g.chat.findLast(m=>rec(m))).events.push(...history,...act(original,retreat).events);
    assert.deepEqual(secureChoice(g.state()),tie);
    return g.chat;
}

for(const mes of ['I secure the wagon rope.','Ich sichere das Seil!','Seil sichern','I pull the rope.'])
    test('Host without a provider · '+mes,async()=>{
        const chat=await transcript();
        const msg={mes,is_user:true};
        chat.push(msg);
        let calls=0;
        const settings={planner:true};
        const opts={settings,llm:async()=>{calls++; throw Error('unexpected model request');}};
        const result=await prepareGenerationAsync(chat,c,opts);
        assert.equal(calls,0);
        assert.equal(result.action,'context',result.notice);
        const s=foldChat(chat).state;
        assert.equal(cargoStatus(s).stock,2);
        assert.equal(s.last.outcome.records[0].kind,'secure');
        assert.equal(s.last.outcome.records.at(-1).branch,'secured');
        assert.equal(rec(msg).ir.acts[0].intentId,tie.intentId);
        assert.match(result.context.text,/Rope secured against this grab/);
        const copy=structuredClone(chat);
        await prepareGenerationAsync(copy,c,{...opts,type:'regenerate'});
        assert.deepEqual(foldChat(copy).state,s);
        assert.equal(calls,0);
        chat.push({is_user:false,mes:'The rope holds.'});
        processReplyAny(chat,chat.length-1,c);
        const req=extractionRequest(chat,chat.length-1,c);
        assert.match(JSON.stringify(req.messages),/2 doses remain/);
    });

test('Free prose binds one real rope and one move via the existing planner call',async()=>{
    const chat=await transcript();
    const mes='I tug the wagon rope tight, then step away from Thornjaw.';
    chat.push({mes,is_user:true});
    const calls=[];
    const result=await prepareGenerationAsync(chat,c,{settings:{planner:true},llm:async({purpose})=>{
        calls.push(purpose);
        return JSON.stringify({commands:[{seq:1,type:'secure',quote:'I tug the wagon rope tight'},
            {seq:2,type:'move',dir:'away',target:id,quote:'step away from Thornjaw'}]});
    }});
    assert.equal(result.action,'context',result.notice);
    assert.equal(calls.length,1);
    const s=foldChat(chat).state;
    assert.deepEqual(s.last.outcome.records.map(r=>r.kind),['secure','move','hold']);
});
test('Uncertain, quoted or negated use never takes the shortcut. No consequence in the command',()=>{
    for(const text of ['I do not secure the rope.','I secure the rope?','“Secure the rope!”','Secure the rope and attack.'])
        assert.notEqual(readTurn(text,open,c).intent.kind,'secure');
    assert.equal(guardCommands('I do not secure the rope.',[{seq:1,type:'secure',quote:'secure the rope'}]).kept.length,0);
    const ctx=withContentSkills(planContext(open,c,buildCatalog(open,c,{c:true})),c,open);
    const quote='I secure the wagon rope';
    const command={seq:1,type:'secure',quote,healed:999,anchorRef:'other'};
    assert.ok(parsePlan(JSON.stringify({commands:[command]}),c.commandVocab,ctx,quote).errors.length>0);
});

test('A mistaken planner cannot spend the major or play just the move on a disputed rope order',async()=>{
    for(const [mes,quote] of [['“Secure the rope!” I shout.','Secure the rope'],
        ['„Sichere das Seil!“, rufe ich.','Sichere das Seil'],
        ['I ask her to secure the rope.','secure the rope'],
        ['I consider securing the rope.','securing the rope'],
        ['I shoot the wolf.','I shoot the wolf'],
        ['Ich sichere das Seil nicht.','Ich sichere das Seil']]) {
        assert.equal(guardCommands(mes,[{seq:1,type:'secure',quote}]).kept.length,0,mes);
    }
    const chat=await transcript(), before=foldChat(chat).state;
    chat.push({is_user:true,mes:'I do not secure the rope. I step away from Thornjaw.'});
    const result=await prepareGenerationAsync(chat,c,{settings:{planner:true},llm:async()=>JSON.stringify({
        commands:[{seq:1,type:'secure',quote:'secure the rope'},
            {seq:2,type:'move',dir:'away',target:id,quote:'I step away from Thornjaw'}]
    })});
    assert.equal(result.action,'not_executed');
    assert.deepEqual(foldChat(chat).state,before);
});
