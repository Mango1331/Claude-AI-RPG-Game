// HUD-13 (Nutzertest 11.12.2026, Phase 1, N1-B-41003 turn 10 on a4f346c6): the "On the ground" list as the live runner
// sees it. The World panel of the newest HUD (which the runner's view unfolds) lists what lies on the ground, each with
// "✎ Take" (data-avereth-draft): a click writes "I take "<item>" from the ground." into SillyTavern's input and sends
// nothing. The runner read only the action draft, the tab row, the open pane, the newest combat panel and the newest board,
// so "✎ Take" stood in his screen text but was no control of his ("\"✎ Take\" is no control on the screen (use only the
// keys listed); nothing was sent"). A player clicks it and sends the words with SillyTavern's send button.
// Now: the newest ground list is read too ("draft:<words>", pane "On the ground …"), and a draft step without a send is
// sent with the send button (with his own words, when he typed some). Runner only; the product is unchanged.
// The product's own HUD (src/hud.js renderHud) from the HUD-09 original's state with an item on the ground, its own draft
// handler (src/ui_actions.js installDraftActions), in a real Chromium on a stand-in of SillyTavern's chat and send form.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { foldChat } from '../../src/host.js';
import { renderHud } from '../../src/hud.js';
import { loadContentPack } from '../../src/content.js';
import { installDraftActions } from '../../src/ui_actions.js';
import { Driver, loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { hudText } from '../../tools/st_live/live/hud.mjs';

const CHAT = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/hud09_m3_r_32049_t1_t5.json.gz', import.meta.url))));
const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(new URL(`../../content/${name}`, import.meta.url), 'utf8')));

let pw = null;
try { pw = loadPlaywright(); } catch { pw = null; }
const skip = pw ? false : 'Playwright/Chromium not available';

const PAGE = `<!doctype html><html><body>
<div id="chat"></div>
<div id="send_form"><div id="avereth-action-composer"><span id="avereth-action-status" role="status"></span></div>
 <textarea id="send_textarea"></textarea><button id="send_but" type="button">Send</button><div id="mes_stop" style="display:none"></div></div>
<script>
const chat = [{ is_user: false, is_system: false, mes: 'Greeting.', extra: {} }];
window.sent = [];
window.SillyTavern = { getContext: () => ({ chat, onlineStatus: 'Valid', getCurrentChatId: () => 'chat-1', characters: [{ avatar: 'card.png' }], characterId: 0 }) };
const render = () => { document.getElementById('chat').innerHTML = chat.map((m, i) => '<div class="mes" mesid="' + i + '" is_user="' + m.is_user + '"><div class="mes_text">' + m.mes + '</div></div>').join(''); };
window.reply = (html) => { chat.push({ is_user: false, is_system: false, mes: html, extra: {} }); render(); };
render();
const area = document.getElementById('send_textarea');
document.getElementById('send_but').addEventListener('click', () => {
  if (!area.value.trim()) return;
  const t = area.value; area.value = ''; window.sent.push(t);
  chat.push({ is_user: true, is_system: false, mes: t, extra: {} }); render();
  setTimeout(() => { chat.push({ is_user: false, is_system: false, mes: 'He picks it up.', extra: {} }); render(); }, 100);
});
</script></body></html>`;

function hudWithGround(cls = '') {
    const state = foldChat(structuredClone(CHAT)).state;
    state.objects = { ...(state.objects || {}), 'obj.hud13_rope': { id: 'obj.hud13_rope', name: 'Coil of rope', qty: 1, holder: { loc: state.scene.at } } };
    const html = renderHud(state, content, 'open');
    assert.match(html, /avereth-ground/, 'the product lists the item on the ground');
    // SillyTavern's sanitizer may prefix the classes of a message's HTML with "custom-"
    return cls ? html.replaceAll('class="avereth-', `class="${cls}avereth-`) : html;
}

test('HUD-13 (N1-B-41003 turn 10): "✎ Take" on the ground is a control of the runner; its words are sent with the send button', { skip }, async (t) => {
    const browser = await pw.chromium.launch();
    t.after(() => browser.close());
    const key = 'draft:I take "Coil of rope" from the ground.';
    for (const cls of ['', 'custom-']) {
        const page = await (await browser.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
        await page.setContent(PAGE);
        await page.addScriptTag({ content: `const INSTALLED = Symbol.for('avereth.composer-drafts'); (${installDraftActions})(document);` });
        await page.evaluate((html) => window.reply(html), hudWithGround(cls));
        const driver = new Driver(page, { quietMs: 200, turnTimeoutMs: 20000 });
        const view = await driver.view();
        // until this fix: not among his controls
        const take = view.hudActions.find((a) => a.key === key);
        assert.ok(take, `${cls || 'plain'}: ${JSON.stringify(view.hudActions.map((a) => a.key))}`);
        assert.deepEqual([take.where, take.kind, take.label], ['ground', 'button', '✎ Take']);
        assert.match(hudText(view.hudActions), /On the ground \(World panel; puts the words into your input, sent with your turn\):\n- draft:I take "Coil of rope" from the ground\. — "✎ Take"/);
        // the click alone: the words go with the send button, as a player sends them
        let r = await driver.act({ hud: [key] });
        assert.equal(r.ok, true, r.problem);
        assert.notEqual(r.looked, true);
        assert.deepEqual(await page.evaluate(() => window.sent), ['I take "Coil of rope" from the ground.']);
        // with his own words typed first: the draft goes under them, both sent once
        await page.evaluate((html) => window.reply(html), hudWithGround(cls));
        await driver.view();
        r = await driver.act({ message: 'might come in handy', hud: [key] });
        assert.equal(r.ok, true, r.problem);
        assert.deepEqual((await page.evaluate(() => window.sent)).at(-1), 'might come in handy\nI take "Coil of rope" from the ground.');
        await page.close();
    }
});
