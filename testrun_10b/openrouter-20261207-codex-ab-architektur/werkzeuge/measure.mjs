// Join each charged API attempt to its original response and to the role recorded by SillyTavern.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const [dir,engine,meter,key]=process.argv.slice(2);
const {roleOf}=await import(pathToFileURL(path.resolve(engine,'tools/st_live/live/calls.mjs')));
const read=(file)=>fs.readFileSync(file,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const run=JSON.parse(fs.readFileSync(path.join(dir,'run.json'))), digest=JSON.parse(fs.readFileSync(path.join(dir,'digest.json')));
const chat=read(path.join(dir,'chat.jsonl')).filter(m=>!m.chat_metadata), game=read(path.join(dir,'chat-completions.jsonl'));
const rec=m=>m?.extra?.avereth||{},purposeByCall=new Map(), answers=new Map();
for(const t of digest.turns){
    const p=rec(chat[t.u]),x=rec(chat[t.x]),queues={plan:p.plan?.llm,interpret:p.interp?.llm,board:p.board?.llm,
        forge:p.forge?.llm,extract:x.extraction?.llm};
    for(const [role,records] of Object.entries(queues)){
        const arr=game.filter(c=>c.turn===t.turn && c.role?.replace(/_repair$/,'')===role);
        for(const [i,c] of arr.entries()) if(records?.[i])purposeByCall.set(c.n,records[i].purpose);
    }
}
for(const c of game) if(c.response?.id) answers.set(c.response.id,c);
const raw=new Map(),resp=new Map();
for(const v of read(path.join(meter,'bodies-'+key+'.jsonl'))){
    if(v.request)raw.set(v.attempt,v.request);if(v.response!==undefined)resp.set(v.attempt,v.response);
}
const rows=read(path.join(meter,'ledger.jsonl')).filter(r=>r.run===key), booked=rows.filter(r=>r.attempt&&!r.releases);
const measured=[];
for(const r of booked){
    const b=raw.get(r.attempt), m=resp.get(r.attempt), g=answers.get(r.id),probe=b?.messages?.[0]?.content==='Reply with the single word OK.';
    const role=probe?'preflight':(g?.role || (b&&roleOf(b)) || 'unassigned');
    const purpose=g?purposeByCall.get(g.n)??g.role:null;
    const recovery=/recover/i.test(purpose||''), repaired=!!g?.repair||/(?:_repair|_review)/.test(purpose||'');
    measured.push({attempt:r.attempt,time:r.at,role,purpose,turn:g?.turn??null,repair:repaired&&!recovery,recovery,
        status:r.status??null,provider:r.provider??m?.error?.metadata?.provider_name??null,id:r.id??null,
        error:r.error??null,prompt:r.prompt??null,cached:r.cached??null,completion:r.completion??null,reasoning:r.reasoning??null,
        cost:r.cost??null,ms:r.ms??null,finish:r.finish??null});
}
const by={};
for(const x of measured){
    const g=by[x.role]??={attempts:0,successful:0,non200:0,repair:0,recovery:0,prompt:0,cached:0,completion:0,reasoning:0,cost:0,missing:{}};
    g.attempts++;
    if(x.status===200){ g.successful++;g.repair+=Number(x.repair);g.recovery+=Number(x.recovery);
        for(const k of ['prompt','cached','completion','reasoning','cost']) {if(x[k]==null)g.missing[k]=(g.missing[k]||0)+1;else g[k]+=x[k];}
    }else g.non200++;
}
const times=run.turns.map(t=>({turn:t.turn,reply:digest.turns.find(d=>d.turn===t.turn)?.reply??'none',submit:t.uiSample?.submittedAt??null,
    visible:t.uiSample?.visibleMs??null,usable:t.uiSample?.usableMs??null,runner:t.ms,player:t.decideMs}));
const sum=arr=>arr.reduce((s,n)=>s+n,0);
function dist(arr){
    const a=arr.filter(Number.isFinite).sort((a,b)=>a-b),n=a.length;
    return {n,median:n?(a[Math.floor((n-1)/2)]+a[Math.floor(n/2)])/2:null,p90:n?a[Math.ceil(n*.90)-1]:null,max:n?a[n-1]:null};
}
const result={key,run:run.runId,seed:run.seed,end:run.end,inputs:digest.turns.length,roles:by,gameHostCalls:game.length,
    payableIdentified:measured.filter(x=>x.cost!==null).length,unpriced:measured.filter(x=>x.cost===null).length,
    billed:sum(measured.map(x=>x.cost??0)),stillReserved:sum(rows.map(r=>r.hold??0)),
    sample:{visible:dist(times.filter(t=>t.reply==='narrator').map(t=>t.visible)),usable:dist(times.map(t=>t.usable)),
        usableNarrator:dist(times.filter(t=>t.reply==='narrator').map(t=>t.usable)),player:dist(times.map(t=>t.player)),
        longest:times.filter(t=>t.usable!==null).sort((a,b)=>b.usable-a.usable).slice(0,3)},times,
    host:{pageErrors:run.pageErrors,serverErrors:run.serverErrors,saveNotes:(run.notes||[]).filter(s=>/sav|persist|readback/i.test(s)),safeContinuations:run.safeContinuations??0}};
fs.writeFileSync(path.join(dir,'metrics.json'),JSON.stringify(result,null,2)+'\n');
fs.writeFileSync(path.join(dir,'provider-attempts.jsonl'),measured.map(x=>JSON.stringify(x)).join('\n')+'\n');
