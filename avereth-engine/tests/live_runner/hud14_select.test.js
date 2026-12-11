// HUD-14 (Nutzertest 11.12.2026, N2-W-42001 turn 39, Warrior, candidate N2): in his look after opening the combat panel
// the player chose ["action:skill:warrior.heavy_slash", "minor=closer"]; the side action "minor" is a choice whose values
// are "move:closer", "move:away" … The runner's selectOption threw and the campaign ended after 38 inputs ("the control
// "minor" could not be used"). A person cannot pick a value the list does not have: he sees the screen again with the values
// (a look), nothing is sent. Runner only (driver.mjs); the page and the product are unchanged.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Driver, loadPlaywright } from '../../tools/st_live/live/driver.mjs';

let pw;
try { pw = loadPlaywright(); } catch { pw = null; }
const skip = pw ? false : 'Playwright/Chromium not available';

const PAGE = `<div id="avereth-action-composer">
<details id="avereth-combat-start" open><summary>Kampf beginnen</summary>
<button data-av-action="skill:warrior.heavy_slash" onclick="window.__clicked.push('heavy_slash')">Heavy Slash</button>
<select id="avereth-minor" onchange="window.__clicked.push('minor=' + this.value)">
<option value="">—</option><option value="move:closer">Näher gehen</option><option value="move:away">Zurückweichen</option>
<option value="defend" disabled>Ausweichen</option></select></details></div>`;

async function open(browser) {
    const page = await browser.newPage();
    await page.setContent(PAGE);
    await page.evaluate(() => { window.__clicked = []; });
    const driver = new Driver(page, { quietMs: 0, turnTimeoutMs: 2000 });
    driver.ready = async () => { driver.uiSample = { submittedAt: null, visibleMs: null, usableMs: null }; return { ok: true, before: { len: 10 }, failuresBefore: 0 }; };
    driver.probe = async () => ({ len: 10 });
    driver.settled = async () => ({ len: 10 });
    return { page, driver, clicked: () => page.evaluate(() => window.__clicked), minor: () => page.evaluate(() => document.querySelector('select').value) };
}

test('HUD-14 N2-W-42001 #39: "minor=closer" is no value of the list: a look with the values, nothing chosen or sent, the run goes on', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        const r = await t.driver.act({ message: '', hud: ['action:skill:warrior.heavy_slash', 'minor=closer'] });
        assert.equal(r.ok, true);
        assert.equal(r.looked, true);
        assert.match(r.note, /"closer" is no value of "minor" \(its values: move:closer, move:away\); nothing was sent/);
        assert.deepEqual(r.steps.map((s) => [s.step, s.ok, s.problem]), [['action:skill:warrior.heavy_slash', true, undefined], ['minor=closer', false, 'no such value']]);
        assert.equal(await t.minor(), '', 'the side action stays unchosen');
        // a disabled value is no value either
        const r2 = await t.driver.act({ message: '', hud: ['minor=defend'] });
        assert.equal(r2.looked, true);
        assert.match(r2.note, /"defend" is no value of "minor"/);
        await t.page.close();
    } finally { await browser.close(); }
});

test('HUD-14 guard: a listed value is chosen with a real selection, as before', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser);
        const r = await t.driver.act({ message: '', hud: ['minor=move:closer', 'action:skill:warrior.heavy_slash'] });
        assert.deepEqual(r.steps.map((s) => s.ok), [true, true]);
        assert.equal(await t.minor(), 'move:closer');
        assert.deepEqual(await t.clicked(), ['minor=move:closer', 'heavy_slash']);
        await t.page.close();
    } finally { await browser.close(); }
});
