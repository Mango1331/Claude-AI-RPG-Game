const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {createHash}=require('node:crypto');
const {createServer}=require('node:http');
const shots=process.argv.includes('--bilder');
const gearShots=process.argv.includes('--ausruestung');
const viewportOnly=process.argv.includes('--breiten');
const historical=process.argv.includes('--inhalt');
(async()=>{
 const bytes=fs.readFileSync('Heldenatelier.html');
 const server=createServer((req,res)=>{
    if(req.url!=='/')return res.writeHead(204).end();
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(bytes);
 });
 const browser=await chromium.launch({executablePath:process.env.AVERETH_CHROMIUM_EXECUTABLE||'/usr/bin/chromium'});
 const report={sha256:createHash('sha256').update(bytes).digest('hex'),browser:browser.version(),
    examples:0,forms:0,skills:0,layouts:0,checks:[],errors:[],external:[]};
 const check=s=>{report.checks.push(s);console.log(s)};
 try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const url='http://127.0.0.1:'+server.address().port+'/';
    const page=await browser.newPage({viewport:{width:1440,height:920}});
    page.setDefaultTimeout(7500);
    page.on('pageerror',e=>report.errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text().slice(0,200))});
    page.on('request',req=>{if(req.url()!==url)report.external.push(req.url().slice(0,128))});
    await page.goto(url);await page.waitForSelector('.avs-rig');await page.evaluate(()=>document.fonts.ready);
    const data=await page.evaluate(()=>JSON.parse(document.querySelector('#data').textContent).states);
    const click=a=>page.locator('[data-a="'+a+'"]:visible').last().click();
    const set=(a,v)=>page.selectOption('[data-select="'+a+'"]',v);
    const txt=q=>page.locator(q).first().innerText();
    const close=()=>page.keyboard.press('Escape');
    const vp=(width,height)=>page.setViewportSize({width,height});
    const capture=async (name,delay=600)=>{
        if(!shots&&!(gearShots&&['Inventar','Liste','Vergleich','Montur','AnprobeSchmal'].includes(name)))return;
        await page.waitForTimeout(delay);
        await page.screenshot({path:'saga/ansichten/'+name+'.jpg',quality:92,fullPage:name!=='AnprobeSchmal'});
    };
    const rig=async (f,selector='.actor .avs-rig')=>{
        const current=await page.locator(selector).evaluate(n=>[n.dataset.rig,n.dataset.armor,n.dataset.weapon,!!n.querySelector('[data-shield]')]);
        assert.deepEqual(current,[f.archetype,f.armor,f.weapon,f.shield]);
    };
    const proposed='.mirror>div:last-child .avs-rig';
    const original='.mirror>div:first-child .avs-rig';
    const apply=page.getByRole('button',{name:'Änderungen übernehmen',exact:true});
    const at=k=>page.locator('.place[data-slot="'+k+'"]');
    const tryOn=x=>click('try:'+x.anchor);
    const single=async x=>{
        const change=x.on||x.off;
        await rig(change.figure,proposed);
        const values=await page.locator('dialog [data-value]').evaluateAll(rows=>Object.fromEntries(
            rows.map(row=>[row.dataset.value,row.querySelector('b').textContent.split(' → ').at(-1)])));
        for(const [k,n] of Object.entries(change.values))assert.equal(values[k],String(n),x.name+' '+k);
        report.forms++;
    };
    async function bounds(tag){
        const issues=await page.evaluate(()=>['html','header','nav','nav button','.sections','.sections button','.sagaStage','.sagaPage','.thumbs','.sagaScroll','.tileGrid','.leaf','.vista','.filters','.items','.heading','.attr','.values','.techs','dialog[open]','.quick','.starTabs','.outfit','.outfitBody','.socketList','.fittingEffects','.pieceList','.fittingBar','.choosePlace','.tryPiece'].flatMap(q=>
          [...document.querySelectorAll(q)].filter(n=>n.scrollWidth>n.clientWidth+2||n.classList.contains('sagaStage')&&n.scrollHeight>n.clientHeight+2)
            .map(n=>[q,n.scrollWidth-n.clientWidth,n.scrollHeight-n.clientHeight])));
        if(issues.length){report.errors.push([tag,issues]);console.log(tag,JSON.stringify(issues))}
        report.layouts++;
    }
    if(shots)fs.mkdirSync('saga/ansichten',{recursive:true});
    if(!historical){
        for(const [w,h] of [[320,720],[360,800],[390,844],[520,780],[735,811],[736,900],[820,900],[960,768],[1024,768],[1181,768],[1366,768],[1440,920]]){
            await vp(w,h);
            const press=a=>page.evaluate(a=>document.querySelector('[data-a="'+a+'"]').click(),a);
            await press('tab:3');await press('page:0');
            await bounds(w+' Saga');
            for(let i=1;i<=3;i++){await press('page:'+i);await bounds(w+' Buch '+i)}
            await press('page:0');
            for(let i of [4,0,1,2]){await press('tab:'+i);await bounds(w+' Ansicht '+i)}
            await press('check');await bounds(w+' Anprobe');
            await press('place:armor');await press('try:'+data.at(-1).pack[2].anchor);
            await press('place:offhand');await press('try:'+data.at(-1).pack[3].anchor);
            await bounds(w+' Kombination');
            assert.ok(await page.evaluate(()=>{
                const rect=s=>document.querySelector(s).getBoundingClientRect();
                const next=rect('.fittingBag'),btn=rect('[data-a=apply]');
                return btn.bottom<=innerHeight && btn.top>0 &&
                    (next.left>=rect('.socketList').right-1 || next.top>=rect('.socketList').bottom-1);
            }),w+' Plätze und Bestätigung');
            if(w<=950){
                await click('jump');
                await page.waitForFunction(()=>document.querySelector('.jump').textContent.includes('Plätze'));
                await click('jump');
                await page.waitForFunction(()=>document.querySelector('.outfitBody').scrollTop===0);
            }
            await close();
            if(w===320||w===736||w===1440){
                await press('tab:0');await press('zodiac');await bounds(w+' Attribute');
                await press('sky:family');await bounds(w+' Familien');await press('sky:line');await bounds(w+' Evolution');await close();
            }
            console.log('Breite',w,report.errors.length);
        }
        check('Zwölf Fenstergrößen, fünf Bereiche, vier Chronikseiten, Anprobe und drei gemeinsame Wechsel');
        await page.reload();await page.waitForSelector('.sagaStage');
    }
    if(!viewportOnly){
        const long=data.at(-1),end=long.book.at(-1).rows.at(-1),staff=long.book[0].rows[1],linn=long.book.at(-1).rows[0];
        await capture('Saga');
        assert.equal(await page.locator('.memory').count(),5);
        assert.equal(await page.locator('.leaflet').count(),8);
        await vp(390,844);await capture('Schmal');await vp(1440,920);
        await page.fill('#draft','Die erste Fähre');
        await click('keep:'+end.id);await click('keep:'+linn.id);
        await click('chapter:0');await click('entry:'+staff.id);
        assert.match(await txt('dialog'),/verkauft/);assert.equal(await page.locator('dialog [data-a^="find:"]').count(),0);
        await click('keep:'+staff.id);await capture('Weidenstab');await close();
        await click('page:1');await capture('Taten');assert.equal(await page.locator('.tile').count(),14);
        await click('page:2');await capture('Klassenweg');assert.equal(await page.locator('.memory').count(),4);
        await click('page:3');await capture('Schatzbuch');
        assert.equal(await page.locator('.tileGrid').first().locator('.tile').count(),3);
        await click('entry:'+end.id);await click('locate:'+end.id);
        assert.match(await txt('.caption'),/Wo der Fluss beginnt/i);
        await page.fill('[data-search=history]','Weidenstab');
        assert.equal(await page.locator('.inspectMemory').count(),1);
        await click('clearHistory');await set('theme','companion');
        assert.equal(await page.locator('.inspectMemory').count(),4);
        await click('clearHistory');await click('revision');await click('replace');
        assert.match(await txt('.sagaPage'),/Floß der Heimkehrer/);
        assert.doesNotMatch(await txt('.sagaPage'),/letzte Überfahrt/i);
        assert.equal(await page.locator('[data-a="keep:'+linn.id+'"][aria-pressed=true]').count(),1);
        await click('tab:2');await click('item:0');await click('keep:'+long.pack[0].anchor);
        await click('tab:3');await click('page:3');
        assert.equal(await page.locator('.tileGrid').first().locator('.tile').count(),3);
        await click('entry:'+long.pack[0].anchor);await click('find:0');
        assert.match(await txt('.inspect'),/Nachtglas/);
        assert.equal(await page.inputValue('#draft'),'Die erste Fähre');
        await page.reload();await page.waitForSelector('.sagaStage');
        await click('page:3');
        assert.equal(await page.locator('.tileGrid').first().locator('.tile').count(),3);
        assert.doesNotMatch(await txt('.tileGrid'),/letzte Überfahrt/i);
        await click('keep:'+long.pack[0].anchor);
        assert.equal(await page.locator('.tileGrid').first().locator('.tile').count(),2);
        await set('state','u61');await click('page:3');
        assert.doesNotMatch(await txt('.sagaPage'),/Linn|Weidenstab/);
        await click('page:0');await capture('Ashbridge');assert.match(await txt('.sagaPage'),/Palisade Chief/);
        const trophy=data[1].book.flatMap(b=>b.rows).find(e=>e.item);
        await click('entry:'+trophy.item);await page.locator('dialog [data-a^="find:"]').click();
        assert.match(await txt('.inspection'),/Trophy/);
        check('Kapitel, Klassenweg, Themen, Suche, Erinnerungen, Wegwechsel, Verkauf, Wiederladen und getrennte Kampagnen');
        await click('tab:2');await click('bagReset');await click('item:4');await click('check');
        assert.match(await txt('dialog'),/85,375 → 75,375/);
        assert.equal(await page.locator('dialog b.weaker').count(),3);
        assert.equal(await page.locator('dialog .mirror .avs-rig').count(),2);
        assert.equal(await page.locator('dialog b.weaker').first().evaluate(n=>getComputedStyle(n).color),'rgb(255, 136, 133)');
        await capture('Vergleich');await close();
        await click('tab:0');await click('inc:INT');await click('inc:WIL');await click('assign');
        assert.match(await txt('dialog'),/Verbleibend/);await close();await capture('Punkte');
        await click('value:mdef');assert.match(await txt('dialog'),/Passive/);await close();
        await click('clearPoints');await click('slot:armor');await click('remove:armor');
        assert.match(await at('armor').innerText(),/→ Ablegen/);await close();
        await set('state','m83');await click('tab:3');await click('offers');
        assert.equal(await page.locator('dialog .decision').count(),2);await close();
        await click('tab:0');await click('zodiac');await click('sky:line');
        assert.equal(await page.locator('.ancestry').count(),0);await close();
        await click('tab:3');await click('offers');await click('time:m89');
        assert.equal(await page.locator('.offers').count(),0);
        const evolution=data[3].book.at(-1).rows[0].id;
        await click('keep:'+evolution);
        await set('state','m83');await click('page:3');assert.doesNotMatch(await txt('.sagaPage'),/Ascendant Flame Lance/);
        await set('state','m89');await click('page:3');assert.match(await txt('.tileGrid'),/Ascendant Flame Lance/);
        check('Ein späterer Stern bleibt beim Lesen einer früheren Archivaufnahme unsichtbar und auf der späteren Seite erhalten');
        await click('tab:0');await click('zodiac');await click('sky:line');
        assert.equal(await page.locator('.ancestry').count(),1);await capture('Evolution');
        await page.locator('dialog .ancestry button').click();
        assert.match(await txt('.skillDetail'),/Ascendant Flame Lance/);
        assert.equal(await page.locator('.math[open]').count(),0);await page.locator('.math summary').click();
        assert.equal(await page.locator('.math[open]').count(),1);
        check('Rote Verluste der Axt, Ablegen, Punkte, Herkunft, Angebote und erst nach der Wahl die Evolution');
        await set('state','mira');await click('tab:4');await capture('Buehne');
        await page.locator('#draft').focus();await page.keyboard.type('3');
        assert.ok(await page.isVisible('.quick'));await page.fill('#draft','');await page.locator('nav button').first().focus();
        await page.keyboard.press('2');assert.match(await txt('.skillDetail'),/Arcane Wave/);
        await page.waitForFunction(()=>document.querySelector('.actor').getAnimations({subtree:true})[0]?.currentTime>=1500);
        await click('motion');await capture('Kunst');
        assert.ok(await page.evaluate(()=>document.querySelector('.actor').getAnimations({subtree:true}).every(a=>a.playState==='paused')));
        await click('motion');await click('pin');await click('skill:2');assert.equal(await page.locator('.skillDetail').count(),2);
        await click('pin');await click('zodiac');await click('axis:WIL');assert.equal(await page.locator('.bound').count(),3);
        await capture('Attribute');await click('sky:family');await click('family:Schutz');
        await capture('Familien');assert.ok(await page.locator('.bound').count()>=3);await close();
        await click('tab:2');await page.fill('[data-search=bag]','Weidenstab');
        assert.equal(await page.locator('.item').count(),0);
        await click('bagReset');await click('item:0');await capture('Inventar');await click('layout:list');await capture('Liste');
        for(const [w,h] of [[320,720],[736,900],[1181,768],[1440,920]]){
            await vp(w,h);await bounds(w+' Liste');await click('layout:tiles');
            await bounds(w+' Karten');await click('layout:list');
        }
        await page.fill('[data-search=bag]','Plattenpanzer');await set('rank','E');await set('quality','superior');
        assert.equal(await page.locator('.item').count(),1);
        await set('sort','atk');assert.equal(await page.locator('.inspect .rankSeal').count(),1);
        assert.equal(await page.locator('.inspect .qualitySeal').count(),1);
        await click('check');await rig(long.avatar,original);await close();await rig(long.avatar);
        await click('tab:0');await click('passive:1');assert.match(await txt('dialog'),/Magieabwehr/);await close();
        check('Tasten außerhalb des Freitexts, Pause, Vergleich, Sternbild, Filter und Passiv');
        for(const d of data){
            await set('state',d.id);await click('tab:0');await rig(d.avatar);
            await click('tab:2');
            for(const [i,x] of d.pack.entries()){
                if(!x.on)continue;
                await page.evaluate(i=>document.querySelector('[data-a="item:'+i+'"]').click(),i);
                await page.locator('[data-a=check]').evaluate(b=>b.click());
                await rig(d.avatar,original);await single(x);
                await close();
            }
            for(const w of d.worn.filter(w=>w.off)){
                await click('slot:'+w.slot);await click('remove:'+w.slot);await single(w);await close();
            }
            await click('tab:1');
            for(let i=0;i<d.skills.length;i++){
                await click('skill:'+i);assert.ok((await txt('.skillDetail')).includes(d.skills[i].name));
                await page.waitForTimeout(70);report.skills++;
            }
            report.examples++;console.log(d.id,report.forms,report.skills);
        }
        check('Anlegen und Ablegen sowie Bewegungskarten in allen acht Beispielen');
        // Only the explicit commit may publish an outfit. Reopen via several
        // routes to exercise the sheet, the inventory and the book's anchors.
        await vp(1440,920);await set('state','u61');await click('tab:2');
        await click('item:4');await click('check');await apply.click();
        await rig(data[1].pack[4].on.figure);
        await click('tab:0');await click('slot:weapon');
        assert.equal(await at('weapon').locator('strong').innerText(),data[1].pack[4].name);
        assert.equal(await apply.isDisabled(),true);
        assert.match(await txt('.pieceList'),/Starter Arcane Staff/);
        await click('remove:weapon');await apply.click();
        await click('slot:weapon');assert.equal(await at('weapon').locator('strong').innerText(),'Leer');
        assert.equal(await page.locator('.takeOff').count(),0);
        await tryOn(data[1].pack[4]);await click('discard');
        await click('slot:weapon');assert.equal(await at('weapon').locator('strong').innerText(),'Leer');
        await close();
        check('Einzelwechsel, Ablegen, leere Plätze, Verwerfen und bestätigter Zustand nach Rückkehr');

        await set('state','labor');await click('tab:2');
        assert.equal(await page.locator('.item').count(),98);
        await click('outfit');assert.equal(await apply.isDisabled(),true);
        assert.equal(await page.locator('.tryPiece').count(),data[4].pack.filter(x=>x.on&&x.slot==='weapon').length);
        await page.fill('dialog input','Küste');await page.selectOption('dialog select','matk');
        const found=data[4].pack.filter(x=>x.on&&x.slot==='weapon'&&x.name.includes('Küste'));
        assert.equal(await page.locator('.tryPiece').count(),found.length);
        const first=found.sort((a,b)=>(b.matk||0)-(a.matk||0))[0];
        await page.locator('.tryPiece').first().click();
        assert.equal(await at('weapon').locator('strong').innerText(),'→ '+first.name);
        await close();await click('tab:4');await click('tab:2');await click('outfit');
        assert.equal(await page.locator('.modified').count(),0);
        await rig(data[4].avatar,original);await rig(data[4].avatar,proposed);
        await close();
        check('98 Positionen, Platzfilter, Suche und Sortierung, Esc und Rückkehr ohne Übernahme');

        await set('state','mira');await click('item:0');
        const [staffPiece,,plate,shield]=long.pack;
        await click('keep:'+staffPiece.anchor);
        await click('check');
        await click('place:armor');await tryOn(plate);
        await click('place:offhand');await tryOn(shield);
        const combo={...staffPiece.on.figure,armor:plate.on.figure.armor,shield:true};
        await rig(combo,proposed);await rig(long.avatar,original);await rig(long.avatar);
        const values=async()=>page.locator('.fittingEffects>.valueLine').evaluateAll(rows=>
            rows.map(r=>[...r.children].map(c=>c.textContent).join(' ')));
        assert.deepEqual(await values(),['MATK 28 → 39 +11','DEF 8 → 26 +18','MDEF 13 → 20 +7']);
        assert.equal(await page.locator('dialog .impact').count(),6);
        assert.match(await txt('.fittingEffects'),/93,5 → 104,5/);
        assert.equal(await page.locator('.modified').count(),3);
        await capture('Montur');await vp(380,800);await capture('AnprobeSchmal');await vp(1440,920);
        await page.locator('details[data-info=passives] summary').click();
        assert.equal(await page.locator('.passiveLine:visible').count(),3);
        assert.match(await txt('.fittingEffects'),/Magieabwehr \+4/);
        await click('undo:armor');
        assert.equal(await page.locator('.modified').count(),2);
        assert.deepEqual(await values(),['MATK 28 → 39 +11','DEF 8 → 14 +6','MDEF 13 → 18 +5']);
        await click('place:armor');await tryOn(plate);
        await click('remove:armor');assert.match(await at('armor').innerText(),/→ Ablegen/);
        await tryOn(plate);await apply.click();
        assert.equal(await txt('#status'),'3 Änderungen übernommen');
        await rig(combo);
        assert.equal(await page.locator('.item').count(),79);
        await click('tab:0');await rig(combo);
        assert.match(await txt('.values'),/39/);
        await click('tab:1');await rig(combo);
        assert.match(await txt('.skillDetail'),/104,5/);
        await click('tab:3');await rig(combo);await click('page:3');await click('entry:'+staffPiece.anchor);
        await page.locator('dialog [data-a="slot:weapon"]').click();
        assert.equal(await apply.isDisabled(),true);
        await rig(combo,original);await rig(combo,proposed);
        assert.equal(await at('armor').locator('strong').innerText(),plate.name);
        assert.equal(await at('offhand').locator('strong').innerText(),shield.name);
        await click('remove:weapon');await click('place:offhand');await click('remove:offhand');
        await page.locator('.leave').click();await click('tab:2');await click('outfit');
        await rig(combo,original);await rig(combo,proposed);
        await close();await set('state','labor');await rig(data[4].avatar);await set('state','mira');await rig(combo);
        check('Gemeinsamer Wechsel, Teilrücknahme, Passive, Fähigkeitswerte, Sterne und getrennte Beispielstände');
        await page.emulateMedia({reducedMotion:'reduce'});await page.reload();await page.waitForSelector('.avs-rig');
        await rig(long.avatar);
        assert.ok(await page.evaluate(()=>document.querySelector('.actor').getAnimations({subtree:true}).every(a=>a.playState==='paused')));
        check('Reduzierte Bewegung beim Start');
        await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('disabled')}}));
        await page.reload();await click('keep:'+linn.id);await click('page:3');
        assert.match(await txt('.storage'),/Fenster/);
        assert.equal(await page.locator('.tileGrid').first().locator('.tile').count(),1);
        check('Gesperrter lokaler Speicher fällt auf Markierungen im geöffneten Fenster zurück');
    }
    assert.deepEqual(report.external,[]);assert.deepEqual(report.errors,[]);
    if(!viewportOnly&&!historical)fs.writeFileSync('saga/PRUEFUNG.json',JSON.stringify(report,null,2)+'\n');
 } finally{
    console.log(JSON.stringify(report).slice(0,1500));server.close();await browser.close();
 }
})();
