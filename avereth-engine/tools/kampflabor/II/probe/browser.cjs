const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
    const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium',headless:true,args:['--disable-dev-shm-usage']});
    try {
        const tab=await browser.newPage({viewport:{width:1250,height:940}});
        const errors=[],network=[];
        tab.on('pageerror',err=>errors.push(err.message));
        tab.on('request',req=>network.push(req.url()));
        const read=id=>tab.locator('#'+id).innerText();
        const select=(id,v)=>tab.selectOption('#'+id,v,{timeout:3000});
        const click=async id=>tab.click('#'+id,{timeout:3000});
        const go=async()=>{
            assert.ok(await tab.isEnabled('#go'),await read('forecast'));
            await click('go');
            assert.deepEqual(errors,[]);
        };
        await tab.setContent(fs.readFileSync(path.resolve(__dirname,'../Spielprobe.html'),'utf8'));
        await tab.waitForSelector('#attack option',{state:'attached',timeout:10000});
        assert.deepEqual(errors,[]);
        assert.match(await read('forecast'),/Fracht in Gefahr/);
        await select('extra','closerfoe0');
        assert.doesNotMatch(await read('forecast'),/Fracht in Gefahr/);
        await go();
        const end=await read('cards');
        assert.match(await read('cargo'),/3 \/ 3/);
        await click('undo');
        await select('extra','closerfoe0');
        await go();
        assert.equal(await read('cards'),end);
        await click('undo');
        await select('extra','closerfoe0');
        await select('when','after');
        await go();
        assert.match(await read('cargo'),/2 \/ 3/);
        await tab.locator('[data-try^=knot]').click();
        assert.match(await read('cards'),/134 \/ 215/);
        await select('attack','mage.arcane_wave'); await go(); await go();
        assert.equal(await read('round'),'Gefallen');
        await click('retry');
        await select('attack','mage.flame_lance'); await go();
        await select('target','foe1'); await go();
        await select('attack','mage.arcane_wave'); await go();
        assert.equal(await read('round'),'Sieg');
        assert.match(await read('cards'),/39 \/ 215/);
        await tab.locator('[data-try^="furt/knife"]').click();
        assert.match(await read('call'),/Zangenblitz/);
        await tab.locator('[data-try^="zoll/frost"]').click();
        const frost=await tab.locator('#attack').evaluate(el=>Array.from(el.options).find(o=>o.value.startsWith('ranger.power_shotammo')).value);
        await select('attack',frost); await select('target','foe1'); await go();
        await select('extra','kit.dagger'); await select('when','before');
        await select('attack','rogue.twin_fang'); await go();
        assert.match(await read('kit'),/precision|Dolch/);
        await click('undo');
        await select('extra','standard_arrow');await select('when','before');
        await select('attack','weapon.bow_shotstandard_arrow');await go();
        await click('retry');
        await select('attack','flee');await go();
        assert.equal(await read('round'),'Entkommen');
        for(const [order,result] of [['before','Gefallen'],['after','Sieg']]){
            await tab.locator('[data-try^="furt/book/load"]').click();
            await select('attack','mage.flame_lance');
            await select('extra','closerfoe0');
            await select('when',order);await go();
            for(let i=0;i<6 && await tab.isVisible('#form');i++){
                await select('extra','away'+await tab.inputValue('#target'));
                await select('when','after');await go();
            }
            assert.equal(await read('round'),result);
        }
        await tab.locator('[data-try*="/reed/"]').click();
        await select('attack','rogue.reedline_shotstandard_arrow');
        assert.match(await read('forecast'),/Durchdringt/);
        await go();
        assert.match(await read('events'),/umgangen/);
        await tab.locator('[data-try*="/theft/"]').click();
        await select('attack','mage.flame_lance');
        await select('extra','closerfoe0');await go();
        assert.match(await read('call'),/Kräuterraub/);
        await go();
        assert.match(await read('events'),/72 HP/);
        assert.match(await read('cargo'),/0 \/ 3/);
        await click('undo');
        await select('extra','closerfoe0');await go();
        assert.match(await read('cargo'),/2 \/ 3/);
        await tab.setViewportSize({width:375,height:840});
        for (const btn of await tab.locator('[data-try]').all()) {
            await btn.click();
            assert.equal(await tab.evaluate(()=>document.body.scrollWidth>innerWidth),false);
        }
        // Exercise every start and all rule menus. Every HUD action is revalidated by combat_view.
        const count=await tab.evaluate(()=>{
            let n=0;
            const e=id=>document.getElementById(id);
            const change=(id,key)=>{e(id).value=key; e(id).dispatchEvent(new Event('change'));};
            for (const s of [...e('site').options]) {
                change('site',s.value);
                for (const h of [...e('hero').options]) {
                    change('hero',h.value);
                    for (const m of [...e('mode').options]) {
                        change('mode',m.value); n++;
                        if (!e('attack').options.length || !e('forecast').textContent) throw Error(s.value+h.value+m.value);
                    }
                }
            }
            return n;
        });
        assert.equal(count,594);
        assert.deepEqual(errors,[]);
        assert.deepEqual(network,[]);
        console.log('OK · '+count+' starts, movement order, replay, two swarm endings, Zange, draw, refill, flee, mobile width, offline');
    } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
