// HUD-09 (Mechanik-Naturtest 10.12.2026, Phase 3; ENT-426 N10 B): the Guild board as the live runner sees it. In
// M3-R-32049-T1 (K4 407ccc8c) the Rogue read the Novice board in the Ashbridge hall (turn 5): five contracts, each with its
// "Annehmen" under the reply. The runner read only the action draft, the tab row, the open pane and the newest combat panel,
// so the board's buttons stood in his screen text but not among his controls (he could take a contract only in words). A
// player clicks "Annehmen" there; the composer takes the click anywhere in the chat (quest.accept, checked when sent).
// Now: the newest board in the chat is read too ("quest:<id>", pane "Guild board (in the chat)"). Runner only.
// The real composer (src/action_composer.js) and the board as the product renders it (src/hud.js boardView) from the
// original's own state after turn 5, in a real Chromium on a stand-in of SillyTavern's chat and send form. "until K6" marks
// a red case.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { foldChat } from '../../src/host.js';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { scanHud, markHud, hudText } from '../../tools/st_live/live/hud.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CHAT = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/hud09_m3_r_32049_t1_t5.json.gz', import.meta.url))));

let pw = null;
try { pw = loadPlaywright(); } catch { pw = null; }
const skip = pw ? false : 'Playwright/Chromium not available';

const PAGE = `<!DOCTYPE html><html><body><div id="chat"></div><form id="send_form"><textarea id="send_textarea"></textarea>
<div id="send_but" role="button">send</div></form><script type="module">
import { installActionComposer } from '/src/action_composer.js';
import { loadContentPack } from '/src/content.js';
import { boardView } from '/src/hud.js';
window.__install = async (chat, state, cls) => {
    const content = await loadContentPack((name) => fetch('/content/' + name).then((r) => r.json()));
    // the board under the reply that read it, as SillyTavern shows the message (its sanitizer may prefix classes "custom-")
    const html = boardView(state, content, state.last.outcome.board).replaceAll('class="avereth-board', 'class="' + cls + 'avereth-board');
    document.getElementById('chat').innerHTML = '<div class="mes" mesid="' + (chat.length - 1) + '"><div class="mes_text">' + html + '</div></div>';
    const ctx = { chat, chatMetadata: {}, characters: [{ avatar: 'avereth.png', name: 'Avereth V4' }], characterId: 0, groupId: null,
        getCurrentChatId: () => 'hud09', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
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

async function open(browser, cls = '') {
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
    await page.evaluate(([chat, s, c]) => window.__install(chat, s, c), [CHAT, state, cls]);
    return { page, errors, state, scan: () => page.evaluate(scanHud) };
}

test('HUD-09 (M3-R-32049-T1 turn 5): the Novice board\'s "Annehmen" buttons are controls of the runner; a click gets the game\'s own answer (not yet a member: nothing sent)', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        for (const cls of ['', 'custom-']) {
            const t = await open(browser, cls);
            const board = t.state.last.outcome.board;
            assert.equal(t.state.scene.at, 'loc.ashbridge.guild_hall');
            assert.equal(board.listings.length, 5);
            const shown = (await t.scan()).filter((a) => a.where === 'board');
            // until K6: none (the board stood in his screen text only)
            assert.deepEqual(shown.map((a) => a.key), board.listings.map((id) => `quest:${id}`), cls);
            assert.ok(shown.every((a) => a.label === 'Annehmen' && a.kind === 'button' && !a.closed));
            assert.match(hudText(shown), /^Guild board \(in the chat\):\n- quest:/);
            // a click as the runner makes it (its own mark on the newest control of the key)
            const id = board.listings[0];
            const m = await t.page.evaluate(markHud, [`quest:${id}`, 'b1']);
            assert.ok(m && !m.closed);
            await t.page.locator('[data-avereth-runner-target="b1"]').click();
            await t.page.waitForTimeout(150);
            // his registration was still pending (its fee named in turn 4, not settled): the composer checks quest.accept and
            // says why, as for a player's click; nothing is drafted or sent
            assert.equal(t.state.guild.membership, null);
            assert.equal(await t.page.evaluate(() => document.getElementById('avereth-action-status')?.textContent), 'not a Guild member');
            assert.deepEqual(await t.page.evaluate(() => window.__sent), []);
            assert.equal(await t.page.evaluate(() => window.__composer.selected() ?? null), null);
            assert.deepEqual(t.errors, []);
            await t.page.close();
        }
    } finally { await browser.close(); }
});
