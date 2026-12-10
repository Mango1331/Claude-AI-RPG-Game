// HUD-10 (Mechanik-Naturtest 10.12.2026, Phase 3; M3-W-32047-T1 on K5 3974dbcf, Warrior): in a fight with one foe left the
// player chose only the skill ("select-skill:warrior.heavy_slash", turn 11 against Wolf A, turn 22 against Quarry Spider B);
// the composer answered "Aktionsziel wählen." and the runner needed one more look with the target each time (evaluator:
// hud_target_required 2). On K8 (M3-W-32055 turn 19, Warrior, the boar of the orchard hunt) the same choice ended the campaign:
// the send was not on the screen, the runner tried "action-send" and a skill key that is none, and stopped after four looks.
// The one foe there is is the target of an action against a foe; with several he chooses as before.
// The real composer (src/action_composer.js) in a real Chromium on a stand-in of SillyTavern's chat and send form; the state
// is the original's own, folded here; the runner's own mark (tools/st_live/live/hud.mjs). "until K9" marks a red case.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { foldChat } from '../../src/host.js';
import { renderHud } from '../../src/hud.js';
import { loadContentPack } from '../../src/content.js';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { scanHud, markHud } from '../../tools/st_live/live/hud.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const fixture = (name) => JSON.parse(gunzipSync(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url))));
const WOLF = { chat: fixture('hud10_m3_w_32047_t11.json.gz'), foe: 'mon.c1' };
const SPIDER = { chat: fixture('hud10_m3_w_32047_t22.json.gz'), foe: 'mon.moncrquarryspidersmall' };
const BOAR = { chat: fixture('hud10_m3_w_32055_t19.json.gz'), foe: 'mon.boarorchardseen' };
// two quarry spiders in the fight, the big one engaged and the small one at MEDIUM (the same original, turn 20)
const SPIDERS = { chat: fixture('hud10_m3_w_32047_t20.json.gz'), foes: ['mon.crquarryspiderbig', 'mon.moncrquarryspidersmall'] };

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
        getCurrentChatId: () => 'hud10', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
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

async function open(browser, CHAT) {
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
    // the newest reply as SillyTavern shows it: the combat panel of a fight in the chat (src/hud.js, as the extension renders it)
    const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(ROOT, 'content', name), 'utf8')));
    const panel = renderHud(state, content, 'closed');
    await page.evaluate((html) => { document.getElementById('chat').innerHTML = `<div class="mes last_mes"><div class="mes_text">${html}</div></div>`; }, panel);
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
    const chip = async () => (await page.locator('#avereth-action-chip > span[role="status"]').textContent()) || '';
    const draft = () => page.evaluate(() => { const d = window.__composer.selected(); return d ? { selection: d.selection, label: d.label } : null; });
    return { page, errors, state, chip, draft, scan: () => page.evaluate(scanHud), use };
}


test('HUD-10 (M3-W-32047-T1 turns 11 and 22, M3-W-32055 turn 19): with one foe left the skill alone is a sendable attack on him', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        for (const [who, scene] of [['32047 turn 11, Wolf A', WOLF], ['32047 turn 22, Quarry Spider B', SPIDER], ['32055 turn 19, Wild Boar A', BOAR]]) {
            const t = await open(browser, scene.chat);
            assert.ok(t.state.encounter, `${who}: in a fight`);
            assert.equal(await t.use('select-skill:warrior.heavy_slash'), 'ok', who);
            // until K9: no draft and "Aktionsziel wählen." (the runner looked once more and chose the target)
            const d = await t.draft();
            assert.ok(d, `${who}: the skill alone is sendable (chip: ${await t.chip()})`);
            assert.equal(d.selection.target, scene.foe, who);
            assert.doesNotMatch(await t.chip(), /Aktionsziel wählen/, who);
            // the send is on the screen and open, and plays the turn (until K9 it was not listed: "action-send" is no control)
            const send = (await t.scan()).find((a) => a.key === 'action-send');
            assert.ok(send && !send.closed, `${who}: the send is listed and open (${JSON.stringify(send)})`);
            assert.equal(await t.use('action-send'), 'ok', who);
            assert.deepEqual(t.errors, []);
            await t.page.close();
        }
    } finally { await browser.close(); }
});

test('HUD-10 guard (M3-W-32047-T1 turn 20): with two foes the target stays his choice; the one he chooses is taken', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, SPIDERS.chat);
        assert.ok(t.state.encounter, 'in a fight');
        assert.equal(await t.use('select-skill:warrior.heavy_slash'), 'ok');
        assert.equal(await t.draft(), null, 'no foe chosen for him');
        assert.match(await t.chip(), /Aktionsziel wählen\./);
        assert.equal((await t.scan()).some((a) => a.key === 'action-send'), false, 'nothing to send yet');
        assert.deepEqual((await t.scan()).filter((a) => a.key.startsWith('select-target:')).map((a) => a.key.slice(14)).sort(), [...SPIDERS.foes].sort());
        assert.equal(await t.use(`select-target:${SPIDERS.foes[0]}`), 'ok'); // the engaged one (the small one at MEDIUM needs a step first, as before)
        const d = await t.draft();
        assert.ok(d, `sendable once he chose (chip: ${await t.chip()})`);
        assert.equal(d.selection.target, SPIDERS.foes[0]);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});
