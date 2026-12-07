import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const [run,enginePath,...args]=process.argv.slice(2);
const mod=s=>import(pathToFileURL(path.resolve(enginePath,s)));
const {foldChat}=await mod('src/host.js');
const {continuedHunt}=await mod('src/v4/hunt_contact.js');
const {sameSpecies}=await mod('src/v4/domain.js');
const {sceneRelation,placeSide}=await mod('src/v4/movement.js');
const {searchSought}=await mod('src/v4/pulse.js');
const {defeatTally}=await mod('src/v4/guild.js');
const {truth}=await mod('src/knowledge.js');
const {loadProductContent}=await mod('tests/helpers.js');
const content=await loadProductContent();
const rows=p=>fs.readFileSync(path.join(run,p),'utf8').trim().split('\n').map(JSON.parse);
const chat=rows('chat.jsonl').filter(m=>!m.chat_metadata),dom=rows('domain.jsonl'),us=chat.map((m,i)=>m.is_user?i:null).filter(i=>i!==null);
for(const n of args.map(Number)){
 const u=us[n-1],s=foldChat(chat,u).state, player=chat[u].mes;
 const recordedTurn=dom[n-1].stateTurn;
 s.turn=recordedTurn;
 const plan=JSON.parse(dom[n-1].planner||'{}').commands||[];
 for(const q of Object.values(s.quests).filter(q=>q.hunt&&q.status==='active')){
  const at=q.hunt.at,pop=s.places[at]?.population;if(!pop)continue;
  const normal={seq:1,type:'activity',kind:'search',what:pop.species};
  const get=(commands,text,cmd)=>cmd?continuedHunt(s,content,cmd,{pulse:true,env:{commands,text}},cmd.what||cmd.quote):null;
  const original=plan.find(c=>c.type==='activity'&&c.kind==='search');
  console.log(JSON.stringify({n,player,turn:recordedTurn,at:s.scene.at,population:at,species:pop.species,plan:plan.map(c=>[c.type,c.kind||null,c.what]),sourceSearch:original??null,terrain:placeSide(s,content,s.scene.at),related:sceneRelation(s,content,at),objectiveMatches:q.objectives?.map(x=>sameSpecies(x.what,pop.species)),simpleMatches:searchSought(s,content,pop.species,s.scene.at),tally:defeatTally(s,content,q),hunt:q.hunt,conditions:{encounter:!!s.encounter,approaching:!!s.scene.approaching,threats:s.scene.threats,pending:s.pending_combat},members:Object.values(s.entities).filter(e=>e.population_at===at).map(e=>[e.id,e.status,s.scene.present.includes(e.id),e.at,truth(s,e.id,'status')[0]?.since?.turn??null]),originalWithPulse: get(plan,player,original),originalTextAndCanonicalSingleStep:get([normal],player,normal),simpleTextAndOriginalSteps:get(plan,'I search for more',original),simpleTextAndCanonicalStep:get([normal],'I search for more',normal),readAs:'isolated eligibility on source prefix at start of search turn, with PULSE permitted; alternatives are unplayed and never emit game events'}));
 }
}
