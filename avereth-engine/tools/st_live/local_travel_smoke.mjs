// Isolated ST, mock provider. Start before the return from a completed hunt.
import {loadProductContent} from '../../tests/helpers.js';
import {route,hall} from '../../tests/v4/walk_route.js';

export async function probe({page,idle,seed,shot,check,details,calls,status}) {
    const {chat} = await route(await loadProductContent(),'visited');
    await seed(chat.slice(0,23));
    if(!await page.locator('#avs-stage').isVisible())await page.click('#avs-enter');
    await page.waitForSelector('#avs-pin [data-avs-guild=travel]');
    const before = await status(), n = calls.length;
    await page.click('#avs-pin [data-avs-guild=travel]');
    check.override = await page.isVisible('#avereth-action-narrate-row');
    await shot('walk-draft');
    // The overlay can disappear between two Playwright round trips. Capture
    // both milestones in the rendering page, before sending the action.
    await page.evaluate(()=>{
        const seen = window.walkProbe = {goal:'',moved:false};
        const observer = new MutationObserver(()=>{
            const trip = document.querySelector('.avv-journey');
            if(!trip)return;
            const goal = document.querySelector('.ap-map .ap-goal');
            if(goal?.getClientRects().length && goal.innerText)seen.goal = goal.innerText;
            if(trip.dataset.result==='moved')seen.moved=true;
            if(seen.moved && seen.goal)observer.disconnect();
        });
        observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-result']});
    });
    await page.click('#avereth-action-send');
    await page.waitForFunction(()=>window.walkProbe.goal);
    await shot('walk-trip');
    await page.waitForFunction(()=>window.walkProbe.moved);
    details.animation = await page.evaluate(()=>window.walkProbe);
    check.tripMap = /Guild hall/.test(details.animation.goal);
    check.moved = details.animation.moved;
    await idle();
    const after = await status();
    details.return = {before,after};
    check.once = after.turns===1 && after.last.filter(t=>t==='scene.moved').length===1 &&
        after.last.filter(t=>t==='time.advanced').length===1 && after.place===hall && !after.errors;
    await page.evaluate(()=>SillyTavern.getContext().reloadCurrentChat());
    await idle();
    const reload = await status();
    check.reloaded = reload.revision===after.revision && !reload.errors && !await page.isVisible('.avv-journey');
    await shot('walk-hall');
    await page.click('#avs-pin [data-avs-guild=turn_in]');
    await idle();
    const paid = await status();
    details.payment = paid;
    check.paid = paid.gold===before.gold+30 && paid.last.filter(t=>t==='transaction.completed').length===1 && !paid.errors;
    check.noCalls = calls.length===n;

    // Same active stage, same choice and world. Ask for the narrated variant.
    await seed(chat.slice(0,23));
    await page.click('#avs-pin [data-avs-guild=travel]');
    await page.check('#avereth-action-narrate');
    const start = calls.length;
    await page.click('#avereth-action-send');
    await page.waitForFunction(()=>SillyTavern.getContext().chat.at(-1)?.extra?.avereth?.extraction?.status==='applied');
    await idle();
    const narrated = await status();
    details.narrated = narrated;
    check.told = calls.slice(start).map(c=>c.purpose).join(',')==='narrator,extract' &&
        narrated.place===after.place && narrated.turns===1 && !narrated.errors;
}
probe.answer = call => call.purpose==='narrator' ? 'He returns to the Guild hall.' :
    call.purpose==='extract' ? JSON.stringify({type:'answer',step:'1',with:null,met:null}) : undefined;
