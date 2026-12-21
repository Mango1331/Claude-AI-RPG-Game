// Offline. In jedem Fall endet die Kopie am fraglichen Narrator-Turn M.
// node tools/fold.mjs old /pfad/avereth-engine
// node tools/fold.mjs L8 /pfad/avereth-engine [Cliff56 ...] [--retry MODE] [--tag NAME]
// Optional: --root Narrator-Archiv (oder OLD) und --labor Pfad zum Bench-Ordner.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {isDeepStrictEqual, parseArgs} from 'node:util';
import {gunzipSync} from 'node:zlib';

const {values, positionals:[mode,engine,...selected]} = parseArgs({
    options: {root:{type:'string'}, labor:{type:'string'}, tag:{type:'string'}, retry:{type:'string'}},
    allowPositionals:true
});
const root = values.root || process.env.OLD || '/workspace/explorer/testrun_10b/openrouter-20261221-narrator-lore';
const labor = resolve(values.labor || 'labor');
const tag = values.tag || (values.retry ? mode+'+'+values.retry : mode);
assert.ok(mode && engine, 'node tools/fold.mjs MODE ENGINE [CASE ...] [--retry MODE] [--tag NAME]');
for (const part of [mode,tag,...(values.retry ? [values.retry] : [])]) assert.match(part,/^[A-Za-z0-9][A-Za-z0-9_+.\-]*$/);
const out = resolve(labor,'fold',tag);
const read = f => JSON.parse(readFileSync(f,'utf8'));
const saved = v => JSON.parse(JSON.stringify(v));
const sha = data => createHash('sha256').update(data).digest('hex');
// Stabil gegen veränderte Einfügereihenfolge bei der Rundreise durch JSON.
const hash = v => sha(JSON.stringify(v,(_,x)=>x && typeof x==='object' && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])) : x));
// D und die Experimente können dieselbe Buildnummer führen. Lesbare Spielregeln
// und Code festhalten, unabhängig vom Checkout-Pfad und dem Runner.
const engineSha256 = hash(['src','content'].flatMap(dir=>
    readdirSync(resolve(engine,dir),{recursive:true}).sort().filter(f=>/\.(?:js|json)$/.test(f))
        .map(f=>[dir+'/'+f,sha(readFileSync(resolve(engine,dir,f)))])));
const put = (name,data) => {
    const file = resolve(out,name);
    writeFileSync(file+'.tmp',typeof data==='string' ? data : JSON.stringify(data,null,1)+'\n');
    renameSync(file+'.tmp',file);
};
const pack = name => import(pathToFileURL(resolve(engine,'src',name+'.js')));
const {loadContentPack} = await pack('content');
const {setRec,rec,foldChat} = await pack('host');
const {runExtraction,reopenExtraction,extractionRequest} = await pack('v4/runtime');
const {EXTRACTOR_VERSION} = await pack('v4/extract');
const {sceneHandle,attackTargetHere,tacticalHere} = await pack('v4/scene_handles');
const content = await loadContentPack(async name=>read(resolve(engine,'content',name)));
const all = readdirSync(resolve(labor,'old')).filter(f=>/^[A-Za-z]+\d+\.json$/.test(f)).map(f=>f.slice(0,-5)).sort();
assert.equal(all.length,16,'old benötigt die 16 Laborfälle');
if (!selected.length) selected.push(...all);
assert.ok(selected.every(c=>all.includes(c)) && new Set(selected).size===selected.length);
mkdirSync(resolve(out,'retry'),{recursive:true});

const archives = new Map();
function journal(run,suffix='') {
    const file = resolve(root,'kampagnen',run,'tape.jsonl.gz.raw.jsonl'+suffix+'.gz');
    if (!archives.has(file)) {
        const lines = gunzipSync(readFileSync(file)).toString('utf8').trimEnd().split(/\r?\n/);
        archives.set(file,lines);
    }
    return archives.get(file);
}
function state(chat) {
    const fold = foldChat(chat);
    assert.deepEqual(fold.errors,[]);
    return saved(fold.state);
}

// Kompakter, vollständiger Diff der serialisierbaren Fold-Zustände. Segmente im Pfad
// bleiben getrennt, da IDs Punkte enthalten. Fehlendes before/after bedeutet neu/weg.
function diff(a,b,path=[],result=[]) {
    if (isDeepStrictEqual(a,b)) return result;
    if (a && b && typeof a==='object' && typeof b==='object' && Array.isArray(a)===Array.isArray(b)) {
        for (const k of new Set([...Object.keys(a),...Object.keys(b)]))
            diff(Object.hasOwn(a,k)?a[k]:undefined,Object.hasOwn(b,k)?b[k]:undefined,[...path,k],result);
    } else result.push({path,before:a,after:b});
    return result;
}
const entries = (x,fields) => Object.fromEntries(fields.filter(k=>x?.[k]!==undefined).map(k=>[k,x[k]]));
const minus = (a,b) => a.filter(x=>!b.includes(x));
function snapshot(s) {
    const here = s.scene.present.filter(id=>id!=='pc');
    return {
        sha256:hash(s), turn:s.turn, clock:s.clock, scene:entries(s.scene,['at','place','present','positions','awareness','concealed','relevant','threats']),
        handles:Object.fromEntries(here.map(id=>[id,sceneHandle(s,content,id)])),
        attackTargetHere:here.filter(id=>attackTargetHere(s,id)),tacticalHere:tacticalHere(s),
        pc:entries(s.entities.pc.sheet,['level','xp','gold','hp','mp','sta','inventory','equipment']),
        dead:Object.values(s.entities).filter(a=>a.status==='dead').map(a=>a.id),
        pendingCombat:s.pending_combat, pendingIntents:s.pending_intents, encounter:s.encounter?.id || null,
    };
}
function actors(before,after) {
    const touched = Object.keys(after.entities).filter(k=>!isDeepStrictEqual(before.entities[k],after.entities[k]));
    const relevant = new Set([...before.scene.present,...after.scene.present,...touched]);
    relevant.delete('pc');
    return [...relevant].map(id=>{
        const actor = after.entities[id] || before.entities[id];
        return {id,new:!before.entities[id],present:after.scene.present.includes(id),
            ...entries(actor,['name','kind','status','template','species','descriptors','traits','role','level','left']),
            sheet:entries(actor.sheet,['level','hp','class']),rank:actor.rank || actor.sheet?.generated?.rank};
    });
}

function historical(row,telemetry) {
    const {response:r} = row;
    assert.equal(row.role,'extract');
    assert.equal(row.request.reasoning_effort,'low');
    assert.equal(row.request.temperature,0.1);
    return {request:row.request,id:r.generation,ms:telemetry.ms,providerMs:r.ms,
        answer:{content:r.text,finish_reason:r.finish,usage:{prompt_tokens:r.input,completion_tokens:r.output}}};
}
function bench(which,c) {
    const file = resolve(labor,which,c+'.json');
    if (!existsSync(file)) return {unavailable:'missing'};
    const row = read(file);
    assert.equal(row.case,c);
    assert.equal(row.mode,which);
    const {provider,model,usage,...request} = row.request;
    const ch = row.response?.choices?.[0];
    if (!ch?.message || !Object.hasOwn(ch.message,'content'))
        return {request,unavailable:row.http ? 'HTTP '+row.http : 'no-response'};
    return {request,id:row.response.id,ms:row.ms,answer:{
        content:ch.message.content,finish_reason:ch.finish_reason,usage:row.response.usage
    }};
}

// Kein Provider. Auf den fehlenden zweiten Beleg wird NICHT mit leerem Inhalt
// oder einer künstlichen Transportstörung geantwortet. Der Lauf hält vor der
// Antwort an, ohne Anwendung, Standardfolgen oder Retry-Simulation.
async function play(chat,m,rows) {
    let stop;
    const paused = new Promise(resolve=>{stop=resolve});
    const calls = [];
    const realNow = Date.now;
    let elapsed = 0;
    // ask() misst Date.now()-Differenzen. Die archivierten ms aus dem jeweiligen
    // Chat-Record bzw. der neuen Bench ersetzen die lokale I/O-Zeit des Replays.
    Date.now = ()=>elapsed;
    try {
        const run = runExtraction(chat,m,content,req=>{
            const i = calls.length;
            const row = rows[i];
            const q = {messages:req.messages,temperature:req.temperature,max_tokens:req.maxTokens,
                reasoning_effort:req.reasoning_effort ?? req.reasoningEffort ?? rows[0].request.reasoning_effort};
            if (!row || row.unavailable) {
                stop({retry:q,reason:row?.unavailable || 'not-supplied',purpose:req.purpose});
                return new Promise(()=>{});
            }
            elapsed += row.ms;
            calls.push({purpose:req.purpose,id:row.id,engine:hash(req.messages),sent:hash(row.request.messages),
                ...(i ? {sameRetryRequest:hash(q)===hash(row.request)} : {}),
                maxTokens:req.maxTokens,sentMaxTokens:row.request.max_tokens,temperature:req.temperature,sentTemperature:row.request.temperature,
                effort:row.request.reasoning_effort,ms:row.ms,providerMs:row.providerMs,finish:row.answer.finish_reason});
            return row.answer;
        },{readGuildOnArrival:true});
        const result = await Promise.race([run,paused]);
        assert.equal(calls.length,rows.filter(r=>!r.unavailable).length,'nicht verbrauchte Belege');
        for (const call of calls) {
            assert.equal(call.engine,call.sent,'gesendete Nachrichten stimmen nicht mit der Engine überein');
            if ('sameRetryRequest' in call) assert.ok(call.sameRetryRequest,'unerwartete Änderung am Notauftrag');
            if (mode==='old') {
                assert.equal(call.maxTokens,call.sentMaxTokens);
                assert.equal(call.temperature,call.sentTemperature);
            }
        }
        if (result.retry) assert.ok(calls.length && mode!=='old');
        else assert.equal(result.changed,true);
        return {result,calls};
    } finally { Date.now=realNow; }
}

async function replay(c) {
    const {run,M,S,lines,original} = read(resolve(labor,'old',c+'.json'));
    assert.equal(c,run+M);
    const chat = journal(run).slice(1,M+2).map(line=>JSON.parse(line));
    const msg = chat[M];
    const archived = rec(msg);
    const old = mode==='old';
    const rows = old ? original.map((item,i)=>{
        assert.deepEqual(item,JSON.parse(journal(run,'.receipts')[lines[i]-1]));
        return historical(item,archived.extraction.llm[i]);
    }) : [bench(mode,c)];
    const ref = {case:c,mode,retryMode:values.retry,run,M,S,lines,version:EXTRACTOR_VERSION,engineSha256};
    if (rows[0].request && ['L4','L8','OFF','MIN'].includes(mode)) {
        const q = structuredClone(original[0].request);
        if (mode==='L8') q.max_tokens=8000;
        if (mode==='OFF') q.reasoning_effort='none';
        if (mode==='MIN') q.reasoning_effort='minimal';
        assert.deepEqual(rows[0].request,q,'unerwartete Änderung am Vollauftrag');
    }
    if (rows[0].unavailable) return {...ref,status:rows[0].unavailable};
    if (values.retry && !old) rows.push(bench(values.retry,c));
    const recorded = state(chat);
    const {v,text_hash,narration} = archived;
    // Auch den aktiven Swipe synchronisieren. Keine alte Übernahme oder spätere
    // Nachricht darf als Kontext oder als Buchung in den Zweig hineinreichen.
    setRec(msg,{v,text_hash,narration,events:[],corrections:[],extraction:{status:'pending',version:EXTRACTOR_VERSION}});
    const before = state(chat);
    const req = extractionRequest(chat,M,content);
    assert.ok(req);
    assert.deepEqual(before,saved(req.state));
    const {result,calls} = await play(chat,M,rows);
    const current = saved(rec(msg));
    const {events,extraction} = current;
    const after = state(chat);
    const restored = saved(chat);
    assert.deepEqual(state(restored),after,'JSON-Rundreise');
    const checks = {reload:true};
    const control = resolve(labor,'fold','old',c+'.json');
    if (!old && existsSync(control)) {
        const base = read(control);
        checks.samePrefix = hash(before)===base.before.sha256;
        checks.sameArchivedFold = hash(recorded)===base.after.sha256;
    }
    if (result.retry) {
        assert.equal(extraction.status,'pending');
        assert.deepEqual(events,[]);
        assert.deepEqual(before,after);
        put('retry/'+c+'.json',result.retry);
        checks.uncommitted = true;
    } else {
        assert.equal(events.filter(e=>/^extract\.(applied|failed)$/.test(e.t)).length,1);
        if (old) {
            for (const key of ['events','extraction','corrections','rejected','system','end'])
                assert.deepEqual(current[key],archived[key],c+' '+key);
            assert.deepEqual(after,recorded);
            checks.exactOriginal = true;
        }
        // Doppelte Abarbeitung derselben fertigen Nachricht darf weder erneut
        // lesen noch buchen. Bei Teilübernahme entfernt die explizite UI-Aktion
        // zuerst alle Buchungen dieser Nachricht. Identischer Beleg -> gleicher Fold.
        let invoked = false;
        const blocked = await runExtraction(restored,M,content,()=>{invoked=true});
        assert.ok(!blocked.changed && !invoked);
        assert.deepEqual(state(restored),after);
        checks.duplicateBlocked = true;
        const allowed = !!(extraction.partial || extraction.incomplete);
        assert.equal(reopenExtraction(restored,M,content),allowed);
        if (allowed) {
            assert.deepEqual(state(restored),before);
            await play(restored,M,rows);
            assert.deepEqual(saved(rec(restored[M]).events),events);
            assert.deepEqual(state(restored),after);
            checks.rereadReplaces = true;
        }
    }
    const status = result.retry ? 'needs-retry' : extraction.partial ? 'partial' : extraction.status;
    return {...ref,status,checks,calls,recordedSha256:hash(recorded),
        retry:result.retry ? {file:'retry/'+c+'.json',purpose:result.purpose,reason:result.reason} : undefined,
        player:req.player,actions:req.actions,reply:msg.mes,expectedKeys:req.expectedKeys,
        before:{...snapshot(before),pulse:before.last?.outcome?.auth?.pulse,
            known:Object.fromEntries(Object.values(before.entities).filter(a=>a.id!=='pc')
                .map(a=>[a.id,{label:sceneHandle(before,content,a.id),status:a.status,template:a.template}])),
            objects:Object.fromEntries(Object.values(before.objects).map(o=>[o.id,entries(o,['name','holder','qty'])]))},
        after:snapshot(after),
        added:Object.keys(after.entities).filter(id=>!before.entities[id]),
        joined:minus(after.scene.present,before.scene.present),left:minus(before.scene.present,after.scene.present),
        actors:actors(before,after),rejected:current.rejected || [],corrections:current.corrections,
        system:current.system,end:current.end,extraction,events,diff:diff(before,after)};
}

const table = [];
for (const c of selected) {
    const x = await replay(c);
    put(c+'.json',x);
    const e = x.extraction;
    const events = x.events || [];
    const row = {case:c,status:x.status,calls:x.calls?.length,finish:x.calls?.[0]?.finish,
        deltas:e?.deltas,dropped:e && (e.dropped || 0),missing:e?.missing?.join(','),rejected:x.rejected?.map(r=>r.rule).join(','),
        events:x.events?.length,at:x.after?.scene.at,added:x.added?.join(','),joined:x.joined?.join(','),left:x.left?.join(','),
        present:x.after?.scene.present.join(','),dead:x.after?.dead.join(','),threats:x.after?.scene.threats?.join(','),
        targets:x.after?.attackTargetHere.join(','),encounter:x.after?.encounter,
        minutes:x.events && events.filter(e=>e.t==='time.advanced').reduce((n,e)=>n+e.d.minutes,0),
        places:events.filter(e=>e.t==='place.created').map(e=>e.d.place.id).join(','),
        objects:events.filter(e=>e.t==='object.created').map(e=>e.d.object.id).join(','),
        facts:events.filter(e=>e.t==='fact.asserted').map(e=>e.d.fact.p).join(','),
        threads:events.filter(e=>e.t==='thread.set').map(e=>e.d.thread.status).join(','),
        exactOriginal:x.checks?.exactOriginal,samePrefix:x.checks?.samePrefix,sameArchivedFold:x.checks?.sameArchivedFold,
        duplicateBlocked:x.checks?.duplicateBlocked,rereadReplaces:x.checks?.rereadReplaces,
        before:x.before?.sha256,after:x.after?.sha256};
    if (!table.length) table.push(Object.keys(row));
    table.push(Object.values(row));
    console.log(tag,c,x.status,x.events?.length ?? '-',row.added ?? '-');
}
put('index.tsv',table.map(cols=>cols.map(v=>String(v??'').replace(/[\r\n\t]/g,' ')).join('\t')).join('\n')+'\n');
