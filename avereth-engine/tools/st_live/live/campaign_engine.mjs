// Independent of Chromium. Replay the chat boundary once per engine input.
// The narrator's rendered ST message is input here. Exact provider requests
// (including narrator formatting) are checked separately by desktop replay.
import fs from 'node:fs';
import path from 'node:path';
import {ENGINE} from './lib.mjs';
import {loadContentPack} from '../../../src/content.js';
import {prepareGenerationAsync,processReplyAny,runExtraction,reopenExtraction} from '../../../src/v4/runtime.js';
import {compare,fold,project} from './campaign_trace.mjs';

export async function engine({head,steps}) {
    const content=await loadContentPack(async f=>JSON.parse(fs.readFileSync(path.join(ENGINE,'content',f),'utf8')));
    const chat=structuredClone(head.opening);
    let inputs=0,replies=0;
    for (const step of steps) {
        const queue=step.calls.filter(c=>!['player','narrator'].includes(c.role));
        let mismatch;
        const llm=async ({purpose})=>{
            const entry=queue.shift();
            if (!entry || (purpose!==entry.role && purpose.replace(/_(repair|recovery|emergency)$/,'')!==entry.role)) {
                mismatch=Error('wrong engine response '+step.id+' '+purpose);
                throw mismatch;
            }
            return entry.response.text;
        };
        if (step.action.reread) {
            const id=step.patch.from;
            if (!reopenExtraction(chat,id,content)) throw Error('stale reread '+step.id);
            await runExtraction(chat,id,content,llm);
            if (mismatch || queue.length) throw mismatch || Error('unused reread response '+step.id);
            compare('reread '+step.id,step.patch.tail,project(chat.slice(id)));
            compare('engine state '+step.id,step.state,fold(chat));
            continue;
        }
        chat.length=step.patch.from;
        for (const row of step.patch.tail) {
            const own=structuredClone(row), i=chat.push(own)-1;
            const record=own.extra.avereth;
            if (!record || own.avereth_inactive || own.avereth_unplayed) continue;
            delete own.extra.avereth;
            if (own.is_user) {
                own.is_system=false;
                await prepareGenerationAsync(chat,content,{settings:{runtime:'v4',planner:true,historyTurns:4},llm});
                own.is_system=row.is_system;
                inputs++;
            } else {
                const answer=processReplyAny(chat,i,content,{runtime:'v4',planner:true});
                if (answer.extract) await runExtraction(chat,i,content,llm);
                replies++;
            }
            if (mismatch) throw mismatch;
            compare('events '+step.id+' message '+i,record.events,project([own])[0].extra.avereth?.events || []);
        }
        if (queue.length) throw Error('unused engine response '+step.id);
        compare('engine state '+step.id,step.state,fold(chat));
    }
    return {inputs,replies,state:fold(chat)};
}
