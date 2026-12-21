import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {campaign} from './patch8_lib.js';
import {applyEvent} from '../../src/state.js';
import {validateState} from '../../src/validate.js';
import {playerTurn,turnContext} from '../../src/engine.js';
import {worldPanel} from '../../src/display.js';
import {turnChanges} from '../../src/ui/model/turn_changes.js';
import {peopleModel} from '../../src/ui/model/people.js';
import {Dice} from '../../src/rng.js';
import {chartedTrip} from '../../src/v4/atlas_access.js';
import {arrivalEvents} from '../../src/v4/arrival.js';
import {helperRefusal,joinableHelpers} from '../../src/v4/fight_help.js';
import {campInspection} from '../../src/v4/camp.js';
import {validateActionSelection} from '../../src/action_input.js';
import {rangeAt} from '../../src/v4/ranges.js';
import {skirmishSite} from '../../src/v4/local_danger.js';
import {wildChoices} from '../../src/v4/wild_search.js';
import {knownPlace} from '../../src/v4/place_book.js';
import {wildArrival,wildBusy,wildCampId,wildEncounter} from '../../src/v4/wild_encounters.js';
import {playerTurnV4,replyTurnV4} from '../../src/v4/turn.js';

const c=await loadProductContent();
const opening=(await campaign(c,{seed:31})).state();
function emit(s,events) {
    for(const ev of JSON.parse(JSON.stringify(events))) applyEvent(s,ev);
    assert.deepEqual(validateState(s,c),[]);
}
function move(s,to) {
    emit(s,arrivalEvents(s,c,{to}));
}
function district(name) {
    const s=structuredClone(opening);
    const trip=chartedTrip(s,c,name);
    emit(s,trip.events);
    move(s,trip.id);
    return s;
}
function fight(s,ids) {
    const attack={id:'cast',kind:'attack',skill:'mage.flame_lance',target:ids.at(-1)};
    const request=validateActionSelection(attack,s,c);
    assert.ok(request.ok,request.reason);
    const r=playerTurn(s,c,attack.kind,{msg:s.turn+20,c:true,intent:request.mapped.intent});
    const enc=r.events.find(e=>e.t==='encounter.started')?.d.encounter;
    assert.ok(enc);
    for(const id of ids) assert.equal(enc.combatants[id].side,'hostile');
    const copy=structuredClone(s);
    emit(copy,r.events);
    assert.deepEqual(copy,r.state);
    return {r,enc};
}

for (const [site,kind] of [['Queensbank','bandit'],['Quiet Chase','goblin'],['Kingless Heights','orc']]) {
    test(site+' · discovery informs, arrival populates, attacking the rear involves the entire band',()=>{
        const s=district(site), range=rangeAt(s,c), here=s.scene.at;
        const before=structuredClone(s), at=wildCampId(range);
        assert.equal(range.camp.kind,kind);
        assert.equal(wildArrival(s,c,at),null);
        const found=wildEncounter(s,c,'camp',range);
        assert.deepEqual(before,s);
        assert.ok(found.events.every(e=>['place.created','entity.created','entity.updated'].includes(e.t)));
        emit(s,found.events);
        assert.equal(s.scene.at,here);
        assert.ok(knownPlace(s,at));
        assert.equal(s.places[at].parent,here);
        assert.equal(wildEncounter(s,c,'camp',range),null);
        const preview=wildArrival(s,c,at);
        assert.ok(preview.ids.length>=2);
        assert.ok(preview.ids.every(id=>s.entities[id].at===at && !s.scene.present.includes(id)));
        assert.ok(!validateActionSelection({id:'s',kind:'attack',skill:'mage.flame_lance',target:preview.ids[0]},s,c).ok);
        move(s,at);
        assert.ok(wildBusy(s));
        assert.equal(s.encounter,null);
        assert.deepEqual(s.entities.pc.sheet,before.entities.pc.sheet);
        assert.equal(campInspection(s,'I inspect the camp.').free,false);
        const first=s.entities[preview.ids[0]];
        assert.equal(first.name,range.camp.leader);
        assert.equal(first.level,range.camp.levels[1]);
        assert.equal(first.kind,kind==='bandit'?'npc':'creature');
        if (kind!=='bandit') {
            assert.equal(first.profile.type,'elite');
            assert.ok(preview.ids.slice(1).every(id=>s.entities[id].profile.type==='normal'));
        }
        assert.ok(preview.ids.every(id=>s.entities[id].dangerBirth===first.id));
        fight(s,preview.ids);
    });
}

test('Return to a raided camp · no respawn, no fresh profile, no free supplies while defenders survive',()=>{
    const s=district('Quiet Chase'), area=s.scene.at;
    const camp=wildEncounter(s,c,'camp',rangeAt(s,c));
    emit(s,camp.events);
    move(s,camp.at);
    const [leader,...others]=s.scene.present.slice(1), last=others.pop();
    emit(s,[{t:'entity.status',d:{id:leader,status:'dead'}},
        ...others.map(id=>({t:'entity.updated',d:{id,set:{fled:{turn:s.turn}}}})),
        {t:'entity.updated',d:{id:last,set:{profile:{...s.entities[last].profile,hp:3}}}}]);
    move(s,area);
    const revisit=wildArrival(s,c,camp.at);
    assert.deepEqual(revisit.ids,[last]);
    assert.ok(revisit.events.every(e=>e.t!=='entity.created'));
    move(s,camp.at);
    assert.equal(s.entities[last].profile.hp,3);
    emit(s,[{t:'scene.left',d:{id:last}}]);
    assert.equal(campInspection(s,'I inspect the camp.').free,false);
    emit(s,[{t:'entity.status',d:{id:last,status:'dead'}}]);
    move(s,area);
    move(s,camp.at);
    assert.deepEqual(s.scene.present,['pc']);
    assert.equal(campInspection(s,'I inspect the camp.').free,true);
    assert.deepEqual(s.entities.pc.sheet.inventory,opening.entities.pc.sheet.inventory);
});

for (const name of ['Queensbank','Quiet Chase']) {
    test(name+' · a distant sighting neither clones guards nor brings them into reach',()=>{
        const s=district(name), profile=rangeAt(s,c), at=wildCampId(profile);
        const action={kind:'area.explore',tracks:false,id:'s',at:s.scene.at};
        const {mapped}=validateActionSelection(action,s,c);
        const r=playerTurnV4(s,c,'local landmarks',{c:true,msg:s.turn+20,commands:mapped.commands});
        const ids=wildArrival(r.state,c,at).ids;
        const wolf={type:'creature.new',ref:'grey',species:'grey wolf',anchor:'wolf',life:'alive',
            life_stage:'adult',desc:[],count:1,present:true,band:'MEDIUM',more:false,threat:true};
        for(const present of [false,true]) {
            const deltas=ids.map((id,i)=>{
                const e=r.state.entities[id], seq=i+1, ref='watch'+i;
                return e.kind==='npc' ? {seq,ref,type:'person',name:e.name,role:e.role,desc:[e.role],
                    here:present,away:present?null:{where:at},relevant:true,threat:true}
                    : {...wolf,seq,ref,present,anchor:e.anchor,species:e.species,scene:present?'here':at};
            });
            deltas.push({...wolf,seq:ids.length+1});
            const reply=replyTurnV4(r.state,c,{expected:{},deltas},
                {prose:'The raiders watch from the camp. A grey wolf emerges here.'});
            assert.deepEqual(validateState(reply.state,c),[]);
            const added=Object.values(reply.state.entities).filter(e=>!r.state.entities[e.id]);
            assert.deepEqual(added.map(e=>e.anchor),['wolf']);
            assert.ok(ids.every(id=>!reply.state.scene.present.includes(id)));
            assert.deepEqual(wildArrival(reply.state,c,at).ids,ids);
        }
    });
}

test('Local pack · reload, break contact, track the same survivors and continue after clearing',()=>{
    const s=district('Needle Choir'), range=rangeAt(s,c);
    const pop=range.populations.find(p=>p.anchor==='wolf');
    const find=()=>wildEncounter(s,c,'hunt',range,pop.key);
    const pack=find();
    assert.ok(pack.ids.length>1);
    assert.deepEqual(pack,find());
    emit(s,pack.events);
    assert.equal(find(),null);
    assert.ok(pack.ids.every(id=>s.entities[id].profile && s.entities[id].habitat===range.area));
    fight(s,pack.ids);
    const [lead,...rest]=pack.ids;
    emit(s,[{t:'entity.status',d:{id:lead,status:'dead'}},
        ...rest.map(id=>({t:'scene.left',d:{id}}))]);
    s.turn++;
    const again=find();
    assert.deepEqual(again.ids,rest);
    assert.ok(!again.events.some(e=>e.t==='entity.created'));
    emit(s,again.events);
    move(s,s.places[range.area].parent);
    move(s,range.area);
    assert.deepEqual(s.scene.present,['pc',...rest]);
    emit(s,rest.map(id=>({t:'entity.status',d:{id,status:'dead'}})));
    const next=find();
    assert.ok(next.ids.every(id=>!s.entities[id]));
    emit(s,next.events);
});

test('The independent hunter fights this pack alone and never duplicates on a second search',()=>{
    const s=district('Silt Tongue'), range=rangeAt(s,c);
    const seek=()=>wildEncounter(s,c,'adventurers',range,range.populations[1].key);
    const first=seek();
    emit(s,first.events);
    const [other]=Object.keys(s.helpers);
    assert.equal(s.party?.members?.[other],undefined);
    assert.deepEqual(joinableHelpers(s,['pc','npc.stranger']),[]);
    const {r,enc}=fight(s,first.ids);
    assert.equal(enc.combatants[other].side,'ally');
    assert.ok(r.outcome.records.some(rec=>rec.actor===other));
    assert.equal(r.state.helpers?.[other],undefined);
    emit(s,first.ids.map(id=>({t:'scene.left',d:{id}})));
    s.turn++;
    const returnTrip=seek();
    assert.deepEqual(returnTrip.ids,first.ids);
    assert.ok(!returnTrip.events.some(e=>e.t==='entity.created'||e.t==='helper.agreement'));
});

test('No hunts in town, from stale maps, through invalid choices or in pending combat',()=>{
    const s=district('Needle Choir'),range=rangeAt(s,c),key=range.populations[0].key;
    assert.equal(wildEncounter(s,c,'hunt',range,'forged'),null);
    assert.equal(wildEncounter(s,c,'hunt',{...range,area:'different'},key),null);
    assert.equal(wildEncounter(s,c,'hunt',{...range,populations:[]},key).events[0].d.entity.species,range.populations[0].species);
    assert.equal(wildEncounter({...s,pending_combat:[{by:'foe'}]},c,'hunt',range,key),null);
    move(s,'loc.alderwatch');
    assert.equal(wildEncounter(s,c,'hunt',range,key),null);
});

test('White Toll · helper defeats one of several enemies unassisted before the fight ends',()=>{
    const s=district('White Toll');
    // The chosen search is executed after turn.begun, as in the direct UI reproduction.
    s.turn++;
    // Pin the original helper-only kill fixture independently of which trail is selected.
    const here=rangeAt(s,c);
    const find=wildEncounter(s,c,'adventurers',here,here.populations[0].key);
    emit(s,find.events);
    const {r}=fight(s,find.ids);
    const enc=r.state.encounter;
    assert.equal(enc.helperOnly.length,1);
    const [foe]=enc.helperOnly;
    assert.ok(enc.defeated.includes(foe));
    assert.equal(enc.pending_xp,0);
    const fake=structuredClone(r.state);
    fake.encounter.pending_xp+=enc.combatants[foe].fixed.defeat_xp;
    assert.ok(validateState(fake,c).some(v=>v.includes('Pending XP')));
    fake.encounter.combatants[foe].current.resolution.actor='pc';
    assert.ok(validateState(fake,c).some(v=>v.includes('invalid helper-only defeat')));
});

test('Kite · a hunter fighting a pack can miss the hidden PC, but stays in their own fight',()=>{
    const s=district('Silt Tongue'), range=rangeAt(s,c);
    const pack=wildEncounter(s,c,'adventurers',range,range.populations[1].key);
    emit(s,pack.events);
    const [hunter]=Object.keys(s.helpers);
    emit(s,[{t:'scene.awareness',d:{id:hunter,level:'unaware'}}]);
    assert.match(helperRefusal(s,hunter),/noticed/);
    assert.deepEqual(joinableHelpers(s,['npc.other']),[]);
    const ordinary=structuredClone(s);
    delete ordinary.entities[hunter].source;
    assert.deepEqual(joinableHelpers(ordinary,pack.ids),[]);
    s.scene.concealed=[hunter];
    assert.deepEqual(joinableHelpers(s,pack.ids),[]);
    s.scene.concealed=[];
    const {enc}=fight(s,pack.ids);
    assert.equal(enc.combatants[hunter].side,'ally');
    assert.equal(s.scene.awareness[hunter],'unaware');
});

test('Camp · a quiet approach on foot does not disarm the watch on arrival',()=>{
    const s=district('Quiet Chase'),range=rangeAt(s,c),to=wildCampId(range);
    emit(s,wildEncounter(s,c,'camp',range).events);
    const {ids}=wildArrival(s,c,to);
    const walk=validateActionSelection({kind:'go',id:'s',move:'go',to},s,c);
    assert.ok(walk.ok,walk.reason);
    const turn=playerTurnV4(s,c,'I walk into the camp.',{c:true,msg:s.turn+20,commands:walk.mapped.commands});
    const booked=JSON.parse(JSON.stringify(turn.state));
    const {auth}=booked.last.outcome;
    assert.equal(auth.pulse.open,false);
    assert.deepEqual(auth.localInitiative,{at:to,ids});
    const extra={seq:1,type:'creature.new',ref:'fourth',species:'goblin raider',anchor:'goblin',life:'alive',
        count:1,more:true,present:true,threat:true,desc:['armed guard']};
    const visitor={...extra,seq:2,ref:'wolf',species:'grey wolf',anchor:'wolf'};
    const echo=replyTurnV4(booked,c,{expected:{},deltas:[extra,visitor]},{prose:'A fourth goblin waves. A grey wolf watches.'});
    assert.deepEqual(echo.state.scene.present.filter(id=>!s.entities[id]),['mon.wolf']);
    assert.ok(ids.every(id=>echo.state.scene.present.includes(id)));
    const prose=booked.entities[ids[0]].name+' attacks Alaric.';
    const reply=replyTurnV4(booked,c,{expected:{},deltas:[{type:'hostile',by:[ids[0]],seq:1}]},{prose});
    assert.equal(reply.state.scene.at,to);
    assert.equal(reply.state.encounter?.combatants[ids[0]]?.side,'hostile');
    emit(s,[...turn.events,...reply.events]);
    assert.deepEqual(s,reply.state);
});

test('Stealth on a scouted approach · named detection in the brief, one actual check, halt, reload and withdrawal',()=>{
    const s=district('Quiet Chase'), area=s.scene.at;
    const camp=wildEncounter(s,c,'camp',rangeAt(s,c));
    emit(s,camp.events);
    const [leader,...others]=wildArrival(s,c,camp.at).ids;
    const name=s.entities[leader].name;
    const go=validateActionSelection({id:'s',kind:'go',move:'go',to:camp.at,label:s.places[camp.at].name,stealth:true},s,c);
    assert.ok(go.ok,go.reason);
    const input='I head for the camp, keeping out of sight.';
    s.rng={seed:9256,n:0};
    const turn=playerTurnV4(s,c,input,{c:true,commands:go.mapped.commands,skipPulse:true});
    const {state:before,outcome}=turn;
    const brief=turnContext(before,c,{input,outcome}).text;
    assert.ok(brief.includes(name+' spots Alaric.'),brief);
    assert.doesNotMatch(brief,/Detection is PENDING/);
    assert.equal(before.scene.at,area);
    assert.deepEqual(before.rng,s.rng);
    assert.ok(!before.scene.present.includes(leader));
    const halt=replyTurnV4(before,c,{deltas:[{seq:1,type:'halt',step:1,reason:'A fallen tree blocks the way.',minutes:0}]});
    assert.equal(halt.state.scene.at,area);
    assert.deepEqual(halt.state.rng,s.rng);
    assert.equal(halt.state.last.check,null);
    const reply=replyTurnV4(before,c,{deltas:[{seq:1,type:'aware',who:leader,level:'unaware'}]});
    const {state:after}=reply;
    assert.equal(reply.events.filter(e=>e.t==='check.recorded').length,1);
    assert.equal(reply.events.filter(e=>e.t==='scene.awareness').length,others.length+1);
    assert.equal(after.last.check.roll,88);
    assert.equal(after.rng.n,1);
    assert.equal(after.scene.awareness[leader],'aware');
    assert.ok(others.every(id=>after.scene.awareness[id]==='suspicious'));
    assert.ok(!after.encounter && !after.pending_combat.length);
    const item=turnChanges(s,after,turn,reply,c).items.find(x=>x.group==='check');
    assert.ok(item.text.includes(name+' spotted you'));
    assert.ok(worldPanel(before,c,reply).includes(item.text));
    assert.equal(peopleModel(after,c).find(x=>x.id===leader).awareness,'aware');
    const masked=structuredClone(reply);
    masked.state.scene.concealed=[leader];
    assert.ok(!worldPanel(before,c,masked).includes(name));
    assert.ok(turnChanges(s,masked.state,turn,masked,c).items.some(x=>x.text.includes('Someone spotted you')));
    const saved=structuredClone(s);
    emit(saved,[...turn.events,...reply.events]);
    assert.deepEqual(saved,after);
    const withdrawal=playerTurnV4(saved,c,'I return to the forest.',{c:true,commands:[{seq:1,type:'go',to:area}],skipPulse:true});
    const back=replyTurnV4(withdrawal.state,c,{deltas:[]}).state;
    assert.equal(back.scene.at,area);
    assert.ok(!back.encounter && !back.scene.present.includes(leader));
    assert.deepEqual(back.rng,after.rng);
});

test('Local stealth · prior awareness survives contradictory reports and continuation never rerolls the step',()=>{
    const s=district('Quiet Chase'), camp=wildEncounter(s,c,'camp',rangeAt(s,c));
    emit(s,camp.events);
    move(s,camp.at);
    const id=s.scene.present[1];
    emit(s,[{t:'scene.awareness',d:{id,level:'aware'}}]);
    s.rng={seed:5,n:0};
    const input='I creep to the edge of the firelight.';
    const step={seq:1,type:'go',to:{scene:'the edge of the firelight'},manner:{kind:'stealth',scope:'action'}};
    const turn=playerTurnV4(s,c,input,{c:true,commands:[step],skipPulse:true});
    assert.ok(turn.outcome.extra.some(x=>x.includes('SUCCESS') && x.includes(s.entities[id].name)));
    const wrong={deltas:[{seq:1,type:'aware',who:id,level:'unaware'}]};
    // A later profile may also need campaign dice. It cannot change the approach die.
    const extra=replyTurnV4(turn.state,c,{deltas:[{type:'creature.new',seq:1,ref:'grey',species:'grey wolf',
        anchor:'wolf',life:'alive',life_stage:'adult',desc:[],count:1,present:true,band:'MEDIUM',more:false,threat:true}]});
    assert.ok(extra.state.rng.n>1);
    assert.equal(extra.state.last.check.roll,10);
    assert.equal(extra.events.filter(e=>e.t==='check.recorded').length,1);
    const result=replyTurnV4(turn.state,c,wrong).state;
    assert.equal(result.last.check.roll,10);
    assert.equal(result.scene.awareness[id],'suspicious');
    assert.ok(result.scene.concealed.includes('pc'));
    const next=replyTurnV4(result,c,wrong);
    assert.deepEqual(next.state.rng,result.rng);
    assert.equal(next.state.scene.awareness[id],'suspicious');
    assert.ok(!next.events.some(e=>e.t==='check.recorded'));
});

test('Unseen cast · no result until a real observer arrives, no attack through an unresolved check',()=>{
    const s=district('Needle Choir');
    const step={seq:1,type:'go',to:{scene:'the ridge'},manner:{kind:'stealth',scope:'action'}};
    const turn=playerTurnV4(s,c,'I approach the ridge quietly.',{c:true,commands:[step],skipPulse:true});
    assert.ok(turn.outcome.extra.some(x=>x.includes('Detection is PENDING') && x.includes('Stop before')));
    assert.deepEqual(turn.state.rng,s.rng);
    const wolf={type:'creature.new',ref:'grey',species:'grey wolf',anchor:'wolf',life:'alive',
        life_stage:'adult',desc:[],count:1,present:true,band:'MEDIUM',more:false,threat:true};
    const reply=replyTurnV4(turn.state,c,{deltas:[{...wolf,seq:1},{seq:2,type:'hostile',by:['grey']}]},
        {prose:'A grey wolf attacks Alaric.'});
    const check=reply.state.last.check;
    assert.equal(check.what,'local stealth');
    // The new animal's profile uses its own draws before the opposed check.
    const dice=Dice.from(s);
    const entered=reply.events.findLast(e=>e.t==='entity.updated' && e.rng_to);
    if (entered) dice.n=entered.rng_to;
    assert.equal(check.roll,dice.d100());
    assert.equal(reply.state.rng.n,dice.n);
    assert.equal(reply.state.entities[check.observer].anchor,'wolf');
    assert.ok(!reply.state.encounter && !reply.state.pending_combat.length);
    assert.ok(reply.rejected.some(r=>r.rule==='attack_commitment'));
    const empty=replyTurnV4(turn.state,c,{deltas:[]}).state;
    assert.equal(empty.last.check.automatic,true);
    assert.deepEqual(empty.rng,s.rng);
});

test('A spotted one-band step · a real attack from the observer is still possible immediately',()=>{
    const s=district('Quiet Chase'), camp=wildEncounter(s,c,'camp',rangeAt(s,c));
    emit(s,camp.events);
    move(s,camp.at);
    const id=s.scene.present[1];
    const name=s.entities[id].name;
    const moveChoice=validateActionSelection({id:'m',kind:'move',dir:'closer',target:id,stealth:true},s,c);
    assert.ok(moveChoice.ok,moveChoice.reason);
    s.rng={seed:9256,n:0};
    const turn=playerTurnV4(s,c,'I creep closer.',{c:true,commands:moveChoice.mapped.commands,skipPulse:true});
    assert.equal(turn.state.last.check.success,false);
    assert.equal(turn.state.scene.awareness[id],'aware');
    const reply=replyTurnV4(turn.state,c,{deltas:[{seq:1,type:'aware',who:id,level:'unaware'},{seq:2,type:'hostile',by:[id]}]},
        {prose:name+' attacks Alaric.'});
    assert.ok(reply.events.some(e=>e.t==='encounter.started'),JSON.stringify(reply.rejected));
    assert.ok(!reply.events.some(e=>e.t==='check.recorded'));
});

test('One clash per habitat · a neighbouring site does not offer a second hunter',()=>{
    const s=district('Silt Tongue'),range=rangeAt(s,c);
    const clash=()=>skirmishSite(s,rangeAt(s,c),range.area);
    assert.ok(!wildChoices(s,c).some(o=>o.key==='voices'));
    assert.ok(clash());
    emit(s,wildEncounter(s,c,'adventurers',range).events);
    const id='loc.lodge';
    emit(s,[{t:'place.created',d:{place:{id,name:'Lodge',parent:range.area,kind:'site',tags:[],known:'reported'}}}]);
    move(s,id);
    assert.ok(rangeAt(s,c)?.adventurers);
    assert.ok(!wildBusy(s));
    assert.ok(!clash());
    assert.ok(wildChoices(s,c).some(o=>o.key.startsWith('hunt.')));
});

test('A clash can involve either local population without rolling campaign dice',()=>{
    const s=district('White Toll'),range=rangeAt(s,c);
    const found=new Set();
    for (let seed=1;seed<=12;seed++) {
        s.rng.seed=seed;
        const before={...s.rng};
        const roll=()=>wildEncounter(s,c,'adventurers',range).events[0].d.entity.species;
        const first=roll();
        assert.equal(roll(),first);
        assert.deepEqual(s.rng,before);
        found.add(first);
    }
    assert.deepEqual(found,new Set(range.populations.map(p=>p.species)));
});

test('An unconfirmed hostile report leaves one visible result without hidden names',()=>{
    const s=district('Quiet Chase'), after=structuredClone(s);
    const declined={t:'delta.rejected',d:{rule:'attack_commitment',item:{type:'hostile'},reason:'secret'}};
    const what=(...events)=>turnChanges(s,after,null,{events},c).items.filter(i=>i.text.includes('No fight'));
    assert.deepEqual(what(declined,declined).map(x=>x.text),['No fight started. You still have the next move.']);
    assert.deepEqual(what(declined,{t:'encounter.started',d:{}}),[]);
});
