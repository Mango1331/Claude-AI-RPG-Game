// Offline engine regressions, separate from the natural ST playthroughs.
// No encounter, victory, puzzle solution or reward is inserted in the log.
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {campaign} from './patch8_lib.js';
import {applyEvent} from '../../src/state.js';
import {playerTurn} from '../../src/engine.js';
import {character} from '../../tools/sim/combat.mjs';
import {validateState} from '../../src/validate.js';
import {validateActionSelection} from '../../src/action_input.js';
import {playerTurnV4,replyTurnV4} from '../../src/v4/turn.js';
import {chartedTrip} from '../../src/v4/atlas_access.js';
import {arrivalEvents} from '../../src/v4/arrival.js';
import {wildChoices} from '../../src/v4/wild_search.js';
import {rangeAt} from '../../src/v4/ranges.js';
import {discoverDungeon,ruinPuzzle} from '../../src/v4/wild_dungeons.js';
import {gatherEvents,establishEvents,syncEvents,spansFor} from '../../src/v4/living.js';
import {nativeAction} from '../../src/v4/native_actions.js';
import {travelOptions,travelCommands} from '../../src/v4/travel_options.js';

const c=await loadProductContent();
const local=(s,events)=>{for(const e of events)applyEvent(s,e);return s;};
const valid=s=>assert.deepEqual(validateState(s,c),[]);
const select=(s,match)=>travelOptions(s,c).options.find(o=>!o.disabled && match(o));
const put=(s,what)=>local(structuredClone(s),nativeAction(s,c,what,{}).events);
const level=(s,root,n=1)=>s.dungeons[root].run.floors[n];

async function region(name='Crownless Horns') {
    const s=(await campaign(c,{seed:7})).state();
    const trip=chartedTrip(s,c,name);
    local(s,trip.events);
    return local(s,arrivalEvents(s,c,{to:trip.id}));
}

function surveyCommand(s,pick){
    return playerTurnV4(s,c,'local landmarks',{c:true,msg:s.turn+1,commands:validateActionSelection(pick,s,c).mapped.commands});
}
function survey(s) {
    const label='local landmarks';
    const pick={kind:'area.explore',at:s.scene.at,id:'survey',tracks:false};
    const check=validateActionSelection(pick,s,c);
    assert.ok(check.ok);
    const r=playerTurnV4(s,c,label,{c:true,msg:s.turn+1,commands:check.mapped.commands});
    const p=r.events.find(e=>e.t==='place.created').d.place;
    const out=replyTurnV4(r.state,c,{expected:{},deltas:[]},{prose:'A path to an arch.'});
    return {pick,p,state:out.state,events:[...r.events,...out.events]};
}

function go(s,option,history=[]) {
    assert.ok(option,'expected open Atlas action');
    const r=playerTurnV4(s,c,option.say,{c:true,msg:s.turn+1,commands:travelCommands(option)});
    const at=typeof option.to==='string' && !option.enter ? option.to : null;
    // The extractor confirms arrival without naming or spawning any creatures.
    const expected={1:{arrived:true,at,with:null}};
    const next=replyTurnV4(r.state,c,{expected,deltas:[]},{prose:'He reaches the next arch.'});
    history.push(...r.events,...next.events);
    valid(next.state);
    return next.state;
}

function fight(s,history=[]) {
    for(let i=0;i<16;i++){
        const target=s.encounter ? Object.values(s.encounter.combatants).find(t=>t.side==='hostile' &&
            t.current.hp>0 && !t.current.escaped && !t.current.surrendered)?.id :
            s.scene.present.find(x=>s.entities[x].kind==='creature' && s.entities[x].status!=='dead');
        if(!target) return s;
        const intent={kind:'attack',move:'away',skill:'mage.flame_lance',target};
        const t=playerTurn(s,c,'attack',{msg:s.turn+1,c:true,intent});
        history.push(...t.events);
        s=t.state;
        valid(s);
        assert.notEqual(s.entities.pc.status,'dead');
    }
    assert.fail('encounter still active');
}

test('Remote survey spends time and reveals a reachable gate, no teleport, clearance or duplicate',async()=>{
    const s=await region(), {pick,p,state,events}=survey(s);
    assert.equal(p.dungeon.real,true);
    assert.equal(p.parent,s.scene.at);
    assert.equal(p.known,'reported');
    assert.equal(state.scene.at,s.scene.at);
    assert.equal(state.clock.minute-s.clock.minute,45);
    assert.deepEqual(state.entities.pc.sheet,s.entities.pc.sheet);
    assert.deepEqual(state.dungeons,s.dungeons);
    assert.deepEqual(local(structuredClone(s),JSON.parse(JSON.stringify(events))),state);
    const again=surveyCommand(state,pick);
    assert.ok(!again.events.some(e=>e.t==='place.created' && e.d.place.ruin));
    assert.equal(discoverDungeon(state,c,rangeAt(state,c)),null);
    const city=(await campaign(c)).state();
    assert.equal(discoverDungeon(city,c,rangeAt(s,c)),null);
    assert.equal(wildChoices(city,c).some(o=>o.key==='ruin'),false);
    const gate=select(state,o=>o.gate&&o.to===p.id);
    assert.match(gate.sub,/Dungeon · Rank F/);
    const there=go(state,gate);
    assert.equal(there.scene.at,p.id);
    assert.equal(there.scene.present.length,1);
    assert.equal(there.dungeons[p.id].gate.requires,null);
    assert.ok(select(there,o=>o.enter));
    assert.deepEqual(establishEvents(there,c,p.id),[]);
});

test('Local F and E ranks drive persistent mixed formations and named bosses, independently of player level',async()=>{
    for(const [name,rank] of [['Crownless Horns','F'],['Grave Briar','E']]) {
        const {p,state}=survey(await region(name));
        const first=establishEvents(state,c,p.id);
        const evidence=first[0].d.dungeon;
        state.entities.pc.sheet.level=29;
        assert.deepEqual(establishEvents(state,c,p.id),first);
        const spans=spansFor(c,{min:rank,max:rank});
        assert.equal(p.dungeon.rank.min,rank);
        const floors=Object.values(evidence.run.floors);
        assert.equal(floors.at(-1).slots.at(-1).role,'boss');
        assert.ok(floors.at(-1).slots.at(-1).name);
        for(const f of floors) {
            assert.ok(f.slots.length>1);
            assert.ok(f.slots[0].count>1);
            for(const slot of f.slots) slot.roster.forEach((member,i)=>{
                const [min,max]=spans[i?'minion':slot.role];
                assert.ok(c.anchors.has(member.anchor));
                assert.ok(slot.levels[i]>=min && slot.levels[i]<=max);
            });
        }
    }
});

const first=await region();
const {state:surveyed,p:{id}}=survey(first);
const gate=go(surveyed,select(surveyed,o=>o.gate&&o.to===id));
const room=go(gate,select(gate,o=>o.enter));
const chamber=go(fight(room),select(room,o=>o.to?.new==='on'));

test('Native coffer accepts one explicit, local answer per cycle and charges five minutes on either outcome',()=>{
    const puzzle=ruinPuzzle(chamber);
    assert.match(puzzle.clue,/horns/);
    const choose=label=>puzzle.options.find(o=>o.label===label).command;
    assert.equal(ruinPuzzle(room),null);
    assert.equal(gatherEvents(chamber,id,'singing quartz'),null);
    for(const [label,won] of [['Ram',false],['Moon',true]]) {
        const input=choose(label);
        const after=put(chamber,input);
        assert.equal(after.clock.minute-chamber.clock.minute,5);
        assert.equal(ruinPuzzle(after),null);
        assert.equal(after.dungeons[id].run.resources.seal,0);
        const gems=Object.values(after.objects).filter(o=>o.name==='Singing Quartz');
        assert.equal(gems.length,Number(won));
        if(won) {
            assert.equal(gems[0].qty,2);
            assert.equal(gems[0].material,'crystal');
            assert.equal(after.entities.pc.sheet.inventory[gems[0].id],2);
        }
        assert.deepEqual(put(after,choose('Moon')),after);
        assert.deepEqual(put(room,input),room);
        assert.ok(select(after,o=>o.to?.new==='on'));
        valid(after);
        const x=after.dungeons[id];
        applyEvent(after,{t:'time.advanced',d:{minutes:x.reset_min}});
        syncEvents(after,c,e=>applyEvent(after,e));
        assert.equal(level(after,id).cycle,1,'standing on the deferred floor');
        assert.equal(ruinPuzzle(after),null,'no early restock in the old instance');
        assert.deepEqual(put(after,input),after);
    }
});

test('Returning to a gate preserves its occupants, HP and generated section',()=>{
    const ids=level(room,id).slots[0].entities;
    assert.equal(ids.length,2);
    const away=go(room,select(room,o=>o.to===id));
    const back=go(away,select(away,o=>o.enter));
    assert.equal(back.scene.at,room.scene.at);
    assert.deepEqual(level(back,id).slots[0].entities,ids);
    for(const who of ids) {
        assert.ok(back.scene.present.includes(who));
        assert.deepEqual(back.entities[who].profile,room.entities[who].profile);
    }
});

test('Upper F combat fixture clears the guarded stair and boss through normal section commands. Both credits survive replay',()=>{
    // Synthetic combat unit only. Never used to initialise a gameplay campaign.
    const start=structuredClone(surveyed);
    start.entities.pc.sheet=character(c,{class:'mage',level:14,skills:['mage.flame_lance','mage.arcane_wave']}).entities.pc.sheet;
    const history=[];
    let s=start;
    for(let n=0;n<12;n++) {
        const step=select(s,o=>o.gate&&o.to===id||o.enter||o.to?.new);
        if (!step) break;
        if(step.to?.new==='down') assert.equal(level(s,id).cleared.credit,'pc');
        s=fight(go(s,step,history),history);
    }
    assert.equal(level(s,id).cleared.credit,'pc');
    assert.equal(level(s,id,2).cleared.credit,'pc');
    assert.equal(history.filter(e=>e.t==='dungeon.cleared').length,2);
    assert.ok(history.some(e=>e.t==='object.created' && e.d.object.source?.how==='special_reward'));
    assert.deepEqual(local(structuredClone(start),JSON.parse(JSON.stringify(history))),s);
});
