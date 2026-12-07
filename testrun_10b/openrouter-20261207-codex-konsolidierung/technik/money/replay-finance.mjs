import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
const [engine, archive] = process.argv.slice(2);
const load = name => import(pathToFileURL(path.resolve(engine, name)));
const { prepareGenerationAsync } = await load('src/v4/runtime.js');
const { foldChat, rec } = await load('src/host.js');
const { bare, content } = await load('tests/helpers/movement_chain.js');
const { nativePay } = await load('src/v4/native_pay.js');
const { applyEvent } = await load('src/state.js');
const { assertOwnership } = await load('src/v4/world.js');
assertOwnership(false);
const sha = data => createHash('sha256').update(data).digest('hex');
for (const [run, turns] of [['B2-19018-folge',[6,7,8]],['B0-19015-r1',[37]],['A0-19014',[26,27]]]) {
    const bytes = fs.readFileSync(path.join(archive,run,'chat.jsonl.xz'));
    const chat = execFileSync('xz',['-dc'],{input:bytes,maxBuffer:40e6}).toString().trim().split('\n').map(JSON.parse).filter(m=>!m.chat_metadata);
    const players = chat.flatMap((m,i)=>m.is_user?[i]:[]);
    for (const turn of turns) {
        const id=players[turn-1], orig=chat[id], ch=structuredClone(chat.slice(0,id)), pre=foldChat(ch);
        const before=pre.state, raw=rec(orig)?.plan?.raw || [], queue=[...raw], asked=[];
        if (orig.mes.startsWith('#pay ')) {
            const paid=nativePay(before,content,orig.mes), after=structuredClone(before);
            for (const e of paid.events) applyEvent(after,e);
            console.log(JSON.stringify({run,turn,archive_sha256:sha(bytes),input:orig.mes,source:'original native input',
                paid:paid.paid, coin:[before.entities.pc.sheet.coin_cp,after.entities.pc.sheet.coin_cp],
                secondaryQuote:after.offers['offer.t50.6']?.status, second:nativePay(after,content,orig.mes).paid,events:paid.events.map(e=>e.t)}));
            continue;
        }
        const msg=bare(orig);msg.is_system=false;ch.push(msg);
        const result=await prepareGenerationAsync(ch,content,{llm:async q=>{
            asked.push(q.purpose); if (!queue.length) throw Error('archived answers exhausted');
            return {content:queue.shift(),finish_reason:'stop'};
        }});
        const r=rec(ch[id]), s=foldChat(ch).state, wallet=s.entities.pc.sheet.coin_cp;
        console.log(JSON.stringify({run,turn,archive_sha256:sha(bytes),input:orig.mes,source:'unchanged archived planner responses',raw_sha256:raw.map(sha),asked,unused:queue.length,
            action:result.action,registered:!!s.guild.membership,coin:[before.entities.pc.sheet.coin_cp,wallet],error:r?.plan?.error || null,
            owned:r?.events?.filter(e=>e.t==='object.created').map(e=>e.d.object.name), turns:r?.events?.filter(e=>e.t==='outcome.recorded').map(e=>e.d.outcome.resolutions)}));
    }
}
