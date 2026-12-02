import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const [product, physical] = process.argv.slice(2);
const load = name => import(pathToFileURL(path.resolve(product,name)));
const {foldChat,rec} = await load('src/host.js');
const {processReplyAny,runExtraction} = await load('src/v4/runtime.js');
const {reportedContinuation} = await load('src/v4/travel_continuation.js');
const {travelById} = await load('src/v4/travel_options.js');
const {localReach} = await load('src/v4/movement.js');
const {loadProductContent} = await load('tests/helpers.js');
const content=await loadProductContent();
const chat=fs.readFileSync(new URL('../originals/chat.jsonl',import.meta.url),'utf8').trim().split(/\r?\n/).slice(1).map(l=>JSON.parse(l));
const tape=JSON.parse(fs.readFileSync(physical,'utf8'));
const state=i=>{
    const f=foldChat(chat,i+1);
    assert.deepEqual(f.errors,[]);assert.deepEqual(f.failures,[]);return f.state;
};
const control={};
for(const i of [4,16,19,27,28,34,37,42,45,46,50,51,58,59,60,61,62]){
    const s=state(i), p=s.entities.pc;
    control[i]={at:s.scene.at,mode:s.mode,level:p.sheet.level,hp:p.sheet.hp,mp:p.sheet.mp,coin_cp:p.sheet.coin_cp,present:s.scene.present};
}
const replay={};
for(const i of [56,58,60,62]){
    const prefix=structuredClone(chat.slice(0,i+1));
    const reply=prefix[i];delete reply.extra.avereth;delete reply.extra.display_text;
    const prepared=processReplyAny(prefix,i,content);
    assert.ok(prepared.extract);
    let used=0;
    await runExtraction(prefix,i,content,async()=>tape[i][used++]);
    const f=foldChat(prefix);assert.deepEqual(f.errors,[]);assert.deepEqual(f.failures,[]);
    const check=rec(reply);
    const relevant=a=>JSON.parse(JSON.stringify(a.events.filter(e=>e.t!=='extract.applied')));
    assert.deepEqual(relevant(check),relevant(rec(chat[i])));
    assert.deepEqual(check.corrections,rec(chat[i]).corrections);
    assert.deepEqual(check.rejected,rec(chat[i]).rejected);
    assert.equal(f.state.scene.at,control[i]?.at??state(i).scene.at);
    assert.equal(used,1);
    replay[i]={applied:check.extraction.status,at:f.state.scene.at,ordered_events_match:true,corrections_match:true,rejections_match:true};
}
const s=state(61),answer=rec(chat[62]).extraction.raw;
const arrival=answer.deltas.find(d=>d.type==='arrive');
const continuation=reportedContinuation(s,content,answer,chat[62].mes);
assert.equal(continuation,null);
const d=state(45).dungeons['loc.glimmerdeep_grotto'];
const dungeon={cycle:d.cycle,instance:d.run.floors[1].instance,slots:d.run.floors[1].slots.map(({id,species,count,levels,taken})=>({id,species,count,levels,taken})),clear:d.run.floors[1].cleared};
const choice=travelById(state(62),content,arrival.at);
const shop={hud_choice_after_M62:choice,source:s.scene.at,reach:localReach(s,s.scene.at),focus:s.last.outcome.auth.approach.focus,target:arrival.at,label:s.places[arrival.at]?.name,reported_continuation:continuation,correction:rec(chat[62]).corrections};
console.log(JSON.stringify({control,replay,dungeon,shop},null,2));
