// User28 U28-08/24 (testrun_10b/user-20261212-025145-287, T34–T69, feedback 01/02): in the trade HUD every good had a
// number field, also a single piece; the fields stood in one wrapping list, and with long names the field read as the
// neighbour's. Here: one row per good, its name first and its control at the end of the same row; a single piece is added
// with one button (no quantity), a stack has its quantity and "Alles"; the limit stays his stock (the field's maximum,
// and tradeDraft refuses more as before). The real composer (src/action_composer.js, its trade tab src/ui_trade.js) in a
// real Chromium on a stand-in of SillyTavern's chat and send form, as tests/ui/hud07_rest.test.js; the state is User28's
// own before T68 at Harsk (the exchange buyer), folded here.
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
const F = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user28_287_trade.json.gz', import.meta.url))));
const CHAT = F.chat;
const HARSK = 'npc.exchange_buyer';
const SINGLES = ['item.small_pouch', 'item.starter_arcane_staff_r2', 'obj.loot.quartz_ooze.gel.f', 'obj.loot.return_stone.enc_t25.mon_glimmerdeep_grotto_c1_l1_e3', 'obj.t87.lesser_ward_skill_stone'];
const STACKS = { 'obj.loot.reedcat.pelt.f': 2, 'obj.loot.reedcat.claw.f': 5, 'obj.loot.reedcat.fang.f': 2, 'obj.loot.wolf.pelt.f.enc_t61': 2, 'obj.loot.wolf.fang.f.enc_t61': 3 };
const LONG = {
    'obj.t87.lesser_ward_skill_stone': 'Lesser Ward skill stone of the Glassmere exchange, engraved with the warden\'s triple sigil and wrapped in oiled cloth',
    'obj.loot.wolf.pelt.f.enc_t61': 'F-Rank Wolf Pelt of the south woods pack, rough-coated, salted and rolled with the fur turned inward',
};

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
        getCurrentChatId: () => 'u28trade', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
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

async function open(browser, { width = 1280, names = {} } = {}) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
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
    const state = foldChat(structuredClone(CHAT)).state;
    for (const [id, name] of Object.entries(names)) state.objects[id].name = name; // a long name, as the HUD may meet one
    await page.evaluate(([chat, s]) => window.__install(chat, s), [CHAT, state]);
    // markHud removes its last marker. Reuse the same marker for each click so the test itself
    // does not change the data attributes used by controlKey to identify a repeated click.
    const mark = 'u28';
    // a HUD step as the live runner performs it (driver.mjs act): its own mark on the newest visible control of the key
    const use = async (raw) => {
        const at = raw.indexOf('='), key = at > 0 ? raw.slice(0, at) : raw, value = at > 0 ? raw.slice(at + 1) : null;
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


async function inventory(t) {
    assert.equal(await t.use('tab-trade'), 'ok');
    assert.equal(await t.use(`trade-party=${HARSK}`), 'ok');
    assert.equal(await t.use('trade-offer=inventory'), 'ok');
}
const sent = (t) => t.page.evaluate(() => ({ sent: window.__sent, sel: window.__composer.selected()?.selection }));

test('U28 (before T68 at Harsk): a single piece has one add button, a stack its quantity (at most his stock) and "Alles"', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        await inventory(t);
        const keys = (await t.scan()).filter((a) => a.where === 'trade').map((a) => a.key);
        for (const id of SINGLES) {
            assert.ok(keys.includes(`add:${id}`), `${id}: an add button`);
            assert.ok(!keys.includes(`qty:${id}`) && !keys.includes(`all:${id}`), `${id}: no quantity`);
        }
        for (const [id, n] of Object.entries(STACKS)) {
            assert.ok(keys.includes(`qty:${id}`) && keys.includes(`all:${id}`), `${id}: quantity and Alles`);
            assert.equal(await t.page.locator(`input[data-row="${id}"]`).getAttribute('max'), String(n), `${id}: at most his stock`);
        }
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('U28 T68 (mixed lot): add, Alles and a count ask Harsk for a bid on exactly those goods; the stock limit stays', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        await inventory(t);
        assert.equal(await t.use('all:obj.loot.reedcat.claw.f'), 'ok');
        assert.equal(await t.page.locator('input[data-row="obj.loot.reedcat.claw.f"]').inputValue(), '5', 'Alles is his whole stack');
        assert.equal(await t.use('all:obj.loot.wolf.fang.f.enc_t61'), 'ok');
        assert.equal(await t.use('qty:obj.loot.reedcat.fang.f=1'), 'ok');
        assert.equal(await t.use('add:obj.loot.quartz_ooze.gel.f'), 'ok');
        const add = t.page.locator('button[data-av-add="obj.loot.quartz_ooze.gel.f"]');
        assert.equal(await add.getAttribute('aria-pressed'), 'true');
        assert.equal(await add.innerText(), '✓ Hinzugefügt');
        // a second click takes it out again
        assert.equal(await t.use('add:item.small_pouch'), 'ok');
        assert.equal(await t.use('add:item.small_pouch'), 'ok');
        assert.equal(await t.page.locator('button[data-av-add="item.small_pouch"]').getAttribute('aria-pressed'), 'false');
        // more than he holds is no choice (as before: the draft refuses it, nothing is sent)
        assert.equal(await t.use('qty:obj.loot.wolf.pelt.f.enc_t61=3'), 'ok');
        const over = (await t.scan()).find((a) => a.key === 'trade-confirm');
        assert.ok(over.closed, `closed past his stock: ${JSON.stringify(over)}`);
        assert.equal(await t.use('qty:obj.loot.wolf.pelt.f.enc_t61=2'), 'ok');
        assert.equal(await t.use('trade-confirm'), 'ok');
        const { sent: texts, sel } = await sent(t);
        assert.equal(texts.length, 1);
        assert.equal(sel.kind, 'trade.ask');
        assert.equal(sel.party, HARSK);
        assert.deepEqual(Object.fromEntries(sel.rows.map((r) => [r.id ?? r.object, r.units ?? r.qty])), {
            'obj.loot.reedcat.claw.f': 5, 'obj.loot.reedcat.fang.f': 1, 'obj.loot.wolf.pelt.f.enc_t61': 2, 'obj.loot.wolf.fang.f.enc_t61': 3, 'obj.loot.quartz_ooze.gel.f': 1 });
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('U28: with long names in a narrow window every control stands in its own good\'s row', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, { width: 380, names: LONG });
        await inventory(t);
        const rows = await t.page.locator('#avereth-trade .avereth-qty-row').evaluateAll((els) => els.map((row) => {
            const box = (el) => { const r = el.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right }; };
            const control = row.querySelector('input, button');
            return { name: row.querySelector('.avereth-qty-name').textContent, row: box(row), name_box: box(row.querySelector('.avereth-qty-name')), control: box(control), id: control.dataset.row || control.dataset.single };
        }));
        assert.equal(rows.length, 10);
        for (const r of rows) {
            // the control lies inside its own row, beside (never under) the name, and the name wraps instead of pushing it out
            assert.ok(r.control.top >= r.row.top - 0.5 && r.control.bottom <= r.row.bottom + 0.5, `${r.name}: control inside its row`);
            assert.ok(r.control.left >= r.name_box.right - 0.5, `${r.name}: control after its name`);
            assert.ok(r.control.right <= 380, `${r.name}: control on the screen`);
        }
        for (let i = 1; i < rows.length; i++) assert.ok(rows[i].row.top >= rows[i - 1].row.bottom - 0.5, 'rows do not overlap');
        const long = rows.find((r) => r.id === 'obj.t87.lesser_ward_skill_stone');
        assert.ok(long.name_box.bottom - long.name_box.top > 30, 'the long name wraps over lines of its own row');
        assert.match(long.name, /triple sigil/);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});
