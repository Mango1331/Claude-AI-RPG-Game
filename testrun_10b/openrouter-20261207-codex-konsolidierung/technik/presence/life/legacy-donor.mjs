import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const [old,current] = process.argv.slice(2);
const load = (engine,name) => import(pathToFileURL(path.resolve(engine,name)));
const prefix = JSON.parse(gunzipSync(readFileSync(path.join(old,'tests/v4/fixtures/user26_286_originals.json.gz')))).chat.slice(0,23);
const engines = [];
for (const dir of [old,current]) {
    const {applyWorldLegacy} = await load(dir,'tests/v4/finance_legacy.js');
    const {loadContent} = await load(dir,'tests/helpers.js');
    const content = await loadContent();
    const {foldChat} = await load(dir,'src/host.js');
    const {statusOf} = await load(dir,'src/knowledge.js');
    engines.push({applyWorldLegacy, content, foldChat, statusOf});
}
const donor = 'npc.legacy_donor', event = prefix.at(-1).extra.avereth.events;
const first = engines[0].foldChat(prefix).state;
const at = first.scene.at;
event.push({t:'entity.created',d:{entity:{id:donor,kind:'npc',name:'Fen',descriptors:['porter'],traits:'porter',status:'alive',at,location:first.scene.location,created:{turn:first.turn,minute:first.clock.minute},card:{},template:'commoner'}}},
    {t:'scene.entered',d:{id:donor,band:'SHORT'}});
const stateAt = (engine,chat) => {
    const {state,errors} = engine.foldChat(JSON.parse(JSON.stringify(chat)));
    assert.deepEqual(errors,[]);
    state.last = {...state.last,input:'x',outcome:{kind:'v4',actions:[],extra:[],resolutions:[],expected_keys:{},conditionals:[],booked:{grants:[],turnIns:[],accepted:[],sellers:[]},search_checks:[],auth:{go:null,gos:[],roam:false,take:[],gather:false,rest:false,timeCap:120}}};
    return state;
};
const fact = {seq:1,type:'fact',s:donor,p:'status',o:'dead'};
const words='Fen handed Alaric five copper for helping with the cart.';
const gift = {seq:2,type:'coin.gift',from:donor,cp:5,why:'thanks for the help',said:words};
const apply = (engine,chat,deltas) => {
    const state=stateAt(engine,chat);
    const r=engine.applyWorldLegacy(state,engine.content,{expected:{},deltas},{msg:chat.length,prose:words});
    return {startStatus:engine.statusOf(state,donor),endStatus:engine.statusOf(r.state,donor),
        cp:r.state.entities.pc.sheet.coin_cp - state.entities.pc.sheet.coin_cp,events:r.events,rules:r.rejected.map(x=>x.rule)};
};
const prior = apply(engines[0],prefix,[fact]).events.filter(e=>e.t==='entity.status'||e.t==='fact.asserted');
assert.ok(prior.some(e=>e.t==='entity.status'&&e.d.id===donor&&e.d.status==='dead'));
assert.ok(prior.some(e=>e.t==='fact.asserted'&&e.d.fact.s===donor&&e.d.fact.o==='dead'));
const family = {living:[],historical_pair:prior,historical_fact:prior.filter(e=>e.t==='fact.asserted'),
    historical_status:prior.filter(e=>e.t==='entity.status')};
const observations = {};
for (const [label,records] of Object.entries(family)){
    const chat=structuredClone(prefix);
    chat.at(-1).extra.avereth.events.push(...records);
    const pair = engines.map(e=>apply(e,chat,[gift]));
    if (label==='living') assert.deepEqual(pair.map(r=>r.cp),[5,5],JSON.stringify(pair.map(r=>[r.startStatus,r.rules])));
    else assert.deepEqual(pair.map(r=>[r.startStatus,r.endStatus,r.cp]),[['dead','dead',0],['dead','dead',0]]);
    observations[label]=pair.map(({events,...rest})=>rest);
}
observations.fresh_conflict=engines.map(e=>{const {events,...rest}=apply(e,prefix,[fact,gift]);return rest;});
console.log(JSON.stringify({archivePrefix:'User26 M22',syntheticSubsequentActions:true,storedA1Events:prior,observations},null,2));
