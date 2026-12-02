import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const [engine, jsonl, physical, output]=process.argv.slice(2);
const load=p=>import(pathToFileURL(path.resolve(engine,p)));
const {foldChat,rec,messageEvents}=await load('src/host.js');
const {processReplyAny,extractionRequest,runExtraction}=await load('src/v4/runtime.js');
const {deltaSchema}=await load('src/v4/extract.js');
const {loadContentPack}=await load('src/content.js');
const content=await loadContentPack(n=>JSON.parse(fs.readFileSync(path.join(engine,'content',n),'utf8')));
const chat=fs.readFileSync(jsonl,'utf8').trim().split('\n').slice(1).map(l=>JSON.parse(l));
const tape=JSON.parse(fs.readFileSync(physical,'utf8'));
const hash=data=>createHash('sha256').update(JSON.stringify(data)).digest('hex');
// Zeit nur für Gleichheit innerhalb desselben Paars festhalten. Keine Latenzmessung.
Date.now=()=>1800000000000;
const rows=[];
const stable=v=>JSON.stringify(v,(_k,x)=>x && typeof x==='object' && !Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])):x);
function paths(a,b,p='') {
    if(stable(a)===stable(b)) return [];
    if(a && b && typeof a==='object' && typeof b==='object') {
        return [...new Set([...Object.keys(a),...Object.keys(b)])].flatMap(k=>paths(a[k],b[k],p+'/'+k));
    }
    return [p];
}
async function run(i,arm) {
    const c=structuredClone(chat.slice(0,i+1)), m=c[i];
    delete m.extra.avereth;delete m.extra.display_text;
    const prepared=processReplyAny(c,i,content,{});
    if(!prepared.extract) throw Error('Kein Extractor auf M'+i);
    const req=extractionRequest(c,i,content), replies=tape[i];
    const schema=deltaSchema(req.vocab,req.ids,req.expectedKeys);
    const labels=[], contracts=Object.values(req.state.quests||{}).filter(q=>q.status==='active');
    await runExtraction(c,i,content,async ({purpose})=>{
        const ix=labels.length;labels.push(purpose);
        if(arm==='skip')return '{"expected":{},"deltas":[]}';
        if(ix>=replies.length)throw Error('Kein weiteres archiviertes Modellresultat');
        const text=replies[ix];
        if(arm==='original')return text;
        const obj=JSON.parse(text);
        if(arm==='compact')obj.deltas=obj.deltas.map(d=>Object.fromEntries(Object.entries(d).filter(([,v])=>v!==null)));
        if(arm==='without_ready')obj.deltas=obj.deltas.filter(d=>d.type!=='quest.ready');
        return JSON.stringify(obj);
    });
    const after=foldChat(c), reload=foldChat(JSON.parse(JSON.stringify(c)));
    if(after.errors.length || reload.errors.length||hash(after.state)!==hash(reload.state)) throw Error('Reload-Divergenz M'+i);
    const r=rec(m); const events=messageEvents(m).filter(e=>e.t!=='extract.applied');
    const book=events.filter(e=>e.t!=='delta.rejected');
    const result={state:hash(after.state),events:hash(events),book:hash(book),corrections:hash(r.corrections||[]),
        rejections:hash(r.rejected||[]),status:r.extraction?.status,types:book.map(e=>e.t),labels,
        expected:Object.values(req.expectedKeys),active_contracts:contracts.length,schema_bytes:Buffer.byteLength(JSON.stringify(schema)),
        schema_digest:hash(schema),schema_variants:schema.properties.deltas.items.anyOf.length};
    Object.defineProperty(result,'model',{value:{state:after.state,book,events,corrections:r.corrections||[],rejections:r.rejected||[]}});
    return result;
}
for(const key of Object.keys(tape)){
    const i=Number(key);const a=await run(i,'original'),b=await run(i,'compact'),d=await run(i,'without_ready');
    const same=(z)=>Object.fromEntries(['state','events','book','corrections','rejections','status'].map(k=>[k,a[k]===z[k]]));
    const compare=z=>({same:same(z),labels:z.labels,types:z.types,
        structural_state_equal:stable(a.model.state)===stable(z.model.state),
        structural_events_equal:stable(a.model.events)===stable(z.model.events),
        state_paths:paths(a.model.state,z.model.state).slice(0,20),
        changed_book_types:[...new Set([...a.model.book,...z.model.book].filter(e=>
            !a.model.book.some(v=>stable(v)===stable(e)) || !z.model.book.some(v=>stable(v)===stable(e))).map(e=>e.t))]});
    const s=a.expected.length?null:await run(i,'skip');
    rows.push({m:i,archived_status:rec(chat[i]).extraction.status,base:a,compact:compare(b),
        without_ready:compare(d),empty_when_no_expected:s?compare(s):null});
}
fs.writeFileSync(output,JSON.stringify(rows,null,2)+'\n');
