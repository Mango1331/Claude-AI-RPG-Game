// Pass User33 .290 export on main. Only run in the marked ST sandbox.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { runPlaytest } from './stage_smoke.mjs';

const bytes = readFileSync(process.argv[2]);
assert.equal(createHash('sha256').update(bytes).digest('hex'),
    '8cc6a544a5180543da4701ccc731306ccf253c86bf4490f32ad5585a335ab8a1');
const archive = bytes.toString().trim().split('\n').slice(1).map(l => {
    const {mes,is_user,is_system,extra,swipe_id,swipes,swipe_info} = JSON.parse(l);
    return {name:is_user?'Player':'Avereth',mes,is_user,is_system,extra,swipe_id,swipes,swipe_info};
});

await runPlaytest(async ({page,seed,fixture,status,calls,idle,shot,check,details}) => {
    const cdp = await page.context().newCDPSession(page);
    const memory = async () => {
        await cdp.send('HeapProfiler.collectGarbage');
        const {usedSize} = await cdp.send('Runtime.getHeapUsage');
        const {nodes,jsEventListeners} = await cdp.send('Memory.getDOMCounters');
        return {heapMiB:+(usedSize/2**20).toFixed(2),nodes,jsEventListeners};
    };
    const open = '.avs-head nav [data-avs-open=atlas]', close = '#avs-back';
    const click = selector => page.locator(selector).first().click();
    const sheet = id => '.avs-world #board[data-ready="'+id+'"]';
    const wait = id => page.locator(sheet(id)).waitFor({state:'visible'});
    const has = async selector => (await page.locator('.avs-world '+selector).count()) > 0;
    async function enter() {
        if (await page.locator('#avs-enter').isVisible()) await click('#avs-enter');
        await page.locator(open).waitFor({state:'visible'});
    }
    // ST already fills Chromium's default resource-timing buffer at startup.
    const resources = [];
    page.on('request', r => {
        if (r.url().includes('/stage/world/')) resources.push(new URL(r.url()).pathname.split('/').pop());
    });
    const asset = () => resources.slice();
    const sample = async (selector,id,mode) => page.evaluate(async ({selector,id,mode}) => {
        const get = () => document.querySelector('.avs-world')?.shadowRoot;
        const el = get()?.querySelector(selector) || document.querySelector(selector);
        const frame = () => new Promise(requestAnimationFrame);
        const start = performance.now();
        el.click();
        do {
            await frame();
            const board = get()?.querySelector('#board');
            if (board?.dataset.ready === id && (!mode || board.dataset.mode === mode)) {
                await frame();
                return Math.round(performance.now()-start);
            }
        } while (performance.now()-start < 8500);
        throw Error('Atlas timeout ' + selector + ' / ' + document.querySelector('#avs-book')?.innerText);
    }, {selector,id,mode});
    const ms = details.ms = {};
    const load = async n => { await seed(archive.slice(0,n)); await enter(); };
    await load(11);
    const before = await status(), count = calls.length;
    check.lazy = !(await asset()).length;
    details.before = await memory();
    ms.first = await sample(open,'town.stadt_bild.4');
    details.firstAssets = await asset();
    check.localStart = await has('#labels .player') && !await has('[data-ready=world]');
    await click('.avs-world #crumbs button[data-id=world]');
    await wait('world');
    check.overview = await has('.player') && await has('.quest') && !await has('#save');
    await shot('world');
    await click('#book [data-id="vale"]');
    check.unvisited = await has('#board[data-ready=world]') && (await page.locator('.avs-world #caption').textContent()).includes('ersten Besuch');
    ms.political = await sample('[data-mode=pol]','world','pol');
    ms.geoWarm = await sample('[data-mode=geo]','world','geo');
    ms.land = await sample('#book [data-id="dusk"]','dusk');
    check.discovery = await has('[data-id="dusk.mossback-warrens"]') && !await has('[data-id="town.blackgate"]');
    await shot('land');
    ms.landPol = await sample('[data-mode=pol]','dusk','pol');
    ms.landGeo = await sample('[data-mode=geo]','dusk','geo');
    await click('.avs-world #plus');
    const board = page.locator('.avs-world #board');
    const b = await board.boundingBox();
    const box = () => page.locator('.avs-world #map').getAttribute('viewBox');
    const firstBox = await box();
    const x = b.x+b.width/2, y = b.y+b.height/2;
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move(x+72,y+75,{steps:10});
    await page.mouse.up();
    check.drag = await box() !== firstBox;
    await page.mouse.wheel(0,-156);
    await page.waitForTimeout(170);
    check.wheel = parseInt(await page.locator('.avs-world #scale').innerText()) > 134;
    await click('.avs-world #scale');
    ms.frames = await page.evaluate(async () => {
        const root = document.querySelector('.avs-world').shadowRoot;
        const b = root.querySelector('#board'), times=[];
        let last = await new Promise(requestAnimationFrame);
        for(let i=0;i<60;i++){
            if(i%15===0) root.getElementById(i%30===0?'plus':'minus').click();
            b.dispatchEvent(new WheelEvent('wheel',{deltaY:i%2?7:-7,clientX:410,clientY:395}));
            const now = await new Promise(requestAnimationFrame);
            times.push(Math.round(now-last)); last=now;
        }
        times.sort((a,b)=>a-b);
        return {median:times[29],p95:times[56],max:times[59]};
    });
    ms.city = await sample('#book [data-id="town.stadt_bild"]','town.stadt_bild');
    ms.district = await sample('#locate','town.stadt_bild.4');
    check.guild = await has('[data-id="town.stadt_bild.at3"] .player');
    await shot('guild');
    await click('.avs-world #quests');
    await click('.avs-world [data-track]');
    await wait('dusk-04');
    check.hunt = await has('#loose button') && (await page.locator('.avs-world #book').innerText()).includes('quarry track');
    await shot('hunt');
    await click('.avs-world #filter');
    await click('.avs-world [data-flag=goals]');
    check.filter = !await has('#loose .hot');
    await click('.avs-world #tree');
    check.tree = await has('#book .branch');
    await click('.avs-world #crumbs button[data-id=world]');
    await wait('world');
    await click(close);
    details.warm = await memory();
    const fetches = () => asset().filter(n=>n==='world-geo.webp').length;
    const previously = fetches();
    ms.reopen = [];
    for (let i=0;i<10;i++) {
        ms.reopen.push(await sample(open,'world'));
        await page.locator(close).evaluate(b=>b.click());
    }
    details.after = await memory();
    details.reuse = (await asset()).filter(n=>n.endsWith('.webp'));
    check.reuse = fetches() === previously;
    check.closed = await page.locator('.avs-world').count() === 0;
    check.readOnly = JSON.stringify(before) === JSON.stringify(await status()) && count === calls.length;
    for (const [n,id,selector] of [
        [17,'dusk-04d','[data-id="dusk.old-quarry"] .player'],
        [41,'dusk-04d','[data-id="dusk.mossback-warrens"] .player'],
        [71,'town.stadt_bild.2','.player'],
        [83,'town.stadt_bild','#loose .player'],
        [11,'town.stadt_bild.4','[data-id="town.stadt_bild.at3"] .player'],
        [3,'dusk-04a','.player'],
    ]) {
        await load(n);
        await click(open);
        await click('.avs-world #locate');await wait(id);
        const s = await status();
        check['reload'+n] = await has(selector) && s.n === n && !s.errors;
        if(n===83){
            await shot('smith');
            check.organic = (await page.locator('.avs-world #book').innerText()).includes('crossed hammer');
        }
        if(n===41){
            check.dungeonTarget = await has('[data-id="dusk.mossback-warrens"] .quest');
            await shot('dungeon');
        }
        if(n===3)check.beforeReport = !await has('[data-id="dusk.mossback-warrens"]') && !await has('.quest');
        if(n===11)check.earlier = !(await page.locator('.avs-world #book').innerText()).includes('crossed hammer') && await has('#quests');
        await click(close);
    }
    await fixture('user30',199);await enter();
    await click(open);
    await click('.avs-world #crumbs button[data-id=world]');await wait('world');
    check.alderwatch = await has('#labels [data-id=vale] .player');
    await click(close);
    await idle();
    check.noGeneration = calls.length === count;
});
