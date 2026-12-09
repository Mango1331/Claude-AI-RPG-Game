// Replay each original action of the modern corpus (natural OpenRouter runs .232–.251) on its own saved prefix. No
// historical schema converters. Every case asserts fold integrity, validateState, the persisted JSON state, the input
// record and the mechanical invariants; its entry (output, world, prompt fingerprints) is compared with the active
// reference (Repository-Konsolidierung 02.12.2026, tests/replay/reference/README.md).
//   node tools/replay/modern.mjs                                  compare with the reference (exit 1 on any open change)
//   node tools/replay/modern.mjs --write-review <file>            plus the changed fields of every open case, for a review
//   node tools/replay/modern.mjs --rebase --sha <commit>          next reference, only when nothing is open
//   node tools/replay/modern.mjs --rebase --sha <commit> --gold-reference
//                                                                 Arch-Paket 2 (GPT-P1-04): the first reference of a gold
//                                                                 engine (full entries, `gold: true`), from a path comparison
//                                                                 with nothing open; reserved for Paket 5 (docs/TESTS.md)
// A change of prompt fingerprints alone (same output, same world) may be accepted by a reasoned rule per purpose in
// tests/replay/reference/modern_accepted.json; every other change only with its exact new entry and a reason.
import fs from 'node:fs';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {checkEvents} from './mechanical_invariants.mjs';
import {engineAt,recordOutput,goldEngine} from './replay.mjs';
import {recording,json as goldJson} from '../gold/convert.mjs';
import {changedFields,changedPurposes,promptRuleCovers} from './modern_rules.mjs';
import {toJsonLines} from '../extract_adapter.mjs';

const root=fileURLToPath(new URL('../../',import.meta.url));
const dir=path.join(root,'tests/replay/modern');
const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const gz=name=>JSON.parse(gunzipSync(fs.readFileSync(path.join(dir,name+'.json.gz'))));
const sources=JSON.parse(fs.readFileSync(path.join(dir,'sources.json')));
const reference=path.join(root,'tests/replay/reference/modern.json');
const acceptedFile=path.join(root,'tests/replay/reference/modern_accepted.json');
const args=process.argv.slice(2), opt=f=>args.includes(f)?args[args.indexOf(f)+1]:null;
const engine=path.resolve(process.env.AVERETH_COMPARE_ENGINE || root);
const E=await engineAt(engine);
// ADAPTED MOCK (Arch-P5, as tools/replay/replay.mjs since Arch-P4): an engine of the JSON Lines contract (extract-6) plays the
// recorded extractor answers of the old contract as lines (tools/extract_adapter.mjs), and its one emergency retry answers
// in the place of a recorded repair or recovery (§13.7.4). The originals stay unchanged; the entry counts the adapted answers
const {EXTRACTOR_VERSION}=await import(pathToFileURL(path.join(engine,'src/v4/extract.js')));
const linesEngine=Number(/^extract-(\d+)/.exec(EXTRACTOR_VERSION||'')?.[1]||0)>=6;
const role=p=>linesEngine?String(p).replace(/_(?:repair|recovery|emergency)$/,''):p;
const {assertOwnership}=await import(pathToFileURL(path.join(engine,'src/v4/world.js')));
assertOwnership(true);
const pool=gz('messages'), results={}, issues=[];
const lengths=[];
for(const arm of Object.keys(sources)){
    // Arch P1C: recorded in the old coins; an engine of gold reads chat and answers value-equally adapted (convert.mjs).
    // The reference's hashes are of the old-coin outputs, so under gold every case compares as changed: what this run
    // shows then are its integrity checks (fold, validateState, persisted state, invariants)
    const raw=gz(arm), gold=goldEngine(E.content);
    const run=gold?{...raw,cases:goldJson(raw.cases),narrators:goldJson(raw.narrators)}:raw;
    const chat=gold?recording(raw.messages.map(k=>pool[k])):raw.messages.map(k=>pool[k]);
    for(const [index,answers] of Object.entries(run.cases)){
        const i=Number(index), id=arm.split('20261127-')[1]+'#'+i;
        const copy=structuredClone(chat.slice(0,i+1)), msg=copy[i];
        delete msg.extra.avereth;
        const prompts=[], calls=[], unexpected=[];
        let adapted=0;
        const llm=async req=>{
            const a=answers[calls.length];
            prompts.push([req.purpose,hash(req.messages)]);
            lengths.push([id,req.purpose,JSON.stringify(req.messages).length]);
            calls.push(req.purpose);
            if(!a || role(req.purpose)!==role(a.purpose)){
                unexpected.push(req.purpose);
                throw Object.assign(new Error('No matching physical response'),{code:'LLM_CANCELLED'});
            }
            if(linesEngine && /^extract/.test(req.purpose) && typeof a.content==='string'){
                const lines=toJsonLines(a.content);
                if(lines!==a.content) adapted+=1;
                return lines;
            }
            return a.content;
        };
        let action=null;
        if(msg.is_user){
            if(chat[i].extra.avereth.command)msg.is_system=false;
            const result=await E.runtime.prepareGenerationAsync(copy,E.content,{llm});
            action=result.action;
            if(result.context && run.narrators[index]){
                const messages=run.narrators[index].map(m=>m.content.startsWith('[AVERETH ENGINE —')?{...m,content:result.context.text}:m);
                prompts.push(['narrator',hash(messages)]);
                lengths.push([id,'narrator',JSON.stringify(messages).length]);
            }
        }else if(E.runtime.processReplyAny(copy,i,E.content).extract){
            await E.runtime.runExtraction(copy,i,E.content,llm);
        }
        const r=E.host.rec(msg);
        const before=E.host.foldChat(copy,i), after=E.host.foldChat(copy);
        assert.equal(after.errors.length,0,id+' fold');
        const problems=E.validate.validateState(after.state,E.content).filter(p=>!E.validate.validateState(before.state,E.content).includes(p));
        assert.deepEqual(problems,[],id);
        const reloaded=E.host.foldChat(JSON.parse(JSON.stringify(copy)));
        assert.equal(hash(reloaded.state),hash(after.state),id+' persisted JSON state');
        const output=recordOutput(r,{action});
        // Stored HUD receipts bind input revisions. Mechanical events must survive the same fold from disk.
        if(r) assert.equal(E.host.inputRecordError(msg,i),null,id);
        await checkEvents(E,before.state,r?.events || [],id);
        const entry={output:hash(output),world:hash(after.state),prompts,unused:Math.max(0,answers.length-calls.length),unexpected,...(adapted?{adapted}:{})};
        if (process.env.AVERETH_REPLAY_AUDIT)
            fs.appendFileSync(process.env.AVERETH_REPLAY_AUDIT, JSON.stringify({id, entry, output, events:r?.events || []})+'\n');
        results[id]=entry;
    }
}
{
    const sha=opt('--sha');
    const product=['src','content','index.js','lorebook','schemas','manifest.json'];
    const stored=fs.existsSync(reference)?JSON.parse(fs.readFileSync(reference)):null;
    // Arch P1C: a reference of old-coin outputs holds them only as hashes; an engine of gold is compared with it on what it
    // holds in the open, each case's path through the recorded answers (purposes, unused follow-ups, unexpected calls)
    const pathOnly=goldEngine(E.content) && stored && !stored.gold;
    const route=(c)=>c && {prompts:c.prompts.map((p)=>[p[0]]),unused:c.unused,unexpected:c.unexpected};
    const ref=pathOnly?{...stored,cases:Object.fromEntries(Object.entries(stored.cases).map(([id,c])=>[id,route(c)]))}:stored;
    // Arch-Paket 2 (GPT-P1-04): the full entries stay for a first gold reference; the comparison below reads the paths
    const full={...results};
    if(pathOnly) for(const id of Object.keys(results)) results[id]=route(results[id]);
    if(pathOnly) console.log('PATH ONLY — gold engine, old-coin reference: compared by path (purposes, unused, unexpected); outputs and worlds only by the integrity checks of every case. This is no state regression: a changed output or world passes unseen until a gold reference exists (Paket 5, --gold-reference)');
    const accepted=fs.existsSync(acceptedFile)?JSON.parse(fs.readFileSync(acceptedFile)):{cases:{},rules:[]};
    const open=[], byRule=[], byCase=[], knownChanged=[], knownAccepted=[];
    if(ref) for(const id of new Set([...Object.keys(results),...Object.keys(ref.cases)])){
        const a=ref.cases[id], b=results[id];
        if(JSON.stringify(a)===JSON.stringify(b)) continue;
        const fields=changedFields(a,b);
        const k=(accepted.rules||[]).findIndex(r=>promptRuleCovers(r,a,b));
        // .285: a known error's case that changed stays open unless it is reviewed one by one: its exact entry, a reason and
        // the explicit known_error mark (an extractor contract change alters every extraction prompt, these included)
        if(a && b && ref.classes?.[id]==='bekannter_fehler_akzeptiert'){
            if(accepted.cases?.[id]?.entry===hash(b) && accepted.cases[id].reason && accepted.cases[id].known_error===true) knownAccepted.push(id);
            else knownChanged.push({id,fields});
        }
        else if(a && b && k>=0) byRule.push({id,rule:k});
        else if(a && b && accepted.cases?.[id]?.entry===hash(b) && accepted.cases[id].reason) byCase.push(id);
        else open.push({id,fields,...(fields.includes('prompts')?{purposes:changedPurposes(a,b)}:{}),...(!a?{missing:'new case'}:!b?{missing:'case gone'}:{})});
    }
    const stale=Object.keys(accepted.cases||{}).filter(id=>ref && JSON.stringify(ref.cases[id])===JSON.stringify(results[id]));
    const reviewFile=opt('--write-review');
    if(reviewFile){
        const cases=Object.fromEntries([...open,...knownChanged].filter(d=>!d.missing).map(d=>[d.id,{entry:hash(results[d.id]),fields:Object.fromEntries(d.fields.map(f=>[f,results[d.id][f]])),reason:null}]));
        fs.writeFileSync(reviewFile,JSON.stringify({cases},null,1)+'\n');
        console.log('review draft written',reviewFile,Object.keys(cases).length);
    }
    if(ref){
        const kinds=open.reduce((n,d)=>{const k=d.missing||(d.fields.some(f=>f!=='prompts')?d.fields.filter(f=>f!=='prompts').join('+'):'prompts only');return {...n,[k]:(n[k]||0)+1};},{});
        console.log(`reference ${ref.sha} (${ref.engine}): ${Object.keys(results).length} cases, ${open.length} open ${JSON.stringify(kinds)}, ${byRule.length} accepted by a prompt rule, ${byCase.length} accepted with their exact entry, ${stale.length} accepted but equal, known-error cases changed ${JSON.stringify(knownChanged.map(d=>d.id))}${knownAccepted.length?`, known-error cases accepted one by one ${JSON.stringify(knownAccepted)}`:''}`);
        for(const d of open.slice(0,Number(opt('--show')||40)))console.log(JSON.stringify(d));
        if(open.length||stale.length||knownChanged.length)process.exitCode=1;
    }
    if(args.includes('--rebase')){
        const first=pathOnly && args.includes('--gold-reference');
        if(pathOnly && !first){console.error('--rebase refused: the old-coin reference is compared by path only (a first gold reference: --gold-reference)');process.exit(2);}
        if(!sha){console.error('--rebase needs --sha <product commit>');process.exit(2);}
        if(ref && (open.length||stale.length||knownChanged.length)){console.error(`--rebase refused: ${open.length} open, ${stale.length} stale, ${knownChanged.length} known-error cases changed`);process.exit(2);}
        // the reference is written only from a checkout whose product equals the named commit and has no local change
        execFileSync('git',['-C',engine,'diff','--quiet',sha,'--',...product]);
        assert.equal(execFileSync('git',['-C',engine,'status','--porcelain','--',...product]).length,0,'product files changed locally');
        // a gold engine's reference says so: later runs compare it in full (outputs, worlds, prompts), never by path
        const next={format:'avereth-modern-reference-1',sha,engine:E.version,...(goldEngine(E.content)?{gold:true}:{}),classes:ref?.classes||{},
            ...(ref?{previous:{sha:ref.sha,engine:ref.engine,accepted_by_rule:byRule.length,accepted_by_case:byCase.length,...(first?{compared:'path only'}:{})}}:{}),
            notes:ref?.notes||{},cases:first?full:results};
        fs.writeFileSync(reference,JSON.stringify(next,null,1)+'\n');
        console.log('reference written',reference,sha);
    }
    if(process.env.AVERETH_MEASURES) fs.writeFileSync(process.env.AVERETH_MEASURES,JSON.stringify(lengths));
    console.log('Cases',Object.keys(results).length,'incomplete physical paths',Object.entries(results).filter(([,v])=>v.unexpected.length).map(([id])=>id),'unused recorded follow-ups',Object.values(results).reduce((sum,v)=>sum+v.unused,0));
}
