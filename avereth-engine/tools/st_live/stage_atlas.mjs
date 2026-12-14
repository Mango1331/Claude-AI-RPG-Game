// Standalone tour in the isolated ST 1.19.1 installation used by stage_smoke.
// node tools/st_live/stage_atlas.mjs <User32 snapshot_02.jsonl>
import { pathToFileURL } from 'node:url';
import { runPlaytest } from './stage_smoke.mjs';
import { source } from './stage_replay.mjs';

export function atlasTour(file) {
    const chat = source(file);
    return async ({page,idle,seed,fixture,status,shot,check,details}) => {
        page.setDefaultTimeout(24000);
        const first = s => page.locator(s).first();
        const click = (s,text) => page.locator(s).filter({hasText:text}).first().click();
        const picture = async name => {
            await page.waitForTimeout(390);
            await shot('r2-'+name);
        };
        const open = async () => {
            if (await first('#avs-enter').isVisible()) await page.click('#avs-enter');
            await first('.avs-head [data-avs-open=atlas]').click();
            await first('.at-home').waitFor({state:'visible'});
        };
        const close = () => page.keyboard.press('Escape');
        await seed(chat.slice(0,21));
        await open();
        const before = await status();
        await picture('outside');
        await click('.at-links button','Gilde');
        await picture('guild');
        check.fromPasture = (await first('.at-title').innerText()).includes('Guild') && !!await page.locator('.at-travel').count();
        await first('.at-back').click();
        await click('.at-links button','Stadt');
        await picture('town');
        await click('.at-links button','Umland');
        await picture('region');
        await first('.at-objective').click();
        await picture('target');
        check.turnIn = (await first('.at-title').innerText()).includes('Guild');
        await click('.at-crumb','Valedorn');
        await picture('land');
        for (const style of ['ink','sky']) {
            await first('.at-edition').selectOption(style);
            await picture(style);
        }
        await first('button[aria-label="Vergrößern"]').click();
        await close();
        await open();
        await picture('returns');
        check.prefs = (await first('.at-edition').inputValue())==='sky' && (await first('.at-scale').innerText()).includes('120');
        await first('.at-edition').selectOption('paint');
        await first('.at-scale').click();
        await click('.at-links button','Gilde');
        await first('.at-travel').click();
        await page.waitForTimeout(400);
        const after = await status();
        const chip = first('#avereth-action-chip');
        check.draft = await chip.isVisible() && (await chip.innerText()).includes('Guild') && after.draft===before.draft;
        check.noBooking = before.n===after.n && before.events===after.events && before.revision===after.revision;
        await picture('draft');
        if (check.draft && check.noBooking) {
            await first('#send_but').click();
            await page.waitForFunction(n => SillyTavern.getContext().chat.length>=n+2,before.n,{timeout:30000});
            await idle();
            const {place,typed,turns,errors} = await status();
            check.arrived = place==='loc.alderwatch.guild_hall' && typed && turns===1 && errors===0;
            details.trip = {place,typed,turns,errors};
            await picture('arrived');
        }
        await seed(chat.slice(0,57));
        await open();
        await picture('vault');
        check.room = await page.locator('.at-pin').count()===5 && await page.locator('.at-map > svg g').count()===4;
        await close();
        await seed(chat.slice(0,69));
        await open();
        await picture('trader');
        await click('.at-pane .at-row','market district');
        await picture('market');
        check.previous = (await first('.at-title').innerText()).includes('market district');
        await page.setViewportSize({width:760,height:740});
        await picture('compact');
        check.fits = await page.evaluate(()=>{
            const b = document.querySelector('#avs-book');
            return b.clientHeight>200 && b.clientWidth>=b.scrollWidth && b.clientHeight>=b.scrollHeight;
        });
        await page.setViewportSize({width:1440,height:840});
        await first('.at-search').fill('Old Crown Catacombs');
        await first('.at-search').press('Enter');
        await first('.at-open').click();
        await picture('archive');
        check.archive = await page.locator('.at-map > svg g').count()===4 && !await page.locator('.at-map .is-return,.at-map .is-here').count();
        await close();
        await fixture('s01_stadt',61);
        await open();
        await click('.at-crumb','Welt');
        await picture('world');
        check.world = await page.locator('.at-pin').count()===5;
    };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href)
    await runPlaytest(atlasTour(process.argv[2]));
