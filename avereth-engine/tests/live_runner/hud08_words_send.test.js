// HUD-08 (Mechanik-Naturtest 10.12.2026, Phase 3; ENT-426 N10 B): words alone as a player sends them. M3-W-32041-T1 (K4
// 407ccc8c) turn 62, a Warrior against a bleeding boar: he marked Heavy Slash in the combat panel ("Aktionsziel wählen."),
// "action-send" was not on the screen (a look), then he sent his words alone. The runner sent words alone with jQuery's
// trigger on SillyTavern's send button: SillyTavern's own handler ran before the page's capture listeners, so the message
// went into the chat; the engine then refused the send at generation ("HUD-Auswahl nicht sendbar: Aktionsziel wählen.") and
// the message had no reply; the run ended ("no reply after the message"). A real click goes through the composer's check
// first, which keeps the words in the input and says why (HUD-01), and the runner reads that as a look (HUD-02).
// Now: with the HUD on, words alone go through driver.act (typed, then a real click), as words with HUD steps always did.
// The real composer (src/action_composer.js) and the original's own state before turn 62, with its combat panel, in a real
// Chromium; a stand-in of SillyTavern's send in its own order (GENERATION_STARTED, GENERATION_AFTER_COMMANDS, the user
// message, MESSAGE_SENT, then the engine's generation guard as index.js runs it) behind a minimal jQuery on/trigger with
// jQuery's order (its handlers first, then the element's native click). No SillyTavern, no provider. "until K6" marks a red
// case.
// K9 (HUD-10): with one foe left the skill alone is an attack on him, so turn 62's first decision now plays the turn and the
// boar scene has no mark without its target any more. The runner's words alone are shown where a mark still lacks its target:
// two quarry spiders in the fight (M3-W-32047-T1 turn 20, the HUD-10 guard), Heavy Slash marked, no foe chosen.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { foldChat } from '../../src/host.js';
import { renderHud } from '../../src/hud.js';
import { loadContentPack } from '../../src/content.js';
import { Driver, loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { playTurn } from '../../tools/st_live/live/run_live.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const BOAR = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/hud08_m3_w_32041_t1_t62.json.gz', import.meta.url))));
const WORDS = 'I strike with Heavy Slash while the boar stands bleeding.';
const SPIDERS = JSON.parse(gunzipSync(fs.readFileSync(new URL('../ui/fixtures/hud10_m3_w_32047_t20.json.gz', import.meta.url))));
const SPIDER_WORDS = 'I strike at the spider with Heavy Slash.';

let pw = null;
try { pw = loadPlaywright(); } catch { pw = null; }
const skip = pw ? false : 'Playwright/Chromium not available';

const PAGE = `<!DOCTYPE html><html><body><div id="chat"></div><form id="send_form"><textarea id="send_textarea"></textarea>
<div id="send_but" role="button" style="display:inline-block;width:40px;height:20px">send</div><div id="mes_stop" style="display:none"></div></form>
<script>
// jQuery's order for .trigger('click'): its own handlers along the element, then the element's native click(), during which
// its own handlers do not run again (jQuery.event.triggered)
const own = new Map(); let triggered = false;
window.$ = (sel) => { const el = document.querySelector(sel); return {
    on(type, fn) { (own.get(el) || own.set(el, []).get(el)).push(fn); el.addEventListener(type, (e) => { if (!triggered) fn(e); }); return this; },
    trigger(type) { for (const fn of own.get(el) || []) fn(new Event(type)); triggered = true; try { el.click(); } finally { triggered = false; } return this; },
    val(v) { if (v === undefined) return el.value; el.value = v; return this; } }; };
</script>
<script type="module">
import { installActionComposer } from '/src/action_composer.js';
import { loadContentPack } from '/src/content.js';
window.__install = async (chat, state) => {
    const content = await loadContentPack((name) => fetch('/content/' + name).then((r) => r.json()));
    const handlers = {};
    const ctx = { chat, chatMetadata: {}, characters: [{ avatar: 'avereth.png', name: 'Avereth V4' }], characterId: 0, groupId: null,
        onlineStatus: 'Valid', getCurrentChatId: () => 'hud08', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
        eventSource: { on(type, fn) { (handlers[type] ||= []).push(fn); } } };
    window.SillyTavern = { getContext: () => ctx };
    const emit = async (type, ...args) => { for (const fn of handlers[type] || []) await fn(...args); };
    const area = document.getElementById('send_textarea');
    window.__generated = [];
    // SillyTavern's send (script.js sendTextareaMessage → Generate): the user message goes in, then the extension's guard
    $('#send_but').on('click', async () => {
        const text = area.value.trim(); if (!text) return;
        await emit('gs', 'normal', {}, false); await emit('ga', 'normal', {}, false);
        chat.push({ is_user: true, is_system: false, mes: text, extra: {} }); area.value = '';
        await emit('ms', chat.length - 1);
        const no = await window.__composer.guard();
        if (no) window.__generated.push(['aborted', no]);
        else { window.__generated.push(['reply']); chat.push({ is_user: false, is_system: false, mes: 'The world answers.', extra: {} }); }
        await emit('ge');
    });
    window.__composer = installActionComposer({ context: () => ctx, state: () => state, content: () => content, enabled: () => true,
        settings: () => ({ enabled: true, actionTextMode: 'hud_free' }), blocked: () => null, save: async () => {}, retry: () => {}, status: () => '' });
    window.__composer.refresh();
    return true;
};
window.__ready = true;
</script></body></html>`;

async function open(browser, CHAT = BOAR) {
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
    const chat = structuredClone(CHAT);
    const state = foldChat(structuredClone(CHAT)).state;
    // the newest reply with its combat panel, as SillyTavern shows it (a slice without its shown text: the panel as the
    // extension renders it, src/hud.js)
    const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(ROOT, 'content', name), 'utf8')));
    const shown = CHAT.at(-1).extra?.display_text ?? renderHud(state, content, 'closed');
    await page.evaluate(([html, i]) => { const m = document.createElement('div'); m.className = 'mes'; m.setAttribute('mesid', String(i)); m.innerHTML = '<div class="mes_text">' + html + '</div>'; document.getElementById('chat').append(m); }, [shown, CHAT.length - 1]);
    await page.evaluate(([c, s]) => window.__install(c, s), [chat, state]);
    const driver = new Driver(page, { quietMs: 200, turnTimeoutMs: 4000 });
    const len = () => page.evaluate(() => SillyTavern.getContext().chat.length);
    const status = () => page.evaluate(() => document.getElementById('avereth-action-status')?.textContent?.trim() || '');
    return { page, errors, state, driver, len, status };
}

test('HUD-08/HUD-10 (M3-W-32041-T1 turn 62): since K9 his first decision, Heavy Slash marked and sent, plays the turn against the one foe', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        assert.ok(t.state.encounter, 'in the fight with the boar');
        const n = await t.len();
        // as played: Heavy Slash marked, then "action-send"; until K9 the send was not on the screen (a look, "Aktionsziel wählen.")
        const r = await playTurn(t.driver, { message: WORDS, hud: ['select-skill:warrior.heavy_slash', 'action-send'] });
        assert.equal(r.ok, true, JSON.stringify(r));
        assert.notEqual(r.looked, true, JSON.stringify(r));
        assert.equal(await t.len(), n + 2);
        assert.deepEqual(await t.page.evaluate(() => window.__generated), [['reply']]);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('HUD-08 (M3-W-32047-T1 turn 20, two spiders): his words alone after a mark without its target are refused in the page and kept; the run sees a look, no message enters the chat', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, SPIDERS);
        assert.ok(t.state.encounter, 'in the fight with the spiders');
        const n = await t.len();
        // Heavy Slash marked with two foes: "action-send" is not on the screen (a look)
        let r = await playTurn(t.driver, { message: SPIDER_WORDS, hud: ['select-skill:warrior.heavy_slash', 'action-send'] });
        assert.deepEqual([r.ok, r.looked, r.note], [true, true, '"action-send" is no control on the screen (use only the keys listed); nothing was sent']);
        assert.equal(await t.page.locator('#avereth-action-chip > span[role="status"]').textContent(), 'Aktionsziel wählen.');
        // then the words alone. Until K6 the runner sent them with jQuery's trigger (driver.send) and the message entered the
        // chat without a reply (M3-W-32041-T1 turn 62)
        r = await playTurn(t.driver, { message: SPIDER_WORDS }, { hud: true });
        assert.deepEqual([r.ok, r.looked], [true, true], JSON.stringify(r));
        assert.equal(r.note, 'the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)');
        assert.equal(await t.len(), n, 'no message entered the chat');
        assert.equal(await t.page.inputValue('#send_textarea'), SPIDER_WORDS, 'his words stay in the input');
        assert.deepEqual(await t.page.evaluate(() => window.__generated), []);
        // "Entfernen" clears the mark: then the words go alone and the turn is played
        await t.page.click('#avereth-action-clear');
        r = await playTurn(t.driver, { message: SPIDER_WORDS }, { hud: true });
        assert.equal(r.ok, true, r.problem);
        assert.equal(await t.len(), n + 2);
        assert.deepEqual(await t.page.evaluate(() => window.__generated), [['reply']]);
        assert.ok(Number.isFinite(t.driver.uiSample.visibleMs ?? t.driver.uiSample.usableMs), 'words alone are timed from the click');
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('HUD-08 cause: jQuery\'s trigger runs SillyTavern\'s send before the page\'s checks (the message enters, the engine aborts the generation); with the HUD off the plain send stays', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, SPIDERS);
        const n = await t.len();
        await playTurn(t.driver, { message: SPIDER_WORDS, hud: ['select-skill:warrior.heavy_slash', 'action-send'] });
        // the plain send (HUD off, and the runner's words-alone path until K6): what M3-W-32041-T1 turn 62 showed
        const r = await playTurn(t.driver, { message: SPIDER_WORDS }, { hud: false });
        assert.equal(r.ok, false);
        assert.equal(await t.len(), n + 1, 'the message entered the chat');
        assert.deepEqual(await t.page.evaluate(() => window.__generated), [['aborted', 'HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)']]);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});
