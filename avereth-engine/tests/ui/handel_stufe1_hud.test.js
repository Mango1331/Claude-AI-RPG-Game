// Handel Stufe 1.7 (Fachplan Handel 11 §3.4, §7.2 G; Kanon L363 in HF1; GPT-Korrektur 7): the classic trade HUD
// (src/ui_trade.js in the real composer, src/action_composer.js) books a pure click at a ledger line locally, as the
// stage's counter does: its draft carries tradeRoutine (the runtime's local receipt, no model call). Deterministic at
// the UI: a double click sends once; a changed world (another message since the HUD was drawn) sends nothing; with his
// own words beside the click it stays a narrated turn. A real Chromium on a stand-in of SillyTavern's send form, as
// tests/ui/u28_trade_qty.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { foldChat } from '../../src/host.js';
import { loadProductContent } from '../helpers.js';
import { exampleChat, party } from '../v4/counter_fixture.js';
import { testBrowser, skip } from '../helpers/browser.js';
import { markHud } from '../../tools/st_live/live/hud.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const content = await loadProductContent();
const CHAT = exampleChat(content, 'road');

const PAGE = `<!DOCTYPE html><html><head><link rel="stylesheet" href="/style.css"></head><body><div id="chat"></div><form id="send_form"><textarea id="send_textarea"></textarea>
<div id="send_but" role="button">send</div></form><script type="module">
import { installActionComposer } from '/src/action_composer.js';
import { loadContentPack } from '/src/content.js';
window.__install = async (chat, state) => {
    const content = await loadContentPack((name) => fetch('/content/' + name).then((r) => r.json()));
    const ctx = { chat, chatMetadata: {}, characters: [{ avatar: 'avereth.png', name: 'Avereth V4' }], characterId: 0, groupId: null,
        getCurrentChatId: () => 'handel17', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
        eventSource: { on() {} } };
    window.__ctx = ctx;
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
    const chat = structuredClone(CHAT);
    await page.evaluate(([c, s]) => window.__install(c, s), [chat, foldChat(structuredClone(chat)).state]);
    const use = async (raw) => {
        const at = raw.indexOf('='), key = at > 0 ? raw.slice(0, at) : raw, value = at > 0 ? raw.slice(at + 1) : null;
        const m = await page.evaluate(markHud, [key, 'h17']);
        if (!m) return 'no such control on the screen';
        const loc = page.locator('[data-avereth-runner-target="h17"]');
        if (m.tag === 'select') await loc.selectOption(String(value ?? ''));
        else if (m.tag === 'input') await loc.fill(String(value ?? ''));
        else await loc.click();
        await page.waitForTimeout(100);
        return 'ok';
    };
    // one torch of the road provisioner's firm offer (Torch: 2 for 8 gold)
    for (const step of ['tab-trade', `trade-party=${party}`, 'trade-offer=offer.test.road', 'qty:l2=1']) assert.equal(await use(step), 'ok', step);
    return { page, errors, use };
}
const sent = (t) => t.page.evaluate(() => ({ sent: window.__sent, draft: window.__composer.selected() }));

test('Handel 1.7 (classic HUD): a double click at "Kaufen" sends one message, a local receipt (tradeRoutine), no narrated turn', { skip }, async () => {
    const browser = await testBrowser();
    try {
        const t = await open(browser);
        await t.page.locator('#avereth-trade-confirm').dblclick();
        await t.page.waitForTimeout(150);
        const { sent: messages, draft } = await sent(t);
        assert.equal(messages.length, 1, 'one message for the double click');
        assert.equal(draft.selection.kind, 'trade.accept');
        assert.deepEqual(draft.selection.terms.map((x) => [x.name, x.units]), [['Torch', 1]]);
        assert.equal(draft.tradeRoutine, true, 'the click books locally with a receipt');
        assert.equal(messages[0], draft.label);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('Handel 1.7 (classic HUD): a world changed since the HUD was drawn sends nothing; his own words beside the click keep the turn narrated', { skip }, async () => {
    const browser = await testBrowser();
    try {
        const t = await open(browser);
        // another message arrived after the HUD was drawn: its stamp no longer matches
        await t.page.evaluate(() => { window.__ctx.chat.push({ is_user: true, mes: 'Hello there.', extra: {} }); });
        await t.page.locator('#avereth-trade-confirm').click();
        await t.page.waitForTimeout(150);
        assert.deepEqual((await sent(t)).sent, [], 'a stale offer is never sent');
        await t.page.close();
        const u = await open(browser);
        await u.page.fill('#send_textarea', 'I hold the torch up to the light first.');
        await u.page.check('#avereth-trade-roleplay');
        await u.page.locator('#avereth-trade-confirm').click();
        await u.page.waitForTimeout(150);
        const { sent: messages, draft } = await sent(u);
        assert.equal(messages.length, 1);
        assert.equal(draft.tradeRoutine, undefined, 'with his words the trade is told by the story');
        assert.equal(draft.mode, 'hud_roleplay');
        assert.deepEqual([...t.errors, ...u.errors], []);
        await u.page.close();
    } finally { await browser.close(); }
});
