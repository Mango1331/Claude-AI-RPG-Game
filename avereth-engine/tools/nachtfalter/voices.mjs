import {gunzipSync} from 'node:zlib';
import {readFileSync as read} from 'node:fs';
import {foldChat} from '../../src/host.js';
import {applyEvent} from '../../src/state.js';
import {bookSale} from '../../src/v4/trade.js';
import {counterLine} from '../../src/ui/stage/dialogue-model.js';
import assert from 'node:assert/strict';

// Only the portrait projection and words reach the offline reader.
export function voices(content){
    const {scenarios}=JSON.parse(gunzipSync(read(new URL('../../tests/ui/fixtures/scenarios.json.gz',import.meta.url))));
    const lines={};
    function project(view,kind){
        lines[kind]=[0,1,2].map(n=>counterLine(view,n));
        assert.equal(lines[kind][0]?.kind,kind);
    }
    for(const [sample,index,kind] of [['s01_stadt',9,'join'],['s01_stadt',11,'board'],['s01_stadt',13,'accept'],['s01_stadt',67,'hand'],
        ['s08_handel',23,'buy'],['s01_stadt',73,'service']]){
        const {chat}=scenarios[sample],before=foldChat(chat,index).state,state=foldChat(chat,index+1).state;
        const events=chat[index].extra.avereth.events;
        const view={content,before,state,events,chat:chat.slice(0,index)};
        project(view,kind);
        if(kind==='buy'){
            // Sell the purchased ration back in a throwaway copy of the scene.
            const copy=structuredClone(state),moved=[];
            const ration=events.find(e=>e.t==='object.created').d.object;
            const sale=bookSale(copy,e=>{moved.push(e);applyEvent(copy,e);},{
                ref:ration.id,units:1,buyer:lines.buy[0].speaker.id,gold:1,what:ration.name});
            assert.ok(!sale?.error,sale?.error);
            project({...view,before:state,state:copy,events:moved},'sell');
        }
    }
    // The rank change in this fixture follows a scene change in the same
    // batch. Replay its event at the desk, after the recorded arrival.
    const chat=scenarios.s07_kampf.chat;
    const events=chat[26].extra.avereth.events;
    const i=events.findIndex(e=>e.t==='guild.promoted');
    assert.ok(i>=0);
    const before=foldChat(chat,26).state;
    for(const e of events.slice(0,i))applyEvent(before,e);
    const state=structuredClone(before);
    applyEvent(state,events[i]);
    project({content,before,state,events:[events[i]],chat:chat.slice(0,26)},'promote');
    return {lines};
}
