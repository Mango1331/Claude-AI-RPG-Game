// Each untouched archived player input on its own saved prefix and recorded plan response.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const [root, resultFile]=process.argv.slice(2);
const {engineAt} = await import(pathToFileURL(path.join(root,'tools/replay/replay.mjs')));
const E = await engineAt(root);
const source = path.join(root,'tests/replay');
const read = p=>JSON.parse(gunzipSync(fs.readFileSync(path.join(source,p+'.json.gz'))));
const ids = {'heron-250':[117], 'moss-242':[55], 'b16-rogue-sale':[11,25], 'b17-mage':[85], 'b17-rogue':[99], 'b17-warrior':[27,219], 'b18-warrior':[9,61,193,237,327], 'b19-rogue':[53]};
const pool=read('modern/messages');
const results=[];
for(const [id,numbers] of Object.entries(ids)) {
    const modern=!id.startsWith('b');
    const run=read(modern?'modern/openrouter-20261127-'+id:'corpus/'+id);
    const chat=modern?run.messages.map(h=>pool[h]):run.chat;
    for (const index of numbers) {
        const copy=structuredClone(chat.slice(0,index+1)), msg=copy.at(-1);
        const answers=(modern?run.cases:run.answers)[index];
        const commands=JSON.parse(answers.find(a=>a.purpose==='plan').content).commands;
        const selected=commands.find(c=>c.type==='quest.accept').quest;
        delete msg.extra.avereth;
        const calls=[];
        const res=await E.runtime.prepareGenerationAsync(copy,E.content,{llm:async req=>{
            const a=answers[calls.length];assert.equal(a.purpose,req.purpose);calls.push(req.purpose);return a.content;
        }});
        const record=E.host.rec(msg), {state,errors}=E.host.foldChat(copy);
        assert.deepEqual(errors,[]);
        const stored=E.host.foldChat(JSON.parse(JSON.stringify(copy)));assert.deepEqual(stored.state,state);
        const slip=Object.values(state.objects).filter(o=>o.kind==='document' && o.holder?.entity==='pc' && o.for_quests?.includes(selected)).map(o=>o.id);
        const active=state.quests[selected]?.status==='active';
        const accepted=record?.events?.some(e=>e.t==='quest.status' && e.d.id===selected && e.d.to==='active')||false;
        const context=Boolean(res.context?.text && res.action==='context');
        results.push({id:id+'#'+index,input:msg.mes,selected,active,accepted,slip,context,action:res.action,calls,reload:true});
    }
}
fs.writeFileSync(resultFile,JSON.stringify(results,null,2)+'\n');
console.log(results.length,'original inputs,',results.filter(x=>x.accepted && x.active && x.slip.length===1 && x.context).length,'accepted with canonical slip and released narrator context');
