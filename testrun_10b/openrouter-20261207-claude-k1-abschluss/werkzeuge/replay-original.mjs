// Feed complete original provider message content/finish/usage in call order through the requested build.
// Prefix stays the recorded campaign; replayed turns never replace the original or each other.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {pathToFileURL} from 'node:url';
const [dir,engine,...args]=process.argv.slice(2);
const portable=args.includes('--portable'),withoutStop=args.includes('--without-stop'),withoutCompanions=args.includes('--without-arrival-companions'),omitEnter=args.find(v=>v.startsWith('--omit-enter='))?.slice(13),requested=args.filter(arg=>!arg.startsWith('--'));
const origin=path.basename(path.dirname(dir)).split('-')[0];
const sourceEngine=path.resolve(engine,'../..',origin,'avereth-engine');
const load=p=>import(pathToFileURL(path.resolve(engine,p)));
const {prepareGenerationAsync,processReplyAny,runExtraction}=await load('src/v4/runtime.js');
const {foldChat}=await load('src/host.js');
const {foldChat:sourceFold}=await import(pathToFileURL(path.resolve(sourceEngine,'src/host.js')));
const {capacityError}=await load('src/v4/request_control.js');
const {assertOwnership}=await load('src/v4/world.js');
const {loadProductContent}=await load('tests/helpers.js');
const {bare}=await load('tests/helpers/movement_chain.js');
assertOwnership(false);
const content=await loadProductContent();
const jsonl=f=>fs.readFileSync(path.join(dir,f),'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const chat=jsonl('chat.jsonl').filter(m=>!m.chat_metadata);
const calls=jsonl('chat-completions.jsonl');
const events=m=>m?.extra?.avereth?.events||[];
function result(c,u,x,fold=foldChat) {
    const s=fold(c.slice(0,(x??u)+1)).state;
    const r=c[u].extra?.avereth||{}, rx=x!=null?c[x].extra?.avereth||{}:{};
    return {scene:s.scene.at,present:s.scene.present,coin:s.entities?.pc?.sheet?.coin_cp||0,minute:s.clock.minute,
        inventory:Object.values(s.objects||{}).map(o=>[o.id,o.holder,o.qty??1]),party:s.party?.members||{},quests:Object.values(s.quests||{}).map(q=>[q.id,q.status]),
        resolutions:events(c[u]).filter(e=>e.t==='cmd.resolved').map(e=>[e.d.seq,e.d.type,e.d.status,e.d.reason??null]),
        board:r.board?{listings:r.board.listings,failed:r.board.failed||null}:null,
        failedPlan:!!r.plan?.failed,status:rx.extraction?.status||null,
        effects:events(c[x]).filter(e=>['scene.moved','scene.entered','scene.left','check.recorded','entity.created','object.created','delta.rejected','coin.changed','party.joined','quest.accepted'].includes(e.t)).map(e=>[e.t,e.d])};
}
function normalized(s) { if(Array.isArray(s))return s.map(normalized);if(s&&typeof s==='object')return Object.fromEntries(Object.keys(s).sort().map(k=>[k,normalized(s[k])]));return s;}
function hash(v){return crypto.createHash('sha256').update(JSON.stringify(normalized(v))).digest('hex');}
function adjustReport(text){
    let value;try{value=JSON.parse(text);}catch{return text;}
    if(!Array.isArray(value?.deltas))return text;
    if(omitEnter)value.deltas=value.deltas.filter(d=>!(d.type==='enter'&&d.who===omitEnter));
    for(const d of value.deltas)if(d&&typeof d==='object'){
        if(withoutStop)delete d.stop;
        if(withoutCompanions&&d.type==='arrive'&&Array.isArray(d.with))d.with=[];
    }
    return JSON.stringify(value);
}
let turn=0;
for(let u=0;u<chat.length;u++){
    if(!chat[u].is_user)continue;
    turn++; if(requested.length&&!requested.includes(String(turn)))continue;
    const hadReply=!!chat[u+1]&&!chat[u+1].is_user, x=hadReply?u+1:null;
    const original=result(chat,u,x,sourceFold), group=calls.filter(c=>c.turn===turn), used=[],gaps=[];
    const queue=group.filter(c=>c.role!=='narrator'), narrations=group.filter(c=>c.role==='narrator');
    let usedNarration=false;
    if(!queue.length||!chat[u].extra?.avereth?.plan?.raw?.length) continue;
    const llm=async spec=>{
        const want=String(spec.purpose).replace(/_(?:repair|recovery)$/,'');
        const c=queue[0], role=c?.role?.replace(/_(?:repair|recovery)$/,'');
        if(!c||role!==want){gaps.push({wanted:spec.purpose,next:role??null});throw new Error('original missing for '+spec.purpose);}
        queue.shift();const choice=c.response?.choices?.[0];
        used.push({purpose:spec.purpose,n:c.n,id:c.response?.id||null,finish:choice?.finish_reason??null});
        if(!choice) throw capacityError();
        return {content:(withoutStop||withoutCompanions||omitEnter)&&want==='extract'?adjustReport(choice.message.content??''):choice.message.content??'',finish_reason:choice.finish_reason,usage:c.response.usage};
    };
    let computed=null,error=null,gate=null,block=null;
    const prefix=structuredClone(chat.slice(0,u)), foreignErrors=foldChat(prefix).errors;
    let removedSearchOutcomes=0;
    if(portable && foreignErrors.some(e=>e.includes('unknown event type: search.outcome')))for(const m of prefix){
        const r=m.extra?.avereth;if(!r?.events)continue;
        removedSearchOutcomes+=r.events.filter(e=>e.t==='search.outcome').length;
        r.events=r.events.filter(e=>e.t!=='search.outcome');
    }
    const preOwn=sourceFold(chat,u).state,preTarget=foldChat(prefix).state;
    const projection=s=>[s.scene,s.entities,s.objects,s.places,s.offers,s.quests,s.clock,s.party,s.encounter];
    const comparablePrefix=hash(projection(preOwn))===hash(projection(preTarget));
    try {
        const c=prefix;const input=bare(chat[u]);input.is_system=false;c.push(input);
        const prepared=await prepareGenerationAsync(c,content,{llm});gate=prepared?.action??null;block=prepared?.block?.notice??prepared?.block?.error??null;
        let replayReply=null;
        if(gate==='context'){
            if(x!==null && !chat[x].is_system){
                c.push(bare(chat[x]));processReplyAny(c,x,content,{});
                await runExtraction(c,x,content,llm);
                replayReply=x;usedNarration=true;
            }else{
                gaps.push({wanted:'narrator',next:'no recorded narration for this input'});
            }
        }
        // The real host stops at a panel or refusal. Never append an old reply to the
        // new blocked state or copy an original system record with its foreign events.
        computed=result(c,u,replayReply);
    } catch(e){error=String(e.message);}
    const unused=[...queue,...(usedNarration?[]:narrations)].map(c=>c.n);
    const fields=computed?Object.keys(original).filter(k=>hash(original[k])!==hash(computed[k])):[];
    console.log(JSON.stringify({turn,portable,withoutStop,withoutCompanions,omitEnter,block,removedSearchOutcomes,foreignErrors,comparablePrefix,gate,used,unused,gaps,error,exact:!!computed&&!gaps.length&&!unused.length&&!fields.length,
        differences:fields,originalHash:hash(original),replayHash:computed&&hash(computed),record:original,replay:computed}));
}
