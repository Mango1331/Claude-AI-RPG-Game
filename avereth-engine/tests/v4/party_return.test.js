// Controlled branches of a saved party fight. Only the seed is changed to
// exercise both outcomes of the second, independent escape roll.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {loadProductContent} from '../helpers.js';
import {foldChat} from '../../src/host.js';
import {applyEvent} from '../../src/state.js';
import {playerTurn} from '../../src/engine.js';
import {turnPanel} from '../../src/display.js';
import {buildContext} from '../../src/context.js';
import {partyControl,partyControls} from '../../src/v4/party_actions.js';
import {applyWorld} from '../../src/v4/world.js';
import {unlistedDecision} from '../../src/v4/unlisted.js';
import {arrivalEvents} from '../../src/v4/arrival.js';
import {witnessedOccupants} from '../../src/v4/living.js';
import {statusModel} from '../../src/ui/model/status.js';
import {partyBook} from '../../src/ui/stage/books-world.js';
import {pools} from '../../src/ui/stage/surface.js';
import {following} from '../../src/party.js';

const c=await loadProductContent();
const chat=gunzipSync(readFileSync(new URL('./fixtures/user22_277.jsonl.gz',import.meta.url)))
    .toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const base=foldChat(chat,44).state;
const friend='npc.dole',at=base.scene.at,foe=base.encounter.order[0],root=base.places[at].parent;
const reload=s=>JSON.parse(JSON.stringify(s));
function book(s,events) {
    for(const ev of reload(events)) applyEvent(s,ev);
    return s;
}
function retreat(seed=3) {
    const s=structuredClone(base);
    s.rng.seed=seed;
    const r=playerTurn(s,c,'',{intent:{kind:'flee',together:true},c:true});
    assert.deepEqual(book(reload(s),r.events),reload(r.state));
    return reload(r.state);
}
const follow=s=>partyControls(s,c).find(a=>a.act==='follow' && a.ref===friend);
function partyPage(s) {
    const commands=[];
    const html=partyBook({s,c,pc:statusModel(s,c),api:{},ui:{invites:new Set()},model:{},
        title:(a,b)=>a+' '+b,note:t=>t,button:t=>t,seal:()=>'',tabs:()=>'',select:()=>({}),
        browse:(people,label,status,show)=>show(people.find(p=>p.id===friend)),
        act:(label,run)=>{if(label.startsWith('Follow'))run();return label;},
        command:cmd=>commands.push(cmd)});
    return {html,commands};
}

test('Shared retreat · missed roll stays binding across the reply, planner and party UI',async()=>{
    const s=retreat();
    const m=s.party.members[friend];
    assert.deepEqual(s.last.outcome.ended.escaped,['pc']);
    assert.equal(m.mode,'wait');
    assert.equal(m.lastContact.escaped,false);
    assert.deepEqual(m.lastContact.danger,[foe]);
    assert.equal(s.entities[friend].at,at);
    assert.match(turnPanel(s,c),/Dole: escape failed/);
    const text=buildContext(s,c,{outcome:s.last.outcome}).text;
    assert.match(text,/Dole LEFT BEHIND/);
    assert.doesNotMatch(text,/Where everyone stands.*Dole/);
    const prose='Dole came along and escaped with him.';
    const x=applyWorld(s,c,{expected:{},deltas:[
        {seq:1,type:'person',id:friend,here:true},
        {seq:2,type:'memory',who:['pc',friend],text:prose}
    ]},{msg:45,prose});
    assert.ok(!x.state.scene.present.includes(friend));
    assert.ok(x.snaps.some(e=>e.rule==='presence'));
    assert.ok(x.rejected.some(e=>e.rule==='engine_owned_combat'));
    assert.deepEqual(x.state.memories,s.memories);
    const reading=unlistedDecision(x.state,c,{type:'party',act:'follow',who:friend,
        unlisted:{kind:'person',name:'Dole',here:true}},{recent:prose});
    assert.equal(reading.events,undefined);
    assert.ok(!follow(s));
    assert.deepEqual((await partyControl(s,c,{act:'follow',ref:friend})).events,[]);
    assert.match(pools(statusModel(s,c),s,c),/Dole · left behind/);
    const {html,commands}=partyPage(s);
    assert.match(html,/Left behind at .*Mossback Warrens.*part 4 of level 1.*clear the danger/);
    assert.deepEqual(commands,[]);
});

for(const entry of [true,false]) test('Shared retreat · false shared memory '+(entry?'before a denied entry':'without an entry'),()=>{
    const s=retreat();
    const prose='Dole came along and escaped with him.';
    const deltas=[{seq:1,type:'memory',who:['pc',friend],text:prose}];
    if(entry) deltas.push({seq:2,type:'person',id:friend,here:true});
    const x=applyWorld(s,c,{expected:{},deltas},{msg:45,prose});
    assert.ok(x.rejected.some(e=>e.seq===1 && e.rule==='engine_owned_combat'));
    assert.ok(!x.state.scene.present.includes(friend));
    assert.ok(!x.events.some(e=>e.t==='memory.recorded'));
    assert.deepEqual(x.state.memories,s.memories);
    assert.deepEqual(book(reload(s),x.events),reload(x.state));
});

test('Shared retreat · Alaric can remember losing sight of Dole and the fight record stays intact',()=>{
    const s=retreat();
    const fight=s.memories.at(-1);
    assert.equal(fight.kind,'combat');
    assert.ok(fight.fight.allies.includes(friend));
    const prose='Dole was still below when Alaric reached cover alone.';
    const x=applyWorld(s,c,{expected:{},deltas:[
        {seq:1,type:'memory',who:['pc'],text:prose}
    ]},{msg:45,prose});
    assert.deepEqual(x.rejected,[]);
    assert.deepEqual(x.state.memories.slice(0,-1),s.memories);
    const memory=x.state.memories.at(-1);
    assert.equal(memory.text,'Dole was still below when {pc} reached cover alone.');
    assert.deepEqual(memory.who,['pc']);
    assert.deepEqual(memory.witnesses,['pc']);
    assert.deepEqual(book(reload(s),x.events),reload(x.state));
});

test('Party rescue · returning to the living boss is risky, clearing the room allows an explicit Follow',async()=>{
    const s=retreat();
    const hp=s.entities[friend].sheet.hp,xp=s.entities[friend].sheet.xp;
    book(s,arrivalEvents(s,c,{to:base.scene.history.at(-1)}));
    book(s,arrivalEvents(s,c,{to:at}));
    assert.ok(!s.scene.present.includes(friend));
    assert.ok(witnessedOccupants(s,root,at).includes(foe));
    book(s,[{t:'scene.entered',d:{id:foe,band:'MEDIUM'}}]);
    // A final blow, with the boss reduced to 1 HP as an explicit test condition.
    s.entities[foe].profile.hp=1;
    const r=playerTurn(s,c,'',{intent:{kind:'attack',skill:'mage.flame_lance',target:foe},c:true});
    assert.deepEqual(r.outcome.ended.defeated,[foe]);
    assert.equal(r.events.filter(e=>e.t==='scene.entered' && e.d.id===friend).length,1);
    const after=book(reload(s),r.events);
    assert.deepEqual(after,reload(r.state));
    assert.equal(after.entities[friend].sheet.hp,hp);
    assert.equal(after.entities[friend].sheet.xp,xp);
    assert.equal(after.party.members[friend].mode,'wait');
    assert.deepEqual(following(after),[]);
    assert.deepEqual(partyPage(after).commands,['#party follow '+friend]);
    const go=await partyControl(after,c,{...follow(after),source:'#party follow '+friend});
    const together=book(after,go.events);
    assert.equal(together.party.members[friend].lastContact,null);
    assert.equal(following(together)[0].who,friend);
});

test('Party rescue · every blocker matters, including non-dungeon opponents, with no free returns for the dead',()=>{
    const s=retreat();
    const m=s.party.members[friend];
    const other=structuredClone(s.entities[foe]);
    other.id='other';
    delete other.slot;
    m.lastContact.danger.push(other.id);
    s.entities[other.id]=other;
    s.entities[foe].status='dead';
    book(s,arrivalEvents(s,c,{to:base.scene.history.at(-1)}));
    const arrivals=()=>arrivalEvents(s,c,{to:at}).filter(e=>e.t==='scene.entered').map(e=>e.d.id);
    assert.ok(arrivals().includes(other.id));
    assert.ok(!arrivals().includes(friend));
    for (const resolved of [{fled:{turn:s.turn}},{expired:{}},{surrendered_to:'pc'},{status:'dead'}]){
        s.entities[other.id]={...other,...resolved};
        assert.ok(arrivals().includes(friend));
        assert.ok(!arrivals().includes(other.id));
    }
    s.entities[friend].status='dead';
    assert.ok(!arrivals().includes(friend));
});

test('Shared retreat · two successful rolls keep the team together',()=>{
    const s=retreat(1);
    assert.deepEqual(s.last.outcome.ended.escaped,['pc',friend]);
    assert.equal(following(s)[0].who,friend);
    assert.doesNotMatch(turnPanel(s,c),/left behind|escape failed/);
    const prose='Dole came along and escaped with him.';
    const x=applyWorld(s,c,{expected:{},deltas:[
        {seq:1,type:'memory',who:['pc',friend],text:prose}
    ]},{msg:45,prose});
    assert.deepEqual(x.rejected,[]);
    assert.equal(x.state.memories.at(-1).text,prose);
    assert.ok(x.state.memories.at(-1).witnesses.includes(friend));
});
