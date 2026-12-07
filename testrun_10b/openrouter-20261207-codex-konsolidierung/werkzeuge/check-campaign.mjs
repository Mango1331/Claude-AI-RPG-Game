// Save round-trip and cached revision on copies of the original. No model or live writes.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const [dir,engine]=process.argv.slice(2);
const load=p=>import(pathToFileURL(path.resolve(engine,p)));
const {foldChat}=await load('src/host.js');
const {createProjection}=await load('src/ui/projection.js');
const {availableActions}=await load('src/action_input.js');
const {loadProductContent}=await load('tests/helpers.js');
const content=await loadProductContent();
const chat=fs.readFileSync(path.join(dir,'chat.jsonl'),'utf8').trim().split('\n').map(JSON.parse).filter(m=>!m.chat_metadata);
const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const probe=createProjection({verify:true}), pins=[], domain=[];
const indices=chat.map((m,i)=>m.is_user?i:null).filter(n=>n!=null);
const events=m=>m?.extra?.avereth?.events||[];
for(const [i,u] of indices.entries()){
    const end=indices[i+1]??chat.length;
    const before=foldChat(chat,u).state, player=foldChat(chat,u+1).state, final=foldChat(chat,end);
    const rec=chat[u].extra?.avereth||{}, rx=(!chat[u+1]?.is_user&&chat[u+1]?.extra?.avereth)||{}, ev=chat.slice(u,end).flatMap(events);
    const entries=ev.filter(e=>e.t==='search.outcome').map(e=>e.d);
    const resolvedQuarry=ev.filter(e=>e.t==='search.quarry').map(e=>e.d);
    const bothChecks=ev.filter(e=>e.t==='check.recorded'&&e.d.search&&e.d.quarry).map(e=>e.d);
    const quarryCases=bothChecks.map(c=>{
        const result=c.result || resolvedQuarry.find(d=>d.seq===c.seq&&d.at===c.at)?.result || null;
        const id=result?.ref;
        return {seq:c.seq,at:c.at,success:c.success,selection:c.quarry,result,
            timing:c.result?'before_narration':result?'after_world':null,
            present:id?final.state.scene.present.includes(id):false,thread:id?final.state.threads?.[id]?.status??null:null,
            engineCreated:!!id && ev.some(e=>e.t==='entity.created'&&e.d.entity?.id===id&&e.d.entity?.source?.why==='hunt')};
    });
    const after=final.state, journal=after.searches||[],hunt=Object.values(before.quests||{}).filter(q=>q.hunt&&q.status==='active').map(q=>({quest:q.id,hunt:q.hunt}));
    const aliveOrDead=Object.values(before.entities||{}).filter(e=>e.population_at).map(e=>[e.id,e.population_at,e.status,before.scene.present.includes(e.id)]);
    const pc=after.entities.pc?.sheet;
    domain.push({turn:i+1,stateTurn:player.turn,place:after.scene.at,region:after.scene.location,sceneLabel:after.scene.place,entrances:ev.filter(e=>e.t==='scene.moved').map(e=>e.d),
        planner:rec.plan?.raw?.at(-1)??null, searchOutcomes:entries,quarryCases,searchRows:journal.filter(s=>s.turn===player.turn||entries.some(e=>e.turn===s.turn&&e.at===s.at)), huntBefore:hunt,populationBefore:aliveOrDead,
        commands:ev.filter(e=>e.t==='cmd.resolved').map(e=>[e.d.type,e.d.status]), eventTypes:ev.map(e=>e.t), money:ev.filter(e=>e.t==='coin.changed').map(e=>e.d),
        madePlaces:ev.filter(e=>e.t==='place.created').map(e=>e.d.place?.id),foldErrors:final.errors,extractStatus:rx.extraction?.status??null,
        availableAttackTargets:availableActions(after,content).targets.map(t=>t.id),deeds:after.deeds?.length||0,level:pc?.level??null});
}
const loaded=JSON.parse(JSON.stringify(chat)), snapshot=foldChat(chat),reloaded=foldChat(loaded),cmp=(s,t)=>hash(s)===hash(t);
const cp=probe.current(loaded), baselineStamp=probe.revision(loaded);
if(!cmp(cp.state,snapshot.state)||!cmp(reloaded.state,snapshot.state))throw Error('reload mismatch');
for(const k of [...new Set([Math.max(1,Math.floor(indices.length/2)),Math.max(1,indices.length-1)])]){
    if(k>=indices.length)continue;
    const at=indices[k],cut=loaded.splice(at),expected=foldChat(chat,at),actual=probe.current(loaded),shortStamp=probe.revision(loaded);
    const prefixEqual=cmp(actual.state,expected.state);
    loaded.push(...cut);
    const restored=probe.current(loaded),restoredStamp=probe.revision(loaded);
    pins.push({keepInputs:k,prefixEqual,prefixSHA256:hash(expected.state),revisionChanged:shortStamp!==baselineStamp,restoredEqual:cmp(restored.state,snapshot.state)&&restoredStamp===baselineStamp});
}
const result={inputs:indices.length,foldErrors:snapshot.errors,finalSHA256:hash(snapshot.state),savedReloadEqual:cmp(snapshot.state,reloaded.state),revisions:pins,initialEvents:events(chat[0]).filter(e=>e.t==='campaign.started').map(e=>e.d)};
if(!result.savedReloadEqual||pins.some(p=>!p.prefixEqual||!p.restoredEqual||!p.revisionChanged))throw Error('revision mismatch');
fs.writeFileSync(path.join(dir,'campaign-check.json'),JSON.stringify(result,null,2)+'\n');
fs.writeFileSync(path.join(dir,'domain.jsonl'),domain.map(x=>JSON.stringify(x)).join('\n')+'\n');
