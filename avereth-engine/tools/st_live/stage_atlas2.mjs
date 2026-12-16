// Run only with runPlaytest's marked ST 1.19.1 sandbox and loopback mock.
import assert from 'node:assert/strict';
import {runPlaytest} from './stage_smoke.mjs';
import {campaign,inject} from '../../tests/v4/patch8_lib.js';
import {loadProductContent} from '../../tests/helpers.js';
import {atlasPlaces} from '../../src/v4/geography.js';
import {toJsonLines} from '../extract_adapter.mjs';

let leg=0;
const goal='town.matwick';
async function tour({page,seed,fixture,status,calls,idle,hold,shot,check,details}){
    page.setDefaultTimeout(14000);
    await page.setViewportSize({width:1550,height:940});
    const click=sel=>page.locator(sel).first().click();
    const act=name=>click('[data-a="'+name+'"]');
    const enter=async()=>{
        if(!await page.locator('#avs-stage').isVisible())await click('#avs-enter');
        await page.waitForSelector('#avs-pools .avs-char');
    };
    const board=id=>page.waitForSelector('.avs-world #board[data-ready="'+id+'"]');
    const locate=()=>click('.avs-world #locate');
    const open=()=>click('.avs-head nav [data-avs-open=atlas]');
    const book=()=>page.evaluate(async()=>{
        const {foldChat}=await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const {state:s}=foldChat(SillyTavern.getContext().chat);
        return {at:s.scene.at,paid:s.scene.passage?.paid,minute:s.clock.minute,free:s.entities.pc.sheet.free_points};
    });
    try{
        await fixture('s10_charakter');await enter();
        const free=(await book()).free;
        console.log('Atelier',free);
        await click('.avs-char');await act('inc:INT');
        await shot('points');
        await act('assign');
        await page.waitForFunction(()=>SillyTavern.getContext().chat.findLast(m=>m.is_user)?.mes.startsWith('#assign'));
        await idle();
        assert.equal((await book()).free,free-1);
        assert.equal((await status()).last.filter(t=>t==='stat.assigned').length,1);
        await click('.avr-kit [data-avs-focus=weapon]');
        await page.waitForSelector('.tryPiece');
        assert.equal(await page.locator('#lab:visible').count(),0);
        await shot('gear');
        await act('discard');await page.waitForSelector('#detail',{state:'detached'});
        check.atelier=true;
        const origin=await status(),cost=calls.length;
        await open();await click('.avs-world #quests');
        const quest='.avs-world .target [data-travel="go:loc.alderwatch.guild_hall:"]';
        await page.waitForSelector(quest);
        await shot('quest');
        await click(quest);
        await page.waitForSelector('.avs-world',{state:'detached'});
        assert.equal((await status()).revision,origin.revision);
        assert.equal(calls.length,cost);
        check.questDraft=true;
        const g=await campaign(await loadProductContent(),{seed:2});
        const s=g.state();
        const events=[{t:'place.updated',d:{id:'loc.crownheart',set:{known:'reported'}}}];
        for(const id of ['town.raft-end',goal]){
            const a=atlasPlaces.get(id);
            events.push({t:'place.created',d:{place:{id,name:a.name,kind:a.kind,parent:a.realm,realm:a.realm,tags:[],known:'reported',atlas:id}}});
        }
        events.push({t:'entity.updated',d:{id:'pc',set:{sheet:{...s.entities.pc.sheet,free_points:2}}}});
        inject(g,events);
        await seed(g.chat.map(m=>({...m,name:m.is_user?'Alaric':'Avereth'})));
        await enter();
        const start=await status(),before=calls.length;
        console.log('Start',start.place);
        assert.equal(start.place,s.scene.at);
        await click('#avs-options');
        await page.selectOption('#avs-minimap','small');
        await click('#avs-back');
        await page.waitForSelector('.ap-map .ap-chart');
        const t=performance.now();
        await click('.ap-chart');await locate();await board('vale-09c');
        details.locateMs=Math.round(performance.now()-t);
        await click('#nearby summary');await shot('start');
        const neighbor=page.locator('#nearby button:not([data-id^="vale-09"])').first();
        const key=await neighbor.getAttribute('data-id');await neighbor.click();await board(key);
        details.neighbor=key;
        assert.equal((await status()).revision,start.revision);
        check.borders=true;
        const select=async()=>{
            await click('.avs-world button[data-id="vale"]');await board('vale');
            await click('.avs-world #book button[data-id="'+goal+'"]');await board(goal);
            const go='.avs-world [data-travel="go:'+goal+':"]';
            await page.waitForSelector(go);
            await shot(leg?'continue':'target');
            await click(go);
        };
        await select();
        assert.equal((await status()).revision,start.revision);
        assert.equal(calls.length,before);
        check.mapDraft=true;
        const send=async shotName=>{
            const n=(await status()).n;
            const t=performance.now();
            hold('narrator');
            try{
                await click('#send_but');
                await page.waitForSelector('.ap-chart:has-text("simuliert") .ap-arrow');
                details[shotName+'Ms']=Math.round(performance.now()-t);
                assert.match(await page.innerText('.ap-chart'),/Kronstraße · simuliert/);
                const wake=page.locator('.ap-wake');
                const d=await wake.getAttribute('d');
                await page.waitForTimeout(2250);
                assert.notEqual(await wake.getAttribute('d'),d);
                await shot(shotName);
                if(leg===2){
                    await click('.avs-char');await act('inc:INT');await act('assign');
                    await page.waitForSelector('[data-a=unreserve]');
                    assert.equal((await book()).free,2);
                    await shot('reserved');
                }
            }finally{hold(null);}
            await page.waitForFunction(n=>SillyTavern.getContext().chat.length>=n+2,n);
            if(leg===2)await page.waitForFunction(()=>SillyTavern.getContext().chat.findLast(m=>m.is_user)?.mes.startsWith('#assign'));
            await idle();
            console.log('Reise',leg,await book(),(await status()).user,calls.map(c=>c.purpose));
            if(leg===1)assert.equal((await status()).extraction,'applied');
            else{
                assert.equal((await book()).free,1);
                assert.equal(await page.evaluate(()=>SillyTavern.getContext().chat.filter(m=>m.is_user && m.mes.startsWith('#assign')).length),1);
                check.reserved=true;
            }
        };
        leg=1;
        await send('road');
        const pause=await book();
        assert.equal(pause.paid,87);
        assert.equal(pause.minute-s.clock.minute,87);
        await page.waitForSelector('.ap-chart:has-text("Halt")');
        await shot('halt');
        await page.evaluate(async()=>{const c=SillyTavern.getContext();await c.saveChat();await c.reloadCurrentChat();});
        await idle();await enter();
        assert.deepEqual(await book(),pause);
        await click('.ap-chart');await locate();await board('vale-09c');
        await select();
        leg=2;
        await send('resume');
        const end=await book();
        assert.equal(end.at,goal);
        assert.equal(end.minute-s.clock.minute,175);
        assert.equal(end.paid,undefined);
        assert.equal((await status()).errors,0);
        await page.waitForSelector('.avv-journey',{state:'detached'});
        await open();await locate();await board(goal);await shot('city');
        await click('#book button[data-id="town.matwick.1"]');
        await board('town.matwick.1');
        await click('#book button[data-id="town.matwick.at6"]');
        await page.waitForSelector('[data-travel="go:loc.town.matwick.at6:"]');
        await shot('inn');
        check.publicDirectory=true;
        check.road=check.continue=check.clock=true;
        details.minutes=[pause.minute-s.clock.minute,end.minute-pause.minute];
        details.requests=calls.slice(before).map(c=>c.purpose);
    }catch(error){
        console.error('Atlas II',await status(),await book(),calls.map(c=>c.purpose));
        await shot('failure');
        throw error;
    }
}
tour.windows=[{when:'Reise: Matwick',open:true,kind:'danger'},{when:'Weiter nach Matwick',open:false}];
tour.answer=call=>{
    if(!leg)return;
    if(call.purpose==='narrator')return leg===1?'A fallen tree blocks the road. You stop.':'You enter Matwick and see the main square.';
    if(call.purpose==='extract')return toJsonLines(JSON.stringify({scene:'here',expected:{1:{arrived:leg===2,at:leg===2?goal:null,with:null}},deltas:[]}));
};
await runPlaytest(tour);
