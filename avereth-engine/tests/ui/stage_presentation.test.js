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
    const screen=presentation(host,{voyage:{voyagePlan:(_api,sel)=>sel?.kind==='go'?{}:null,playVoyage:show},interlude:{playInterlude:show}},{scope:()=>()=>{}});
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
    for(const mode of ['edit','switch','stop','failed','other','off','skip']){
        const {screen:s,api,chat,commit,reply,sequence,close}=setup();
        s.start(chat,1);commit();s.update(api,'N');
        if(mode==='edit')chat[1]={...chat[1]};
        if(mode==='switch')api.chat=[...chat];
        if(mode==='stop')s.cancel();
        if(mode==='failed')s.end(chat,2,{extraction:{status:'failed'}});
        if(mode==='other')chat.push({is_user:true});
        if(mode==='off')api.motion='off';
        if(mode==='skip')close()();
        s.update(api,'X');reply();s.update(api,'X');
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

test('A receipt bridges the native stop → save → world-job gap only for this reply',()=>{
    for(const mode of ['complete','error','swipe','replace','partial','edit','skip']){
        const {screen:s,chat,commit,api,sequence,close}=setup();
        s.start(chat,1);commit();s.update(api,'N');
        const reply={mes:'Narration',swipe_id:0};
        chat.push(reply);
        const leave=s.accept(chat,2);
        s.update(api,null);
        assert.ok(s.plan(),mode);
        assert.equal(sequence.includes('cancel'),false);
        if(mode==='swipe')reply.swipe_id++;
        if(mode==='replace')chat[2]={...reply};
        if(mode==='skip')close()();
        if(mode==='error')leave();
        s.update(api,mode==='error'?null:'X');
        leave();
        const row={events:['verified'],extraction:{status:'applied',partial:mode==='partial'}};
        s.end(chat,2,row);
        if(mode==='edit')reply.mes='Andere Revision';
        s.update(api,null);
        assert.equal(sequence.filter(x=>x==='end').length,mode==='complete'?1:0,mode);
    }
});

import {animationClock} from '../../src/ui/stage/animation-clock.js';
import {sceneModel,playbackOptions} from '../../src/ui/stage/scene-model.js';

test('Shared clock drains one batch, honours same-frame disposal and sleeps while hidden',()=>{
    const frames=new Map(), listeners=new Set(), ticks=[];
    let next=0;
    const doc={hidden:false,addEventListener:(_,fn)=>listeners.add(fn),removeEventListener:(_,fn)=>listeners.delete(fn)};
    const clock=animationClock({document:doc,requestAnimationFrame:fn=>{frames.set(++next,fn);return next;},
        cancelAnimationFrame:id=>frames.delete(id)});
    const frame=at=>{
        assert.equal(frames.size,1);
        const run=frames.get(next); frames.delete(next);run(at);
    };
    const hide=flag=>{doc.hidden=flag;listeners.forEach(fn=>fn());};
    clock.request(t=>{ticks.push(t);clock.cancel(b);clock.request(t=>ticks.push(t));});
    const b=clock.request(()=>ticks.push('cancelled callback'));
    clock.request(t=>ticks.push(t));
    frame(16);
    hide(true);assert.equal(frames.size,0);
    clock.request(t=>ticks.push(t));
    assert.equal(frames.size,0);
    hide(false);frame(6400);
    assert.deepEqual(ticks,[16,16,6400,6400]);
    assert.equal(frames.size,0);
    assert.equal(listeners.size,0);
    const id=clock.request(()=>{});clock.cancel(id);
    assert.equal(frames.size+listeners.size,0);
});

test('Presentation isolates the playback and only invalidates a scene for relevant controls',()=>{
    const args={mode:'story',controls:{busy:false},motion:'full',combatReady:true};
    const base=sceneModel(args);
    assert.equal(base.kind,'tableau');
    assert.deepEqual(sceneModel({...args,controls:{...args.controls,choice:{target:'unused'}}}),base);
    assert.notEqual(sceneModel({...args,gesture:'study'}).key,base.key);
    const active={...args,encounter:{id:'e'}};
    assert.equal(sceneModel(active).kind,'combat');
    assert.equal(sceneModel({...active,dead:true}).kind,'tableau');
    const view=playbackOptions({...args,chat:[],state:{},action:()=>{},composer:{},receipt:{}});
    assert.equal(view.motion,'full');
    for(const key of ['chat','state','action','composer','receipt'])assert.equal(key in view,false);
});

test('U36 · keep the journey across a missing busy flag before receipt, cancel an orphan',t=>{
    t.mock.timers.enable({apis:['setTimeout']});
    for(const lost of [true,false]){
        const {screen:s,chat,commit,api,sequence}=setup();
        s.start(chat,1);commit();s.update(api,'Narrating');
        s.update(api,null);
        assert.ok(s.plan());
        if(lost){
            t.mock.timers.tick(1600);
            assert.equal(sequence.at(-1),'cancel');
            assert.ok(!s.plan());
        }else{
            chat.push({mes:'Arriving'});
            const close=s.accept(chat,2);
            s.update(api,null);
            t.mock.timers.tick(2000);
            assert.ok(s.plan());
            s.end(chat,2,{extraction:{status:'applied'},events:['booked']});
            close();s.update(api,null);
            assert.deepEqual(sequence.slice(-2),['end',['booked']]);
        }
    }
});

test('Local walk plays from the departure map and finishes once without a host job. Revision cancels.', async () => {
    for(const replace of [false,true]){
        const {screen:s,api,chat,sequence}=setup();
        s.start(chat,1);
        s.commit({chat,index:1,localWalk:true,selection:{kind:'go'},before:{at:'start'},after:{at:'end'},events:['moved']});
        s.update({...api,pace:100},null);
        assert.ok(s.plan());
        assert.deepEqual(s.departure(),{at:'start'});
        if(replace)chat[1]={...chat[1]};
        await new Promise(resolve=>setTimeout(resolve,35));
        s.update(api,null);
        assert.deepEqual(sequence,replace?['travel','On the way','cancel']:['travel','On the way','end',['moved']]);
        assert.equal(s.plan(),null);
    }
});
