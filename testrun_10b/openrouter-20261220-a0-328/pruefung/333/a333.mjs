// Run from the A0 avereth-engine directory. Pass the extracted original archive as argv[2].
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const load=p=>import(resolve(p+'.js'));
const {prepareGenerationAsync}=await load('src/v4/runtime');
const {foldChat,showPlayerCommand}=await load('src/host');
const {validateState}=await load('src/validate');
const {goalState}=await load('src/v4/objectives');
const {cargoStatus}=await load('src/v4/battlefield');
const {loadProductContent}=await load('tests/helpers');
const c=await loadProductContent();
const read=f=>readFileSync(resolve(process.argv[2],f));
const chat=JSON.parse(gunzipSync(read('logs/D14-original.json.gz')));
const base=chat.slice(0,-2), text=chat.at(-2).mes;
const raw=JSON.parse(read('live/027.reply.json')).body.choices[0].message.content;
const {commands}=JSON.parse(raw);
const [,turn]=commands, q=turn.quest;
const {needs,...alone}=turn;
alone.seq=1;
const fold=log=>{
    const {state,errors}=foldChat(log);
    assert.deepEqual(errors,[]);
    assert.deepEqual(validateState(state,c),[]);
    return state;
};
const start=fold(base);
assert.ok(goalState(start,c,start.quests[q]).ready);
const cases=[
    [text, commands, false],
    [text, [alone], false],
    [text+' Tomorrow I will turn in the contract.', commands, false],
    [text+' Can I turn in the contract?', commands, false],
    [text+' I also claim my reward.', commands, true],
    [text+' I do not claim my reward.', commands, false],
    [text+' I will claim my reward tomorrow.', [alone], false],
    [text+' Could I claim my reward?', [alone], false],
    [text+' I turn in the contract now.', commands, true],
    ['I turn in Medicine at Bell Vale.', [{...alone,quote:'I turn in Medicine at Bell Vale'}], true],
];
let ok=true;
const results=[];
for(const [mes,plan,pay] of cases){
    const log=[...structuredClone(base),{mes,is_user:true,extra:{}}];
    let reads=0;
    const run=await prepareGenerationAsync(log,c,{type:'normal',settings:{runtime:'v4',planner:true,historyTurns:4},
        llm:async()=>{assert.equal(++reads,1);return plan===commands?raw:JSON.stringify({commands:plan});}});
    assert.equal(run.action,'context');
    assert.equal(reads,1);
    const s=fold(log), pc=s.entities.pc.sheet, quest=s.quests[q],lot=cargoStatus(s);
    const pass=pc.gold===(pay?195:60) && quest.status===(pay?'completed':'active') &&
        (pay?quest.receipt?.chosenPath==='rescue' && quest.receipt.xpRefs.xp===1050:!quest.receipt && pc.xp===start.entities.pc.sheet.xp && goalState(s,c,quest).ready) &&
        lot.phase===(plan.length===2?'received':'carried') && lot.stock===1;
    results.push({mes,plan:plan.map(x=>x.type),action:run.action,reads,gold:pc.gold,status:quest.status,xpAward:quest.receipt?.xpRefs.xp||0,cargo:lot.phase,stock:lot.stock,pass});
    ok&&=pass;
}
const labels=[];
for(const [command,label] of [['#party help npc.someone','Ask for help'],['#party help npc.someone -> loc.home','Offer to cover an escape']]){
    const msg={is_user:true,mes:command,extra:{}};
    showPlayerCommand(msg,c);
    const pass=msg.extra.display_text===label && msg.mes===command;
    labels.push({command,display:msg.extra.display_text,pass});
    ok&&=pass;
}
console.log(JSON.stringify({ok,externalCalls:0,results,labels},null,2));
if(!ok)process.exitCode=1;
