// Isolated ST, mocked local-only gateway rejects every generation request.
import fs from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
const [dir,out]=process.argv.slice(2);
fs.mkdirSync(out,{recursive:true});
const {desktop}=await import(resolve('tools/st_live/live/desktop.mjs'));
const {gateway}=await import(resolve('tools/st_live/live/campaign_calls.mjs'));
const tape={totals:{calls:0},answer(){throw Error('Generation forbidden');}};
function fixture(k){
    const archived=JSON.parse(gunzipSync(fs.readFileSync(resolve(dir,'logs',k+'.json.gz'))));
    return archived.chat.map((m,i)=>{
        const send_date=new Date(Date.UTC(2026,0,1,0,i)).toISOString();
        return {...m,send_date,name:m.is_user?'Alaric':m.is_system?'Avereth System':'Avereth Engine Test v4',
            ...(!m.is_user && {swipe_id:0,swipes:[m.mes],swipe_info:[{send_date,extra:m.extra}]})};
    });
}
const api=await gateway(tape);
try {
await desktop(api.url,{id:'A332-outfit'},async(d,browser)=>{
    const p=d.page, issue=[], rows=[];
    p.on('pageerror',e=>issue.push(e.message));
    p.setDefaultTimeout(12000);
    const shot=async label=>p.screenshot({path:resolve(out,'ST-'+label+'.png')});
    await p.setViewportSize({width:1420,height:940});
    if(!await p.locator('#avs-stage').isVisible())await p.locator('#avs-enter').click();
    await p.locator('#avs-stage').waitFor({state:'visible'});
    const text=fixture('E46').at(-2).mes;
    await p.locator('#send_textarea').fill(text);
    await p.locator('#send_but').click();
    await p.waitForFunction(()=>SillyTavern.getContext().chat.at(-1)?.mes?.includes('SYSTEM // OUTFIT'));
    await p.waitForTimeout(900);
    await shot('E46-new');
    const before=(await d.chat()).at(-2);
    assert.equal(before.mes,text);
    const read=async()=>await p.locator('#chat .mes[is_user="true"] .mes_text').last().innerText();
    const label=await read();
    const panel=await p.locator('#chat .mes .mes_text').last().innerText();
    assert.match(label,/Armor.*chainmail/);
    assert.equal(panel.match(/stealth agi/gi)?.length,1);
    assert.match(panel,/Sprint 0 → 5 STA/);
    assert.doesNotMatch(panel,/combat sprint/);
    await d.reload();
    await p.waitForTimeout(750);
    const after=(await d.chat()).at(-2);
    assert.equal(after.mes,text);
    assert.equal(await read(),label);
    assert.deepEqual(after.extra.avereth.events,before.extra.avereth.events);
    assert.deepEqual(issue,[]);
    assert.ok(!tape.fault);
    fs.writeFileSync(resolve(out,'outfit.json'),JSON.stringify({browser,label,panel,identicalOnReload:true,issue,requests:0},null,2)+'\n');
},fixture('E46').slice(0,-2));
} finally {await api.close();}
