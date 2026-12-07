// Join each actual dispatch to the archived response, host call or direct test-player record.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
const [dir,engine,meter,key]=process.argv.slice(2);
const {roleOf}=await import(pathToFileURL(path.resolve(engine,'tools/st_live/live/calls.mjs')));
const read=file=>fs.readFileSync(file,'utf8').split('\n').filter(l=>l.trim()).map(JSON.parse);
const run=JSON.parse(fs.readFileSync(path.join(dir,'run.json'))), digest=JSON.parse(fs.readFileSync(path.join(dir,'digest.json')));
const chat=read(path.join(dir,'chat.jsonl')).filter(m=>!m.chat_metadata), game=read(path.join(dir,'chat-completions.jsonl'));
const players=read(path.join(dir,'player.jsonl')).filter(p=>Number.isInteger(p.attempt) && p.strategy);
const rec=m=>m?.extra?.avereth||{},purposeByCall=new Map();
const fingerprint=body=>createHash('sha256').update(JSON.stringify([body.model,body.messages])).digest('hex');
function indexUnique(rows,selector){
    const map=new Map();
    for(const row of rows){const k=selector(row);if(k!=null)map.set(k,map.has(k)?null:row);}
    return map;
}
const byId=indexUnique(game,c=>c.response?.id), byRequest=indexUnique(game,c=>c.request&&fingerprint(c.request));
for(const t of digest.turns){
    const p=rec(chat[t.u]),x=rec(chat[t.x]),queues={plan:p.plan?.llm,interpret:p.interp?.llm,board:p.board?.llm,forge:p.forge?.llm,extract:x.extraction?.llm};
    for(const [role,records] of Object.entries(queues)){
        const arr=game.filter(c=>c.turn===t.turn && c.role?.replace(/_(?:repair|review|recovery)$/,'')===role);
        // Missing HTTP log entries must never shift a later purpose onto an earlier request.
        if(arr.length===records?.length)for (const [i,c] of arr.entries())purposeByCall.set(c.n,records[i].purpose);
    }
}
const raw=new Map(),resp=new Map();
for(const v of read(path.join(meter,'bodies-'+key+'.jsonl'))){
    if(v.request)raw.set(v.attempt,v);if(v.response!==undefined)resp.set(v.attempt,v.response);
}
const rows=read(path.join(meter,'ledger.jsonl')).filter(r=>r.run===key), booked=rows.filter(r=>r.attempt&&!r.releases);
const measured=[];
const messageText=c=>typeof c==='string'?c:Array.isArray(c)?c.map(x=>x.text||'').join(''):'';
function matchPlayer(r, request, response){
    if (!request) return null;
    const choice=response?.choices?.[0], ans=choice ? messageText(choice.message?.content):null;
    const chars=(request.request.messages||[]).reduce((a,m)=>a+messageText(m.content).length,0);
    const exact=players.filter(p=>p.prompt_chars===chars && p.status===r.status && (p.answer??null)===ans &&
        (p.finish??null)===(choice?.finish_reason??null) && ['prompt_tokens','completion_tokens'].every(k=>
            p.usage?.[k]==null || p.usage[k]===response?.usage?.[k]));
    // player.jsonl has no response ID. Exact original answer + length + usage usually identify it.
    // The local call clock orders duplicated bodies. Never assign indistinguishable records.
    const timeMatches=records=>records.filter(p=>{
        const at=Date.parse(p.at), sent=Date.parse(request.at), end=Date.parse(r.at);
        return Number.isFinite(p.ms) && sent>=at-p.ms-100 && end<=at+100 && end>=at-p.ms-100;
    });
    if(exact.length===1 && choice) return {record:exact[0],via:'player response'};
    const timed=timeMatches(exact);
    if(timed.length===1) return {record:timed[0],via:'player response and call interval'};
    // The queue may have retried this individual request after an unbilled 429. Such dispatches
    // have no model answer of their own; attach them only to a unique matching local call interval.
    if(r.status===429 && !choice && !r.id){
        const inCall=timeMatches(players.filter(p=>p.prompt_chars===chars));
        if(inCall.length===1) return {record:inCall[0],via:'player transport interval'};
    }
    return null;
}
for(const r of booked){
    const request=raw.get(r.attempt), b=request?.request, m=resp.get(r.attempt);
    const idMatch=r.id?byId.get(r.id):null, sameRequest=b?byRequest.get(fingerprint(b)):null;
    const bodyMatch=sameRequest && (!r.id || !sameRequest.response?.id) ? sameRequest : null;
    const g=idMatch || bodyMatch, probe=b?.messages?.[0]?.content==='Reply with the single word OK.';
    const role=probe?'preflight':(g?.role || (b&&roleOf(b)) || 'unassigned');
    const player=role==='player'?matchPlayer(r,request,m):null, p=player?.record;
    const purpose=p?'player_'+p.strategy:g?purposeByCall.get(g.n)??g.role:null;
    const recovery=p?['short','minimal'].includes(p.strategy):/recover/i.test(purpose||'');
    const repair=p?['repair','shorten'].includes(p.strategy):!!g?.repair||/(?:_repair|_review)/.test(purpose||'');
    const choice=m?.choices?.[0], text=messageText(choice?.message?.content);
    measured.push({attempt:r.attempt,time:r.at,role,purpose,turn:p?.turn??g?.turn??null,
        assignedBy:player?.via??(idMatch?'host response id':bodyMatch?'unique host request':probe?'preflight':null),
        repair:repair&&!recovery,recovery,playerCause:p?.cause??null,empty:r.status===200?!text.trim():null,
        hasChoice:!!choice,status:r.status??null,provider:r.provider??m?.error?.metadata?.provider_name??null,id:r.id??null,
        error:r.error??m?.error?.message??null,prompt:r.prompt??null,cached:r.cached??null,completion:r.completion??null,reasoning:r.reasoning??null,
        cost:r.cost??null,ms:r.ms??null,finish:r.finish??choice?.finish_reason??null});
}
const by={};
for(const x of measured){
    const g=by[x.role]??={attempts:0,http200:0,successful:0,empty:0,truncated:0,non200:0,repair:0,recovery:0,prompt:0,cached:0,completion:0,reasoning:0,cost:0,missing:{}};
    g.attempts++;
    if(x.status===200){
        g.http200++; if(x.empty)g.empty++; if(x.finish==='length')g.truncated++;
        if(!x.empty && x.finish==='stop' && !x.error)g.successful++;
        g.repair+=Number(x.repair);g.recovery+=Number(x.recovery);
    }else g.non200++;
    for(const k of ['prompt','cached','completion','reasoning','cost']) {if(x[k]==null)g.missing[k]=(g.missing[k]||0)+1;else g[k]+=x[k];}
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
fs.writeFileSync(path.join(dir,'provider-attempts.jsonl'),measured.map(x=>JSON.stringify(x)+'\n').join(''));
