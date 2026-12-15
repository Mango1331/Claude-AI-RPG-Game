// Separate from the release tests. Run against an already assembled offline
// gallery with no real requests, saves, extension host or provider.
import {options} from '../../src/ui/stage/look.js';
import {loadPlaywright} from '../st_live/live/driver.mjs';
import {resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const dir=resolve(process.argv[2]);
const pw=loadPlaywright();
const browser=await pw.chromium.launch({executablePath:process.env.AVERETH_CHROMIUM_EXECUTABLE});
const scenes=[],errors=[];
const approved={
    'Arcane Wave':'Bodenentladung','Arcane Wave · zwei Bänder':'Bodenentladung',
    Cleave:'Fallender Bogen',Deflect:'Anheben','Razor Cut':'Quer vor der Brust',
    'Piercing Thrust':'Tief angesetzt','Long Lunge':'Sprungausfall',
    'Long Lunge · bereits nah':'Weiter Ausfall',Ausweichen:'Abtauchen'
};
try{
    const page=await browser.newPage({viewport:{width:1440,height:910}});
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text().slice(0,200));});
    page.on('requestfailed',q=>errors.push(q.url().slice(0,120)));
    await page.route('**/*',r=>{
        const url=new URL(r.request().url()),path=resolve(dir,'.'+decodeURIComponent(url.pathname));
        if(url.origin!=='https://stage.test' || !path.startsWith(dir+sep))return r.abort();
        return r.fulfill({path});
    });
    await page.goto('https://stage.test/index.html');
    const select=(id,v)=>page.selectOption('#'+id,v);
    const click=key=>page.locator(key).first().click();
    const two=()=>page.waitForFunction(()=>document.querySelector('#copy').shadowRoot.querySelector('canvas') &&
        !!document.querySelector('#live canvas') ? true:false);
    await select('compare','old');await two();
    await click('#pause');
    const pose=()=>page.locator('#live [data-joint=hand]').last().evaluate(el=>getComputedStyle(el).transform);
    const frozen=await pose();
    await page.waitForTimeout(140);assert.equal(await pose(),frozen);
    await click('#pause');
    await click('#pin');
    await page.locator('#takes button').filter({hasText:'Eissplitter'}).click();await two();
    assert.equal(await page.inputValue('#part-core'),'shard');
    assert.match(await page.innerText('#caption'),/Original/);
    await select('part-element','shadow');
    await select('part-sigil','knot');
    await select('part-trail','braid');
    await select('part-impact','vortex');
    await select('part-pose','bolt');
    await select('part-sound','none');
    await click('#parts button');await two();
    assert.match(await page.innerText('#version'),/Solo/);
    await click('#all');await click('#reset');
    assert.equal(await page.inputValue('#part-core'),'lance');
    await select('pace','3');await select('compare','old');
    await page.setViewportSize({width:390,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.setViewportSize({width:1440,height:910});
    const opts=await page.locator('#choose option').evaluateAll(o=>o.map(x=>x.value));
    for(const group of [...opts].sort((a,b)=>Number(['Figuren','Ausrüstung'].includes(b))-Number(['Figuren','Ausrüstung'].includes(a)))){
        await select('choose',group);
        const menu=page.locator('nav button');
        for(let i=0;i<await menu.count();i++){
            await menu.nth(i).click();
            const name=await page.innerText('h1');
            const takes=await page.locator('#takes button').allTextContents();
            const chosen=await page.locator('#takes button[aria-pressed=true]').allTextContents();
            if(Object.hasOwn(approved,name))assert.deepEqual(chosen,[approved[name]],name);
            else if(['Warrior','Rogue','Waffen'].includes(group))assert.deepEqual(chosen,[takes[0]],name);
            if(['Warrior','Rogue'].includes(group))assert.equal(takes.length,3,name);
            await page.waitForFunction(()=>{
                const started=root=>['motion','transit','rewards'].some(c=>root.getElementById('avs-'+c).childElementCount>0);
                return started(document) && started(document.querySelector('#copy').shadowRoot);
            },null,{timeout:15000});
            if(['Figuren','Ausrüstung'].includes(group)){
                const {costume,outfit}=await page.evaluate(([n,g])=>{
                    const s=gallery.find(row=>row.group===g&&row.name===n);
                    return {costume:s.look || {},outfit:s.hero || s.result?.cast.find(f=>f.id==='pc')};
                },[name,group]);
                const colors=Object.entries(costume).filter(([field])=>field!=='hair')
                    .map(([field,id])=>options[field].find(v=>v.id===id).color);
                for(const scene of ['#avs-body [data-continuity=pc]',
                    '#avs-motion [data-continuity=pc],.avv-hero,.avi-client']){
                    const model=page.locator(scene.split(',').map(s=>'#live '+s+' .avs-rig').join(',')).first();
                    const svg=await model.evaluate(el=>el.outerHTML,undefined,{timeout:4000});
                    if(outfit){
                        const actual=await model.evaluate(el=>[el.dataset.rig,el.dataset.weapon,el.dataset.armor,!!el.querySelector('[data-shield]')]);
                        assert.deepEqual(actual,[outfit.archetype,outfit.weapon,outfit.armor,outfit.shield],name);
                    }
                    for(const color of colors)assert.ok(svg.includes(color),[name,scene,color].join(' '));
                }
            }
            if(group==='Funde')await page.waitForTimeout(650);
            else await page.waitForFunction(()=>document.querySelector('#info').textContent.includes('beendet'),null,{timeout:80000});
            if(name==='Barriere absorbiert')assert.equal(await page.locator('#live [data-aegis]').count(),1);
            scenes.push({group,name,takes,chosen});
            console.error(scenes.length,group,name,errors.length);
            assert.deepEqual(errors,[]);
        }
    }
    assert.equal(scenes.length,94);
    for(const name of Object.keys(approved))assert.ok(scenes.some(s=>s.name===name));
}finally{
    await browser.close();
    console.log(JSON.stringify({scenes,errors},null,2));
}
