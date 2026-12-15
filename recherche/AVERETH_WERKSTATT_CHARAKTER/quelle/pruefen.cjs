// Run from the research directory with playwright and Chromium available.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {createHash}=require('node:crypto');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.AVERETH_CHROMIUM_EXECUTABLE||'/usr/bin/chromium'});
 const bytes=fs.readFileSync('Avereth.html');
 const report={sha256:createHash('sha256').update(bytes).digest('hex'),browser:browser.version(),
    examples:0,forms:0,layouts:0,skills:0,checks:[],errors:[],external:[]};
 const check=s=>{report.checks.push(s);console.log(s)};
 try{
    const page=await browser.newPage({viewport:{width:1440,height:920}});
    page.setDefaultTimeout(5000);
    page.on('pageerror',e=>report.errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text().slice(0,200))});
    await page.route('**/*',r=>{
        if(r.request().url()==='https://atelier.test/')return r.fulfill({contentType:'text/html',body:bytes});
        report.external.push(r.request().url().slice(0,128));return r.abort();
    });
    const data=await (async()=>{
        await page.goto('https://atelier.test/');await page.waitForSelector('.avs-rig');
        await page.evaluate(()=>document.fonts.ready);
        return page.evaluate(()=>JSON.parse(document.querySelector('#data').textContent).states);
    })();
    const click=a=>page.locator('[data-a="'+a+'"]:visible').first().click();
    const set=(a,v)=>page.selectOption('[data-select="'+a+'"]',v);
    const txt=q=>page.locator(q).first().innerText();
    const escape=()=>page.keyboard.press('Escape');
    const rig=async f=>{
        const current=await page.locator('.actor .avs-rig').evaluate(n=>[n.dataset.rig,n.dataset.armor,n.dataset.weapon,!!n.querySelector('[data-shield]')]);
        assert.deepEqual(current,[f.archetype,f.armor,f.weapon,f.shield]);
    };
    const viewport=async (width,height)=>{await page.setViewportSize({width,height})};
    const checkWidth=async info=>{
        const bad=await page.evaluate(()=>['html','.leaf','.vista','.filters','.items','.heading','.attr','.values','.techs','dialog[open]'].flatMap(q=>
            [...document.querySelectorAll(q)].filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>[q,n.scrollWidth,n.clientWidth])));
        if(bad.length)report.errors.push([info,bad]);
        report.layouts++;
    };
    await page.fill('#draft','Mein eigener Entwurf');
    await click('inc:INT');await click('inc:INT');
    assert.match(await txt('.pill'),/8 \/ 10/);
    assert.match(await txt('.values'),/\+16/);
    await click('value:mdef');assert.match(await txt('dialog'),/Passive/);await escape();
    await click('assign');assert.match(await txt('dialog'),/Verbleibend/);await escape();
    await click('passive:1');assert.match(await txt('dialog'),/Magieabwehr/);await escape();
    await click('zodiac');assert.equal(await page.locator('.aster').count(),12);
    await click('axis:WIL');assert.equal(await page.locator('.bound').count(),3);
    await page.locator('dialog .bound button').first().click();
    assert.match(await txt('.skillDetail'),/Barriere/);
    await click('pin');await click('skill:2');assert.equal(await page.locator('.skillDetail').count(),2);
    await click('pin');await click('trace');assert.match(await txt('dialog'),/M46/);await escape();
    await page.fill('[data-search=skill]','Rimed');assert.equal(await page.locator('.skillItem').count(),1);
    await page.fill('[data-search=skill]','');await set('kind','Bewegung');assert.match(await txt('.skillDetail'),/Blink/);
    await set('kind','');await click('tab:0');assert.match(await txt('.pill'),/8 \/ 10/);
    await click('clearPoints');assert.equal(await page.locator('.links').count(),0);
    check('Punkte, Herkunft, Passive, Sternbild, Vergleich und Beleg');
    await click('slot:armor');
    assert.equal(await page.inputValue('[data-select=slot]'),'armor');
    await click('wear');await rig(data[4].worn.find(w=>w.slot==='armor').off.figure);
    await click('check');assert.equal(await page.locator('.mirror .avs-rig').count(),2);
    await escape();await click('bagReset');
    const style='.item[aria-pressed=true]';
    await page.fill('[data-search=bag]','Schild');
    await set('rank','E');await set('quality','common');
    assert.ok(await page.locator('.item').count()>0);
    await click('bagReset');await set('sort','matk');
    assert.equal(await page.locator('.item').first().getAttribute('aria-pressed'),'true');
    for(const mode of ['list','grid','tiles'])await click('layout:'+mode);
    await page.fill('[data-search=bag]','nichtvorhanden');assert.equal(await page.locator('.item').count(),0);
    await click('bagReset');
    await click('item:3');await rig(data[4].pack[3].on.figure);
    for(const i of [1,2,0]){
        await click('design:'+i);await rig(data[4].pack[3].on.figure);
        assert.equal(await page.inputValue('#draft'),'Mein eigener Entwurf');
        assert.equal(await page.locator(style).count(),1);
    }
    await click('wear');await rig(data[4].avatar);
    check('Rüstung ablegen, Anprobe, Rückkehr, Suche, Rang, Qualität, Sortierung und freier Text');
    await click('tab:3');await click('prize');await page.locator('dialog [data-a^="find:"]').click();
    assert.match(await txt('.inspection'),/Trophy/);
    await set('state','m83');await click('tab:3');
    assert.equal(await page.locator('.decision').count(),2);
    await click('time:m89');assert.equal(await page.locator('.decision').count(),0);
    await click('eventClass');assert.match(await txt('dialog'),/MATK/);await escape();
    await click('rise');assert.match(await txt('dialog'),/22/);await escape();
    await click('time:m83');assert.equal(await page.locator('.decision').count(),2);
    check('Fund, Aufstieg, offene und angenommene Klasse, Archivwechsel ohne Übernahme');
    await set('state','u61');await click('tab:2');await click('item:4');await click('check');
    assert.match(await txt('dialog'),/10 → 0/);
    assert.equal(await page.locator('dialog .impact').count(),3);await escape();
    await click('tab:1');await click('skill:2');assert.equal(await page.locator('.mark.multi').count(),1);
    await click('trace');assert.match(await txt('dialog'),/Nur das gewählte Band/);await escape();
    await click('skill:0');assert.equal(await page.locator('.mark.multi').count(),0);
    check('Häuptlingsaxt, Folgen für drei Künste und Gruppenmarke der Welle');
    for(const d of data){
        await set('state',d.id);await click('tab:0');await rig(d.avatar);
        await click('tab:2');
        for(const [i,x] of d.pack.entries()){
            if(!x.on)continue;
            await page.evaluate(i=>document.querySelector('[data-a="item:'+i+'"]').click(),i);
            await rig(x.on.figure);report.forms++;
        }
        for(const w of d.worn.filter(w=>w.off)){
            await click('slot:'+w.slot);await click('wear');await rig(w.off.figure);report.forms++;
        }
        await click('tab:1');
        for(let i=0;i<d.skills.length;i++){
            await click('skill:'+i);assert.ok((await txt('.skillDetail')).includes(d.skills[i].name));
            await page.waitForTimeout(100);report.skills++;
        }
        report.examples++;console.log(d.id,report.forms,report.skills);
    }
    check('Alle Start- und Archivfiguren, Anlege- und Ablegeproben, Aufruf aller Techniken');
    await set('state','labor');
    for(const [w,h] of [[320,720],[390,844],[736,900],[820,900],[960,768],[1024,768],[1366,768],[1440,920]]){
        await viewport(w,h);
        for(let d=0;d<3;d++){
            await click('design:'+d);
            for(let t=0;t<4;t++){await click('tab:'+t);await checkWidth([w,d,t])}
        }
        console.log('Breite',w,report.errors.length);
    }
    await viewport(320,720);
    await click('tab:0');await click('zodiac');await checkWidth(['Sternbild',320]);await escape();
    await click('tab:2');await click('check');await checkWidth(['Spiegel',320]);await escape();
    await viewport(1440,920);await click('tab:0');await page.locator('#draft').focus();await page.keyboard.type('3');
    assert.ok(await page.isVisible('.growth'));
    await page.locator('nav button').first().focus();await page.keyboard.press('3');assert.match(await txt('.skillDetail'),/Rimed Aegis/);
    await click('motion');assert.ok(await page.evaluate(()=>document.querySelector('.actor').getAnimations({subtree:true}).every(a=>a.playState==='paused')));
    await click('motion');await page.waitForTimeout(120);
    assert.ok(await page.evaluate(()=>document.querySelector('.actor').getAnimations({subtree:true}).length>0));
    check('Tasten im Feldlager, Textfokus, Bewegung und Pause');
    await page.emulateMedia({reducedMotion:'reduce'});await page.reload();await page.waitForSelector('.avs-rig');
    assert.ok(await page.evaluate(()=>document.querySelector('.actor').getAnimations({subtree:true}).every(a=>a.playState==='paused')));
    check('Reduzierte Bewegung beim Start');
    assert.deepEqual(report.external,[]);assert.deepEqual(report.errors,[]);
    check('Keine fremden Anfragen, Browserfehler oder horizontalen Überläufe der geprüften Bereiche');
    fs.writeFileSync('PRUEFUNG.json',JSON.stringify(report,null,2)+'\n');
 } finally{
    console.log(JSON.stringify(report).slice(0,1500));await browser.close();
 }
})();
