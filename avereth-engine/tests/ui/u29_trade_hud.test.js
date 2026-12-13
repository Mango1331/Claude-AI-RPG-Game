// User29 P08/P09/P13 (Fachplan §6, §14.3; testrun_10b/user-20261212-092111-287): in the trade tab the default was the
// first offer even when nothing of it could be bought (#72/#77/#79: offer.t70.3, the dinner "unless …" not binding; the
// binding room offer.t76.4 second); an offer at another known place was silently left out (#81: the 6-gold room
// offer.t80.5 at the rooming house); the seller was "merchant" (a record without name). Now: the choosable offer is the
// default and first, an offer with nothing to choose is last and marked; a choice he made stays on a refresh; the open
// offers heard elsewhere are listed as information (no control buys them; tradeDraft refuses them as before); the seller is
// named as Alaric knows them (the scene handle). The real composer in a real Chromium, the state User29's own (folded).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { foldChat } from '../../src/host.js';
import { tradeDraft, remoteOffers } from '../../src/trade_input.js';
import { loadProductContent } from '../helpers.js';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { markHud } from '../../tools/st_live/live/hud.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const F = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user29_287.json.gz', import.meta.url))));
const content = await loadProductContent();
let pw = null;
try { pw = loadPlaywright(); } catch { pw = null; }
const skip = pw ? false : 'Playwright/Chromium not available';

const PAGE = `<!DOCTYPE html><html><head><link rel="stylesheet" href="/style.css"></head><body><div id="chat"></div><form id="send_form"><textarea id="send_textarea"></textarea>
<div id="send_but" role="button">send</div></form><script type="module">
import { installActionComposer } from '/src/action_composer.js';
import { loadContentPack } from '/src/content.js';
window.__install = async (chat, state) => {
    const content = await loadContentPack((name) => fetch('/content/' + name).then((r) => r.json()));
    const ctx = { chat, chatMetadata: {}, characters: [{ avatar: 'avereth.png', name: 'Avereth V4' }], characterId: 0, groupId: null,
        getCurrentChatId: () => 'u29trade', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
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

async function open(browser, n) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e.message || e)));
    await page.route('http://avereth.test/**', (route) => {
        const rel = decodeURIComponent(new URL(route.request().url()).pathname);
        if (rel === '/page.html') return route.fulfill({ status: 200, contentType: 'text/html', body: PAGE });
        const file = path.join(ROOT, rel);
        if (!file.startsWith(ROOT) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: '' });
        return route.fulfill({ status: 200, contentType: file.endsWith('.json') ? 'application/json' : file.endsWith('.css') ? 'text/css' : 'text/javascript', body: fs.readFileSync(file) });
    });
    await page.goto('http://avereth.test/page.html');
    await page.waitForFunction(() => window.__ready === true);
    const chat = structuredClone(F.chat).slice(0, n);
    const state = foldChat(structuredClone(chat)).state;
    await page.evaluate(([c, s]) => window.__install(c, s), [chat, state]);
    const mark = await page.evaluate(markHud, ['tab-trade', 'tt']);
    assert.ok(mark, 'the trade tab');
    await page.locator('[data-avereth-runner-target="tt"]').click();
    await page.waitForTimeout(100);
    return { page, errors, state };
}
const options = (page) => page.evaluate(() => [...document.querySelectorAll('#avereth-trade-offer option')].map((o) => [o.value, o.textContent]));

test('P08/P13 User29 #77: the binding room is the default and first; the dinner offer is last, marked as information; the seller is the innkeeper', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, 77);
        assert.equal(await t.page.inputValue('#avereth-trade-party'), 'npc.broken_spear_innkeeper');
        assert.equal(await t.page.inputValue('#avereth-trade-offer'), 'offer.t76.4', 'until P08: offer.t70.3');
        const o = await options(t.page);
        assert.deepEqual(o.map((x) => x[0]), ['offer.t76.4', 'offer.t70.3', 'inventory', 'catalog']);
        assert.match(o[1][1], /nur Auskunft: nichts davon ist jetzt kaufbar$/);
        assert.doesNotMatch(o[0][1], /nur Auskunft/);
        const rows = await t.page.textContent('#avereth-trade .avereth-quantity-list');
        assert.match(rows, /SHOP — Innkeeper: a room for the night/);
        assert.doesNotMatch(rows, /merchant/);
        assert.equal(await t.page.textContent('#avereth-trade summary'), 'Handel · 1 Angebot + 1 Auskunft');
        // his own choice stays when the tab is drawn again
        await t.page.selectOption('#avereth-trade-offer', 'offer.t70.3');
        await t.page.evaluate(() => { const d = document.getElementById('avereth-trade'); d.open = false; d.open = true; });
        await t.page.waitForTimeout(100);
        assert.equal(await t.page.inputValue('#avereth-trade-offer'), 'offer.t70.3');
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('P09 User29 #81: the offers heard elsewhere are listed as information (the 6-gold room at the rooming house); buying one from here stays refused', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, 81);
        assert.deepEqual(remoteOffers(t.state).map((o) => o.id), ['offer.t70.3', 'offer.t76.4', 'offer.t80.5']);
        assert.equal(await t.page.isVisible('#avereth-trade-elsewhere'), true);
        assert.equal(await t.page.textContent('#avereth-trade-elsewhere summary'), 'Offene Angebote anderswo (3)');
        await t.page.click('#avereth-trade-elsewhere summary');
        const list = await t.page.textContent('#avereth-trade-elsewhere div');
        assert.match(list, /Rooming-House Keeper · [^·]+ · a room for the night 6 gold · früheres Angebot, kann sich geändert haben/);
        assert.match(list, /\(nicht verbindlich\)/, 'the dinner that never bound is marked');
        assert.equal(await t.page.locator('#avereth-trade-elsewhere button, #avereth-trade-elsewhere input').count(), 0, 'nothing to buy there');
        // the offer of the rooming house is not among the offers here, and the draft refuses it
        assert.ok(!(await options(t.page)).some((x) => x[0] === 'offer.t80.5'));
        const draft = tradeDraft(t.state, content, { kind: 'trade.accept', party: 'npc.wide_inn_counter_man', offer: 'offer.t80.5', rows: [{ id: 'l1', units: 1 }] });
        assert.equal(draft.ok, false);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});
