// Faithful Node port of testrun_10b/user-20261202-204327-283/analysis/handel_browser.py (python playwright is not
// installed here). The in-page code is GPT's verbatim; only the host harness (server, launcher) is Node.
// Usage: NODE_PATH=/opt/node-tools/node_modules node handel_browser_gpt_port.cjs <avereth-engine> <chat.jsonl>
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { serve } = require('./serve.cjs');
const [engine, chatfile] = process.argv.slice(2);
(async () => {
    const server = await serve(engine, chatfile);
    try {
        const browser = await chromium.launch();
        const page = await browser.newPage(); await page.goto('http://127.0.0.1:' + server.address().port);
        const out = await page.evaluate(`(async () => {
            const {foldChat}=await import('/src/host.js');
            const {loadContentPack}=await import('/src/content.js');
            const {installTradePanel}=await import('/src/ui_trade.js');
            const content=await loadContentPack(n=>fetch('/content/'+n).then(r=>r.json()));
            const chat=(await (await fetch('/fixture')).text()).trim().split(/\\n/).slice(1).map(l=>JSON.parse(l));
            const state=foldChat(chat,59).state;
            const offer=Object.values(state.offers).find(o=>o.id==='offer.t58.3');
            const panel=document.querySelector('main'), notices=[],submits=[];
            const refresh=installTradePanel(panel,{revision:()=>1,live:()=>state,submit:r=>submits.push(r.selection.kind),draftText:()=>{},notice:r=>notices.push(r)});
            refresh(state,content);const details=panel.querySelector('details');details.open=true;details.ontoggle();
            const party=panel.querySelector('select'),source=panel.querySelectorAll('select')[1];party.value=offer.seller;party.onchange();source.value=offer.id;source.onchange();
            function read(){const buttons=panel.querySelectorAll('button');return {offer:source.value,rows:panel.querySelectorAll('input[data-row]').length,confirm:buttons[0].textContent,disabled:buttons[0].disabled,why:panel.querySelector('output').textContent,ask_enabled:!buttons[1].hidden&&!buttons[1].disabled};}
            const actual=read();panel.querySelectorAll('button')[1].click();
            // Nur ein synthetischer UI-Kontrollarm: Typ einer festen Einzelzeile in der Speicher-Kopie ändern.
            offer.lines[0].service='meal';source.onchange();const row=panel.querySelector('input[data-row]');row.value='1';row.dispatchEvent(new Event('input',{bubbles:true}));
            return {actual,negotiation_callback:submits,synthetic_one_meal_unit:read(),notices};
        })()`);
        assert.ok(out.actual.rows === 0 && out.actual.disabled && out.actual.ask_enabled);
        assert.ok(JSON.stringify(out.negotiation_callback) === '["trade.ask"]' && !out.synthetic_one_meal_unit.disabled);
        console.log(JSON.stringify({ chromium: browser.version(), ...out }, null, 2));
        await browser.close();
    } finally { server.close(); }
})().catch(e => { console.error(e); process.exit(1); });
