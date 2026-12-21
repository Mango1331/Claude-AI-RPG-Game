// Offline. Nur stdout und ein eigenes temporäres Verzeichnis.
// node pruefe-h.mjs <avereth-engine> <Narrator-Archiv> [labor] [tools/fold.mjs]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';

const [engine, archive, lab='labor', fold='tools/fold.mjs'] = process.argv.slice(2);
assert(engine && archive,'<avereth-engine> <Narrator-Archiv> [labor] [tools/fold.mjs]');
const revisions = ['e296e8ce','82df5df7','74484f2f','1e330921'];
const git = (...args)=>execFileSync('git',args,{cwd:engine,maxBuffer:16000000,
    env:{...process.env,GIT_OPTIONAL_LOCKS:'0',GIT_NO_LAZY_FETCH:'1',GIT_ALLOW_PROTOCOL:''}});
const rev = name=>git('rev-parse','--verify',name+'^{commit}').toString().trim();
assert.equal(rev('HEAD'),rev(revisions.at(-1)));
git('diff','--exit-code','--quiet','HEAD','--','src','content','package.json');
const read = file=>JSON.parse(readFileSync(file));
const hash = data=>createHash('sha256').update(data).digest('hex');
const digest = value=>hash(JSON.stringify(value,(_,x)=>x && typeof x==='object' && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])) : x));
const cases = readdirSync(resolve(lab,'old')).filter(f=>/^[A-Za-z]+\d+\.json$/.test(f)).sort();
assert.equal(cases.length,16);
const original = file=>read(resolve(lab,'fold/H+HR',file));
const source = name=>import(pathToFileURL(resolve(engine,'src',name+'.js')));
const {loadContentPack} = await source('content');
const {foldChat,rec,setRec} = await source('host');
const {validateState} = await source('validate');
const content = await loadContentPack(async name=>read(resolve(engine,'content',name)));

// Unabhängige Kontrolle am Schlussstand. Die bereits gespeicherten H-Events
// allein müssen denselben vollständigen Zustand ergeben wie das neue Einlesen.
function checkSavedEvents(d) {
    const file=resolve(archive,'kampagnen',d.run,'tape.jsonl.gz.raw.jsonl.gz');
    const chat=gunzipSync(readFileSync(file)).toString().trimEnd().split(/\r?\n/).slice(1,d.M+2).map(JSON.parse);
    const msg=chat[d.M], {v,text_hash,narration}=rec(msg);
    assert.equal(msg.mes,d.reply);
    const checked=end=>{
        const {state,errors}=foldChat(chat,end);
        assert.deepEqual(errors,[]);
        assert.deepEqual(validateState(state,content),[]);
        return digest(state);
    };
    assert.equal(checked(d.M),d.before.sha256);
    setRec(msg,{v,text_hash,narration,events:d.events,extraction:d.extraction,corrections:d.corrections});
    const after=checked(d.M+1);
    assert.equal(after,d.after.sha256);
    return after;
}

const result={foldSha256:hash(readFileSync(fold)),revisions:[],cases:{}};
const tmp=mkdtempSync(resolve(tmpdir(),'avereth-h-'));
try {
    // Keine Links ins Labor. Nur die benötigten JSON-Belege und D-Kontrollen.
    for (const dir of ['old','H','HR','fold/old']) {
        mkdirSync(resolve(tmp,dir),{recursive:true});
        for (const file of dir==='HR'?['Hazel44.json']:cases)
            copyFileSync(resolve(lab,dir,file),resolve(tmp,dir,file));
    }
    for (const file of cases) {
        const d=original(file);
        const ids=d.calls.map((call,i)=>{
            const receipt=read(resolve(tmp,i?'HR':'H',file));
            assert.equal(receipt.response.id,call.id);
            assert.equal(call.engine,call.sent);
            assert.equal(call.maxTokens,call.sentMaxTokens);
            assert.equal(call.temperature,call.sentTemperature);
            return {id:call.id,request:digest(receipt.request),answer:digest(receipt.response.choices[0])};
        });
        assert.equal(ids.length,file==='Hazel44.json'?2:1);
        result.cases[d.case]={calls:ids,status:d.status,events:d.events.length,rejected:d.rejected.length,
            before:d.before.sha256,archivedEvents:digest(d.events),archivedAfter:d.after.sha256,
            savedEventsOnFinal:checkSavedEvents(d),after:{}};
    }
    for (const code of revisions) {
        const commit=rev(code);
        let src=resolve(engine);
        if (code!==revisions.at(-1)) {
            src=resolve(tmp,'engine-'+code);
            mkdirSync(src);
            const input=git('archive','--format=tar',commit,'--','package.json','content',
                ':(glob)src/**/*.js',':(glob)src/**/*.json');
            execFileSync('tar',['-xf','-'],{cwd:src,input});
        }
        execFileSync(process.execPath,[resolve(fold),'H',src,'--retry','HR','--labor',tmp,
            '--root',resolve(archive),'--tag',code],{cwd:tmp});
        const out=resolve(tmp,'fold',code);
        const rows=cases.map(file=>read(resolve(out,file)));
        const fingerprint=rows[0].engineSha256;
        if (code===revisions[0]) assert.equal(fingerprint,original(cases[0]).engineSha256);
        for (const [i,row] of rows.entries()) {
            const ref=original(cases[i]);
            assert.equal(ref.engineSha256,original(cases[0]).engineSha256);
            assert.deepEqual(row,{...ref,engineSha256:fingerprint},code+' '+row.case);
            assert(row.checks.reload && row.checks.samePrefix && row.checks.sameArchivedFold && row.checks.duplicateBlocked);
            if (row.status==='partial') assert(row.checks.rereadReplaces);
            const data=result.cases[row.case];
            data.after[code]=row.after.sha256;
            if (code===revisions.at(-1)) data.finalEvents=digest(row.events);
        }
        const index=readFileSync(resolve(out,'index.tsv'));
        assert.deepEqual(index,readFileSync(resolve(lab,'fold/H+HR/index.tsv')));
        result.revisions.push({commit,engineSha256:fingerprint,indexSha256:hash(index),matched:rows.length});
    }
    console.log(JSON.stringify(result,null,2));
} finally {
    rmSync(tmp,{recursive:true,force:true});
}
