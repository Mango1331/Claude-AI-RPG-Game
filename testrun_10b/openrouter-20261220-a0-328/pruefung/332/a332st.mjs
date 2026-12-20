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
await desktop(api.url,{id:'A332-offline'},async(d,browser)=>{
    const p=d.page, issue=[], rows=[];
    p.on('pageerror',e=>issue.push(e.message));
    p.setDefaultTimeout(12000);
    const shot=async label=>p.screenshot({path:resolve(out,'ST-'+label+'.png')});
    for(const [k,width] of [['E03',1420],['D04',760],['D13',1420],['E18',760],['E46',1420],['E14',1420]]){
        await p.setViewportSize({width,height:940});
        if(k!=='E03')await d.installFixture(fixture(k));
        if(!await p.locator('#avs-stage').isVisible())await p.locator('#avs-enter').click();
        await p.locator('#avs-stage').waitFor({state:'visible'});
        await p.waitForTimeout(1000);
        await shot(k);
        const label=await p.locator('#chat .mes[is_user="true"] .mes_text').last().innerText();
        console.log(k,label.slice(0,90));
        rows.push({k,width,label});
        if(k==='E03')assert.match(label,/Link skills.*Arcane Bolt.*Heavy Slash/);
        if(k==='D04')assert.match(label,/cover an escape/);
        if(k==='E14'){
            await p.locator('[data-avs-rest]').click();
            await p.locator('#avereth-rest-start').waitFor();
            await p.locator('#avereth-rest-duration').selectOption('');
            await p.locator('#avereth-rest-minutes').fill('180');
            await p.locator('#avereth-rest-start').click();
            await p.waitForFunction(()=>SillyTavern.getContext().chat.at(-1)?.mes?.includes('Rest 180 minutes'));
            await p.waitForTimeout(800);
            assert.ok(!await p.locator('#avereth-rest-start').isVisible());
            await shot('rest');
        }
    }
    assert.deepEqual(issue,[]);
    assert.ok(!tape.fault);
    fs.writeFileSync(resolve(out,'host.json'),JSON.stringify({browser,rows,issue,requests:0},null,2)+'\n');
},fixture('E03'));
} finally {await api.close();}
