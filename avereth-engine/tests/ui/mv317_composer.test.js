// .317 Mechanik-Verknüpfung, Paket 2 (MV-08, E6): in the real composer a side action chosen before or after a main
// action stays the side action (his order of choice), a side action alone says it is his whole turn, and one that
// surrendered is shown as such and never chosen for him. A real Chromium on a stand-in of SillyTavern's send form, as
// tests/ui/handel_stufe1_hud.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { foldChat } from '../../src/host.js';
import { testBrowser, skip } from '../helpers/browser.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// User22 M45: his turn in a running fight, the Palisade Chief at SHORT (tests/v4/r281_combat_choice.test.js)
const U22 = gunzipSync(fs.readFileSync(path.join(ROOT, 'tests/v4/fixtures/user22_277.jsonl.gz'))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const CHIEF = 'mon.mossback_warrens_c1_l1_e3';

const PAGE = `<!DOCTYPE html><html><head><link rel="stylesheet" href="/style.css"></head><body><div id="chat"></div><form id="send_form"><textarea id="send_textarea"></textarea>
<div id="send_but" role="button">send</div></form><script type="module">
import { installActionComposer } from '/src/action_composer.js';
import { loadContentPack } from '/src/content.js';
window.__install = async (chat, state) => {
    const content = await loadContentPack((name) => fetch('/content/' + name).then((r) => r.json()));
    const ctx = { chat, chatMetadata: {}, characters: [{ avatar: 'avereth.png', name: 'Avereth V4' }], characterId: 0, groupId: null,
        getCurrentChatId: () => 'mv317', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
        eventSource: { on() {} } };
    window.__composer = installActionComposer({ context: () => ctx, state: () => state, content: () => content, enabled: () => true,
        settings: () => ({ enabled: true, actionTextMode: 'hud_free' }), blocked: () => null, save: async () => {}, retry: () => {}, status: () => '' });
    window.__composer.refresh();
    return true;
};
window.__ready = true;
</script></body></html>`;

async function open(browser, mutate = (s) => s) {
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
    const chat = structuredClone(U22.slice(0, 45));
    await page.evaluate(([c, s]) => window.__install(c, s), [chat, mutate(foldChat(structuredClone(U22), 44).state)]);
    const click = async (key) => { await page.locator(`[data-avereth-action="${key}"]`).first().click(); await page.waitForTimeout(80); };
    const aim = async (id) => { await page.locator(`[data-avereth-aim="${id}"]`).first().click(); await page.waitForTimeout(80); };
    const draft = () => page.evaluate(() => window.__composer.selected());
    const keys = () => page.evaluate(() => [...document.querySelectorAll('[data-avereth-action]')].map((b) => b.dataset.averethAction));
    return { page, errors, click, aim, draft, keys };
}
const strike = (keys) => keys.find((k) => /^skill:mage\.(arcane_bolt|flame_lance|arcane_wave)/.test(k)) || keys.find((k) => k.startsWith('skill:'));

test('MV-08: Dodge then a strike, or a strike then Dodge, makes one turn of both in his order; Dodge alone says it is the whole turn', { skip }, async () => {
    const browser = await testBrowser();
    try {
        // his order: the side action first
        let t = await open(browser);
        const attack = strike(await t.keys());
        assert.ok(attack, (await t.keys()).join(','));
        await t.click('sidestep');
        await t.click(attack);
        await t.aim(CHIEF);
        let d = await t.draft();
        assert.equal(d?.selection.kind, 'phase', 'until .317: the strike replaced the dodge chosen before it');
        assert.deepEqual(d.selection.steps.map((x) => x.kind), ['sidestep', 'attack']);
        assert.match(d.label, /^Dodge/);
        await t.page.close();
        // the main action first, the side action after it
        t = await open(browser);
        await t.click(attack);
        await t.aim(CHIEF);
        await t.click('sidestep');
        d = await t.draft();
        assert.equal(d?.selection.kind, 'phase');
        assert.deepEqual(d.selection.steps.map((x) => x.kind), ['attack', 'sidestep']);
        await t.page.close();
        // a side action alone stays possible and says so before he sends it
        t = await open(browser);
        await t.click('sidestep');
        d = await t.draft();
        assert.equal(d?.selection.kind, 'sidestep');
        assert.match(d.label, /side action only · ends your turn/);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

// E6 in a fight of his own (a shared fight keeps its own rule: canFight in src/party_line.js)
const alone = (s) => {
    const enc = s.encounter;
    for (const id of Object.keys(enc.combatants)) if (id !== 'pc' && id !== CHIEF) delete enc.combatants[id];
    enc.participation = {};
    enc.order = enc.order.filter((id) => enc.combatants[id]);
    return s;
};
test('E6: one that surrendered is marked, never chosen for him, and may still be aimed at on purpose', { skip }, async () => {
    const browser = await testBrowser();
    try {
        const t = await open(browser, (s) => { alone(s).encounter.combatants[CHIEF].current.surrendered = true; return s; });
        const attack = strike(await t.keys());
        await t.click(attack);
        const label = await t.page.locator(`[data-avereth-aim="${CHIEF}"]`).first().textContent();
        assert.match(label, /surrendered/);
        const d = await t.draft();
        assert.notEqual(d?.selection?.target, CHIEF, 'no default target that surrendered');
        await t.aim(CHIEF);
        assert.equal((await t.draft())?.selection.target, CHIEF, 'his own choice stands');
        assert.deepEqual(t.errors, []);
    } finally { await browser.close(); }
});
