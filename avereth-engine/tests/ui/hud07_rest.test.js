// HUD-07 (Mechanik-Naturtest 10.12.2026, Phase 3; ENT-426 N10 B): the rest pane as the live runner sees it. In
// M3-R-32049-T1 (K4 407ccc8c) turn 39 the Rogue, broke and in the soup-house corner at 19:10, opened "Rasten" to rest
// until dawn: the pane showed its durations and "Rast beginnen", but its duration choice, its minutes field and its
// start button had no key (every other control of the composer has an avereth-* id or a data-av* key), so they were not
// among his controls; four looks with invented keys ("rest-choice=till_dawn", "rest-start") ended the run. The pane was
// never used through the HUD in any earlier natural run.
// Now: the three controls carry ids (avereth-rest-duration, avereth-rest-minutes, avereth-rest-start), the runner lists
// them (rest-duration with its options, rest-start with its reason when closed), and the start sends the same "#rest …"
// as before. Nothing else in the pane changes. The real composer (src/action_composer.js, with its hub) in a real
// Chromium on a stand-in of SillyTavern's chat and send form; the state is the original's own, folded here; the runner's
// own scan and mark (tools/st_live/live/hud.mjs). "until K5" marks a red case.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { foldChat } from '../../src/host.js';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { scanHud, markHud } from '../../tools/st_live/live/hud.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CHAT = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/hud07_m3_r_32049_t39.json.gz', import.meta.url))));

let pw = null;
try { pw = loadPlaywright(); } catch { pw = null; }
const skip = pw ? false : 'Playwright/Chromium not available';

const PAGE = `<!DOCTYPE html><html><body><div id="chat"></div><form id="send_form"><textarea id="send_textarea"></textarea>
<div id="send_but" role="button">send</div></form><script type="module">
import { installActionComposer } from '/src/action_composer.js';
import { loadContentPack } from '/src/content.js';
window.__install = async (chat, state) => {
    const content = await loadContentPack((name) => fetch('/content/' + name).then((r) => r.json()));
    const ctx = { chat, chatMetadata: {}, characters: [{ avatar: 'avereth.png', name: 'Avereth V4' }], characterId: 0, groupId: null,
        getCurrentChatId: () => 'hud07', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
        eventSource: { on() {} } };
    window.__sent = [];
    document.getElementById('send_but').addEventListener('click', () => { window.__sent.push(document.getElementById('send_textarea').value); });
    window.__composer = installActionComposer({ context: () => ctx, state: () => state, content: () => content, enabled: () => true,
        settings: () => ({ enabled: true, actionTextMode: 'hud_free' }), blocked: () => null, save: async () => {}, retry: () => {}, status: () => '' });
    window.__composer.refresh();
    return true;
};
window.__ready = true;
</script></body></html>`;

async function open(browser) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e.message || e)));
    await page.route('http://avereth.test/**', (route) => {
        const rel = decodeURIComponent(new URL(route.request().url()).pathname);
        if (rel === '/page.html') return route.fulfill({ status: 200, contentType: 'text/html', body: PAGE });
        const file = path.join(ROOT, rel);
        if (!file.startsWith(ROOT) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: '' });
        return route.fulfill({ status: 200, contentType: file.endsWith('.json') ? 'application/json' : 'text/javascript', body: fs.readFileSync(file) });
    });
    await page.goto('http://avereth.test/page.html');
    await page.waitForFunction(() => window.__ready === true);
    const state = foldChat(structuredClone(CHAT)).state;
    await page.evaluate(([chat, s]) => window.__install(chat, s), [CHAT, state]);
    let n = 0;
    // a HUD step as the live runner performs it (driver.mjs act): its own mark on the newest visible control of the key
    const use = async (raw) => {
        const at = raw.indexOf('='), key = at > 0 ? raw.slice(0, at) : raw, value = at > 0 ? raw.slice(at + 1) : null;
        const mark = `t${++n}`;
        const m = await page.evaluate(markHud, [key, mark]);
        if (!m) return 'no such control on the screen';
        if (m.closed) return 'closed';
        const loc = page.locator(`[data-avereth-runner-target="${mark}"]`);
        if (m.tag === 'select') await loc.selectOption(String(value ?? ''));
        else if (m.tag === 'input') await loc.fill(String(value ?? ''));
        else await loc.click();
        await page.waitForTimeout(100);
        return 'ok';
    };
    return { page, errors, state, scan: () => page.evaluate(scanHud), use };
}

test('HUD-07 (M3-R-32049-T1 turn 39): the rest pane\'s duration, minutes and start are controls of the runner; "until dawn" sends #rest until dawn', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        assert.equal(t.state.encounter ?? null, null, 'no fight in the soup-house');
        assert.ok((await t.scan()).some((a) => a.key === 'tab-rest'), 'the tab is a control');
        assert.equal(await t.use('tab-rest'), 'ok');
        const shown = await t.scan();
        // until K5: neither key was listed (the pane's screen text showed the durations and "Rast beginnen")
        const duration = shown.find((a) => a.key === 'rest-duration');
        assert.ok(duration, `the duration is listed (keys: ${shown.map((a) => a.key).join(', ')})`);
        assert.equal(duration.kind, 'choice');
        assert.equal(duration.where, 'rest');
        assert.deepEqual(duration.options.map((o) => o.value), ['30', '60', '120', 'until dawn', 'until morning', '']);
        const start = shown.find((a) => a.key === 'rest-start');
        assert.equal(start?.kind, 'button');
        assert.equal(start.label, 'Rast beginnen');
        assert.equal(start.closed, undefined, 'open in the soup-house corner with an empty input');
        // the minutes field only with "Eigene Dauer", as before
        assert.equal(shown.some((a) => a.key === 'rest-minutes'), false);
        assert.equal(await t.use('rest-duration='), 'ok');
        assert.equal((await t.scan()).find((a) => a.key === 'rest-minutes')?.kind, 'field');
        assert.equal(await t.use('rest-duration=until dawn'), 'ok');
        assert.equal(await t.use('rest-start'), 'ok');
        assert.deepEqual(await t.page.evaluate(() => window.__sent), ['#rest until dawn']);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('HUD-07: the start keeps its reasons: closed with words in the input (no rest past them) and with minutes out of range', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        await t.use('tab-rest');
        await t.page.fill('#send_textarea', 'I stay under the blanket.');
        await t.page.locator('#send_textarea').dispatchEvent('input');
        let start = (await t.scan()).find((a) => a.key === 'rest-start');
        assert.equal(start?.closed, 'Eingabetext zuerst senden oder leeren.');
        assert.equal(await t.use('rest-start'), 'closed');
        await t.page.fill('#send_textarea', '');
        await t.page.locator('#send_textarea').dispatchEvent('input');
        await t.use('rest-duration=');
        await t.use('rest-minutes=2000');
        start = (await t.scan()).find((a) => a.key === 'rest-start');
        assert.equal(start?.closed, 'Eine Rastdauer von 1 bis 1440 Minuten wählen.');
        await t.use('rest-minutes=45');
        assert.equal(await t.use('rest-start'), 'ok');
        assert.deepEqual(await t.page.evaluate(() => window.__sent), ['#rest 45']);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('HUD-07 trade (M3-R-32049-T1 turn 39): the trade tab\'s partner, offer, quantity, buy and haggle are controls of the runner; buying past his purse stays closed and says why', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        assert.equal(t.state.entities.pc.sheet.gold, 0, 'his purse is empty');
        assert.equal(await t.use('tab-trade'), 'ok');
        const shown = (await t.scan()).filter((a) => a.where === 'trade');
        // until K5: none of these was listed (the tab's screen text showed "Kaufen · bowl of barley soup", "Verhandeln")
        assert.deepEqual(shown.map((a) => a.key).filter((k) => !k.startsWith('open:')),
            // ADAPTED U28-08/24: the one bowl he can take is a single piece, added with its own button (no quantity)
            ['trade-party', 'trade-offer', 'add:l1', 'trade-confirm', 'trade-ask', 'trade-draft', 'trade-roleplay']);
        assert.deepEqual(shown.find((a) => a.key === 'trade-offer').options.map((o) => o.value), ['offer.t72.9', 'inventory', 'catalog']);
        assert.match(shown.find((a) => a.key === 'add:l1').label, /^Hinzufügen: .*barley soup/);
        assert.equal(shown.find((a) => a.key === 'trade-confirm').closed, 'Bei der gewünschten Ware eine Menge eintragen.');
        assert.equal(await t.use('add:l1'), 'ok');
        const confirm = (await t.scan()).find((a) => a.key === 'trade-confirm');
        assert.ok(confirm.closed && /gold/i.test(confirm.closed), `no purchase past an empty purse, with its reason: ${JSON.stringify(confirm)}`);
        assert.equal(await t.use('trade-confirm'), 'closed');
        assert.deepEqual(await t.page.evaluate(() => window.__sent), []);
        // haggling is open: it asks the cook (a turn of its own, as the button always did)
        assert.equal(await t.use('trade-ask'), 'ok');
        const sent = await t.page.evaluate(() => ({ sent: window.__sent, sel: window.__composer.selected()?.selection }));
        assert.equal(sent.sent.length, 1);
        assert.deepEqual([sent.sel?.kind, sent.sel?.party, sent.sel?.offer], ['trade.ask', 'npc.souphouse_cook', 'offer.t72.9']);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});
