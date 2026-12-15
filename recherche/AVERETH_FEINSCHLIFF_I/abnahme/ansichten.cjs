// Aus dem avereth-engine-Quellbaum auf A0, mit Playwright und Chromium.
// Lokale Darstellung zweier Testzustände, ohne ST-Speicher oder Modellzugriff.
const {chromium}=require('playwright');
const path=require('node:path');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {gunzipSync}=require('node:zlib');
const {pathToFileURL}=require('node:url');
const root=process.cwd();
(async()=>{
    const {foldChat}=await import(pathToFileURL(path.resolve('src/host.js')));
    const {scenarios}=JSON.parse(gunzipSync(fs.readFileSync('tests/ui/fixtures/scenarios.json.gz')));
    const chat=scenarios.s06_dungeon.chat;
    const {state}=foldChat(chat);
    const browser=await chromium.launch({executablePath:process.env.AVERETH_CHROMIUM_EXECUTABLE||'/usr/bin/chromium'});
    try {
        const page=await browser.newPage({viewport:{width:1152,height:680}});
        const errors=[];
        page.on('pageerror',err=>errors.push(err.message));
        await page.route('**/*',r=>{
            const u=new URL(r.request().url());
            if(u.origin!=='http://avereth.test')return r.abort();
            if(u.pathname==='/')return r.fulfill({contentType:'text/html',body:
                '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/style.css"><body class="avs-active">'+
                '<section id="avs-stage" data-motion="off" style="inset:0"><div id="avs-field" style="inset:0">'+
                '<div id="avs-land"></div><div id="avs-body"><div id="avs-scene"></div></div></div></section>'});
            if(!/^\/(src\/|content\/|style\.css$)/.test(u.pathname))return r.abort();
            return r.fulfill({path:path.join(root,u.pathname)});
        });
        await page.goto('http://avereth.test/');
        const shot=name=>page.screenshot({path:path.join(__dirname,name+'.jpg'),quality:92});
        await page.evaluate(async({state,chat})=>{
            const {setScenery}=await import('/src/ui/stage/scenery.js');
            const {mountWorldBook}=await import('/src/ui/stage/atlas.js');
            const {tableau}=await import('/src/ui/stage/surface.js');
            const {loadContentPack}=await import('/src/content.js');
            const content=await loadContentPack(n=>fetch('/content/'+n).then(r=>r.json()));
            const scene=document.getElementById('avs-scene');
            const api={state,chat,content,profile:'sichtprobe',motion:'off'};
            setScenery(document.getElementById('avs-land'),state,content);
            const fallen=structuredClone(state);
            fallen.entities.pc.status='dead';
            tableau(scene,{...api,state:fallen},{dead:true,name:'Alaric',cls:'Mage'});
            window.map=()=>{
                const sample={name:'Mondglas',kind:'item',qty:8,holder:{loc:state.scene.at},laid_by_pc:true};
                state.objects.probe={...sample,id:'probe'};
                state.objects.opaque={...sample,id:'opaque',hidden:true,name:'Geheim'};
                scene.replaceChildren();
                mountWorldBook(scene,{...api,book:'journal',placeId:{target:'journal',id:state.scene.at}});
            };
        },{state,chat});
        await page.waitForFunction(()=>document.querySelector('.avs-backdrop')?.style.getPropertyValue('--plate'));
        await page.evaluate(()=>document.fonts.ready);
        await shot('abschied');
        await page.evaluate(()=>window.map());
        await page.waitForSelector('.at-favorite');
        const text=await page.locator('.at-pane').innerText();
        assert.match(text,/8 × Mondglas/);
        assert.doesNotMatch(text,/Geheim/);
        await shot('ablage');
        assert.deepEqual(errors,[]);
    } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
