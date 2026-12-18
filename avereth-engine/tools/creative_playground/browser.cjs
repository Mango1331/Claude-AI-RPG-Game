// Standalone Playwright probe for the exported artwork only. No host, server or credentials.
const {chromium}=require('playwright');
const {readFileSync}=require('node:fs');
const {resolve}=require('node:path');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');

async function inspect(browser){
    const file=resolve(process.argv[2]||'Sichtung.html');
    const page=await browser.newPage({viewport:{width:1366,height:800},reducedMotion:'reduce',offline:true});
    const errors=[];
    page.setDefaultTimeout(7500);
    page.on('pageerror',e=>errors.push(String(e).slice(0,200)));
    page.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text().slice(0,200))});
    page.on('request',r=>{
        if(!r.url().startsWith('data:')&&r.url()!==pathToFileURL(file).href)errors.push('Resource '+r.url().slice(0,100))
    });
    if(process.argv.includes('--inline'))await page.setContent(readFileSync(file,'utf8'));
    else await page.goto(pathToFileURL(file).href);
    const el=s=>page.locator(s),click=s=>el(s).click(),button=(k,i=0)=>click('[data-key="'+k+'"][data-i="'+i+'"]');
    const tab=i=>click('[data-page="'+i+'"]');
    const pick=(k,i)=>el('select[data-key="'+k+'"]').selectOption(String(i));
    const selected=k=>el('select[data-key="'+k+'"] option:checked').innerText();
    const active=k=>el('[data-key="'+k+'"].on').innerText();
    const seek=n=>el('#scrub').evaluate((e,n)=>{e.value=n;e.dispatchEvent(new Event('input'))},n);
    const frame=()=>el('#screen').evaluate(c=>{
        const tiny=document.createElement('canvas');tiny.width=96;tiny.height=60;
        const ctx=tiny.getContext('2d');ctx.drawImage(c,0,0,96,60);
        return ctx.getImageData(0,0,96,60).data.reduce((a,b)=>(a*31+b)|0,0)
    });
    const check=section=>{assert.deepEqual(errors,[]);console.log('OK',section)};
    const pt=async(x,y)=>{
        const rect=await el('#screen').boundingBox();
        return [rect.x+x*rect.width/1440,rect.y+y*rect.height/900]
    };
    await el('#splash').waitFor({state:'hidden'});
    assert.equal(await el('#play').getAttribute('aria-label'),'Abspielen');
    assert.equal(await el('#sound').getAttribute('aria-pressed'),'false');
    assert.equal(await selected('door'),'Adventurers’ Guild');
    await click('#play');
    await page.waitForFunction(()=>+document.getElementById('scrub').value>9);
    await click('#play');
    const stop=await el('#scrub').inputValue();await page.waitForTimeout(100);
    assert.equal(await el('#scrub').inputValue(),stop);
    await click('#sound');await click('#sound');
    await click('#speed');await click('#speed');
    assert.equal(await el('#speed').innerText(),'0,25×');
    await page.keyboard.press('f');assert.equal(await el('aside').isVisible(),false);
    await page.keyboard.press('Escape');assert.equal(await el('aside').isVisible(),true);
    check('Start, Motion, Transport, Ton, F/Esc');
    const levels=new Set();
    await button('level',0);
    for(let i=0;i<4;i++){
        if(i)await button('next');
        assert.equal(await active('level'),['Welt','Land','Region','Stadt'][i]);
        levels.add(await frame());
        await button('flat',i===3?2:1);assert.equal(await active('flat'),'Druck .307');
        assert.ok(!levels.has(await frame()));await button('flat',0)
    }
    assert.equal(levels.size,4);
    await button('flat',1);
    const doors=new Set();
    for(let i=0;i<7;i++){
        await pick('area',i);
        const n=await el('select[data-key="door"] option').count();
        for(let j=0;j<n;j++){
            await pick('door',j);doors.add(await selected('door'))
        }
    }
    assert.equal(doors.size,18);
    await pick('area',2);await button('sky',2);
    await page.mouse.click(...await pt(1090,442));
    assert.equal(await selected('door'),'Flint & Bell');
    await page.mouse.click(...await pt(432,416));
    assert.equal(await selected('door'),'Bell Market');
    await button('road');await seek(80);const start=await frame();await seek(662);
    assert.notEqual(start,await frame());
    assert.match(await el('#director').innerText(),/75 Minuten/);
    await button('halt');await seek(635);assert.equal(await el('#phase').innerText(),'Unterwegs');
    await seek(641);assert.equal(await el('#phase').innerText(),'Halt');
    check('Vier Ebenen, Druck, 18 Adressen, Klicks, Wegvorschau, Zwischenhalt');
    await button('level',3);await button('next');
    assert.equal(await el('h1').innerText(),'Neris');
    await seek(458);const neutral=await frame();
    await page.mouse.move(...await pt(1256,400));
    assert.notEqual(neutral,await frame());
    await button('mood',1);await button('coat',1);await button('light',1);await button('stone',1);
    await page.mouse.click(...await pt(934,680));
    assert.equal(await active('stone'),'Rubin');
    await button('view',1);await button('mode',1);await seek(787);
    const before=await frame();
    await page.mouse.move(...await pt(888,415));await page.mouse.down();
    await page.mouse.move(...await pt(746,367),{steps:6});await page.mouse.up();
    assert.equal(await active('view'),'Von Hand');assert.notEqual(before,await frame());
    await button('stone',2);await click('#pick');await button('wear');
    assert.equal(await active('stone'),'Opal');assert.equal(await active('coat'),'Seidenmantel');
    check('Porträt, Blick, Kleidung, Flügelglas, Brosche, Drehung');
    await tab(1);
    for(const n of [0,1]){
        await button('crowd',n);
        await button('art',2);
        for(const v of [10,340,520,865,231]){
            await seek(v);
            assert.equal(await el('#glass .ac-unit').count(),2+n);
            assert.equal(await el('#glass').isVisible(),true)
        }
        await button('art',1);
        assert.equal(await el('#glass .ac-unit').count(),0);
        assert.equal(await el('#scrub').inputValue(),'231')
    }
    await button('crowd',2);assert.equal(await el('[data-key="art"]').count(),2);
    const forms=new Set();
    for(let i=0;i<4;i++){
        await button('form',i);await seek(390);forms.add(await frame());
        await seek(605);forms.add(await frame())
    }
    assert.equal(forms.size,8);
    await button('mix');await pick('circle',3);await pick('shape',0);await pick('end',1);await button('ink',1);
    await seek(590);const blue=await frame();
    await click('#pick');await button('mix');await button('form',1);await tab(0);
    check('Originalbühne, Duell, Gruppe, Boss, vier Flugformen und Nachhall');
    await click('#collection');assert.equal(await el('[data-read]').count(),2);
    const [download]=await Promise.all([page.waitForEvent('download'),click('#print')]);
    assert.match(readFileSync(await download.path(),'utf8'),/Opal.*\n.*Sonnenrad.*Aschenvogel.*Eissplitter.*59 %/);
    await click('[data-read="1"]');assert.equal(blue,await frame());
    await click('#collection');await click('[data-remove="1"]');await click('[data-read="0"]');
    assert.equal(await active('view'),'Von Hand');assert.equal(await active('stone'),'Opal');
    await page.setViewportSize({width:390,height:844});
    for(let i=0;i<4;i++){
        await tab(i);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    }
    await click('#guide');await page.keyboard.press('Escape');
    check('Favoriten, Textdatei, Rücksprung, 390 px');
    await page.setViewportSize({width:1366,height:800});
    await tab(0);await button('level',3);await click('#play');
    await button('next');await button('inspect');await button('wear');
    await click('#play');
    assert.equal(await el('h1').innerText(),'Neris');
    check('Szenenblende unterbrechen, keine externen Ressourcen')
}

(async()=>{
    const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--disable-dev-shm-usage']});
    try{console.log('Chromium',browser.version());await inspect(browser)}
    finally{await browser.close()}
})().catch(err=>{console.error(err.message.slice(0,650),err.stack.split('\n').filter(l=>l.includes('browser.cjs')).join('\n'));process.exitCode=1});
