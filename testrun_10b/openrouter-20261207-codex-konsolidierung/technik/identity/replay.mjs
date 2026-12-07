import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const [repo,engine,output,sourceTrees='/workspace/avereth-ab-20261207-codex']=process.argv.slice(2);
const mod=rel=>import(pathToFileURL(path.resolve(engine,rel)));
const {playTurn,archivedAnswers}=await mod('tests/helpers/movement_chain.js');
const {foldChat,rec}=await mod('src/host.js');
const {groundAccess}=await mod('src/v4/features.js');
const {contractReady}=await mod('src/v4/guild.js');
const {content,EXTRACT}=await mod('tests/helpers/movement_chain.js');
const head=execFileSync('git',['-C',repo,'rev-parse','8d885047'],{encoding:'utf8'}).trim();
const data={source:head,engine:execFileSync('git',['-C',engine,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),modified:!!execFileSync('git',['-C',engine,'diff','--name-only'],{encoding:'utf8'}).trim(),runs:[]};
for(const [run,turns] of [['gegenprobe/B1-19018',[74,75,76]],['ausgang/A0-19018-r1',[48]],['ausgang/A0-19015',[13,21]],['ausgang/B0-19018',[16]],['ausgang/B0-19015-r1',[13,79]]]){
 const archive='testrun_10b/openrouter-20261207-codex-ab-architektur/'+run+'/chat.jsonl.xz';
 const xz=execFileSync('git',['-C',repo,'show',head+':'+archive],{maxBuffer:80e6});
 const raw=execFileSync('xz',['-dc'],{input:xz,maxBuffer:160e6,encoding:'utf8'});
 const messages=raw.trim().split('\n').map(l=>JSON.parse(l)).filter(m=>'mes' in m);
 const sourceEngine=path.join(sourceTrees,run.split('/')[1].split('-')[0],'avereth-engine');
 const {foldChat:sourceFold}=await import(pathToFileURL(path.resolve(sourceEngine,'src/host.js')));
 const physical=s=>JSON.stringify([s.scene.at,s.scene.present,s.entities,s.objects,s.anchors,s.quests,s.features,s.places,s.clock,s.encounter]);
 const indexes=messages.map((m,i)=>m.is_user?i:null).filter(n=>n!==null);let chain,last;
 for(const n of turns){
  const u=indexes[n-1],m=messages[u],r=messages[u+1],prefix=n===last+1?chain:messages.slice(0,u);
  const sourceState=n===last+1?null:sourceFold(structuredClone(prefix)).state;
  const incompatible=new Set(foldChat(prefix).errors.flatMap(e=>String(e).match(/unknown event type: (search\.outcome|scene\.unplaced_objects)$/)?.[1]||[]));const removed={};
  if(incompatible.size)for(const row of prefix){const rec=row.extra?.avereth;if(rec?.events){rec.events=rec.events.filter(e=>{if(!incompatible.has(e.t))return true;removed[e.t]=(removed[e.t]||0)+1;return false;});}}
  if(foldChat(prefix).errors.length)throw Error(JSON.stringify(foldChat(prefix).errors));
  const extraction=archivedAnswers(r);let stripped=0;
  if(run.includes('/B'))for(const packet of extraction){const parsed=JSON.parse(packet.content);for(const d of parsed.deltas||[])if('stop' in d){delete d.stop;stripped++;}packet.content=JSON.stringify(parsed);}
  const t=await playTurn(prefix,{...m,is_system:false},r,{extract:extraction});chain=t.chat;last=n;
  const s=foldChat(chain),pre=foldChat(prefix);if(s.errors.length)throw Error(JSON.stringify(s.errors));
  const q=Object.values(s.state.quests).find(q=>q.status==='active'&&q.objectives?.some(o=>o.block==='RECOVER'));
  const anchor=q&&s.state.anchors[q.anchors[q.objectives.find(o=>o.block==='RECOVER').anchor]];
  const events=[...rec(chain[t.u]).events,...rec(chain[t.x]).events]; const objects=events.filter(e=>e.t==='object.created').map(e=>e.d.object);
  const compact=o=>({id:o.id,name:o.name,holder:o.holder,source:o.source?.how,container:o.in||o.in_name||null,accessible:groundAccess(s.state,o).ok});
  data.runs.push({archive,originalPrefixMatchesPhysicalState:sourceState?physical(sourceState)===physical(pre.state):null,removedForeignEvents:removed,removedBStopFields:stripped,entry:n,u,t:t.x,input:m.mes,place:s.state.scene.at,canonical:anchor?.bound?.self?.ref||null,new_objects:objects.map(compact),canonical_state:anchor?.bound?.self&&compact(s.state.objects[anchor.bound.self.ref]),moved:events.filter(e=>e.t==='object.moved').map(e=>e.d),rejected:rec(chain[t.x]).rejected?.map(({type,rule})=>[type,rule]),actions:rec(chain[t.u]).events.find(e=>e.t==='outcome.recorded')?.d.outcome?.resolutions?.map(({type,status,reason})=>[type,status,reason||null]),sameReload:JSON.stringify(foldChat(JSON.parse(JSON.stringify(chain))).state)===JSON.stringify(s.state),sameBefore:JSON.stringify(foldChat(chain.slice(0,t.u)).state)===JSON.stringify(pre.state)});
  if(run==='gegenprobe/B1-19018' && n===74) {
   const variants=extraction.map(a=>{const report=JSON.parse(a.content);report.deltas=report.deltas.filter(d=>d.type!=='feature');for(const d of report.deltas)if(d.type==='object.new')d.in=null;return {...a,content:JSON.stringify(report)};});
   const trial=await playTurn(prefix,{...m,is_system:false},r,{extract:variants});const state=foldChat(trial.chat).state;
   data.runs.at(-1).counterfactualMissingObstacle={changes:'X omits the physical source and both features; P and N unchanged',at:state.scene.at,items:Object.values(state.objects).filter(o=>o.name==="Maren Ostlin's satchel").map(compact),bound:state.anchors[q.anchors.a2].bound.self?.ref||null};
  }
  if(run==='gegenprobe/B1-19018' && (n===74 || n===75) && anchor?.bound?.self){
   const id=anchor.bound.self.ref;
   const choice='I take the satchel.';
   const plan=[{purpose:'plan',content:JSON.stringify({commands:[{seq:1,type:'take',object:id,qty:1,quote:choice}]})}];
   const rep=await playTurn(chain,choice,'It comes free into his hands.',{plan,extract:[EXTRACT({expected:{1:{taken:true}},deltas:[{seq:1,type:'object.move',object:id,to:'pc',qty:null}]})]});
   const after=foldChat(rep.chat).state;data.runs.at(-1).counterfactualPrematureTake={beforeSearch:n===74,holder:after.objects[id].holder,open:groundAccess(after,after.objects[id]).ok,ready:contractReady(after,content,after.quests[q.id]).ok};
  }
  if(run==='gegenprobe/B1-19018' && n===76 && anchor?.bound?.self){
   const id=anchor.bound.self.ref, old='obj.t148.maren_ostlins_satchel';const final=archivedAnswers(m).at(-1);const plan=[{...final,content:final.content.replaceAll(old,id)}];
   const trial=await playTurn(prefix,{...m,is_system:false},r,{plan,extract:extraction});const after=foldChat(trial.chat).state;
   data.runs.at(-1).correctedPhysicalSelection={onlyReplacement:[old,id],originalSuccessfulPlannerAnswer:true,holder:after.objects[id].holder,barrierStatus:after.features['feat.1']?.status,ready:contractReady(after,content,after.quests[q.id]).ok,actions:rec(trial.chat[trial.u]).events.find(e=>e.t==='outcome.recorded')?.d.outcome?.resolutions};
  }
 }
}
fs.writeFileSync(output,JSON.stringify(data,null,2)+'\n');
