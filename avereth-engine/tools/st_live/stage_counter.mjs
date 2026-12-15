// Callback for runPlaytest from stage_smoke.mjs. Only in its marked, disposable ST sandbox.
import assert from 'node:assert/strict';
import { exampleChat } from '../../tests/v4/counter_fixture.js';
import { loadProductContent } from '../../tests/helpers.js';
export default async function counterTour({page, seed, check, details, status, calls, idle, shot}) {
    const content=await loadProductContent();
    const open=async role=>{
        await seed(exampleChat(content,role));
        if (!await page.locator('#avs-stage').isVisible()) await page.click('#avs-enter');
        await page.waitForSelector('#avs-pools .avs-pool');
        if (await page.locator('#avs-back').isVisible()) await page.locator('#avs-back').click();
        await page.locator('nav [data-avs-open=trade]').click();
        await page.waitForSelector('.ct-main',{timeout:10000});
    };
    const player=()=>page.evaluate(async()=>{
        const {foldChat,rec}=await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const c=SillyTavern.getContext().chat, {state,errors}=foldChat(c), u=rec(c.findLast(m=>m.is_user));
        return {errors:errors.length,gold:state.entities.pc.sheet.gold,transactions:u.events.filter(e=>e.t==='transaction.completed').length,
            turns:u.events.filter(e=>e.t==='turn.begun').length,hp:state.entities.pc.sheet.hp,
            services:u.events.filter(e=>e.t==='service.granted').map(e=>e.d.service),direct:u.action_input?.tradeRoutine, pulse:u.events.find(e=>e.t==='pulse.rolled')?.d.open, panel:u.command?.panels?.[0]};
    });
    for (const [role,expected] of [['staffmaker',240],['hide buyer',915],['armorer',220],['study',310],['care',1182],['alchemist',296]]) {
        await open(role);
        const start=calls.length, n=(await status()).n;
        if (role==='staffmaker') {
            await page.click('.ct-focus button');
            assert.match(await page.locator('.ct-detail').innerText(),/Flame Lance/);
            await page.locator('.ct-qty button:last-child').first().click();
        } else if (['armorer','study','care'].includes(role)) {
            const qty=page.locator('.ct-qty button:last-child');
            await qty.first().click();
            if (role!=='care') await qty.nth(1).click();
        } else {
            const qty=page.locator('.ct-qty input');
            await qty.first().fill(role==='hide buyer'?'120':'1');
            await qty.nth(1).fill(role==='hide buyer'?'5':'3');
        }
        await shot('counter-'+role.replace(' ','-'));
        assert.equal((await player()).gold,['study','care'].includes(role)?1200:380);
        await page.locator('.ct-foot .g-primary').click({clickCount:2});
        await page.waitForFunction(count=>SillyTavern.getContext().chat.length>=count+2,n,{timeout:20000});
        await idle();
        const p=await player();
        details[role]={...p,requests:calls.slice(start).map(c=>c.purpose),reopened:await page.locator('.ct-main').isVisible()};
        console.log('counter',role,details[role]);
        assert.equal(p.errors,0);
        assert.equal(p.direct,true);
        assert.equal(p.transactions,['armorer','study'].includes(role)?2:1);
        assert.equal(p.turns,1);
        if (role==='study') assert.deepEqual(p.services,['training']);
        if (role==='care') assert.equal(p.hp,49);
        assert.equal(p.gold,expected);
        assert.equal(calls.length,start);
        assert.match(p.panel,/SYSTEM \/\/ HANDEL/);
        if (role!=='care') assert.equal(details[role].reopened,true);
        await page.evaluate(()=>SillyTavern.getContext().reloadCurrentChat());
        await idle();
        assert.deepEqual(await player(),p);
        check[role]=true;
        if (role==='staffmaker') {
            if (!await page.locator('.ct-main').isVisible()) await page.locator('nav [data-avs-open=trade]').click();
            await page.locator('.ct-nav button').nth(1).click();
            await page.locator('.ct-qty button:last-child').first().click();
            const count=(await status()).n;
            await page.locator('.ct-foot .g-primary').click();
            await page.waitForFunction(n=>SillyTavern.getContext().chat.length>=n+2,count,{timeout:20000});
            await idle();
            const sold=await player();
            details.buyback={...sold,requests:calls.slice(start).map(c=>c.purpose)};
            console.log('buyback',details.buyback);
            assert.equal(sold.gold,310);
            assert.equal(sold.transactions,1);
            assert.equal(sold.errors,0);
            check.buyback=true;
        }
        if (role==='alchemist') {
            if (!await page.locator('.ct-main').isVisible()) await page.locator('nav [data-avs-open=trade]').click();
            await page.locator('.ct-nav button').last().click();
            assert.match(await page.locator('#send_textarea').inputValue(),/I ask .*Healing Potion/);
            assert.equal(calls.length,start);
            assert.deepEqual(await player(),p);
            check.freeDraft=true;
        }
    }
}
