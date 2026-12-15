import test from 'node:test';
import assert from 'node:assert/strict';
import {presentation} from '../../src/ui/stage/presentation.js';

function setup(){
    let sequence=[],finish;
    const host={ownerDocument:{createElement:()=>({dataset:{}})},replaceChildren(){},append(){}};
    const show=(el,api)=>{
        sequence.push(api.plan?'travel':api.selection?'trade':'ambient',api.phase);
        finish=api.onDone;
        return {update:t=>sequence.push(t),finish:a=>sequence.push('end',a.events),cancel:()=>sequence.push('cancel')};
    };
    const screen=presentation(host,{voyage:{voyagePlan:(_api,sel)=>sel?.kind==='go',playVoyage:show},interlude:{playInterlude:show}},{scope:()=>()=>{}});
    const chat=[{}, {is_user:true}],api={chat,motion:'full'};
    const commit=(kind='go')=>screen.commit({chat,index:1,narrated:true,selection:{kind},before:{},after:{}});
    const reply=()=>{chat.push({});screen.end(chat,2,{events:['confirmed'],extraction:{status:'applied'}});};
    return {screen,api,chat,commit,reply,sequence,close:()=>finish};
}
test('Only a submitted input can start a loop. A verified reply finishes once.',()=>{
    const {screen:s,api,chat,commit,reply,sequence}=setup();
    function draw(text='N'){s.update(api,text);}
    commit();draw();
    assert.deepEqual(sequence,[]);
    s.start(chat,1);draw('P');commit();draw();draw();draw('X');
    assert.deepEqual(sequence,['ambient','P','cancel','travel','N','X']);
    reply();draw();draw();
    assert.deepEqual(sequence.slice(-2),['end',['confirmed']]);
});
test('Stale closures, removed inputs, inactive hosts and failed world jobs cannot finish a trip',()=>{
    for(const mode of ['edit','switch','stop','failed','other','off','lost','skip']){
        const {screen:s,api,chat,commit,reply,sequence,close}=setup();
        s.start(chat,1);commit();s.update(api,'N');
        if(mode==='edit')chat[1]={...chat[1]};
        if(mode==='switch')api.chat=[...chat];
        if(mode==='stop')s.cancel();
        if(mode==='failed')s.end(chat,2,{extraction:{status:'failed'}});
        if(mode==='other')chat.push({is_user:true});
        if(mode==='off')api.motion='off';
        if(mode==='skip')close()();
        s.update(api,mode==='lost'?null:'X');reply();s.update(api,'X');
        assert.deepEqual(sequence,['travel','N','cancel'],mode);
    }
});
test('An earlier skip cannot end the next trade presentation',()=>{
    const {screen:s,api,chat,commit,sequence,close}=setup();
    s.start(chat,1);commit();s.update(api,'N');
    const old=close();
    s.start(chat,1);commit('trade.accept');s.update(api,'N');old();s.update(api,'X');
    assert.deepEqual(sequence,['travel','N','cancel','trade','N','X']);
});
