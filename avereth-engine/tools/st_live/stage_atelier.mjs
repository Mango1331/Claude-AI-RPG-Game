// Isolated runPlaytest callback. ST owns saving and reloading the disposable chat.
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {exampleChat} from '../../tests/v4/counter_fixture.js';
import {loadProductContent} from '../../tests/helpers.js';
import assert from 'node:assert/strict';

export default async function({page,seed,fixture,check,details,status,calls,idle,shot}) {
    const click=sel=>page.locator(sel).first().click();
    const act=name=>click('[data-a="'+name+'"]');
    const esc=()=>page.keyboard.press('Escape');
    const enter=async()=>{
        if(!await page.locator('#avs-stage').isVisible())await click('#avs-enter');
        await page.waitForSelector('#avs-pools .avs-char');
    };
    const open=async key=>{
        const start=performance.now();
        await click(key==='character'?'.avs-char':'nav [data-avs-open="'+key+'"]');
        await page.waitForSelector('#lab .folio');
        details[key]=Math.round(performance.now()-start);
    };
    page.on('console',m=>{if(/Avereth.*Buch/.test(m.text()))console.log(m.text())});
    await fixture('s10_charakter');await enter();
    const before=await status(),cost=calls.length;
    await open('character');await shot('character');
    await act('tab:1');await act('skill:2');await act('pin');await act('skill:3');await shot('spellbook');
    await act('zodiac');await act('sky:line');
    assert.match(await page.locator('.lineSky').innerText(),/Ascendant Flame Lance/);
    await esc();await act('tab:3');await shot('history');
    await click('.memory .saveMark');await act('page:3');await shot('stars');await esc();
    await open('spellbook');await act('learn');await page.waitForSelector('.bb-lesson');await esc();await esc();
    await open('inventory');await act('layout:list');await shot('inventory');
    await act('itemActions');await page.waitForSelector('.bb-emblem');await esc();
    await act('layout:tiles');await act('layout:grid');await esc();
    await click('.avr-kit [data-avs-focus=weapon]');
    await click('.tryPiece');await act('place:armor');await act('remove:armor');await shot('preview');
    await act('undo:armor');await act('discard');await page.waitForSelector('#detail',{state:'detached'});
    assert.deepEqual(await status(),before);
    await click('.avr-kit [data-avs-focus=armor]');
    assert.equal(await page.locator('.place.modified').count(),0);
    await act('remove:armor');await act('place:weapon');await click('.tryPiece');
    await act('apply');
    await page.waitForFunction(n=>SillyTavern.getContext().chat.length>n,before.n);
    await idle();
    const after=await status();
    assert.equal(after.errors,0);
    assert.equal(after.last.filter(t=>t==='item.equipped').length,2);
    assert.equal(after.gold,before.gold);
    await page.evaluate(()=>SillyTavern.getContext().reloadCurrentChat());
    await idle();await enter();
    await open('character');
    assert.match(await page.locator('[data-a="slot:weapon"]').getAttribute('title'),/Starter Arcane Staff/i);
    assert.match(await page.locator('[data-a="slot:armor"]').getAttribute('title'),/Leer/);
    await act('tab:3');await act('page:3');assert.equal(await page.locator('.saveMark[aria-pressed=true]').count(),1);
    await esc();
    await click('nav [data-avs-open=atlas]');await page.waitForSelector('.avs-world');await esc();
    await click('.avr-kit [data-avs-focus=weapon]');
    await click('.tryPiece');await act('apply');await page.waitForFunction(n=>SillyTavern.getContext().chat.length>n,after.n);
    await idle();
    assert.equal((await status()).last.filter(t=>t==='item.equipped').length,1);
    await open('character');await act('inc:INT');await act('assign');
    await page.waitForFunction(()=>SillyTavern.getContext().chat.findLast(m=>m.is_user)?.mes.startsWith('#assign'));
    await idle();assert.ok((await status()).last.includes('stat.assigned'));
    check.pointsAndSingleChange=true;
    await seed(exampleChat(await loadProductContent(),'staffmaker'));await enter();
    await click('nav [data-avs-open=trade]');await page.waitForSelector('.ct-main');await esc();
    await open('inventory');await esc();
    check.atlasAndTrade=true;

    // Explicit stress data in the disposable test chat only.
    const big=JSON.parse(gunzipSync(readFileSync(new URL('../../tests/ui/fixtures/scenarios.json.gz',import.meta.url)))).scenarios.s10_charakter.chat;
    const all=big.flatMap(m=>m.extra?.avereth?.events||[]),last=big.at(-1).extra.avereth.events;
    const base=all.find(e=>e.t==='skill.defined').d.skill;
    const gear=all.find(e=>e.t==='object.created'&&e.d.object.profile?.slot==='weapon').d.object;
    for(let i=1;i<=180;i++){
        const id='obj.fixture_'+i;
        last.push({t:'object.created',d:{object:{...gear,id,name:'Test Staff '+i,holder:{entity:'pc'},use:'equipment'}}});
        if(i>44)continue;
        const skill={...base,id:'dyn.fixture_'+i,name:'Test Ward '+i};
        last.push({t:'skill.defined',d:{skill}},{t:'skill.learned',d:{id:'pc',skill:skill.id,prof:1}});
    }
    await seed(big);await enter();assert.equal((await status()).errors,0);
    const start=performance.now();await open('inventory');
    details.largeInventoryMs=Math.round(performance.now()-start);
    details.positions=await page.locator('#lab .items .item').count();
    assert.equal(details.positions,198);
    await page.locator('[data-search=bag]').fill('Staff 180');
    assert.equal(await page.locator('#lab .items .item').count(),1);
    await act('tab:1');
    details.skills=await page.locator('#lab .skillItem').count();
    assert.equal(details.skills,48);
    await act('zodiac');await act('sky:family');await shot('many');await esc();
    await page.locator('[data-search=skill]').fill('Test Ward 41');
    assert.equal(await page.locator('.skillItem').count(),1);
    await act('tab:2');await act('bagReset');
    await page.setViewportSize({width:800,height:850});await shot('narrow');
    await act('outfit');await shot('narrow-fit');
    assert.ok(await page.locator('.outfit').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    await esc();await esc();await page.setViewportSize({width:1600,height:940});
    check.largeAndNarrow=true;
    if(process.env.USER33_CHAT){
        const bytes=readFileSync(process.env.USER33_CHAT);
        assert.equal(createHash('sha256').update(bytes).digest('hex'),'8cc6a544a5180543da4701ccc731306ccf253c86bf4490f32ad5585a335ab8a1');
        const archive=bytes.toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
        await seed(archive);await enter();
        const original=await status();assert.equal(original.errors,0);
        await open('character');await act('tab:3');await shot('archive');await esc();
        assert.deepEqual(await status(),original);
        check.user33=true;
    }
    assert.equal(calls.length,cost);
    check.atelier=true;
}
