import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const engine = process.argv[2];
const load = name => import(pathToFileURL(path.resolve(engine, name)));
const { playTurn, EXTRACT } = await load('tests/helpers/movement_chain.js');
const { foldChat } = await load('src/host.js');
const data = file => JSON.parse(gunzipSync(readFileSync(path.resolve(engine, 'tests/replay/modern', file+'.json.gz'))));
const pool = data('messages'), run = data('openrouter-20261127-cypress-250');
const chat = run.messages.map(i=>pool[i]), prefix = chat.slice(0,61);
const player = structuredClone(chat[61]);
player.is_system = false;
const archived = JSON.parse(run.cases[62][0].content), habitat = archived.scene;
const animal = archived.deltas.find(d=>d.type==='creature.new');
const charge = 'A snapping turtle lunges at Alaric and snaps at his leg.';
const hostile = {seq:3,type:'hostile',by:['marshsnapper'],evidence:charge};
const choices = [{
    name:'original', prose:chat[62].mes, report:archived,
},{
    name:'arrival_and_attack', prose:chat[62].mes+' '+charge, report:{scene:habitat,expected:archived.expected,deltas:[archived.deltas[0],{...animal,ref:'marshsnapper',seq:2,count:1,band:'ENGAGED',threat:true},hostile]},
},{
    name:'no_arrival', prose:'Alaric and Ossen are still on the road. Three snapping turtles burst from the verge and charge them.',
    report:{scene:null,expected:{1:{arrived:false}},deltas:[{...animal,seq:1},{seq:2,type:'hostile',by:[animal.ref],evidence:'Three snapping turtles burst from the verge and charge them'}]},
}];
const result = [];
for (const {name,prose,report} of choices) {
    const turn = await playTurn(prefix,player,prose,{plan:run.cases[61],extract:[EXTRACT(report)]});
    const {state,errors} = foldChat(turn.chat);
    assert.deepEqual(errors,[]);
    const check = foldChat(JSON.parse(JSON.stringify(turn.chat)));
    assert.deepEqual(check.state,state);
    const present = state.scene.present.filter(id=>state.entities[id]?.population_at === habitat);
    const envelope = turn.prep.context.text.split('\n').filter(line => line.includes('Nobody new in this reply') || line.includes('Someone new in this reply'));
    result.push({name,at:state.scene.at,habitat,present,bookedAttack:!!state.encounter || !!state.pending_combat?.length,envelope,
        rejection:turn.chat[turn.x].extra.avereth.rejected?.map(d=>({type:d.type,rule:d.rule})),calls:turn.asked});
    if (name==='original') { assert.equal(state.scene.at,habitat); assert.equal(present.length,3); }
    else if (name==='arrival_and_attack') { assert.equal(state.scene.at,habitat); assert.equal(present.length,1); assert.ok(state.encounter || state.pending_combat.length,JSON.stringify(turn.chat[turn.x].extra.avereth.rejected)); }
    else { assert.notEqual(state.scene.at,habitat); assert.equal(present.length,0); assert.ok(!state.encounter && !state.pending_combat.length); }
}
console.log(JSON.stringify(result,null,2));
