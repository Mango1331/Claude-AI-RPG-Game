// HUD-12 (Mechanik-Naturtest 10.12.2026, M4-E-31025 turn 10, Warrior in the Mossback Warrens, K17): three goblin scouts
// at MEDIUM, the combat panel "Kampf beginnen" open. Each of his decisions began with "open:combat-start"; the runner
// clicked the head of the open section, which folded it, and the next step ("action:skill:warrior.basic_attack",
// "action:move:closer") was no control on the screen. The looks alternated until the look limit ended the run. The same
// click had cost a look 29 times in 12 runs before. "open:<section>" names opening: on a section that is already open a
// player clicks nothing. Runner only (driver.mjs, hud.mjs); the page and the product are unchanged.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Driver, loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { markHud } from '../../tools/st_live/live/hud.mjs';

let pw;
try { pw = loadPlaywright(); } catch { pw = null; }
const skip = pw ? false : 'Playwright/Chromium not available';

// the page as the reader sees it: an open combat panel with Basic Attack inside, and a closed section with a way inside
const PAGE = `<div id="avereth-action-composer">
<details id="avereth-combat-start" open><summary>Kampf beginnen</summary>
<button data-av-action="skill:warrior.basic_attack" onclick="window.__clicked.push('basic_attack')">Basic Attack</button>
<button data-av-action="move:closer" onclick="window.__clicked.push('closer')">Näher gehen</button></details>
<details id="avereth-travel"><summary>Wege &amp; Ziele</summary>
<button data-av-go="loc.ashbridge.guild" onclick="window.__clicked.push('go')">Gildenhaus</button></details></div>`;

async function open(browser) {
    const page = await browser.newPage();
    await page.setContent(PAGE);
    await page.evaluate(() => { window.__clicked = []; });
    const driver = new Driver(page, { quietMs: 0, turnTimeoutMs: 2000 });
    // nothing is sent in these steps (no send control): the chat stays as it is
    driver.ready = async () => { driver.uiSample = { submittedAt: null, visibleMs: null, usableMs: null }; return { ok: true, before: { len: 10 }, failuresBefore: 0 }; };
    driver.probe = async () => ({ len: 10 });
    driver.settled = async () => ({ len: 10 });
    return { page, driver, clicked: () => page.evaluate(() => window.__clicked), isOpen: (id) => page.evaluate((x) => document.getElementById(x).open, id) };
}

test('HUD-12 M4-E-31025 #10: "open:combat-start" on the open panel clicks nothing; Basic Attack is marked in the same decision', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        assert.deepEqual(await t.page.evaluate(markHud, ['open:combat-start', 'r1']), { tag: 'summary', type: null, open: true });
        assert.deepEqual(await t.page.evaluate(markHud, ['open:travel', 'r1']), { tag: 'summary', type: null, open: false });
        const r = await t.driver.act({ message: '', hud: ['open:combat-start', 'action:skill:warrior.basic_attack'] });
        assert.deepEqual(r.steps, [{ step: 'open:combat-start', ok: true, note: 'already open: not clicked' }, { step: 'action:skill:warrior.basic_attack', ok: true }]);
        assert.equal(await t.isOpen('avereth-combat-start'), true, 'the panel stays open');
        assert.deepEqual(await t.clicked(), ['basic_attack']);
        // and again with the step closer first, as in his third look
        const r2 = await t.driver.act({ message: '', hud: ['open:combat-start', 'action:move:closer'] });
        assert.deepEqual(r2.steps.map((s) => s.ok), [true, true]);
        assert.deepEqual(await t.clicked(), ['basic_attack', 'closer']);
        await t.page.close();
    } finally { await browser.close(); }
});

test('HUD-12 guard: "open:" on a closed section still opens it with a real click, and its control is then on the screen', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        const r = await t.driver.act({ message: '', hud: ['open:travel', 'go:loc.ashbridge.guild'] });
        assert.deepEqual(r.steps, [{ step: 'open:travel', ok: true }, { step: 'go:loc.ashbridge.guild', ok: true }]);
        assert.equal(await t.isOpen('avereth-travel'), true);
        assert.deepEqual(await t.clicked(), ['go']);
        // a control that is not a section head keeps its plain mark (no "open" field)
        assert.deepEqual(await t.page.evaluate(markHud, ['action:move:closer', 'r2']), { tag: 'button', type: 'submit' });
        await t.page.close();
    } finally { await browser.close(); }
});
