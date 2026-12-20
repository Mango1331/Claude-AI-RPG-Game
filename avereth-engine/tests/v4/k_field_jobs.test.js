import {questTarget} from '../../src/v4/quest_target.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {registered,content as c,HALL} from './chain_lib.js';
import {applyEvent} from '../../src/state.js';
import {worldView,planBoard,bookOffer,familiesOf,offerWhy} from '../../src/v4/quests/index.js';
import {today} from '../../src/v4/domain.js';
import {goalState,latchEvents} from '../../src/v4/objectives.js';
import {acceptContract,completeContract} from '../../src/v4/guild.js';
import {termsProblems} from '../../src/v4/contract_terms.js';
import crossroads from '../../src/v4/quests/families/crossroads.js';
import {setFactEvents} from '../../src/knowledge.js';
import {establishAnchorEvents} from '../../src/v4/anchors.js';

const {g}=await registered({board:null});
function listing(index=1) {
    const s=structuredClone(g.state());
    // Simulate an empty board at rank F. Only the exact choice of board slot is fixed.
    for(const [id,q] of Object.entries(s.quests)) if(q.status==='listed') delete s.quests[id];
    const emit=e=>applyEvent(s,e);
    const need={branch:'loc.alderwatch',rank:'Novice',day:today(s),missing:5,have:[]};
    const w=worldView(s,c,need);
    assert.deepEqual(crossroads.offers(w),[]);
    s.entities.pc.sheet.level=7;
    const offers=crossroads.offers(worldView(s,c,need)), id='quest.field';
    assert.equal(offers.length,2);
    assert.equal(offerWhy(w,offers[index],new Set()),null);
    assert.ok(familiesOf(c).includes(crossroads));
    assert.deepEqual(bookOffer(s,c,need,{...offers[index],family:'crossroads'},id,emit),{id});
    const q=s.quests[id];
    assert.deepEqual(termsProblems(s,c),[]);
    assert.equal(q.source.board,HALL);
    assert.equal(questTarget(s,q),q.fieldJob.at);
    assert.equal(s.anchors[q.fieldJob.cargo],undefined);
    assert.equal(s.anchors[q.fieldJob.guard],undefined);
    assert.equal(goalState(s,c,q).ready,false);
    return {s,q,emit,need};
}
test('A field notice binds an actual population without instantiating the world encounter',()=>{
    const {s,need}=listing();
    assert.equal(planBoard(s,c,need,[crossroads]).offers.some(x=>x.family==='crossroads'),false);
    assert.deepEqual(termsProblems(s,c),[]);
});
test('Only the bound individual defeated in the accepted fight suffices, even if the case is lost',()=>{
    const {s,q,emit}=listing(0);
    acceptContract(s,c,q,emit);
    assert.equal(q.status,'active');
    const id='mon.field',f=q.fieldJob;
    s.entities[id]={id,kind:'creature',name:'Marked animal',status:'alive',location:f.at};
    establishAnchorEvents(s,{id:f.guard,kind:'being',place:f.at,owner:{kind:'world'},origin:'content',spec:{name:'Thornjaw'}}).events.forEach(emit);
    emit({t:'anchor.bound',d:{id:f.guard,ref:id,at:f.at,how:'search'}});
    const death={t:'entity.status',d:{id,status:'dead'}};
    assert.deepEqual(latchEvents(s,[death]),[]);
    emit(death);
    setFactEvents(s,{id:'f.field',s:id,p:'status',o:'dead',hard:true,importance:0.9,source:{kind:'engine',encounter:'enc.field'}}).forEach(emit);
    assert.deepEqual(latchEvents(s,[{t:'entity.status',d:{id:'another',status:'dead'}}]),[]);
    assert.deepEqual(latchEvents(s,[death],{haltAt:0}),[]);
    latchEvents(s,[death]).forEach(emit);
    assert.equal(goalState(s,c,q).ready,true);
    assert.equal(questTarget(s,q),HALL);
    assert.equal(completeContract(s,c,q,emit,{c:true}).ok,true);
    assert.equal(q.receipt.chosenPath,'quarry');
    assert.equal(completeContract(s,c,q,emit,{c:true}).ok,false);
    assert.deepEqual(termsProblems(s,c),[]);
});
for(const late of [-1,0,1]) test('The courier must actually arrive at the contracted hall · minute '+late,()=>{
    const {s,q,emit}=listing();
    const r={...q.rescue,contractRef:q.id,arrivedAt:90+late,deadline:90,phase:'arrived'};
    const arrival={t:'rescue.arrived',d:r};
    assert.deepEqual(latchEvents(s,[arrival]),[]);
    acceptContract(s,c,q,emit);
    s.rescues={[r.personRef]:r};
    for (const d of [{...r,personRef:'npc.other'},{...r,contractRef:null},{...r,goalRef:'elsewhere'}])
        assert.deepEqual(latchEvents(s,[{t:arrival.t,d}]),[]);
    assert.deepEqual(latchEvents(s,[{t:'rescue.departed',d:r}]),[]);
    latchEvents(s,[arrival]).forEach(emit);
    assert.equal(goalState(s,c,q).ready,late<=0);
    assert.equal(completeContract(s,c,q,emit,{c:true}).ok,late<=0);
    if(late<=0) assert.equal(q.receipt.chosenPath,'rescue');
    assert.deepEqual(termsProblems(s,c),[]);
});
test('An agreed personal receipt cannot be replaced by reaching the building alone',()=>{
    const {s,q,emit}=listing();
    q.rescue.receiverRef='npc.maren';
    acceptContract(s,c,q,emit);
    const base={...q.rescue,contractRef:q.id,arrivedAt:90,deadline:90,phase:'arrived'};
    const check=r=>{
        s.rescues={[r.personRef]:r};
        return latchEvents(s,[{t:'rescue.arrived',d:r}]).length;
    };
    assert.equal(check(base),0);
    assert.equal(check({...base,receiverRef:'npc.other',receivedAt:90}),0);
    assert.equal(check({...base,receivedAt:90}),1);
});
