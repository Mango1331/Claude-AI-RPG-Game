// Offline original-prefix probes. Extractor alternatives are synthetic and labelled in the output.
// Usage: node tools/replay/user18_267.mjs ENGINE chat.jsonl answers.json [--baseline]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const [root,file,responses,flag]=process.argv.slice(2);
const original=fs.readFileSync(file,'utf8').trim().split('\n').slice(1).map(JSON.parse);
const {answers}=JSON.parse(fs.readFileSync(responses));
const {engineAt}=await import(pathToFileURL(path.resolve(root,'tools/replay/replay.mjs')));
const {content,host,runtime}=await engineAt(path.resolve(root));
const observations={}, baseline=flag==='--baseline';

async function extract(i,adjust) {
    const chat=structuredClone(original.slice(0,i+1));
    const before=host.foldChat(chat.slice(0,i)).state;
    delete chat[i].extra.avereth;
    runtime.processReplyAny(chat,i,content,{});
    const report=JSON.parse(answers[i].at(-1).content);
    adjust?.(report);
    let calls=0;
    await runtime.runExtraction(chat,i,content,async()=>{calls++;return JSON.stringify(report);});
    const after=host.foldChat(chat);
    assert.deepEqual(after.errors,[]);
    assert.deepEqual(host.foldChat(JSON.parse(JSON.stringify(chat))).state,after.state);
    return {before,after:after.state,events:host.rec(chat[i]).events,calls};
}
for(const i of [37,41,79,83,85,87,89,91]) {
    const chat=structuredClone(original.slice(0,i+1));
    delete chat[i].extra.avereth;
    const queue=structuredClone(answers[i]);
    const result=await runtime.prepareGenerationAsync(chat,content,{llm:async()=>queue.shift().content});
    const ctx=result.context;
    const {state}=host.foldChat(chat);
    observations['M'+i]={action:state.last.outcome.actions[0],chars:ctx?.text.length,tokens:ctx?.tokens,overflow:ctx?.diagnostics?.overflow ?? ctx?.overflow,
        roster:ctx?.text.split('\n').find(l=>l.startsWith('HERE NOW')),dropped:ctx?.dropped};
}
const plain=await extract(92);
const arrival={type:'arrive',at:{new:{kind:'site',name:'Mill Gate End',parent:'loc.alderwatch'}},with:[],evidence:'the mill gate end itself was quieter'};
const addArrival=report=>{report.deltas.unshift({...arrival});report.deltas.forEach((d,j)=>d.seq=j+1);};
const moved=await extract(92,addArrival);
observations.movement={original:plain.after.scene.at,synthetic:moved.after.scene.at,events:moved.events.map(e=>e.t),rejected:moved.events.filter(e=>e.t==='delta.rejected').map(e=>e.d.reason),newThread:moved.events.find(e=>e.t==='thread.set')?.d.thread.at};
const spoken=await extract(90,r=>{
    r.deltas=[{seq:1,type:'learn',who:'pc',from:'npc.npcnpcbarman',s:'npc.npcwiry_adventurer',p:'whereabouts',o:'seen leaving the hall',how:'told'},
        {seq:2,type:'time',minutes:3,during:'scene'}];
});
observations.directReport={minutes:spoken.after.clock.minute-spoken.before.clock.minute,awareness:spoken.after.scene.awareness,events:spoken.events.map(e=>e.t)};
const account=await extract(90,r=>{
    r.deltas = r.deltas.filter(d=>d.type==='thread').map(d=>({...d,seq:1,reporter:'npc.npcnpcbarman'}));
});
observations.strap={status:account.after.threads['thread.t34.1']?.status,report:account.after.threads['thread.t34.1']?.report};
const thread=await extract(84);
observations.thread={prior:thread.before.threads['thread.t5.1']?.text,after:thread.after.threads['thread.t5.1']};
console.log(JSON.stringify(observations,null,2));
if (!baseline) {
    assert.match(observations.M37.action,/Dann Weaver 22 cp.*Sera 21 cp.*retains 22 cp.*wallet 52 cp/);
    assert.match(observations.M79.action,/130 cp \(1 Gold 3 Silver\)/);
    assert.match(observations.M83.roster,/lean_fellow/);
    assert.match(observations.M83.roster,/roundfaced_girl/);
    assert.equal(plain.after.scene.at,plain.before.scene.at);
    assert.notEqual(moved.after.scene.at,moved.before.scene.at);
    assert.equal(observations.movement.newThread,moved.after.scene.at);
    assert.equal(spoken.after.scene.awareness['npc.npcnpcbarman'],'aware');
    assert.equal(observations.directReport.minutes,3);
    assert.equal(observations.thread.prior,observations.thread.after.text);
    assert.match(observations.thread.after.report.text,/sheep/i);
    assert.equal(observations.strap.status,'open');
    assert.equal(observations.strap.report.by,'npc.npcnpcbarman');
}

const moduleAt = file => import(pathToFileURL(path.resolve(root,file)));
const {lineTarget}=await moduleAt('src/party_line.js');
const fighter=(side,model)=>({side,model,current:{},fixed:{sapient:model==='character',attack:{range:'ENGAGED'}}});
const enc={combatants:{pc:fighter('player','character'),ally:fighter('ally','character'),foe:fighter('hostile','creature')},
    order:['pc','ally','foe'],line:{x:{pc:-2,ally:1,foe:1}},log:[{actor:'pc',strikes:[{target:'foe',damage:3}]}]};
assert.equal(lineTarget(enc,'foe',{instinctive:true}),baseline?'pc':'ally');
assert.equal(lineTarget(enc,'foe',{instinctive:false}),'pc');
enc.combatants.ally.current.escaped=true;
assert.equal(lineTarget(enc,'foe',{instinctive:true}),'pc');

const {applyWorld}=await moduleAt('src/v4/world.js');
const orchard=host.foldChat(original.slice(0,49)).state;
const at=orchard.scene.at;
assert.equal(orchard.scene.approaching,'loc.old_crown_catacombs');
// Synthetic existing deer population at the original roadside halt.
orchard.places[at].population={species:'red deer',anchor:'deer',levels:[4,7]};
orchard.last.outcome={c:true,auth:{c:true,gos:[]},expected_keys:{}};
for (const across of ['across the orchard',null]) {
    const sight={seq:1,type:'creature.new',ref:'red_deer',species:'red deer',anchor:'deer',
        desc:['a red deer'],count:1,present:true,band:'MEDIUM',across,population:at,life_stage:'adult'};
    const r=applyWorld(orchard,content,{expected:{},deltas:[sight]},{prose:'A red deer grazes across the orchard.'});
    const created=r.events.filter(e=>e.t==='entity.created');
    assert.equal(created.length,baseline && across ? 0 : 1,JSON.stringify(r.rejected));
    if(created.length) assert.ok(Object.values(r.state.entities).some(e=>e.population_at===at && e.profile?.level>=4 && e.profile?.level<=7));
}

if (!baseline) {
    // Synthetic organisational variants on M91. The archived party had already disbanded.
    const state=host.foldChat(original.slice(0,92)).state;
    const follower='npc.sera';
    state.party.members[follower].mode='follow';
    state.scene.present.push(follower);
    state.last.outcome.auth.approach.followers=[follower];
    const report={expected:{1:{standpoint:arrival.evidence}},deltas:[{seq:1,...arrival}]};
    for (const solo of [false,true]) {
        state.last.outcome.auth.approach.solo=solo;
        const r=applyWorld(state,content,report,{msg:92,prose:original[92].mes});
        assert.equal(r.state.scene.at,observations.movement.synthetic);
        assert.equal(r.state.scene.present.includes(follower),!solo,'M91: standard follower versus solo local arrival');
    }
}
