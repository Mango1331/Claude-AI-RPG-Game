import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';

const pw = loadPlaywright();
const executablePath = [process.env.AVERETH_CHROMIUM_EXECUTABLE,pw?.chromium.executablePath(),'/usr/bin/chromium']
    .find(file => file && fs.existsSync(file));
const root = new URL('../../',import.meta.url);

test('Browser | stop only on confirmation, one signal, static reduced mode, cleanup and symbolic cash', {
    skip: !pw || !executablePath ? 'Playwright/Chromium unavailable' : false,
}, async t => {
    const browser = await pw.chromium.launch({executablePath});
    t.after(()=>browser.close());
    const page = await browser.newPage({viewport:{width:472,height:370}});
    const errors = [];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',r=>{
        const path = new URL(r.request().url()).pathname;
        if(path==='/') return r.fulfill({contentType:'text/html',body:
            '<!doctype html><link rel="stylesheet" href="/src/ui/stage/voyage.css">'+
            '<link rel="stylesheet" href="/src/ui/stage/interlude.css">'+
            '<style>#avs-field {position:absolute;inset:0;container:field / size}</style><div id="avs-field"></div>'});
        if(!path.startsWith('/src/')) return r.abort();
        return r.fulfill({path:fileURLToPath(new URL(path.slice(1),root))});
    });
    await page.goto('http://avereth.test/');
    const outcomes = await page.evaluate(async () => {
        const {playVoyage} = await import('/src/ui/stage/voyage.js');
        const host = document.querySelector('#avs-field');
        const cues = [];
        let done=0;
        const api = {
            state:{entities:{pc:{sheet:{class:'mage'}}}},plan:{mode:'road',from:'start',to:'town'},
            phase:'Erzählung',sfx:(name,options)=>cues.push(options.key),onDone:()=>done++,
        };
        function reply(at,halt) {
            return {state:{scene:{at},places:{[at]:{name:at}}},events:[
                {t:'pulse.outcome',d:{open:true,halt}},{t:'scene.moved',d:{at}},
            ]};
        }
        const label = () => host.querySelector('header strong')?.textContent;
        const arrival = playVoyage(host,api);
        arrival.finish(reply('town',false));
        const reached = [label(),!!host.querySelector('.avv-stop'),cues.includes('pulse-stop')];
        arrival.cancel();
        const ctrl = playVoyage(host,api);
        const waiting = [label(),!!host.querySelector('.avv-stop')];
        ctrl.finish(reply('crossing',true));
        ctrl.finish(reply('crossing',true));
        ctrl.update('stale');
        const stop = [label(),!!host.querySelector('.avv-stop'),host.querySelector('footer span').textContent];
        host.querySelector('.avv-skip').click();
        const quiet = playVoyage(host,{...api,motion:'reduced'});
        quiet.finish(reply('crossing',true));
        const reduced = [label(),document.getAnimations().length];
        quiet.cancel();
        return {waiting,reached,stop,reduced,signals:cues.filter(c=>c==='pulse-stop').length,
            done,left:host.childElementCount,running:document.getAnimations().length};
    });
    assert.deepEqual(outcomes, {
        waiting:['Auf Erkundung',false], reached:['town',false,false],
        stop:['Reise unterbrochen',true,'crossing'], reduced:['Reise unterbrochen',0],
        signals:1,done:1,left:0,running:0,
    });
    const sales = await page.evaluate(async () => {
        const {playCounter} = await import('/src/ui/stage/interlude.js');
        const host = document.querySelector('#avs-field');
        return [5,25,75,125,-2,0].map(change=>{
            const ctrl = playCounter(host,{motion:'reduced',art:()=>''},{
                change,sale:change>0,shop:{label:'Trader'},
                goods:['tooth','hide','trophy','ration'].map(name=>({name,units:7})),
            });
            const amount = host.querySelector('.avi-caption span');
            const result = [host.querySelector('.avi-coins')?.dataset.pile || null,amount.innerText,
                host.querySelectorAll('.avi-goods svg').length,document.getAnimations().length];
            ctrl.cancel();
            return result;
        });
    });
    assert.deepEqual(sales.map(row=>row[0]),['loose','stack','heaps','hoard','loose',null]);
    for (const [i,amount] of [5,25,75,125,2,0].entries()) {
        assert.match(sales[i][1],new RegExp(amount+' gold','i'));
        assert.deepEqual(sales[i].slice(2),[3,0]);
    }
    assert.deepEqual(errors,[]);
});
