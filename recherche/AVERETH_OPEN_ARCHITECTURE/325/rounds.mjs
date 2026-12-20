// Aus dem Ordner avereth-engine auf A0 .325 starten
// node --input-type=module < /pfad/zu/325/rounds.mjs
import assert from 'node:assert/strict';
import {testBrowser} from './tests/helpers/browser.js';
import {lab} from './tools/living_stage/lab.mjs';

const server=await lab(), browser=await testBrowser();
try {
    for(const width of [1366,760]) for(const scene of ['duel','steel','rounds']){
        const p=await browser.newPage({viewport:{width,height:900}});
        const problems=[];
        p.on('pageerror',err=>problems.push(err.message));
        await p.route('**/*',r=>r.request().url().startsWith(server.url+'/')?r.continue():r.abort());
        p.setDefaultTimeout(9000);
        // Synthetic display sample only. Repeat a record within round 1,
        // then switch to round 2. No combat simulation or save changes.
        if(scene==='rounds')await p.route('**/sample/steel',async r=>{
            const sample=await (await r.fetch()).json();
            const outcome=sample.receipt.events.find(e=>e.t==='outcome.recorded').d.outcome;
            outcome.records=[1,1,2].map(round=>({...outcome.records[0],round}));
            await r.fulfill({json:sample});
        });
        await p.goto(server.url+'/?scene='+(scene==='rounds'?'steel':scene));
        await p.waitForSelector('body.avs-selection #avs-stage:not([hidden])');
        await p.waitForLoadState('networkidle');
        await p.click('#play');
        await p.waitForSelector('[data-duel] .ac-cinema');
        await p.click('[data-ac-skip]');
        await p.waitForSelector('.ac-results.ac-done summary');
        await p.click('.ac-results summary');
        const panel=p.locator('.ac-results details');
        const rounds=await panel.locator('li strong').allInnerTexts();
        const text=await panel.innerText();
        const overflow=await panel.evaluate(el=>el.scrollWidth-el.clientWidth);
        console.log(JSON.stringify({scene,width,rounds,text,overflow,problems}));
        assert.deepEqual(rounds,scene==='rounds'?['Round 1','Round 2']:['Opening']);
        assert.match(text,/HP /);
        assert.ok(overflow<=1);
        assert.deepEqual(problems,[]);
        await p.close();
    }
} finally {
    await browser.close();
    server.close();
}
