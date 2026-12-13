// User29 P16 (E5): the HUD's "Annehmen…" / "Ablehnen…" of an offered Passive, confirmed in the pane, send the System
// command "#passives accept <offer> [replace <Passive>]" / "#passives decline <offer>" (the path a typed command takes);
// a Skill or the class choice keeps its typed turn. The real composer in a real Chromium on a stand-in of SillyTavern's
// chat and send form, the state from a scripted product campaign (tests/v4/patch8_lib.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { scanHud } from '../../tools/st_live/live/hud.mjs';
import { campaign, say, inject } from '../v4/patch8_lib.js';
import { loadProductContent } from '../helpers.js';
import { engineEvidence, passiveOffers } from '../../src/v4/passive_growth.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const content = await loadProductContent();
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
        getCurrentChatId: () => 'u29p16', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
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

async function offeredChat() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const base = g.llm;
    g.llm = async (q) => (q.purpose.startsWith('forge') ? 'not json' : base(q));
    const r = engineEvidence(g.state(), content, { key: 'u29.p16_hud', quality: 'legendary', why: 'an engine fixture of User29 P16', effects: [{ kind: 'stat_bonus', stat: 'DEF', value: 4 }] });
    inject(g, r.events);
    await say(g, '*i rest for ten minutes*', { type: 'activity', kind: 'rest', what: null, minutes: 10, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, quote: 'i rest for ten minutes' });
    await g.reply('He rests.', { expected: {}, deltas: [] });
    return { chat: structuredClone(g.chat), state: g.state(), offer: passiveOffers(g.state())[0] };
}

async function open(browser, chat, state) {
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
    await page.evaluate(([c, s]) => window.__install(c, s), [chat, state]);
    return { page, errors };
}

for (const [answer, yes, sent] of [['accept', 'Ja, annehmen', (id) => `#passives accept ${id}`], ['decline', 'Ja, ablehnen', (id) => `#passives decline ${id}`]]) {
    test(`P16 HUD: "${answer}" of an offered Passive, confirmed, sends exactly "${sent('<offer>')}"`, { skip }, async () => {
        const { chat, state, offer } = await offeredChat();
        assert.ok(offer, 'a Passive is offered');
        const browser = await pw.chromium.launch();
        try {
            const t = await open(browser, chat, state);
            const tabs = (await t.page.evaluate(scanHud)).map((a) => a.key);
            const tab = tabs.find((k) => /^tab-(sheet|character|char)/.test(k));
            assert.ok(tab, `a character tab (keys: ${tabs.join(', ')})`);
            await t.page.evaluate((k) => { const el = document.getElementById('avereth-' + k) || document.querySelector(`[data-av-tab="${k.slice(4)}"]`); el?.click(); }, tab);
            await t.page.waitForTimeout(100);
            await t.page.locator(`[data-av-${answer}="${offer.id}"]`).click();
            await t.page.waitForTimeout(50);
            const confirm = t.page.locator(`[data-av-${answer}-yes="${offer.id}"]`);
            assert.equal((await confirm.textContent()).trim(), yes, 'the pane still asks first');
            assert.deepEqual(await t.page.evaluate(() => window.__sent), [], 'nothing sent before the confirmation');
            await confirm.click();
            await t.page.waitForTimeout(100);
            assert.deepEqual(await t.page.evaluate(() => window.__sent), [sent(offer.id)]);
            assert.deepEqual(t.errors, []);
            await t.page.close();
        } finally { await browser.close(); }
    });
}
