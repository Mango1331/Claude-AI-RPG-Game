// One recorded return to a known dungeon section. Only the optional counterfactual changes the extractor report.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const [dir,engine,mode='original']=process.argv.slice(2);
const load=p=>import(pathToFileURL(path.resolve(engine,p)));
import assert from 'node:assert/strict';
const {foldChat}=await load('src/host.js');
const {prepareGenerationAsync,processReplyAny,runExtraction}=await load('src/v4/runtime.js');
const {loadProductContent}=await load('tests/helpers.js');
const {bare,playTurn,PLAN,EXTRACT}=await load('tests/helpers/movement_chain.js');
const {availableActions,validateActionSelection,actionPrefix}=await load('src/action_input.js');
const {assertOwnership}=await load('src/v4/world.js');assertOwnership(true);
const content=await loadProductContent();
const read=n=>fs.readFileSync(path.join(dir,n),'utf8').trim().split('\n').map(JSON.parse);
const original=read('chat.jsonl').filter(m=>!m.chat_metadata),calls=read('chat-completions.jsonl');
const users=original.map((m,i)=>m.is_user?i:null).filter(n=>n!=null),u=users[59],n=u+1;
const x=calls.find(c=>c.turn===60&&c.role==='extract').response.choices[0].message.content;
const p=calls.find(c=>c.turn===60&&c.role==='plan').response.choices[0].message.content;
const c=structuredClone(original.slice(0,u));c.push(bare(original[u]));await prepareGenerationAsync(c,content,{llm:async()=>({content:p,finish_reason:'stop'})});
const before=foldChat(c).state, pool=Object.values(before.entities).filter(a=>a.id.includes('glimmerdeep_grotto_c1_l1_e1_'));
const alive=pool.filter(e=>e.status==='alive'),quote='And three more of them worked the bank downstream of the fall';
if(!original[n].mes.includes(quote)||alive.length!==3)throw Error('wrong original');
c.push(bare(original[n]));processReplyAny(c,n,content,{});
const raw=JSON.parse(x);
if(mode==='reported-survivors')raw.deltas.push(...alive.map((e,i)=>({seq:3+i,type:'enter',who:e.id,evidence:quote})));
if(mode==='positioned-survivors')raw.deltas.push(...alive.flatMap((e,i)=>[
    {seq:3+2*i,type:'enter',who:e.id,evidence:quote},
    {seq:4+2*i,type:'position',who:e.id,band:'MEDIUM',cover:null,cluster:null,scope:null,evidence:quote}
]));
if(mode==='reported-group')raw.deltas.push({seq:3,type:'creature.new',ref:'glimmerdeep_grotto_c1_l1_e1',species:'crystal beetle',anchor:'arthropod',count:3,present:true,band:'MEDIUM',population:'independent',life_stage:'adult',across:quote,desc:['shells catching the light in oily green-black'],threat:null});
await runExtraction(c,n,content,async()=>({content:mode==='original'?x:JSON.stringify(raw),finish_reason:'stop'}));
const s=foldChat(c).state;
const follow=calls.find(c=>c.role==='plan'&&c.turn===61);
const input=bare(original[users[60]]);input.is_system=false;c.push(input);
const outcome=await prepareGenerationAsync(c,content,{llm:async()=>({content:follow.response.choices[0].message.content,finish_reason:'stop'})});
const directed=JSON.parse(follow.response.choices[0].message.content);
directed.commands[0].target=alive[0].id;
const next=c.slice(0,-1);next.push({...bare(original[users[60]]),is_system:false});
const chosen=await prepareGenerationAsync(next,content,{llm:async()=>({content:JSON.stringify(directed),finish_reason:'stop'})});
const events=c[n].extra.avereth.events;
assert.deepEqual(foldChat(JSON.parse(JSON.stringify(c.slice(0,n+1)))).state,s);
assert.deepEqual(foldChat(c.slice(0,n)).state,before);
const menu=availableActions(s,content);
const selected=menu.actions.filter(a=>a.kind==='attack').flatMap(a=>[false,true].map(approach=>({skill:a.skill,approach,result:validateActionSelection({id:'selected-target',kind:'attack',skill:a.skill,target:alive[0].id,approach},s,content)})));
const explicitEvents=next.at(-1)?.extra?.avereth?.events||[];
// Counterfactual, independently declared approach and fixed target. The original turn remains unchanged.
let approachControl=null;
if(menu.targets.some(t=>t.id===alive[0].id)) {
    const words='I move closer to Crystal Beetle B';
    const move=await playTurn(c.slice(0,n+1),words,'Alaric moves closer to the beetle.',{
        plan:[PLAN([{seq:1,type:'move',dir:'closer',target:alive[0].id,quote:words}])],
        extract:[EXTRACT({scene:null,expected:{},deltas:[]})]
    });
    const shorter=foldChat(move.chat).state;
    const skill=menu.actions.find(a=>a.kind==='attack'&&a.skill?.endsWith('.basic_attack')).skill;
    const attack={id:'specific-beetle',kind:'attack',skill,target:alive[0].id,approach:true};
    const can=validateActionSelection(attack,shorter,content);
    const selectedChat=structuredClone(move.chat);
    const text='I close the remaining distance and strike Crystal Beetle B.';
    selectedChat.push({is_user:true,mes:text,extra:{avereth_action_input:{v:1,id:'attack-known-beetle',revision:1,base_revision:actionPrefix(move.chat),encounter:null,mode:'hud_roleplay',selection:attack,text,label:'Close and attack Crystal Beetle B'}}});
    const fired=await prepareGenerationAsync(selectedChat,content,{llm:async q=>{throw Error('unexpected '+q.purpose)}});
    const after=foldChat(selectedChat).state;
    approachControl={synthetic:true,firstStepBand:shorter.scene.positions[alive[0].id]?.band,otherBands:alive.slice(1).map(a=>shorter.scene.positions[a.id]?.band),legal:can.ok,reason:can.reason||null,route:fired.action,notice:fired.notice,events:(selectedChat.at(-1)?.extra?.avereth?.events||[]).map(e=>e.t),target:alive[0].id,activeEncounter:after.encounter?.id||null,combatants:Object.keys(after.encounter?.combatants||{})};
}

console.log(JSON.stringify({mode,selection:selected,approachControl,source:original[u].mes,following:input.mes,arrival:s.scene.at,quote,alive:alive.map(e=>e.id),hp:Object.fromEntries(pool.map(e=>[e.id,s.entities[e.id].profile.hp])), targets:availableActions(s,content).targets.map(e=>({id:e.id,band:e.band})), canonicalWitness:alive.map(e=>({id:e.id,left:e.left,at:e.at,sight_at:e.sight_at,slot:e.slot})),rng:s.rng, fold_agrees:true,followingRoute:outcome.action,explicitTarget:{route:chosen.action,panels:chosen.panels,eventTypes:explicitEvents.map(e=>e.t),outcome:explicitEvents.find(e=>e.t==='outcome.recorded')?.d.outcome?.actions,encounter:foldChat(next).state.encounter?.id||null,targets:Object.keys(foldChat(next).state.encounter?.combatants||{})},followingPanels:outcome.panels||null,sameHP:pool.every(a=>a.profile?.hp===s.entities[a.id]?.profile?.hp),events:events.filter(e=>['scene.entered','entity.created','xp.changed','object.created','delta.rejected'].includes(e.t)),synthetic:mode!=='original'},null,2));
