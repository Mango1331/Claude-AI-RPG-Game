// View-only offline inspection of original ST archives. No provider, no new game turn.
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
assert.ok(!process.env.OPENROUTER_API_KEY && !process.env.AVERETH_RAW);
const load=name=>import(pathToFileURL(path.resolve(process.env.ENGINE,'tools/st_live/live/'+name+'.mjs')));
const {desktop}=await load('desktop');
const {read,project,compare,fold}=await load('campaign_trace');
const {gateway}=await load('campaign_calls');
const {observe,perform}=await load('stage_player');
const [file,out,...pairs]=process.argv.slice(2);
const recording=read(file);
const raw=file+'.raw.jsonl';
const text=fs.existsSync(raw)?fs.readFileSync(raw,'utf8'):gunzipSync(fs.readFileSync(raw+'.gz')).toString();
const chat=text.trim().split('\n').slice(1).map(l=>JSON.parse(l));
fs.mkdirSync(out,{recursive:true});
let calls=0;
const api=await gateway({answer(){calls++;throw Error('offline');}});
try{
 for(const pair of pairs) {
    const [m,first,last]=pair.split(',').map(Number);
    const prefix=chat.slice(0,m+1);
    const projected=[...recording.head.opening];
    for(const step of recording.steps.slice(0,first-1)) projected.splice(step.patch.from,Infinity,...step.patch.tail);
    compare('prefix',projected,project(prefix));
    await desktop(api.url,recording.head.campaign,async(d,br)=>{
        await d.page.locator('#avs-enter').click({timeout:20000});
        await d.page.waitForTimeout(3000);
        const here=async()=>compare('view unchanged',projected,project(await d.chat()));
        await here();
        console.log({m,br,state:fold(prefix),viewport:d.page.viewportSize()});
        if (first===last+1) {
            await d.page.screenshot({path:path.join(out,'M'+m+'.png')});
            await here();
        }
        for(let i=first;i<=last;i++){
            const st=recording.steps[i-1];
            assert.ok(st && !st.inputs.length && st.action.kind==='click' && st.calls.length===1 && !st.action.next);
            const view=await observe(d.page);
            try {
                const controls=view.view.controls.filter(x=>x.label===st.action.label && !x.disabled);
                assert.equal(controls.length,1,st.action.label);
                console.log(i,st.action.label);
                await perform(d.page,view,{key:controls[0].key});
            } finally {await view.handle.dispose();}
            await d.page.waitForTimeout(1200);
            await d.page.screenshot({path:path.join(out,'M'+m+'-S'+i+'.png')});
            await here();
        }
    },prefix);
    assert.equal(calls,0);
 }
} finally {await api.close();}
console.log({calls});
