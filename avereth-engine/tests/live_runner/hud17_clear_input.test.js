// HUD-17 (Nutzertest 11.12.2026, N3-R-42005 turn 30, Rogue, candidate N3 a8fe547c): in his first look he sent words with
// ["rest-duration=120", "rest-start"]; the rest button of the product is closed while the input holds text ("Eingabetext
// zuerst senden oder leeren."), so nothing was sent and his words stayed in the input. His next looks had no words, only
// "rest-start": the runner left the old words in the input, the button stayed closed, and after four looks the runner
// ended the campaign ("4 HUD looks in one turn without playing it"). A person told to clear the input clears it: a look
// without words leaves the input empty. Runner only (driver.mjs); the page and the product are unchanged.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Driver, loadPlaywright } from '../../tools/st_live/live/driver.mjs';

let pw;
try { pw = loadPlaywright(); } catch { pw = null; }
const skip = pw ? false : 'Playwright/Chromium not available';

// the product's rule (src/action_composer.js updateRest): "Rast beginnen" is closed while the input holds text
const PAGE = `<textarea id="send_textarea"></textarea><button id="send_but" onclick="window.__clicked.push('send:' + document.getElementById('send_textarea').value)">Send</button>
<div id="avereth-action-composer"><details id="avereth-rest" open><summary>Rasten</summary>
<button id="avereth-rest-start" aria-describedby="avereth-rest-reason" onclick="window.__clicked.push('rest')">Rast beginnen</button>
<span id="avereth-rest-reason"></span>
<button data-avereth-draft="I take the rope." onclick="const f=document.getElementById('send_textarea'); f.value=this.dataset.avereth_draft||'I take the rope.'; f.dispatchEvent(new Event('input'))">✎ Take</button>
</details></div>
<script>
const f = document.getElementById('send_textarea'), b = document.getElementById('avereth-rest-start'), why = document.getElementById('avereth-rest-reason');
const update = () => { b.disabled = !!f.value.trim(); why.textContent = b.disabled ? 'Eingabetext zuerst senden oder leeren.' : ''; };
f.addEventListener('input', update); update();
</script>`;

async function open(browser) {
    const page = await browser.newPage();
    await page.setContent(PAGE);
    await page.evaluate(() => { window.__clicked = []; });
    const driver = new Driver(page, { quietMs: 0, turnTimeoutMs: 2000 });
    driver.ready = async () => { driver.uiSample = { submittedAt: null, visibleMs: null, usableMs: null }; return { ok: true, before: { len: 10 }, failuresBefore: 0 }; };
    driver.probe = async () => ({ len: 10 });
    driver.settled = async () => ({ len: 10 });
    return { page, driver, clicked: () => page.evaluate(() => window.__clicked), input: () => page.evaluate(() => document.getElementById('send_textarea').value) };
}

test('HUD-17 N3-R-42005 #30: words with "rest-start" are a look (closed); his next look without words clears the input and rests', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        const r1 = await t.driver.act({ message: '*i eat and rest a couple hours by the fire*', hud: ['rest-start'] });
        assert.equal(r1.looked, true);
        assert.match(r1.note, /the control "rest-start" is closed; nothing was sent/);
        assert.equal(await t.input(), '*i eat and rest a couple hours by the fire*', 'the product keeps his words in the input');
        const r2 = await t.driver.act({ message: '', hud: ['rest-start'] });
        assert.deepEqual(r2.steps.map((s) => [s.step, s.ok]), [['rest-start', true]]);
        assert.equal(await t.input(), '');
        assert.deepEqual(await t.clicked(), ['rest']);
        await t.page.close();
    } finally { await browser.close(); }
});

test('HUD-17 guard: his words still go into the input; a draft control writes into an emptied input as before', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        await t.page.fill('#send_textarea', 'old words');
        const r = await t.driver.act({ message: 'new words', hud: [] });
        assert.equal(r.ok, false, 'the stub chat never grows: the send is no turn here');
        assert.deepEqual(await t.clicked(), ['send:new words'], 'his words replace the old ones and are sent');
        await t.page.fill('#send_textarea', 'old words');
        await t.driver.act({ message: '', hud: ['draft:I take the rope.'] });
        assert.ok((await t.clicked()).at(-1).startsWith('send:I take the rope.'), JSON.stringify(await t.clicked()));
        await t.page.close();
    } finally { await browser.close(); }
});
