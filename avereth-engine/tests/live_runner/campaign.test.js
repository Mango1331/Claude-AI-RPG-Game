import test from 'node:test';
import assert from 'node:assert/strict';
import {testBrowser,skip} from '../helpers/browser.js';
import {observe,perform,playerRequest,players,withComposerIds,validateNavigation,openBook} from '../../tools/st_live/live/stage_player.mjs';
import {Tape,hash,safe,limits} from '../../tools/st_live/live/campaign_calls.mjs';
import {delta,project,compare} from '../../tools/st_live/live/campaign_trace.mjs';

const request={messages:[{role:'user',content:'visible'}],max_tokens:5};
const entry={id:'a/1/0',role:'plan',request,response:{text:'{}',tokens:6,usd:0.01}};

test('Recorded calls are scoped by campaign, revision step, ordinal, request and role. No fallback.',async()=>{
    for (const change of [[],[{...entry,id:'b/1/0'}],[{...entry,id:'a/1/1'}],[{...entry,role:'extract'}],
        [{...entry,request:{...request,max_tokens:6}}],[{...entry,response:null}]]) {
        const tape=new Tape();
        tape.begin('a/1',change);
        await assert.rejects(tape.answer(request,'plan'),/mismatched/);
        assert.throws(()=>tape.end(),/mismatched/);
    }
    const tape=new Tape();
    tape.begin('a/1',[entry,entry]);
    assert.deepEqual(await tape.answer(request,'plan'),entry.response);
    assert.throws(()=>tape.end(),/unused/);
    const empty=new Tape();
    empty.begin('a/1');
    await assert.rejects(empty.answer(request,'plan'),/offline/);
});

test('Budget includes auxiliary roles, retries, and costs carried over from a prefix',async()=>{
    const m={id:'example/fictional',tokensPerCall:200,usdPerCall:0.10};
    const config=limits({maxCalls:4,maxTokens:400,maxUsd:0.15,models:{player:m,narrator:m,forge_repair:m}});
    assert.throws(()=>limits({...config,maxCalls:null}));
    assert.throws(()=>limits({...config,models:{...config.models,board:m}}),/invalid model/);
    const tape=new Tape({config});
    tape.begin('a/1',[entry]);
    await tape.answer(request,'plan');
    tape.end();
    assert.deepEqual(tape.totals,{calls:1,tokens:6,usd:0.01});
    assert.equal(tape.reserve('forge_repair',request),m.id);
    assert.throws(()=>tape.reserve('other',request));
    for (const [k,v] of [['calls',4],['usd',0.06],['tokens',201]]) {
        const old=tape.totals[k];
        tape.totals[k]=v;
        assert.throws(()=>tape.reserve('player',request));
        tape.totals[k]=old;
    }
    assert.throws(()=>safe({text:'a-test-key'},'a-test-key'));
});

test('A revision replaces a suffix and preserves typed inputs without personal ST fields',()=>{
    const chat=[{mes:'first'},{mes:'second',send_date:'personal',extra:{avereth_action_input:{mode:'hud'},reasoning:'private'}}];
    const a=project(chat);
    assert.doesNotMatch(JSON.stringify(a),/personal|private/);
    assert.equal(a[1].extra.avereth_action_input.mode,'hud');
    const b=project([chat[0],{...chat[1],swipe_id:1}]);
    assert.notEqual(hash(a),hash(b));
    assert.deepEqual(delta(a,b),{from:1,tail:[b[1]]});
    assert.throws(()=>compare('identity',a,b),/divergent/);
    assert.equal(Object.keys(players).length,5);
    for (const p in players) assert.match(playerRequest(p,{},[]).messages[0].content,/Warrior|Mage|Rogue/);
});

test('Desktop player respects shadow sheets, disabled and stale choices and rejects host commands',{skip},async()=>{
    const browser=await testBrowser();
    try {
        const page=await browser.newPage();
        await page.setContent('<div id="avs-stage"><button>Behind</button><div role="dialog"><div id="book"></div></div></div><textarea id="send_textarea"></textarea>');
        await page.locator('#book').evaluate(el=>{
            el.attachShadow({mode:'open'}).innerHTML='<button data-id="SECRET">Buy</button><button disabled>Disabled</button><p hidden>SECRET</p><select><option>1</option><option>2</option></select><input type="number">';
        });
        const s=await observe(page);
        assert.doesNotMatch(JSON.stringify(s.view),/Behind|SECRET/);
        assert.equal(s.view.composer,null);
        await assert.rejects(perform(page,s,{key:2}),/disabled/);
        await page.locator('#book button').first().evaluate(el=>el.replaceWith(el.cloneNode(true)));
        await assert.rejects(perform(page,s,{key:1}),/stale/);
        await perform(page,await observe(page),{key:3,value:1});
        await perform(page,await observe(page),{key:4,value:'4'});
        assert.equal(await page.locator('select').inputValue(),'2');
        assert.equal(await page.locator('input').inputValue(),'4');
        await page.locator('[role=dialog]').evaluate(el=>el.hidden=true);
        // The real action composer is outside #avs-stage, even during combat.
        await page.evaluate(()=>{
            document.body.insertAdjacentHTML('beforeend','<section id="avereth-action-composer"><button id="avereth-action-send">Aktion senden</button></section>');
            const button=document.querySelector('#avereth-action-send');
            button.onclick=()=>button.textContent='Sent once';
        });
        const draft=await observe(page);
        const confirm=draft.view.controls.find(c=>c.label==='Aktion senden');
        await perform(page,draft,{key:confirm.key});
        await assert.rejects(perform(page,draft,{key:confirm.key}),/stale/);
        assert.equal(await page.locator('#avereth-action-send').innerText(),'Sent once');
        for (const text of ['/send','{{macro}}']) await assert.rejects(perform(page,await observe(page),{text}),/invalid/);
    } finally { await browser.close(); }
});

test('Mock transport reserves before dispatch, never repeats an uncertain bill and accepts no private headers', async t=>{
    const model={id:'example/fictional',tokensPerCall:500,usdPerCall:0.1};
    const config=limits({maxCalls:2,maxTokens:1000,maxUsd:0.2,models:{player:model,narrator:model}});
    const reserved=[];
    const tape=new Tape({config,liveKey:'fake-test-credential',beforeDispatch:r=>reserved.push(r)});
    let dispatched=0;
    const mock=t.mock.method(globalThis,'fetch',async(url,opts)=>{
        assert.equal(reserved.length,++dispatched);
        assert.equal(opts.redirect,'error');
        const body=JSON.parse(opts.body);
        assert.equal(body.provider.allow_fallbacks,false);
        assert.equal(body.provider.max_price.prompt,200);
        assert.equal(body.headers,undefined);
        return {ok:true,json:async()=>({model:model.id,choices:[{finish_reason:'stop',message:{content:'ok'}}],
            usage:{total_tokens:12,...(reserved.length===1 ? {cost:0.01} : {})}})};
    });
    tape.begin('c/1');
    await tape.answer({...request,headers:'private'},'player');
    assert.doesNotMatch(JSON.stringify(tape.calls),/private|fake-test-credential/);
    await assert.rejects(tape.answer(request,'narrator'),/missing cost/);
    await assert.rejects(tape.answer(request,'narrator'),/missing cost/);
    assert.equal(mock.mock.callCount(),2);
});

test('Only identical large message contents share a segment. A dangling reference fails closed.', async()=>{
    const {segments}=await import('../../tools/st_live/live/campaign_trace.mjs');
    const text='public '.repeat(240);
    const row={calls:[{request:{messages:[{content:text},{content:text}]}}]};
    const packed=segments(row,new Map());
    assert.equal(packed.calls[0].request.messages[1].content.segment,hash(text));
    assert.deepEqual(segments(packed,new Map(),true),row);
    packed.calls[0].request.messages.shift();
    assert.throws(()=>segments(packed,new Map(),true),/missing prompt segment/);
});

test('Only direct editor UUIDs replay, even across nested callers and aborted actions',{skip},async()=>{
    const browser=await testBrowser();
    try {
        const page=await browser.newPage();
        await page.route('http://127.0.0.1/**',r=>r.fulfill({contentType:'text/html',body:'<main></main>'}));
        await page.goto('http://127.0.0.1/');
        await page.evaluate(()=>{
            window.original=crypto.randomUUID;
            window.dice=Math.random;
            const source=(code,name)=>new Function(code+'\n//# sourceURL=http://127.0.0.1/src/'+name+'.js');
            window.randomId=source('return crypto.randomUUID()','util');
            window.other=source('return randomId()','request_control');
            window.editor=source('return [other(),randomId(),crypto.randomUUID()]','action_composer');
        });
        const act=()=>page.evaluate(()=>editor());
        const [id]=await withComposerIds(page,undefined,act);
        assert.match(id,/^[a-f0-9-]{36}$/);
        assert.deepEqual(await withComposerIds(page,[id],async()=>{
            const [request,selection,host]=await act();
            assert.equal(selection,id);
            assert.notEqual(request,id);
            assert.notEqual(host,id);
            assert.ok(await page.evaluate(()=>Math.random===dice));
        }),[id]);
        await assert.rejects(withComposerIds(page,[id,id],act),/invalid/);
        await assert.rejects(withComposerIds(page,[],act),/count mismatch/);
        await assert.rejects(withComposerIds(page,[id],async()=>{}),/count mismatch/);
        await assert.rejects(withComposerIds(page,undefined,async()=>{throw Error('interrupted');}),/interrupted/);
        assert.ok(await page.evaluate(()=>crypto.randomUUID===original));
    } finally { await browser.close(); }
});

test('Book switch only follows an explicit close and a unique public navigation target',{skip},async()=>{
    const view={controls:[{label:'Buch schließen'},{label:'Kaufen'}]};
    validateNavigation(view,{key:1,thenOpen:'Atlas'});
    assert.throws(()=>validateNavigation(view,{key:1,thenOpen:'Kaufen'}));
    assert.throws(()=>validateNavigation(view,{key:2,thenOpen:'Atlas'}));
    const browser=await testBrowser();
    try {
        const page=await browser.newPage();
        const book='<button data-avs-open="atlas">Atlas</button>';
        for (const body of [book,'<nav>'+book+book+'</nav>','<nav>'+book.replace('atlas','trade')+'</nav>']) {
            await page.setContent('<div id="avs-stage">'+body+'</div>');
            await assert.rejects(openBook(page,'Atlas'),/ambiguous/);
        }
        await page.setContent('<div id="avs-stage"><nav>'+book+'</nav></div>');
        assert.equal((await openBook(page,'Atlas')).label,'Atlas');
    } finally { await browser.close(); }
});

test('Rehearsals use the current save protocol and preserve the exact action prefix on tape',async()=>{
    const {fixture,paths}=await import('../../tools/st_live/live/campaign_paths.mjs');
    const {actionPrefix}=await import('../../src/action_input.js');
    const {compactCampaign}=await import('../../src/v4/campaign_start.js');
    const {fold}=await import('../../tools/st_live/live/campaign_trace.mjs');
    for (const name of Object.keys(paths)) {
        const chat=await fixture(name);
        assert.ok(compactCampaign(chat),name);
        const copy=project(chat);
        assert.equal(actionPrefix(copy),actionPrefix(chat),name);
        assert.equal(fold(copy),fold(chat),name);
    }
});
