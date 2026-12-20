import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {loadProductContent} from '../helpers.js';
import {foldChat,messageEvents,projectPromptHistory,rec,turnBlock} from '../../src/host.js';
import {nativeAction,previewOutfit} from '../../src/v4/native_actions.js';
import {prepareGenerationAsync,restoreStoredReply} from '../../src/v4/runtime.js';
import {deriveCharacter} from '../../src/derived.js';
import {applyEvent} from '../../src/state.js';
import {atelierModel} from '../../src/ui/stage/atelier/model.js';
import {history,chapters} from '../../src/ui/stage/atelier/history.js';
import {hash32} from '../../src/util.js';

const content=await loadProductContent();
const scenarios=JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz',import.meta.url)))).scenarios;
const chat=scenarios.s10_charakter.chat;
const read=(messages=chat)=>({chat:messages,state:foldChat(messages).state,profile:'mage',content});
const staff='item.starter_arcane_staff_r2';

test('Atelier · one receipt for two slots, identical preview and replay, no planner, pulse or charge',async()=>{
    const api=read(),original=structuredClone(api.state);
    const m=atelierModel(api),candidate=m.pack.find(x=>x.id===staff);
    const single=m.project({weapon:candidate.anchor});
    const both=m.project({weapon:candidate.anchor,armor:null});
    assert.notEqual(single.values.def,both.values.def);
    assert.notEqual(m.values.matk,both.values.matk);
    assert.deepEqual(api.state,original);
    const own={is_user:true,mes:both.command,extra:{}};
    const messages=[...chat,own];
    let calls=0;
    const result=await prepareGenerationAsync(messages,content,{type:'normal',settings:{},llm:()=>{calls++;throw Error('unexpected')}});
    assert.equal(result.action,'panels');
    assert.equal(calls,0);
    const events=messageEvents(own);
    assert.deepEqual(events.filter(e=>e.t==='item.equipped').map(e=>e.d.slot),['weapon','armor']);
    assert.ok(events.every(e=>['item.equipped','object.moved','item.changed'].includes(e.t)));
    // The local host hides this command. Even a prompt copy taken before the flag
    // was set must only hear the engine's net change on the next told turn.
    const next={is_user:true,mes:'I wait.'};
    const prompt=[{...own},next];
    projectPromptHistory(prompt,{keepTurns:0});
    assert.deepEqual(prompt,[next]);
    own.is_system=true;
    const told=turnBlock([...messages,next],messages.length,content).context.text;
    assert.match(told,/OUTFIT CHANGE .*weapon → Starter Arcane Staff, armor → empty/);
    assert.doesNotMatch(told,/#outfit/i);
    const record=structuredClone(rec(own));
    assert.equal(restoreStoredReply([own],0,content),true);
    assert.match(own.extra.display_text,/Weapon.*Starter Arcane Staff.*Armor.*unequipped/);
    assert.equal(own.mes,both.command);
    assert.deepEqual(rec(own),record);
    const loaded=JSON.parse(JSON.stringify(own));
    assert.equal(restoreStoredReply([loaded],0,content),false);
    delete loaded.extra.display_text;
    assert.equal(restoreStoredReply([loaded],0,content),true);
    assert.equal(loaded.extra.display_text,own.extra.display_text);
    const after=foldChat(JSON.parse(JSON.stringify(messages)));
    assert.deepEqual(after.errors,[]);
    const sheet=after.state.entities.pc.sheet;
    assert.deepEqual(sheet,both.sheet);
    assert.deepEqual(deriveCharacter(sheet,content),both.values);
    assert.deepEqual(atelierModel({...api,state:after.state,chat:messages}).avatar,both.figure);
    assert.deepEqual(nativeAction(after.state,content,own.mes,1).events,[]);
    assert.equal(after.state.turn,original.turn);
    assert.deepEqual(after.state.clock,original.clock);
});

test('Outfit · only a matching, active booking can name the new equipment',()=>{
    const m={is_user:true,mes:'#outfit %00',extra:{}};
    const events=[{t:'item.equipped',d:{id:'pc',slot:'weapon',item:{name:'Orb <F> & Flame'}}}];
    const refresh=()=>{restoreStoredReply([m],0,content);return m.extra.display_text;};
    assert.equal(refresh(),'Change equipment');
    m.extra.avereth={input_hash:hash32(m.mes),command:{},events:[]};
    assert.equal(refresh(),'Equipment unchanged');
    rec(m).events=events;
    assert.match(refresh(),/Orb &lt;F&gt; &amp; Flame/);
    m.avereth_inactive=true;
    assert.match(refresh(),/Inactive revision/);
    delete m.avereth_inactive;
    m.avereth_unplayed=true;
    assert.match(refresh(),/pending/);
    delete m.avereth_unplayed;
    m.mes='#outfit %01';
    assert.doesNotMatch(refresh(),/Orb|#outfit/);
    const prose={is_user:true,mes:'I read #outfit aloud.'};
    assert.equal(restoreStoredReply([prose],0,content),false);
    assert.equal(prose.extra,undefined);
});

test('Command captions · reload preserves the original and ignores stale event labels',()=>{
    for(const [mes,label] of [['#party help npc.someone','Ask for help'],
        ['#party help npc.someone -> loc.home','Offer to cover an escape'],
        ['#rest 180','Rest · 180 min'],['#skills accept dec.test','Choose skill · Fire &amp; Ice']]){
        const record={input_hash:hash32(mes),command:{},events:[{t:'skill.evolved',d:{name:'Fire & Ice'}}]};
        const expected=structuredClone(record),m={is_user:true,mes,extra:{avereth:record}};
        assert.ok(restoreStoredReply([m],0,content));
        assert.equal(m.extra.display_text,label);
        assert.equal(restoreStoredReply([m],0,content),false);
        assert.equal(m.mes,mes);
        assert.deepEqual(rec(m),expected);
        m.mes='#skills accept dec.changed';
        restoreStoredReply([m],0,content);
        assert.equal(m.extra.display_text,'Choose skill');
    }
    const mes='#party help npc.someone';
    const record={input_hash:hash32(mes),command:{},events:[{t:'helper.agreement',d:{escapeTo:'loc.home'}}]};
    const m={is_user:true,mes,extra:{avereth:record}};
    restoreStoredReply([m],0,content);
    assert.equal(m.extra.display_text,'Offer to cover an escape');
    m.mes='#party help npc.other';
    restoreStoredReply([m],0,content);
    assert.equal(m.extra.display_text,'Ask for help');
    assert.equal(restoreStoredReply([{is_user:true,mes:'#winter falls.'}],0,content),false);
});

test('M6 · a confirmation belongs to the turn that produced the preview', () => {
    const {state} = read();
    const changes = [['weapon', staff]];
    const plan = previewOutfit(state, content, changes);
    assert.ok(plan.ok && plan.events.length);
    const later = structuredClone(state);
    later.turn++;
    const before = structuredClone(later);
    const refused = nativeAction(later, content, plan.command, 1);
    assert.deepEqual(refused.events, []);
    assert.match(refused.command.panels.join(' '), /Stock changed/);
    assert.deepEqual(later, before);
    const fresh = previewOutfit(later, content, changes);
    assert.ok(fresh.ok);
    assert.deepEqual(nativeAction(later, content, fresh.command, 1).events, fresh.events);
});

test('Atelier · a forbidden second step never releases the first one',()=>{
    const {state}=read(), original=structuredClone(state);
    for(const bad of [['clothing',staff],['armor',null],['offhand',null],['weapon','obj.guild_plate'],['weapon','missing'],['__proto__',null]]){
        const result=previewOutfit(state,content,[['armor',null],bad]);
        assert.equal(result.ok,false);
        assert.deepEqual(result.events,[]);
    }
    const change=previewOutfit(state,content,[['weapon',staff]]);
    assert.ok(change.ok);
    assert.deepEqual(state,original);
    const current=structuredClone(state);
    for(const e of change.events)applyEvent(current,e);
    assert.deepEqual(current,change.state);
    state.pending_combat=['monster'];
    assert.deepEqual(nativeAction(state,content,change.command,0).events,[]);
    assert.deepEqual(nativeAction(original,content,'#outfit %00',0).events,[]);
    const fight=read(scenarios.s07_kampf.chat);
    assert.equal(previewOutfit(fight.state,content,[['weapon',null]]).ok,false);
});

test('Atelier · actual evolution, proficiency, guild membership and passive effects are projected, never queued offers',()=>{
    const before=atelierModel(read(chat.slice(0,83)));
    assert.ok(before.offers.length);
    assert.ok(!before.book.flatMap(b=>b.rows).some(e=>e.from));
    const api=read(),sh=api.state.entities.pc.sheet;
    sh.passives={p:{name:'Guard',scope:'always',effects:[{kind:'stat_bonus',stat:'def',value:2}]}};
    const m=atelierModel(api);
    assert.equal(m.pc.guild,'Proven');
    const evolved=m.skills.find(x=>x.was==='Flame Lance');
    assert.equal(evolved.prof,5);
    assert.equal(evolved.name,'Ascendant Flame Lance');
    assert.deepEqual(evolved.history,[
        {n:27,title:'Flame Lance · P5 · 0 PP'},
        {n:84,title:'Flame Lance → Ascendant Flame Lance'}
    ]);
    assert.deepEqual(m.skills.find(s=>s.id==='mage.basic_attack').history,[]);
    assert.ok(m.book.flatMap(b=>b.rows).some(e=>e.skill===evolved.id&&e.from===evolved.was));
    assert.equal(m.passives.length,1);
    assert.deepEqual(m.project({armor:null}).sheet.passives,sh.passives);
});

test('Atelier · anchors survive save, reorder of unrelated messages and sale, never leak onto a replaced object',()=>{
    const api=read(),m=atelierModel(api);
    const item=m.pack.find(x=>x.name.includes('Trophy'));
    const copy=JSON.parse(JSON.stringify(chat));
    copy.unshift({mes:'Unrelated system text',is_system:true});
    const row=copy.find(r=>messageEvents(r).some(e=>e.d?.object?.id===item.id));
    const active=()=>history({...api,chat:copy});
    const key=()=>active().identity(item.id);
    assert.equal(key(),item.anchor);
    const original=structuredClone(row);
    row.avereth_unplayed=true;
    assert.notEqual(key(),item.anchor);
    delete row.avereth_unplayed;
    row.mes='Replacement';
    rec(row).text_hash=hash32(row.mes);
    assert.notEqual(key(),item.anchor);
    Object.assign(row,original);
    assert.equal(key(),item.anchor);
    copy.push({is_user:true,mes:'sale',extra:{avereth:{events:[
        {t:'object.moved',d:{id:item.id,to:{entity:'npc.buyer'}}},
        {t:'transaction.completed',d:{to:'pc',from:'npc.buyer',gold:12}}]}}});
    const past=chapters(active(),[]).flatMap(b=>b.rows).find(x=>x.item===item.anchor);
    assert.equal(past.past,'Sold');
    assert.notEqual(atelierModel({...api,profile:'other'}).campaign,m.campaign);
    assert.ok(!history({...api,historyEnd:3}).rows.some(e=>e.item===item.anchor));
});

test('Atelier · every bundled campaign can open the same reader with its own possessions and known skills',()=>{
    for(const {chat:messages} of Object.values(scenarios)){
        const api=read(messages),m=atelierModel(api);
        assert.equal(m.skills.length,Object.keys(api.state.entities.pc.sheet.skills).length);
        const items=[...m.pack,...m.worn];
        assert.equal(new Set(items.map(x=>x.anchor)).size,items.length);
        for(const x of m.pack.filter(x=>x.on))assert.ok(m.project({[x.slot]:x.anchor}).command);
    }
});
