import fs from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
const [dir,out]=process.argv.slice(2);
fs.mkdirSync(out,{recursive:true});
const load=p=>import(resolve(p+'.js'));
const {foldChat,showPlayerCommand}=await load('src/host');
const {prepareGenerationAsync}=await load('src/v4/runtime');
const {turnChanges}=await load('src/ui/model/turn_changes');
const {goalState}=await load('src/v4/objectives');
const {validateActionSelection}=await load('src/action_input');
const {validateState}=await load('src/validate');
const {nativeAction}=await load('src/v4/native_actions');
const {playerTurnV4}=await load('src/v4/turn');
const {loadProductContent}=await load('tests/helpers');
const c=await loadProductContent();
const {buildContext}=await load('src/context');
const {extractorCatalog}=await load('src/v4/catalog');
const {cargoStatus,fieldContinuity}=await load('src/v4/battlefield');
const {combatResult}=await load('src/ui/stage/combat-timeline');
const {portrait}=await load('src/ui/stage/portraits');
const {stage}=await load('tests/helpers/stage_browser');
const {awarenessOf}=await load('src/ui/model/visibility');
const read=k=>JSON.parse(gunzipSync(fs.readFileSync(resolve(dir,'logs',k+'.json.gz'))));
const chat=k=>fs.existsSync(resolve(dir,'logs',k+'-original.json.gz'))?read(k+'-original'):read(k).chat;
const fold=messages=>foldChat(messages).state;
const sample=k=>{
    const log=chat(k), input=log.at(-2), history=log.slice(0,-2);
    return {chat:history,state:fold(log.slice(0,-1)),receipt:{before:fold(history),events:input.extra.avereth.events,text:input.mes},content:c};
};
const id='npc.courier_c285a9b9', D=sample('D14'), q='quest.medicine_at_bell_vale';
// Additional display-only control: substitute other visible subjects in the
// historical escape receipt. No events are written back and no fight is run.
const comparisons={};
for(const [k,who] of [['E19','npc.shop_a76288db_smith'],['D13','npc.maren']]){
    const log=chat(k), s=fold(log);
    const actor=s.entities[who];
    assert.ok(s.scene.present.includes(who));
    const a=sample('D07');
    // Keep the other person's actual scene and public role facts. Only the
    // combat snapshot and its receipt come from the breakout example.
    const rekey=x=>JSON.parse(JSON.stringify(x).replaceAll(id,who));
    const prior={...s,encounter:rekey(a.receipt.before.encounter)};
    const after={...s,scene:{...s.scene,present:s.scene.present.filter(i=>i!==who)},encounter:rekey(a.state.encounter)};
    const b={state:after,content:c,chat:log,receipt:{before:prior,events:rekey(a.receipt.events)}};
    const frame=combatResult(b).cast.find(x=>x.id===who);
    const look=portrait(s,log,{id:who,kind:'npc',label:actor.name},c);
    assert.ok(frame.resident);
    assert.deepEqual(frame.resident,look.resident);
    assert.ok(!b.state.scene.present.includes(who));
    assert.deepEqual(portrait(fold(log),log,{id:who,kind:'npc',label:actor.name},c).resident,look.resident);
    comparisons[k]={who,source:actor.source?.kind,resident:frame.resident};
}
fs.writeFileSync(resolve(out,'cast.json'),JSON.stringify(comparisons,null,2)+'\n');
console.log(comparisons);
