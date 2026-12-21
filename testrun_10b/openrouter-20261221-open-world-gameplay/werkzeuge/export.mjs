import fs from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve(process.env.ENGINE||'/workspace/game/avereth-engine');
const get=p=>import(pathToFileURL(path.join(root,p)));
const {foldChat,messageEvents}=await get('src/host.js');
const {validateState}=await get('src/validate.js');
const {navigationAddress,atlasPlaces}=await get('src/v4/geography.js');
const {loadContentPack}=await get('src/content.js');
const {read,project,fold,audit,compare}=await get('tools/st_live/live/campaign_trace.mjs');
const content=await loadContentPack(async f=>JSON.parse(fs.readFileSync(path.join(root,'content',f),'utf8')));
const [file,out,raw]=process.argv.slice(2);
const rec=read(file), {head,steps,end}=rec, report=audit(rec,true);
fs.mkdirSync(out,{recursive:true});
const write=(k,s)=>fs.writeFileSync(path.join(out,k),s);
const json=(k,s)=>write(k,JSON.stringify(s,null,1)+'\n');
function table(name,rows){
 const keys=[...new Set(rows.flatMap(r=>Object.keys(r)))];
 write(name+'.tsv',[keys.join('\t'),...rows.map(r=>keys.map(k=>String(r[k]??'').replace(/[\r\n\t]+/g,' ')).join('\t'))].join('\n')+'\n');
}
let chat=[...head.opening], origin=chat.map(()=>0);
const actions=[],charges=[];
for (let [i,r] of steps.entries()){
 const {action:a,decision:d}=r;
 chat.splice(r.patch.from,Infinity,...r.patch.tail);
 origin.splice(r.patch.from,Infinity,...r.patch.tail.map(()=>i+1));
 actions.push({S:i+1,M:r.inputs.join(','),action:a.kind,choice:a.label||a.text,value:d.value,next:a.next?.label,note:d.note,ms:r.ms,decision_ms:r.calls[0].response.ms,usd:r.calls.reduce((sum,c)=>sum+c.response.usd,0).toFixed(9),roles:r.calls.slice(1).map(c=>c.role).join(',')});
 for(let c of r.calls.slice(1)){
  const {generation,servedBy,model,finish,ms,input,output,usd}=c.response;
  charges.push({S:i+1,role:c.role,generation,servedBy,model,finish,ms,input,output,usd});
 }
}
if(raw){
 const buf=fs.readFileSync(raw), data=raw.endsWith('.gz')?gunzipSync(buf):buf;
 const [meta,...disk]=data.toString().trim().split('\n').map(l=>JSON.parse(l));
 if(end) assert.equal(disk.length,chat.length);
 else assert.ok(disk.length>=chat.length);
 const prefix=disk.slice(0,chat.length);
 compare('disk projection',chat,project(prefix));
 compare('disk fold',fold(chat),fold(prefix));
 // Preserve any extra rows from a partial final step. No invented receipt.
 origin.push(...disk.slice(chat.length).map(()=>steps.length+1));
 chat=disk;
 write('chat.original.jsonl.gz',gzipSync(data,{level:9}));
}
const events=[],history=[],places=new Map(),route=[],times=new Map(),npcs=new Map();
let state,initial,previous=null,issues=[];
for(let i=0;i<chat.length;i++){
 const msg=chat[i], es=messageEvents(msg), S=origin[i], f=foldChat(chat,i+1);
 state=f.state;
 const problems=[...f.errors,...f.failures,...validateState(state,content)];
 if(problems.length)issues.push({i,problems});
 if(!initial)initial=state.places;
 if(es.length)events.push({i,user:!!msg.is_user,build:msg.extra.avereth.build,events:es});
 const {at,present}=state.scene,pc=state.entities.pc,sh=pc.sheet,pl=state.places[at];
 for(const p of Object.values(state.places)){
  const a=navigationAddress(state,p.id);
  if(!places.has(p.id))places.set(p.id,{M:i,S,id:p.id,name:p.name,kind:p.kind,parent:p.parent,by:p.by,source:initial[p.id]?'start':p.by==='dungeon'?'section':a?'atlas':p.by||'other',atlas:a?.id,atlasName:a?.name,visits:[]});
  const v=places.get(p.id);v.known=p.known;v.dungeon=p.dungeon?.real||false;
 }
 for(const id of present||[]){
  const e=state.entities[id];if(id==='pc'||!e)continue;
  if(!npcs.has(id))npcs.set(id,{id,name:e.name,kind:e.kind,M:i,S,at});
  const n=npcs.get(id);n.last=i;n.status=e.status;
 }
 const tick={M:i,S,minute:state.clock.minute,realm:pl?.realm,id:at,place:pl?.name};
 if(at!==previous){
  route.push({...tick,source:places.get(at)?.source});
  places.get(at)?.visits.push(i);previous=at;
 }
 history.push({...tick,turn:state.turn,user:msg.is_user?1:0,status:pc.status,level:sh.level,xp:sh.xp,gold:sh.gold,hp:sh.hp,mp:sh.mp,sta:sh.sta,events:es.map(e=>e.t).join(','),text:msg.mes});
}
write('events.json.gz',gzipSync(JSON.stringify(events,null,1)+'\n',{level:9}));
table('steps',actions);table('calls',charges);table('history',history);table('route',route);table('places',[...places.values()].filter(p=>p.M||p.visits.length||p.known==='visited'));table('actors',[...npcs.values()]);
json('summary.json',{...report,raw:!!raw,messages:chat.length,eventsMessages:events.length,eventTotal:events.flatMap(r=>r.events).length,issuesByPrefix:issues,atlasCount:atlasPlaces.size,clock:state.clock,pc:state.entities.pc,scene:state.scene});
console.log(out,report.complete,chat.length,'messages',issues.length,'invalid prefixes',report.totals);
