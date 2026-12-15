import {root,data} from '../quelle/daten.mjs';
import {readArchive,stamp} from './chronik.mjs';
import {longStory} from './saga.mjs';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';

export {root,data};
const {foldChat,messageEvents}=await import(root+'/src/host.js');
const {reconcileRevisions,previousRevision}=await import(root+'/src/v4/revisions.js');
const {inventoryModel}=await import(root+'/src/ui/model/panes.js');
const {loadProductContent}=await import(root+'/tests/helpers.js');
const c=await loadProductContent();
const tools={foldChat,messageEvents,inventoryModel,c};
const u=fs.readFileSync(process.argv[3],'utf8').trim().split('\n').slice(1).map(l=>JSON.parse(l));
const m=JSON.parse(gunzipSync(fs.readFileSync(root+'/tests/ui/fixtures/scenarios.json.gz'))).scenarios.s10_charakter.chat;
const inputs=[u.slice(0,5),u.slice(0,61),m.slice(0,83),m.slice(0,89),m.slice(0,89)];
const archive=chat=>{const a=structuredClone(chat);reconcileRevisions(a);return a};
const routes=v=>v.book.flatMap(ch=>ch.rows);
for(const [i,v] of data.states.entries()){
    v.campaign=['u33','u33','mastery','mastery','labor','warrior','rogue'][i];
    v.pack.forEach((obj,i)=>obj.anchor=stamp([obj.name,i]));
    v.worn.forEach(obj=>obj.anchor=stamp([obj.name,obj.slot]));
    if(inputs[i])readArchive(v,archive(inputs[i]),tools);
    else {
        v.turn=0;
        v.book=[{title:'Der erste Schritt',scene:'road',lead:'Die Reise beginnt auf Machtrang '+v.pc.power+'.',
            rows:[{id:stamp(v.pc.cls),turn:0,title:v.pc.cls,cat:'class',main:true,desc:'Gewählte Künste · '+v.skills.filter(s=>!s.basic).map(s=>s.name).join(' und ')}]}];
    }
}
const mira=longStory(data.states[4]);
mira.other=longStory(data.states[4],true).book.at(-1).rows.at(-1);
data.states.push(mira);
for(const v of data.states){
    const rows=routes(v);
    assert.ok(rows.every((e,i)=>e.turn<=v.turn&&e.turn>=(rows[i-1]?.turn||0)));
    assert.equal(new Set(rows.map(e=>e.id)).size,rows.length);
    assert.equal(new Set(v.pack.map(p=>p.anchor)).size,v.pack.length);
    for(const e of rows) {
        if(e.item)assert.ok(v.pack.some(p=>p.anchor===e.item));
        if(e.skill)assert.ok(v.skills.some(p=>p.id===e.skill));
    }
    console.log(v.id,v.turn,v.book.length,rows.length,rows.filter(e=>e.memory).length);
}
assert.equal(routes(mira).length,40);
assert.equal(routes(mira).filter(e=>e.item).length,3);
assert.ok(!mira.pack.some(x=>x.name.includes('Weidenstab')));
assert.ok(routes(data.states[1]).some(e=>e.title==='Palisade Chief fällt'));
assert.ok(!routes(data.states[0]).some(e=>e.turn>data.states[0].turn));
assert.ok(!routes(data.states[2]).some(e=>e.from));
assert.equal(routes(data.states[3]).filter(e=>e.from).length,1);
assert.equal(routes(data.states[3]).filter(e=>e.cat==='class').length,2);

// Exercise real parent links and the engine's active-record filter, never the personal installation.
for(const kind of ['edit','swipe','regenerate']){
    const chat=archive(inputs[3]),i=82,msg=chat[i],old=previousRevision(msg);
    if(kind==='swipe')msg.swipe_id=(msg.swipe_id??0)+1;
    else if(kind==='edit')msg.mes+=' (bearbeitet)';
    else chat[i]={is_user:false,mes:'Neue Antwort',extra:{}};
    reconcileRevisions(chat,i,old);
    assert.ok(chat[83].avereth_inactive&&chat[85].avereth_inactive);
    const v=structuredClone(data.states[2]);
    // Test only the history projection, not the equipment of another branch.
    v.pack=[];
    readArchive(v,chat,tools);
    assert.ok(!routes(v).some(e=>e.from||e.n>83));
    assert.ok(routes(v).some(e=>e.n===46));
    console.log(kind,'M46 erhalten, M84/M86 verworfen');
}

const {checkFittings}=await import('./montur-pruefen.mjs');
const {deriveCharacter}=await import(root+'/src/derived.js');
const {effectiveStats}=await import(root+'/src/passives.js');
checkFittings(data.states,sheet=>({values:deriveCharacter(sheet,c),effective:effectiveStats(sheet,c)}));
