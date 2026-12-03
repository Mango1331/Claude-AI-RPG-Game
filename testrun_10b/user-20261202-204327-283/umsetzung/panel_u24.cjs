// User24 §3: a real rendered trade panel (Chromium, local test host, local fixture data; no provider, no SillyTavern).
// The panel is installed with the folded state; everything after that is real input: click on the summary, choose party
// and offer, click "Kaufen", type the quantity. Usage (from this folder): node panel_u24.cjs <avereth-engine> ../originals/chat.jsonl
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { serve } = require('../gegenreview/handel/serve.cjs');
const [engine, chatfile] = process.argv.slice(2);
(async () => {
    const server = await serve(engine, chatfile);
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({ viewport: { width: 900, height: 400 } });
        async function open(fold, seller, offerId) {
            await page.goto('http://127.0.0.1:' + server.address().port);
            await page.evaluate(`(async () => {
                const {foldChat}=await import('/src/host.js');
                const {loadContentPack}=await import('/src/content.js');
                const {installTradePanel}=await import('/src/ui_trade.js');
                const content=await loadContentPack(n=>fetch('/content/'+n).then(r=>r.json()));
                const chat=(await (await fetch('/fixture')).text()).trim().split(/\\n/).slice(1).map(l=>JSON.parse(l));
                const state=foldChat(chat,${fold}).state; window.__before=JSON.stringify(state); window.__state=state; window.__submits=[]; window.__notices=[];
                const refresh=installTradePanel(document.querySelector('main'),{revision:()=>1,live:()=>state,submit:r=>window.__submits.push(r.selection),draftText:()=>{},notice:r=>window.__notices.push(r)});
                refresh(state,content);
            })()`);
            await page.click('summary');
            const selects = page.locator('main select');
            await selects.nth(0).selectOption(seller);
            await selects.nth(1).selectOption(offerId);
        }
        const read = () => page.evaluate(() => { const b = document.querySelectorAll('main button'); return {
            fields: [...document.querySelectorAll('main input[data-row]')].map(i => i.value),
            lines: [...document.querySelectorAll('main select ~ div > *')].map(d => d.firstChild?.textContent || d.textContent).filter(Boolean),
            confirm: b[0].textContent, disabled: b[0].disabled, why: document.querySelector('main output').textContent, ask: !b[1].hidden && !b[1].disabled,
            submits: window.__submits.length, notices: window.__notices, unchanged: JSON.stringify(window.__state) === window.__before }; });

        await open(59, 'npc.bathhouse_worker', 'offer.t58.3');
        await page.locator('main button').first().click({ force: true });
        const m58 = await read();
        await page.screenshot({ path: __dirname + '/panel_m58.png' });
        await open(53, 'npc.glassmereclerk', 'offer.manuals.locglassmereguild_hall');
        const m52zero = await read();
        await page.locator('main input[data-row]').first().fill('1');
        const m52 = await read();
        await page.screenshot({ path: __dirname + '/panel_m52.png' });

        assert.deepEqual(m58.fields, []); assert.ok(m58.disabled); assert.ok(m58.ask);
        assert.equal(m58.confirm, 'Kaufen');
        assert.match(m58.why, /^Keine direkt wählbare Position: Dienste und Gebühren werden im Gespräch vereinbart\./);
        assert.ok(m58.lines.some(t => / 1 for 8 cp /.test(t)) && m58.lines.some(t => / 1 for 5 cp /.test(t)), JSON.stringify(m58.lines));
        assert.deepEqual([m58.submits, m58.notices, m58.unchanged], [0, [], true]);
        assert.ok(m52zero.fields.every(v => v === '0')); assert.ok(m52zero.disabled);
        assert.equal(m52zero.why, 'Bei der gewünschten Ware eine Menge eintragen.');
        assert.deepEqual([m52.fields[0], m52.confirm, m52.disabled, m52.unchanged], ['1', 'Kaufen · 80 cp', false, true]);
        console.log(JSON.stringify({ chromium: browser.version(), m58, m52zero, m52 }, null, 1));
    } finally { await browser.close(); server.close(); }
})().catch(e => { console.error(e); process.exit(1); });
