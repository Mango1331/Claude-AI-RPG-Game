// One recorded return to a known dungeon section. Only the optional counterfactual changes the extractor report.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const [dir,engine,mode='original']=process.argv.slice(2);
const load=p=>import(pathToFileURL(path.resolve(engine,p)));
const {foldChat}=await load('src/host.js');
const {prepareGenerationAsync,processReplyAny,runExtraction}=await load('src/v4/runtime.js');
const {loadProductContent}=await load('tests/helpers.js');
const {bare}=await load('tests/helpers/movement_chain.js');
const {availableActions}=await load('src/action_input.js');
const {assertOwnership}=await load('src/v4/world.js');assertOwnership(false);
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
console.log(JSON.stringify({mode,source:original[u].mes,following:input.mes,arrival:s.scene.at,quote,alive:alive.map(e=>e.id),targets:availableActions(s,content).targets.map(e=>e.id),followingRoute:outcome.action,explicitTarget:{route:chosen.action,panels:chosen.panels,resolutions:next.at(-1)?.extra?.avereth?.events?.filter(e=>e.t==='cmd.resolved')},followingPanels:outcome.panels||null,sameHP:pool.every(a=>a.profile?.hp===s.entities[a.id]?.profile?.hp),events:events.filter(e=>['scene.entered','entity.created','xp.changed','object.created','delta.rejected'].includes(e.t)),synthetic:mode!=='original'},null,2));
