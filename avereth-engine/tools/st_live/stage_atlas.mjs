// Standalone tour in the isolated ST 1.19.1 installation used by stage_smoke.
// node tools/st_live/stage_atlas.mjs <User32 snapshot_02.jsonl>
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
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
            await first('.avs-world #board[data-ready]').waitFor();
        };
        const close = () => page.keyboard.press('Escape');
        await seed(chat.slice(0,21));
        await open();
        const before = await status();
        await picture('outside');
        await click('#shortcuts button','Gilde');
        await picture('guild');
        check.fromPasture = (await first('#book .detail').innerText()).includes('Guild') && !!await page.locator('.avs-world [data-travel]').count();
        await first('.avs-world #previous').click();
        await click('#shortcuts button','Stadt');
        await picture('town');
        await click('#shortcuts button','Umland');
        await picture('region');
        await click('#shortcuts button','Ziel');
        await picture('target');
        check.turnIn = (await first('#book .detail').innerText()).includes('Guild');
        await click('#crumbs button','Valedorn');
        await picture('land');
        await first('#modes [data-mode=pol]').click();
        await picture('political');
        await first('#plus').click();
        await first('#board[data-mode=pol]').waitFor();
        await close();
        await open();
        await picture('returns');
        check.prefs = await first('#board').getAttribute('data-mode')==='pol' && (await first('#scale').innerText()).includes('133');
        await first('#scale').click();
        await click('#shortcuts button','Gilde');
        await first('.avs-world [data-travel]').click();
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
        check.room = await page.locator('#vault button').count()===5 && await page.locator('#vault svg g').count()===4;
        await close();
        await seed(chat.slice(0,69));
        await open();
        await picture('trader');
        await first('#search').fill('market district');
        await first('#search').press('Enter');
        await picture('market');
        check.previous = /market district/i.test(await first('#title').innerText());
        await page.setViewportSize({width:760,height:740});
        await picture('compact');
        check.fits = await page.evaluate(()=>{
            const b = document.querySelector('#avs-book');
            return b.clientHeight>200 && b.clientWidth>=b.scrollWidth && b.clientHeight>=b.scrollHeight;
        });
        await page.setViewportSize({width:1440,height:840});
        await first('#search').fill('Old Crown Catacombs');
        await first('#search').press('Enter');
        await picture('archive');
        check.archive = await page.locator('#vault svg g').count()===4 && !await page.locator('#vault .is-return,#vault .here').count();
        await close();
        await fixture('s01_stadt',61);
        await open();
        await click('#crumbs button','Avereth');
        await picture('world');
        check.world = await page.locator('#board[data-ready=world]').count()===1 && await page.locator('#book [data-id]').count()===7;
    };
}

// node tools/st_live/stage_atlas.mjs --user33 <User33.jsonl>
// Only the active records are copied into the marked throwaway ST. This tour
// never presses Send. A draft cannot change a location, time or event count.
export function pathsTour(file) {
    const bytes = readFileSync(file);
    assert.equal(createHash('sha256').update(bytes).digest('hex'),
        '8cc6a544a5180543da4701ccc731306ccf253c86bf4490f32ad5585a335ab8a1','Expected User33 JSONL');
    const chat = bytes.toString().trim().split('\n').slice(1).map(line=>{
        const {mes,is_user,is_system,extra,swipe_id,swipes,swipe_info}=JSON.parse(line);
        return {name:is_user?'Player':'Avereth',mes,is_user,is_system,extra,swipe_id,swipes,swipe_info};
    });
    return async ({page,seed,shot,status,calls,check,details}) => {
        const first = s=>page.locator(s).first();
        const click = (s,text)=>page.locator(s).filter({hasText:text}).first().click();
        const picture = async name=>{await page.waitForTimeout(360);await shot('paths-'+name);};
        const visit = async n=>{
            await seed(chat.slice(0,n));
            if (await first('#avs-enter').isVisible()) await first('#avs-enter').click();
            await first('.avs-doors [data-route=all]').waitFor({state:'visible'});
            return status();
        };
        const unchanged = async before=>{
            const after = await status();
            return ['n','revision','place','events','draft'].every(k=>before[k]===after[k]);
        };
        const toggle = '.avs-doors .avs-sneak input', chip = '#avereth-action-chip';
        const start = await visit(55);
        await first(toggle).check();
        await picture('quiet');
        await click('.avs-doors button','Weitergehen');
        await first(chip).waitFor({state:'visible'});
        check.quiet = /part 4 of level 1.*Leise gehen/s.test(await first(chip).innerText())
            && await first('#avereth-travel-stealth input').isChecked() && await unchanged(start);
        await picture('draft');
        await first('#avereth-action-clear').click();
        await first(toggle).waitFor({state:'visible'});
        check.reset = !await first(toggle).isChecked();
        const end = await visit(63);
        await picture('exit');
        await first(toggle).check();
        await first('[data-route=all]').click();
        await first('.avs-world [data-travel]').waitFor({state:'visible'});
        const labels = await page.locator('.avs-world [data-travel]').allTextContents();
        check.complete = labels.length===5 && ['part 3','Hinab','Zum Ausgang','Guild','Ashbridge'].every(t=>labels.some(l=>l.includes(t)));
        await picture('options');
        await first('#search').fill('Gildenhalle');
        check.filter = await page.locator('.avs-world [data-travel]').count()===1 && /Guild/.test(await first('.avs-world [data-travel]').innerText());
        await first('.avs-world #tree').click();
        check.rooms = await first('#vault button').isVisible();
        await picture('tree');
        await click('#book button:visible','Guild');
        check.tree = /Guild/.test(await first('#book .detail').innerText()) && !await first(chip).isVisible() && await unchanged(end);
        await picture('hall');
        await click('.avs-world [data-travel]','Hinaus und weiter');
        await first(chip).waitFor({state:'visible'});
        check.returnDraft = /Guild.*Leise ankommen/s.test(await first(chip).innerText())
            && await first('#avereth-travel-stealth input').isChecked() && await unchanged(end);
        await first('#avereth-action-clear').click();
        await first('.avs-head [data-avs-open=atlas]').click();
        await click('#crumbs button','Duskreach');
        await first('#history').click();
        await first('#board[data-ready=dusk]').waitFor();
        check.history = await page.locator('#book [data-place]').count()>1;
        await picture('realm');
        await first('#modes [data-mode=pol]').click();
        await first('#board[data-mode=pol]').waitFor();
        await picture('political');
        await click('#shortcuts button','Umland');
        await picture('region');
        await page.setViewportSize({width:760,height:740});
        await picture('compact');
        check.fits = await first('#avs-book').evaluate(b=>b.scrollWidth<=b.clientWidth && b.scrollHeight<=b.clientHeight);
        check.noCalls = !calls.length;
    };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href)
    await runPlaytest(process.argv[2]==='--user33' ? pathsTour(process.argv[3]) : atlasTour(process.argv[2]));
