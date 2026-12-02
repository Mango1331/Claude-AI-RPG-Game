import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict'; import {pathToFileURL} from 'node:url';
const engine=path.resolve(process.argv[2]); const file=process.argv[3]; const load=f=>import(pathToFileURL(path.join(engine,f)).href);
const {foldChat,rec}=await load('src/host.js'); const {loadProductContent}=await load('tests/helpers.js');const content=await loadProductContent();
const {contractReady,readyText,parseBoard}=await load('src/v4/guild.js');const {questsModel}=await load('src/ui/model/panes.js'); const {goalState}=await load('src/v4/objectives.js'); const {boardFor}=await load('src/v4/runtime.js');const {atmosphereSituation}=await load('src/ui/model/atmosphere.js');const {musicCategory,ambientCategory}=await load('src/ui/model/audio_select.js');
const chat=fs.readFileSync(file,'utf8').trim().split(/\r?\n/).map(x=>JSON.parse(x)).slice(1);const state=i=>{const f=foldChat(chat,i+1);assert.deepEqual(f.errors,[]);assert.deepEqual(f.failures,[]);return f.state;};const qid='quest.check_the_verge_boundary_stone';
const result={quest:[],audio:[],board:[]};
for(const i of [14,16,18,20,22,24,26,28]){const s=state(i);const q=s.quests[qid];result.quest.push({message:i,at:s.scene.at,anchor:Object.values(q.anchors||{}).map(x=>s.anchors[x]),latched:q.latched||{},storyReady:q.ready??false,formal:contractReady(s,content,q,{c:true}),readyText:readyText(s,content,q,{c:true}),ui:questsModel(s,content).find(x=>x.id===qid),recordReadyEvents:(rec(chat[i])?.events||[]).filter(x=>x.t==='quest.ready')});}
for(const i of [4,5,6]){const s=state(i);const sit=atmosphereSituation(s,content,{chat:chat.slice(0,i+1)});result.audio.push({message:i,at:s.scene.at,situation:sit,music:musicCategory(sit),ambient:ambientCategory(sit)});}
for(const i of [4,6,10]){const s=state(i);result.board.push({afterMessage:i,goOnly:boardFor(s,content,[{seq:1,type:'go',to:'loc.ashbridge.guild_hall'}],{c:true}),read:boardFor(s,content,[{seq:1,type:'board.read'}],{c:true})});}
assert.equal(result.quest.find(x=>x.message===16).storyReady,true);assert.equal(result.quest.find(x=>x.message===16).formal.ok,false);assert.equal(result.quest.find(x=>x.message===22).formal.ok,true);
assert.ok(result.quest.find(x=>x.message===16).recordReadyEvents.length>0);
console.log(JSON.stringify(result,null,2));
