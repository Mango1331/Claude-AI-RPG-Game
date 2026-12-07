import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const root = path.resolve(process.argv[2]);
const load = name => import(pathToFileURL(path.resolve(root,name)));
const {engineAt,loadRun} = await load('tools/replay/replay.mjs');
const {financeText} = await load('tools/replay/contract_f.mjs');
const {content, host, runtime} = await engineAt(root);
for (const [label,i] of [['b17-warrior',143],['b19-warrior',163],['b18-warrior',177],['b19-warrior',333]]) {
    const run = loadRun(label,path.join(root,'tests/replay/corpus'));
    const chat = run.chat.slice(0,i+1), own=structuredClone(chat[i]); chat[i]=own; if (own.is_system && own.extra?.avereth?.command) own.is_system=false; delete own.extra.avereth;
    const before=host.foldChat(chat,i).state, asked=[], repair=[], raw=run.answers[i];
    const res = await runtime.prepareGenerationAsync(chat,content,{type:'normal',settings:{},llm:async q=>{
        const next=raw[asked.length]; asked.push(q.purpose);
        if(q.purpose==='plan_repair') repair.push(q.messages?.at(-1)?.content?.split('\n').filter(line=>line.includes('seq')||line.includes('offer')).slice(-5));
        if (!next || next.purpose!==q.purpose) throw Error('replay: no archived answer for '+q.purpose);
        return {content:financeText(next.content,q.purpose,before,content,{message:own.mes}),finish_reason:'stop'};
    }});
    const rec=host.rec(own), state=host.foldChat(chat).state;
    console.log(JSON.stringify({id:label+'#'+i,input:own.mes,raw_sha256:raw.map(a=>createHash('sha256').update(a.content).digest('hex')),
        asked,repair,action:res.action,err:rec?.plan?.error,panels:rec?.command?.panels || res?.panels || [],details:rec?.interp?.errors || rec?.plan?.errors, report:rec?.events?.find(e=>e.t==='outcome.recorded')?.d?.outcome?.resolutions,
        coin:[before.entities.pc.sheet.coin_cp,state.entities.pc.sheet.coin_cp],events:rec?.events?.map(e=>[e.t,e.d?.what || e.d?.object?.name || e.d?.service?.what || ''])}));
}
