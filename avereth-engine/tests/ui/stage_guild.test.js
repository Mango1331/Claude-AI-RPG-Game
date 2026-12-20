// The two books in real Chromium. Fold historical fixtures. Spy only at the
// stage/composer boundary, and validate selections against the actual engine.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { itemTraits } from '../../src/v4/items.js';
import { validateActionSelection } from '../../src/action_input.js';
import { shopChat, exampleChat, expectedCounterPrices } from '../v4/counter_fixture.js';
import { loadProductContent } from '../helpers.js';
import { testBrowser, skip } from '../helpers/browser.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = file => JSON.parse(gunzipSync(fs.readFileSync(new URL(file, import.meta.url))));
const { s01_stadt: city, s08_handel: town } = read('./fixtures/scenarios.json.gz').scenarios;
const inn = read('../v4/fixtures/user29_287.json.gz');
const content = await loadProductContent();
const qid = 'quest.clear_mossback_warrens_level_1';

const pageHtml = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="/src/ui/stage/guild.css">
<style>
@font-face { font-family: Alegreya; src:url('/src/ui/stage/fonts/alegreya-latin-400-normal.woff2'); }
@font-face { font-family: Inter; src:url('/src/ui/stage/fonts/inter-latin-400-normal.woff2'); }
body { background:#151c1d; margin:0; --avs-gold:#e8c180; --avs-ink:#fff5da; --avs-dim:#bdbaaa;
 --avs-panel:#192326; --avs-serif:Alegreya,serif; font:16px Inter,sans-serif; }
#book { width:100vw; height:100vh } #pin { width:270px; }
</style><main id="book"></main><aside id="pin"></aside>
<script type="module">
import { mountGuild, questPin } from '/src/ui/stage/guild.js';
import { loadContentPack } from '/src/content.js';
const content = await loadContentPack(name => fetch('/content/' + name).then(r => r.json()));
window.render = data => {
    window.stamp = 'a';
    const calls = window.calls = [];
    const trade = { revision: () => window.stamp, live: () => data.state,
        submit(...args) { calls.push(['submit', ...args]); return true; },
        draftText(label) { calls.push(['draft', label]); return true; } };
    const memory = data.remount ? window.memory : (window.memory = {});
    const api = { ...data, trade, content, memory };
    for (const verb of ['action', 'notify', 'open', 'close', 'go', 'typed', 'command']) api[verb] = (...args) => { calls.push([verb, ...args]); return true; };
    const before = JSON.stringify(data.state);
    questPin(document.querySelector('#pin'), api);
    mountGuild(document.querySelector('#book'), api);
    if (JSON.stringify(data.state) !== before) throw new Error('mutation on open');
};
</script>`;

function folded(file, n) {
    const chat = structuredClone(file.chat.slice(0, n));
    const { state, errors } = foldChat(chat);
    assert.deepEqual(errors, []);
    return { chat, state };
}

// Share Chromium in this file only. Each newPage creates an isolated context.
let instance;
after(async () => { await instance?.close(); });
async function closePages(browser) {
    await Promise.all(browser.contexts().map(c => c.close()));
}
async function setup(browser) {
    const page = await browser.newPage({ viewport: { width: 740, height: 520 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => {
        const { origin, pathname } = new URL(route.request().url());
        if (origin !== 'http://avereth.test') return route.abort();
        if (pathname === '/') return route.fulfill({ contentType: 'text/html', body: pageHtml });
        const file = path.join(root, pathname);
        if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: '' });
        return route.fulfill({ path: file });
    });
    await page.goto('http://avereth.test/');
    await page.waitForFunction(() => !!window.render);
    const render = async (data, book, focus) => {
        await page.evaluate(args => window.render(args), { ...data, book, focus });
        const overflow = await page.locator('.avs-guild, .g-sheet, .g-actions, .g-list').evaluateAll(nodes =>
            nodes.filter(n => n.scrollWidth > n.clientWidth + 1).map(n => n.className));
        assert.deepEqual(overflow, []);
        assert.deepEqual(errors, []);
    };
    return { page, render, click: name => page.getByRole('button', { name }).click(),
        calls: () => page.evaluate(() => window.calls), errors };
}

test('Guild preview · XP on a private copy equals the recorded personal share at settlement', () => {
    const { state } = folded(city, 67);
    const before = structuredClone(state);
    const action = { id: 'check', kind: 'quest.turn_in', quest: qid };
    const result = validateActionSelection(action, state, content);
    const booked = city.chat.slice(67, 69).flatMap(messageEvents)
        .filter(e => e.t === 'xp.changed' && e.d.id === 'pc' && e.d.quest === qid);
    assert.equal(result.preview.xp, 900);
    assert.equal(result.preview.xp, booked.reduce((n, e) => n + e.d.amount, 0));
    assert.deepEqual(state, before);
    assert.equal(validateActionSelection(action, folded(city, 15).state, content).preview, undefined);
});

test('Stage guild · shown notices, acceptance, goal, travel, give up, settlement and personal ledger', { skip }, async () => {
    const browser = instance ??= await testBrowser();
    try {
        const { page, render, click, calls, errors } = await setup(browser);
        const first = folded(city, 13);
        await render(first, 'quests', qid);
        assert.match(await page.locator('#pin').textContent(), /Notice/);
        // U36 M5: a disclosed objective must survive a still unknown map region.
        const crow = structuredClone(first);
        const notice = crow.state.quests[qid];
        delete notice.clear;
        Object.assign(notice, { title:'A slate crow in Slatefold', task:'Reported near Broken Leaves.',
            hunt:{area:'loc.private',species:'slate crow'}, objectives:[{block:'DEFEAT',qty:1,what:'slate crow'}] });
        crow.state.places['loc.private']={id:'loc.private',name:'SECRET',known:'unknown'};
        await render(crow, 'quests', qid);
        assert.equal(await page.locator('.g-objective').innerText(), 'Defeat 1 slate crow');
        assert.doesNotMatch(await page.locator('#book').innerHTML(), /SECRET/);
        const outside = structuredClone(first);
        outside.state.scene.at = 'loc.mossback_warrens';
        await render(outside, 'quests', qid);
        assert.equal(await page.locator('#pin > *').count(), 0);
        assert.match(await page.locator('.g-heading h3').innerText(), /Mossback/);
        outside.state.quests[qid].status = 'offered';
        await render(outside, 'quests', qid);
        assert.equal(await page.locator('#pin > *').count(), 0);
        const otherBoard = structuredClone(first);
        for (const q of Object.values(otherBoard.state.quests)) if (q.source?.board) q.source.board = 'loc.other.guild_hall';
        await render(otherBoard, 'quests');
        assert.match(await page.locator('#pin').innerText(), /Guild board/);
        assert.doesNotMatch(await page.locator('#pin').textContent(), /Notice/);
        await render(first, 'quests', qid);
        assert.doesNotMatch(await page.locator('.g-facts').innerText(), /\d+ XP/);
        await click('Accept');
        assert.deepEqual((await calls())[0][1], { kind: 'quest.accept', quest: qid });
        await click('Read guild board');
        assert.equal((await calls())[1][1].kind, 'board.read');
        const hidden = structuredClone(first);
        delete hidden.state.quests[qid].shown;
        await render(hidden, 'quests', qid);
        const dom = await page.locator('body').innerHTML();
        hidden.state.quests[qid].title = 'HIDDEN';
        hidden.state.quests[qid].payout_gold = 91919;
        await render(hidden, 'quests', qid);
        assert.equal(await page.locator('body').innerHTML(), dom);
        assert.doesNotMatch(dom, /Clear Mossback Warrens Level 1/);

        await render(folded(city, 15), 'quests');
        assert.match(await page.locator('#pin').innerText(), /Mossback/);
        await click('Show on map');
        assert.deepEqual((await calls())[0], ['open', 'atlas', 'loc.mossback_warrens']);
        await click('Abandon…');
        await click('Cancel');
        assert.equal((await calls()).length, 1);
        await click('Abandon…');
        await click('Yes, abandon');
        assert.deepEqual((await calls())[1][1], { kind: 'quest.abandon', quest: qid });
        const active = folded(city, 15);
        active.state.places['loc.mossback_warrens'].known = 'unknown';
        active.state.places['loc.mossback_warrens'].name = 'SECRET';
        await render(active, 'quests');
        assert.doesNotMatch(await page.locator('#book').innerHTML(), /SECRET|Show on map|To objective/);

        const ready = folded(city, 67);
        await render(ready, 'quests');
        assert.match(await page.locator('.g-facts').innerText(), /On turn-in · 900 XP for you/);
        assert.match(await page.locator('#pin').innerText(), /Turn in now · 900 XP/);
        await page.locator('.g-page').getByRole('button', {name:'Turn in · 180 Gold'}).click();
        const [, action, , options] = (await calls())[0];
        assert.equal(action.kind, 'quest.turn_in');
        assert.equal(validateActionSelection({ id: 'check', ...action }, ready.state, content).ok, true);
        assert.equal(options.immediate, true);
        await page.setViewportSize({ width: 1250, height: 730 });
        await render(folded(city, 69), 'quests', qid);
        assert.match(await page.locator('.g-facts').innerText(), /180 Gold\s*900 XP/);
        assert.deepEqual(await calls(), []);
        assert.deepEqual(errors, []);
    } finally { await closePages(browser); }
});

test('Stage trade · direct purchase, negotiation, stale revision, nonbinding and remote offers', { skip }, async () => {
    const browser = instance ??= await testBrowser();
    try {
        const { page, render, click, calls, errors } = await setup(browser);
        const room = folded(inn, 77);
        const buyer=shopChat(content,'hide buyer');
        const scene=folded({chat:buyer},buyer.length);
        const whole={id:'offer.bag',at:scene.state.scene.at,seller:'npc.counter',bid:true,status:'open',terms:'firm',price_gold:18,
            lines:['fang','pelt'].map(id=>({id,object:'obj.test.'+id,what:'Wolf '+id,kind:'goods',qty:1,price_gold:null}))};
        scene.state.offers[whole.id]=whole;
        await render(scene,'trade');
        assert.match(await page.locator('.g-highlight').first().innerText(),/Bundle bid/);
        await click('Sell · 18 Gold');
        const saleResult=(await calls())[0][1];
        assert.equal(saleResult.direct,true);
        assert.equal(saleResult.selection.rows.length,2);
        const openRoom = async () => {
            await render(room, 'trade');
            assert.match(await page.locator('.ct-detail').innerText(),/rest separately/);
            await page.locator('.ct-paths').selectOption({label:'a room for the night'});
        };
        const hidden = structuredClone(room);
        hidden.state.scene.concealed = ['npc.broken_spear_innkeeper'];
        await render(hidden, 'trade');
        const dom = await page.locator('#book').innerHTML();
        hidden.state.entities['npc.broken_spear_innkeeper'].name = 'SECRET';
        hidden.state.offers['offer.t76.4'].lines[0].what = 'PRIVATE';
        await render(hidden, 'trade');
        assert.equal(await page.locator('#book').innerHTML(), dom);
        assert.doesNotMatch(dom, /Innkeeper|room for the night/);
        await openRoom();
        assert.equal(await page.locator('select').inputValue(), 'npc.broken_spear_innkeeper');
        assert.match(await page.locator('.g-item[aria-pressed=true]').innerText(), /room for the night/);
        await click('Add');
        assert.deepEqual(await calls(), []);
        await click('Buy · 8 Gold');
        const [[verb, result, stamp, companion], end] = await calls();
        assert.equal(verb, 'submit');
        assert.equal(result.selection.offer, 'offer.t76.4');
        assert.equal(result.selection.total_gold, 8);
        assert.equal(validateActionSelection({ id: 'check', ...result.selection }, room.state, content).ok, true);
        assert.equal(stamp, 'a');
        assert.equal(companion, false);
        assert.deepEqual(end, ['close']);
        await openRoom();
        await click('Add');
        await page.evaluate(() => { window.stamp = 'b'; });
        await click('Buy · 8 Gold');
        assert.deepEqual((await calls()).map(([k]) => k), ['notify']);
        await click('dinner');
        assert.match(await page.locator('.g-ware').innerText(), /Information only/);
        assert.equal(await page.locator('.g-primary').count(), 0);
        await openRoom();
        await click('Negotiate');
        assert.equal((await calls())[0][1].selection.kind, 'trade.ask');
        await openRoom();
        await click('Your goods');
        await click('Add · Small Pouch');
        await page.locator('.g-primary').click();
        const sale = (await calls())[0][1].selection;
        assert.equal(sale.kind, 'trade.ask');
        assert.equal(sale.rows[0].units, 1);
        assert.equal(validateActionSelection({ id: 'check', ...sale }, room.state, content).ok, true);
        await render(folded(inn, 81), 'trade');
        await page.locator('.ct-paths').selectOption({label:'Elsewhere'});
        assert.match(await page.locator('.g-page').innerText(), /6 Gold/);
        assert.equal(await page.locator('.g-quantity,.g-primary').count(), 0);
        assert.deepEqual(await calls(), []);
        assert.deepEqual(errors, []);
    } finally { await closePages(browser); }
});

test('Stage trade · finite stock, unrestricted guild manuals, native prices, typed amounts and all', { skip }, async () => {
    const browser = instance ??= await testBrowser();
    try {
        const { page, render, click, calls, errors } = await setup(browser);
        await render(folded(town, 12), 'trade');
        await click('More · Primer of Strike');
        assert.match(await page.locator('output').innerText(), /exceeds/);
        assert.equal(await page.locator('.g-primary').isDisabled(), true);
        assert.doesNotMatch(await page.locator('.g-ware').first().innerText(), /9007199|All/);
        assert.deepEqual(await calls(), []);

        // Counterfactual test only. Use the same price and quantity functions as a real stall.
        const stall = folded(town, 23);
        const offer = stall.state.offers['offer.t22.3'];
        offer.lines[0].qty = 8;
        offer.lines[0].price_gold = 16;
        await render(stall, 'trade');
        await page.locator('.ct-paths').selectOption({label:'trail ration'});
        await click('More ·');
        await click('More ·');
        await click('Less ·');
        const field = page.getByRole('spinbutton');
        assert.equal(await field.inputValue(), '1');
        await click('All 8');
        assert.equal(await field.inputValue(), '8');
        await field.fill('12');
        assert.equal(await page.locator('.g-primary').isDisabled(), true);
        await field.fill('3');
        assert.deepEqual(await calls(), []);
        await click('Buy · 6 Gold');
        const selection = (await calls())[0][1].selection;
        assert.equal(selection.rows[0].units, 3);
        assert.equal(validateActionSelection({ id: 'check', ...selection }, stall.state, content).ok, true);
        assert.deepEqual(errors, []);
    } finally { await closePages(browser); }
});

test('Stage Guild · direct consent, contextual shortcuts and the open book across a busy revision', { skip }, async () => {
    const browser = instance ??= await testBrowser();
    try {
        const { page, render, click, calls } = await setup(browser);
        const first = folded(city, 7);
        await render(first, 'quests');
        await click('Register – 20 Gold');
        const [verb, sel, , opts] = (await calls())[0];
        assert.equal(verb, 'typed');
        assert.equal(sel.kind, 'guild.register');
        assert.equal(sel.fee, 20);
        assert.equal(validateActionSelection({ id: 'check', ...sel }, first.state, content).ok, true);
        assert.deepEqual(opts, { immediate: true, guildRoutine: true });
        first.state.scene.concealed = [sel.clerk];
        await render(first, 'quests');
        assert.equal(await page.locator('[data-avs-guild=register]').count(), 0);

        const ongoing = folded(city, 15);
        await render(ongoing, 'quests');
        await page.locator('#pin [data-avs-guild=atlas]').click();
        assert.deepEqual((await calls())[0], ['open', 'atlas', 'loc.mossback_warrens']);
        await page.locator('#pin [data-avs-guild=travel]').click();
        assert.equal((await calls())[1][0], 'go');
        await page.locator('.g-toolbar button').nth(1).click();
        await page.locator('.g-item').nth(1).click();
        const picked = await page.locator('.g-heading h3').innerText();
        await render({ ...ongoing, remount: true, blocked: true }, 'quests');
        assert.equal(await page.locator('.g-heading h3').innerText(), picked);
        assert.equal(await page.locator('.g-actions .g-primary').isDisabled(), true);
        assert.deepEqual(await calls(), []);
        await render(folded(city, 65), 'quests');
        assert.equal(await page.locator('#pin [data-avs-guild=travel]').innerText(), 'To hall');
        await render(folded(city, 67), 'quests');
        await page.locator('#pin [data-avs-guild=turn_in]').click();
        assert.equal((await calls())[0][1].kind, 'quest.turn_in');
        assert.equal((await calls())[0][3].guildRoutine, true);
    } finally { await closePages(browser); }
});

test('Stage Guild · trade remembers an open draft only under the same terms, no automatic confirmation', { skip }, async () => {
    const browser = instance ??= await testBrowser();
    try {
        const { page, render, click, calls } = await setup(browser);
        const room = folded(inn, 77);
        await render(room, 'trade');
        await page.locator('.ct-paths').selectOption({label:'a room for the night'});
        await click('Add');
        await render({ ...room, remount: true, blocked: true }, 'trade');
        assert.match(await page.locator('.g-primary').innerText(), /Buy · 8 Gold/);
        assert.equal(await page.locator('.g-primary').isDisabled(), true);
        await render({ ...room, remount: true }, 'trade');
        assert.equal(await page.locator('.g-primary').isEnabled(), true);
        room.state.offers['offer.t76.4'].lines[0].price_gold++;
        await render({ ...room, remount: true }, 'trade');
        assert.equal(await page.locator('.g-primary').isEnabled(), false);
        assert.deepEqual(await calls(), []);
        const stall = folded(town, 23);
        const offer = stall.state.offers['offer.t22.3'];
        offer.lines[0].qty = 8;
        offer.lines[0].price_gold = 16;
        await render(stall, 'trade');
        await page.locator('.ct-paths').selectOption({label:'trail ration'});
        const field = page.getByRole('spinbutton');
        await field.fill('3');
        await render({ ...stall, remount: true }, 'trade');
        assert.equal(await field.inputValue(), '3');
        assert.equal(await page.locator('.g-primary').innerText(), 'Buy · 6 Gold');
        assert.deepEqual(await calls(), []);
    } finally { await closePages(browser); }
});

// CP317-04 (.317): selling a manual an open learning goal needs warns in the stage cart; his only source asks once more
// for this cart, an equal copy he keeps does not (no lock: the sale stays his choice)
test('Stage counter · the cart warns before selling the last learning source and asks once; an equal copy only warns', {skip}, async()=>{
    const GUARD = {source:'manual',fn:'guard',tags:['Defense'],aspects:null};
    const lesson = copy => {
        const chat = shopChat(content,'magic merchant'), events = rec(chat.at(-1)).events;
        const manual = (id,name) => ({id,name,kind:'document',stack:false,qty:1,unit:null,...itemTraits(content,{name,kind:'document',teaches:GUARD},0),
            holder:{entity:'pc'},marks:[],for_quests:[],source:{turn:1,how:'loot'}});
        const primer = manual('obj.primer','Primer of the Steady Guard');
        events.push({t:'object.created',d:{object:primer}});
        if (copy) events.push({t:'object.created',d:{object:manual('obj.notes','Guard Drill Notes')}});
        events.push({t:'growth.opened',d:{goal:{id:'learn.1',n:1,status:'active',target:{fn:'guard',tags:[...primer.profile.tags],aspects:[]},
            source:{kind:'material',object:'obj.primer',name:primer.name,basis:'material',key:'mat:obj.primer',turn:1,minute:0},
            lp:20,need:content.rules.proficiency.learning_progress['1'],opened:{turn:1,minute:0},days:{},fights:[]}}});
        return chat;
    };
    const browser = instance ??= await testBrowser();
    try {
        const {page,render,calls,errors}=await setup(browser);
        page.setDefaultTimeout(5000);
        const checkout = page.locator('.ct-foot .g-primary');
        const sellPrimer = async copy => {
            const chat = lesson(copy);
            await render({...folded({chat},chat.length),motion:'full'},'trade');
            await page.locator('.ct-nav button').nth(1).click();
            await page.locator('.ct-card', {hasText:'Primer of the Steady Guard'}).locator('.ct-qty button:last-child').click();
        };
        await sellPrimer(false);
        assert.match(await page.locator('.ct-tip').innerText(),/Needed for learning guard \(Defense\) · 20\/100 LP · his only source for it\./);
        assert.match(await checkout.innerText(),/^Sell · \d+ Gold$/);
        await checkout.click();
        assert.deepEqual((await calls()).filter(([k])=>k==='submit'),[],'the first click asks');
        assert.match(await checkout.innerText(),/^Confirm sale · \d+ Gold$/);
        assert.match(await page.locator('.ct-tip').innerText(),/Sell it anyway\?/);
        await checkout.click();
        assert.equal((await calls()).filter(([k])=>k==='submit').length,1,'the second click sells');
        await sellPrimer(true);
        assert.match(await page.locator('.ct-tip').innerText(),/Needed for learning guard \(Defense\) · 20\/100 LP\./);
        assert.doesNotMatch(await page.locator('.ct-tip').innerText(),/only source/);
        await checkout.click();
        assert.equal((await calls()).filter(([k])=>k==='submit').length,1,'an equal copy stays: one click sells');
        assert.deepEqual(errors,[]);
    } finally {await closePages(browser);}
});

test('Stage counter · fittings, filters, quantity, speech, stale stamp and real cart at desktop and split-window sizes', {skip}, async()=>{
    const browser = instance ??= await testBrowser();
    try {
        const {page,render,calls,errors}=await setup(browser);
        page.setDefaultTimeout(5000);
        const {armor,potions}=expectedCounterPrices(content);
        const armorCart='Buy · '+(armor[0]+armor[1])+' Gold';
        const shop=async(role,gold=380)=>{
            const chat=shopChat(content,role,gold);
            await render({...folded({chat},chat.length),motion:'full'},'trade');
        };
        for (const [width,height] of [[1440,900],[980,640],[740,520]]) {
            await page.setViewportSize({width,height});
            await shop('staffmaker');
            await page.locator('.ct-focus button[aria-pressed]').click();
            assert.match(await page.locator('.ct-detail').innerText(),/Flame Lance/);
            assert.equal(await page.locator('.ct-stage svg.avs-rig').count(),2);
            assert.equal(await page.locator('.ct-hero').getAttribute('data-grade'),'fine');
            await page.locator('.ct-tools button').first().click();
            assert.equal(await page.locator('.ct-card').count(),2);
            await page.locator('.ct-tools input').fill('superior');
            assert.equal(await page.locator('.ct-card').count(),1);
            assert.deepEqual(await calls(),[]);
            await page.locator('.ct-nav button').last().click();
            assert.equal((await calls())[0][0],'draft');
            assert.match((await calls())[0][1],/superior/);
            await shop('armorer');
            await page.locator('.ct-qty button:last-child').first().click();
            await page.locator('.ct-qty button:last-child').nth(1).click();
            await page.locator('.ct-tools input').fill('superior');
            const checkout = page.locator('.ct-foot .g-primary');
            assert.equal(await checkout.innerText(),armorCart);
            await page.locator('.ct-nav button').first().click();
            assert.equal(await checkout.innerText(),armorCart,'active tab keeps cart');
            await page.locator('.ct-tally').click();
            assert.equal(await page.locator('.ct-card').count(),2);
            assert.equal(await page.locator('.ct-tools input').isVisible(),false);
            assert.match(await page.locator('.ct-card b').first().innerText(),/× .* = .* G/);
            await page.locator('.ct-tally').click();
            assert.equal(await page.locator('.ct-tools input').inputValue(),'superior');
            await checkout.click({clickCount:2});
            const combined = (await calls()).filter(([k])=>k==='submit');
            assert.equal(combined.length,1);
            assert.equal(combined[0][1].selection.basket.length,2);
            const lesson = exampleChat(content,'study');
            await render({...folded({chat:lesson},lesson.length),motion:'full'},'trade');
            await page.locator('.ct-qty button:last-child').nth(1).click();
            assert.match(await page.locator('.ct-detail').innerText(),/study separately/);
            await page.locator('.ct-qty button:last-child').first().click();
            assert.match(await page.locator('.ct-detail').innerText(),/use separately to learn/);
            assert.match(await checkout.innerText(),/890 Gold/);
            await shop('alchemist',10);
            assert.match(await page.locator('.ct-card').first().innerText(),/13 HP/);
            assert.match(await page.locator('.ct-detail').innerText(),/On use.*13 HP/);
            await page.locator('.ct-qty button:last-child').first().click();
            assert.equal(await page.locator('.ct-foot .g-primary').isDisabled(),true);
            assert.match(await page.locator('.ct-tip').innerText(),new RegExp((5*potions[0]-10)+' Gold'));
            await page.locator('.ct-tally').click();
            assert.match(await page.locator('.ct-card').first().innerText(),/13 HP/);
            assert.match(await page.locator('.ct-card b').first().innerText(),/5 × 24 = 120 G/);
            await page.getByRole('button',{name:'Negotiate',exact:true}).first().click();
            const request=(await calls()).filter(([k])=>k==='submit').at(-1)?.[1];
            assert.equal(request?.selection.kind,'trade.ask');
            assert.ok(request.selection.focus);
            assert.ok(!request.selection.total_gold);
            await shop('hide buyer');
            await page.locator('.ct-tools button').last().click();
            await page.locator('.ct-qty input').first().fill('121');
            assert.match(await page.locator('.ct-tip').innerText(),/between 0 and 120/);
            assert.equal(await page.locator('.ct-foot .g-primary').isDisabled(),true);
            await page.locator('.ct-qty input').nth(1).fill('1');
            assert.equal(await checkout.isDisabled(),true,'invalid position blocks entire checkout');
            await page.locator('.ct-tally').click();
            assert.equal(await page.locator('.ct-qty input[aria-invalid=true]').count(),1);
            await page.locator('.ct-tally').click();
            await page.locator('.ct-qty input').first().fill('120');
            await page.locator('.ct-qty input').nth(1).fill('5');
            const overflow=await page.locator('.ct-main,.ct-scroll,.ct-tools,.ct-nav,.ct-card,.ct-foot').evaluateAll(nodes=>
                nodes.filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>n.className));
            assert.deepEqual(overflow,[]);
            const send=page.locator('.ct-foot .g-primary');
            assert.match(await send.innerText(),/535 Gold/);
            const same=shopChat(content,'hide buyer');
            await render({...folded({chat:same},same.length),remount:true},'trade');
            assert.match(await send.innerText(),/535 Gold/);
            await page.evaluate(()=>{window.stamp='b';});
            await send.click();
            assert.deepEqual((await calls()).map(([k])=>k),['notify']);
            await page.evaluate(()=>{window.stamp='a';});
            await send.click({clickCount:2});
            const actions=(await calls()).filter(([k])=>k==='submit');
            assert.equal(actions.length,1);
            assert.equal(actions[0][1].direct,true);
            assert.equal(actions[0][1].selection.total_gold,535);
        }
        assert.deepEqual(errors,[]);
    } finally {await closePages(browser);}
});

test('Stage guild · an active escort offers the bound traveller once and changes its destination', { skip }, async () => {
    const { registered, listed } = await import('../v4/chain_lib.js');
    const { applyEvent } = await import('../../src/state.js');
    const { worldView, FAMILIES, bookOffer } = await import('../../src/v4/quests/index.js');
    const { watchWindows } = await import('../../src/v4/objectives.js');
    const { acceptContract } = await import('../../src/v4/guild.js');
    const { nativeAction } = await import('../../src/v4/native_actions.js');
    const { questsModel } = await import('../../src/ui/model/panes.js');
    const { today } = await import('../../src/v4/domain.js');
    const { g } = await registered({ board: null });
    const state = g.state();
    const need = { branch: listed(g)[0].source.branch, rank: 'Novice', day: today(state) };
    const offer = FAMILIES.find(f => f.id === 'escort').offers(worldView(state, content, need))[0];
    const watch = watchWindows(state, content, e => emit(e));
    const emit = e => { applyEvent(state, e); watch(e); };
    const { id } = bookOffer(state, content, need, { ...offer, family: 'escort' }, 'quest.test_escort', emit);
    const q = state.quests[id];
    assert.ok(acceptContract(state, content, q, emit).ok);
    const browser = instance ??= await testBrowser();
    try {
        const { render, page, click, calls } = await setup(browser);
        await render({ state, chat: g.chat }, 'quests', id);
        await click(/Take along/);
        const [[verb, command]] = await calls();
        assert.equal(verb, 'command');
        // AP-16 (I365): the button's message reads as words; the engine's id is not in it (the id form stays valid input)
        assert.equal(command, `#field guide ${q.objectives[0].what.toLowerCase()}`);
        assert.doesNotMatch(command, /npc\./);
        const result = nativeAction(state, content, command);
        result.events.forEach(e => applyEvent(state, e));
        assert.equal(nativeAction(state, content, command).events.length, 0);
        await render({ state, chat: g.chat }, 'quests', id);
        assert.equal(await page.getByRole('button', { name: /Take along/ }).count(), 0);
        assert.equal(questsModel(state, content).find(x => x.id === id).target, q.objectives[0].to);
    } finally { await closePages(browser); }
});

test('Trade with an outstanding order · counter label agrees with the active view and Workshop opens directly', {skip}, async()=>{
    const browser=instance ??= await testBrowser();
    try {
        const {page,render,calls}=await setup(browser);
        const chat=shopChat(content,'armorer',5000);
        const {state}=foldChat(chat);
        state.orders={one:{id:'one',at:state.scene.at,name:'Mail',gold:100,ready:state.clock.minute+60}};
        await render({chat,state},'trade');
        const options=page.locator('.ct-paths');
        assert.equal(await options.locator('option:checked').innerText(),'At the counter');
        await options.selectOption({label:'Workshop'});
        assert.match(await page.locator('.g-page').innerText(),/Mail · 100 G paid/);
        assert.deepEqual(await calls(),[]);
    } finally {await closePages(browser);}
});
