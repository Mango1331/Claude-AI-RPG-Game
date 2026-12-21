// Originale nur lesen. Zweiter Parameter ist das Verzeichnis kampagnen/IrisR im D2-Archiv.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const [product,archive]=process.argv.slice(2);
const from=filename=>import(pathToFileURL(resolve(product,filename)));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const rows=(file,hash)=>{
    const bytes=gunzipSync(readFileSync(resolve(archive,file)));
    assert.equal(sha(bytes),hash);
    return bytes.toString().trim().split('\n').map(l=>JSON.parse(l));
};
const chat=rows('tape.jsonl.gz.raw.jsonl.gz','5c6a83a557b1de893939b3f56ffd136a0ff01af99edea5c37ca162037c901b3f').slice(1);
const calls=rows('tape.jsonl.gz.raw.jsonl.receipts.gz','57207f6f25b8dcd7b6bd403aba5f20c4f869c92db09456c09fe6bfa462be0ab8')
    .filter(x=>x.role==='extract' && x.id.endsWith('/6/'+x.id.split('/').at(-1)));
assert.equal(calls.length,2);
const raw=calls[0].response.text;
assert.equal(calls[1].response.text,raw);
assert.equal(sha(raw),'7e200a6c552117a9ca3c076a2f8689f7a60098f4c9807ffdd4ada6a276e8058c');
const {foldChat,rec}=await from('src/host.js');
const {loadContentPack}=await from('src/content.js');
const {validateState}=await from('src/validate.js');
const {processReplyAny,runExtraction,reopenExtraction,rereadableReply}=await from('src/v4/runtime.js');
const {extractJsonObject}=await from('src/v4/json.js');
const {actionPrefix}=await from('src/action_input.js');
const {naturalText}=await from('src/action_text.js');
const {prepareGenerationAsync}=await from('src/v4/runtime.js');
const c=await loadContentPack(n=>JSON.parse(readFileSync(resolve(product,'content',n))));
const cut=n=>structuredClone(chat.slice(0,n+1));
const checked=copy=>{
    const {state,errors}=foldChat(copy);
    assert.deepEqual(errors,[]);
    assert.deepEqual(validateState(state,c),[]);
    assert.equal(JSON.stringify(foldChat(JSON.parse(JSON.stringify(copy))).state),JSON.stringify(state));
    return state;
};
const before=checked(cut(43)),target=before.encounter.negotiation.target,original=extractJsonObject(raw).value;
const evidence=chat[44].mes.split('\n').at(-1);
assert.deepEqual([evidence,target],['The robber accepts the offer.','npc.robber_shaft']);
const evidenceFor=(evidence,member=evidence)=>({...original,evidence,members:[{id:target,evidence:member}]});
const tusk='obj.loot.old_boar.tusk.f';
const summary=s=>[s.entities.pc.sheet.hp,s.entities.pc.sheet.gold,s.objects[tusk].holder.entity,s.objects[tusk].qty,
    s.turn,s.clock.minute,s.rng.n,s.last.outcome.ended?.reason??s.encounter?.negotiation?.stage];
const originalFailed=summary(checked(cut(44))), originalDeath=summary(checked(cut(47)));
const settled=[17,0,target,2,21,822,15,'negotiated'];
const opening=mes=>{
    const copy=cut(43);
    copy.push({is_user:false,mes,extra:{}});
    assert.ok(processReplyAny(copy,44,c,{}).extract);
    return copy;
};
async function read(copy,...answers) {
    const prompts=[];
    const result=await runExtraction(copy,44,c,async m=>{
        const reply=answers[prompts.length]??answers.at(-1);
        prompts.push(m);
        return {content:typeof reply==='string'?reply:JSON.stringify(reply),finish_reason:'stop'};
    });
    const state=checked(copy),events=rec(copy[44]).events.map(e=>e.t);
    assert.ok(prompts.length<=2);
    if (!result.applied) {
        assert.deepEqual(events,['extract.failed']);
        assert.deepEqual(summary(state),originalFailed);
        assert.equal(rereadableReply(copy),44);
    } else {
        assert.equal(reopenExtraction(copy,44,c),false);
        if (state.encounter===null) {
            assert.deepEqual(summary(state),settled);
            assert.equal(events.filter(x=>x==='transaction.completed').length,1);
            assert.equal(events.filter(x=>x==='object.moved').length,1);
            assert.equal(state.entities.pc.sheet.inventory.small_pouch,1);
            assert.equal(state.entities.pc.sheet.xp,35);
            assert.equal(state.objects['obj.surrender_coin_t21'].holder.entity,target);
            assert.equal(state.objects['obj.surrender_coin_t21'].qty,50);
        }
    }
    return {applied:result.applied,error:result.failed,calls:prompts.map(m=>m.purpose),
        retry:prompts[1]?.messages.at(-1).content,events,state:summary(state),stateSha256:sha(JSON.stringify(state))};
}
const prose=chat[44].mes;
const liveCopy=opening(prose);
const first=await read(liveCopy,raw);
assert.deepEqual(rec(liveCopy[44]).extraction.raw,evidenceFor(evidence));
assert.deepEqual(first.state,settled);
assert.equal(first.calls.length,1);
for(const n of [44,46]) {
    const copy=cut(n);
    assert.ok(reopenExtraction(copy,44,c));
    assert.deepEqual(await read(copy,raw),first);
}
assert.equal(reopenExtraction(cut(47),44,c),false);
const wrong=evidenceFor(evidence,'A deal.');
const guided=await read(opening(prose),wrong,evidenceFor(evidence));
assert.match(guided.retry,/member evidence/);
assert.equal(guided.stateSha256,first.stateSha256);
const cases={};
for(const [key,text,answer] of [
    ['fremdeStimme','Gervase accepts the offer.',evidenceFor('Gervase accepts the offer.')],
    ['falscheID',prose,{...original,speaker:'npc.gervase'}],
    ['abweichenderPreis',prose+' The robber demands 60 gold.',evidenceFor(evidence)],
    ['widerspruch',prose+' The robber refuses the offer.',evidenceFor(evidence)],
    ['keinBeleg',prose,wrong],
]) {
    const result=await read(opening(text),answer);
    assert.equal(result.applied,false);
    assert.equal(result.calls.length,2);
    cases[key]=result.error;
}
const demand='The robber demands 40 gold.';
const counter=opening(demand);
const held=await read(counter,{...evidenceFor(demand),choice:'counter',terms:[{object:'coin',qty:40,mode:'offer',quote:'40 gold'}]});
assert.deepEqual(held.state,[17,50,'pc',2,21,822,15,'counter']);
const selection={id:'yes',kind:'negotiation_answer',accept:true},mes=naturalText(selection,checked(counter),c);
counter.push({is_user:true,mes,extra:{avereth_action_input:{v:1,id:'accept',revision:1,selection,mode:'hud_roleplay',base_revision:actionPrefix(counter),text:mes,generated:true}}});
await prepareGenerationAsync(counter,c,{settings:{planner:true},llm:async()=>assert.fail('unexpected call')});
const after=summary(checked(counter));
assert.equal(after[1],10);
assert.equal(after[2],'pc');
assert.equal(after.at(-1),'negotiated');
assert.equal(rec(counter.at(-1)).events.filter(e=>e.t==='transaction.completed').length,1);
console.log(JSON.stringify({source:sha(raw),fields:['HP','Gold','Hauer bei','Stück','Zug','Minute','Zufallszähler','Status'],
    originalFailed,originalDeath,first,post44and46:'identisch, ab M47 gesperrt',guided,cases,counter:{held,after}},null,2));

// Optionale Bühnenprobe mit echtem Composer und dem DOM-Spieler im lokalen Chromium.
// Der Host besteht aus dem Bühnenlabor. Es gibt keine ST-Installation und keinen Modellzugriff.
if(process.argv[4]) {
    const {testBrowser}=await from('tests/helpers/browser.js');
    const {observe,perform}=await from('tools/st_live/live/stage_player.mjs');
    const {engine}=await from('tools/st_live/live/campaign_engine.mjs');
    const {project,fold,delta,extractionCheckpoint}=await from('tools/st_live/live/campaign_trace.mjs');
    const {writeFileSync}=await import('node:fs');
    const out=process.argv[4];
    const pageSource=readFileSync(resolve(product,'tools/living_stage/index.html'),'utf8');
    const browser=await testBrowser();
    try {
        const broken=opening(prose);
        await read(broken,wrong);
        const page=await browser.newPage({viewport:{width:1440,height:900}});
        const problems=[];
        page.on('pageerror',err=>problems.push(err.message));
        const script=`
import '/src/v4/quests/index.js';
import {installActionComposer} from '/src/action_composer.js';
import {actionStatusView} from '/src/action_status.js';
import {foldChat,rec} from '/src/host.js';
import {runExtraction,reopenExtraction,rereadableReply} from '/src/v4/runtime.js';
import {loadContentPack} from '/src/content.js';
import {installStage} from '/src/ui/stage/frame.js';
import {remember} from '/src/ui/stage/preferences.js';
const {chat,raw}=await fetch('/scene.json').then(r=>r.json());
const content=await loadContentPack(n=>fetch('/content/'+n).then(r=>r.json()));
let state=foldChat(chat).state,rev=1;
const ctx={chat,chatMetadata:{},characters:[{avatar:'avereth.png',name:'Avereth V4'}],characterId:0,groupId:null,getCurrentChatId:()=>'Iris',
    eventTypes:{GENERATION_ENDED:'ge',GENERATION_STARTED:'gs',GENERATION_AFTER_COMMANDS:'ga',MESSAGE_SENT:'ms'},eventSource:{on(){}}};
const revision=()=>String(rev),common={context:()=>ctx,content:()=>content,enabled:()=>true};
const calls=[];
const composer=installActionComposer({...common,state:()=>state,revision,settings:()=>({enabled:true,actionTextMode:'hud_free'}),
    blocked:()=>null,save:async()=>{},async retry({reread}){
        if(!reread || !reopenExtraction(chat,44,content))throw Error('kein aktueller Versuch');
        await runExtraction(chat,44,content,async req=>{calls.push(req.purpose);return raw;});
        state=foldChat(chat).state;rev++;stage.schedule();
    },status:()=>actionStatusView({worldIncomplete:rereadableReply(chat)>=0,negotiation:rec(chat[44]).extraction.negotiation})});
remember('active.lab',true);
const stage=installStage({...common,composer,projection:{current:()=>({state}),revision,before:(_,index)=>foldChat(chat,index)},
    record:rec,profile:()=>'lab',phase:()=>'',planning:()=>false});
const scene=document.createElement('div');
scene.className='mes';
const reply=document.createElement('div');
reply.className='mes_text';reply.innerText=chat[44].mes;
scene.append(reply);document.querySelector('#chat').append(scene);
window.inspect=()=>({calls,chat});
`;
        await page.route('**/*',route=>{
            const url=new URL(route.request().url()),path=url.pathname;
            if(url.hostname!=='avereth.test') return route.abort();
            if(path==='/') return route.fulfill({contentType:'text/html',body:pageSource});
            if(path==='/tools/living_stage/preview.js') return route.fulfill({contentType:'text/javascript',body:script});
            if(path==='/scene.json')return route.fulfill({contentType:'application/json',body:JSON.stringify({chat:broken,raw})});
            const file=resolve(product,'.'+path);
            if(!file.startsWith(resolve(product)+'/'))return route.abort();
            try{return route.fulfill({path:file});}catch{return route.abort();}
        });
        await page.goto('http://avereth.test/');
        await page.waitForSelector('#avereth-action-retry[data-reread]',{timeout:5000});
        await page.waitForSelector('.ac-negotiation',{timeout:5000});
        await page.waitForLoadState('networkidle');
        await page.screenshot({path:resolve(out,'angebot.png')});
        const s=await observe(page);
        const button=s.view.controls.find(x=>x.reread);
        assert.equal(button.label,'Apply again');
        assert.ok(!button.disabled);
        assert.match(s.view.panel,/Enemies may strike immediately/);
        const action=await perform(page,s,{key:button.key});
        await page.waitForSelector('#avereth-action-retry',{state:'hidden',timeout:5000});
        await page.waitForLoadState('networkidle');
        const result=await page.evaluate(()=>window.inspect());
        assert.deepEqual(result.calls,['extract']);
        const done=checked(result.chat);
        assert.deepEqual(summary(done),settled);
        assert.deepEqual(problems,[]);
        const seat=project(cut(43)), failed=project(broken), success=project(result.chat);
        const step=(a,b,action,...answers)=>({action,inputs:[],calls:[{role:'player'},...answers.map(text=>({role:'extract',response:{text}}))],patch:delta(a,b),state:fold(b)});
        const steps=[step(seat,failed,{kind:'click'},JSON.stringify(wrong),JSON.stringify(wrong)),step(failed,success,action,raw)];
        assert.equal(extractionCheckpoint(seat,steps[0],false),true);
        assert.equal(extractionCheckpoint(failed,steps[1],true),false);
        const replay=await engine({head:{opening:seat},steps});
        assert.equal(replay.state,fold(success));
        writeFileSync(resolve(out,'buehne.json'),JSON.stringify({button,calls:result.calls,status:summary(done),replay,problems},null,2));
    } finally {await browser.close();}
}
