// User32 context and presentation probes. Run on a marked disposable ST via runPlaytest.
// node tools/st_live/stage_visits.mjs <User32 snapshot_02.jsonl>
import {source} from './stage_replay.mjs';
import { pathToFileURL } from 'node:url';
import { runPlaytest } from './stage_smoke.mjs';

export function visits(file) {
    const history=source(file);
    return async({page,seed,idle,status,shot,check,calls,details})=>{
        const click=selector=>page.locator(selector).click();
        const visible=selector=>page.isVisible(selector);
        const menu='.avs-interact', other='[data-actor="1"]', field='#send_textarea';
        const enter=async()=>{
            if(!await visible('#avs-stage'))await click('#avs-enter');
            await page.waitForSelector('.avs-troupe');
            await page.waitForFunction(()=>document.querySelector('#avs-pin') && document.fonts.status==='loaded');
            await page.waitForTimeout(500);
        };
        const visit=async n=>{
            await seed(history.slice(0,n+1));
            await enter();
            const r=await status();
            details[n]={revision:r.revision,events:r.events};
            check['fold'+n]=r.n===n+1 && !r.errors;
            return r.revision;
        };
        const choose=t=>page.locator(menu).getByRole('button',{name:t}).click();
        page.on('console',m=>{ if(m.text().includes('[Avereth] Bühne'))console.warn(m.text().slice(0,200)); });
        const first=await visit(6);
        await click(other);
        await page.waitForSelector(menu);
        const text=await page.innerText(menu);
        check.registration=/Registrieren.*20/.test(text) && /Ansprechen/.test(text) && /Mehr/.test(text);
        await shot('clerk');
        await page.locator('#avs-field').click({position:{x:4,y:5}});
        check.dismiss=!await visible(menu);
        await click(other);await choose('Mehr');
        check.more=await visible('#avs-book') && (await page.innerText('#avs-caption'))==='Personen';
        await click('#avs-back');
        await click(other);await choose('Ansprechen');
        check.text=(await page.inputValue(field)).includes('Clerk') && !await visible(menu) && (await status()).revision===first;
        await page.fill(field,'');
        await click('#avs-tools');
        check.tools=!await visible('#avereth-tab-travel') && !(await visible('#avereth-tab-quests')) && !(await visible('#avereth-tab-inventory'));
        await click('#avs-tools');
        await click('#avs-options');
        await page.selectOption('#avs-pace','2');
        await page.selectOption('#avs-battle','clear');
        await page.selectOption('#avs-scenery','fit');
        await click('#avs-back');
        await click('#avs-read');
        await click('#avs-exit');
        check.classic=await visible('#avereth-tab-travel') && await visible('#avereth-tab-quests') && await visible('#avereth-tab-inventory') && !await visible('#avs-stage');
        const origin=await page.evaluate(()=>SillyTavern.getContext().getCurrentChatId());
        await page.reload();
        await page.waitForFunction(()=>window.SillyTavern?.getContext().characters.some(c=>c.name==='Avereth V4'),null,{timeout:60000});
        await page.evaluate(async file=>{
            let c=SillyTavern.getContext();
            await c.selectCharacterById(String(c.characters.findIndex(x=>x.name==='Avereth V4')));
            c=SillyTavern.getContext();
            if(c.getCurrentChatId()!==file)await c.openCharacterChat(file);
        },origin);
        await idle();check.rememberExit=!await visible('#avs-stage');await enter();
        await click('#avs-options');
        check.prefs=(await page.inputValue('#avs-pace'))==='2' && (await page.inputValue('#avs-battle'))==='clear' &&
            (await page.inputValue('#avs-scenery'))==='fit' && await page.getAttribute('body','data-avs-read')==='1' && (await status()).revision===first;
        await page.selectOption('#avs-scenery','pack');await click('#avs-back');await page.locator('.avs-sheet').waitFor({state:'hidden'});await click('#avs-read');await click('#avs-read');
        await visit(14);await shot('guild');
        await visit(18);await shot('pasture');
        await click(other);const firstName=await page.getAttribute(menu,'aria-label');
        await click('[data-actor="2"]');
        check.replace=firstName!==await page.getAttribute(menu,'aria-label') && await visible(menu);
        await page.keyboard.press('Escape');
        check.escape=!await visible(menu);
        const gate=await visit(30);
        await shot('gate');await click('[data-route=door]');
        check.enterDraft=await visible('#avereth-action-clear') && (await status()).revision===gate;
        await click('#avereth-action-clear');
        await visit(38);await shot('passage');
        check.exits=await visible('[data-route=steps]') && await visible('[data-route=exit]');
        await visit(54);await shot('warden');
        await visit(58);await shot('return');
        const market=await visit(66);await shot('market');await click('[data-deal]');
        check.trade=await visible('#avs-book') && (await page.innerText('#avs-caption'))==='Handel' && (await status()).revision===market;
        check.noCalls=!calls.length;
    };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
    await runPlaytest(visits(process.argv[2]));
