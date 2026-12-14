// HUD-01 (Mechanik-Naturtest 10.12.2026, Phase 1 on a989a370; ENT-421 N5 B, ENT-426 N10 B): a melee class starting a fight
// from the HUD. Two natural originals stopped the same way: M1-G-31015 turn 16 (Rogue, Wolf A at MEDIUM: Basic Attack
// marked, no side action) and M1-E-31008 turn 11 (Warrior, Goblin Lookout A at SHORT: "Näher gehen", then Basic Attack,
// which replaced the step). The attack alone is out of reach; the composer offered the step only as a side action that
// went after the attack by default ("Keine Nebenaktion", then "⇄ Tauschen"), its hint said "step closer first", and the
// mark that is no action yet stopped the typed words without saying that "Entfernen" sends them alone.
// Now: "Näher gehen" and an attack chosen one after the other (either order) are the attack with the step first; a step
// closer chosen as side action goes first; the hint says how to choose both; the refusal of a send names "Entfernen".
// Nothing is chosen for him (ENT-421: no approach without his choice): the attack alone stays refused, "Zurückweichen"
// with an attack is not combined.
// The real composer (src/action_composer.js) in a real Chromium on a page with a stand-in of SillyTavern's chat and send
// form (no SillyTavern, no provider); the state is the original's own, folded here. "until af18150d" marks a red case.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { foldChat } from '../../src/host.js';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const fixture = (name) => JSON.parse(gunzipSync(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url))));
const ROGUE = { chat: fixture('hud01_m1_g_31015_t16.json.gz'), foe: 'mon.wolftallow', attack: 'skill:rogue.basic_attack' };
const WARRIOR = { chat: fixture('hud01_m1_e_31008_t11.json.gz'), foe: 'mon.mossback_warrens_c1_l1_e1_1', attack: 'skill:warrior.basic_attack' };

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
        getCurrentChatId: () => 'hud01', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
        eventSource: { on() {} } };
    window.__sent = 0;
    document.getElementById('send_but').addEventListener('click', () => { window.__sent += 1; });
    window.__composer = installActionComposer({ context: () => ctx, state: () => state, content: () => content, enabled: () => true,
        settings: () => ({ enabled: true, actionTextMode: 'hud_free' }), blocked: () => null, save: async () => {}, retry: () => {}, status: () => '' });
    window.__composer.refresh();
    return true;
};
window.__ready = true;
</script></body></html>`;

async function open(browser, scene) {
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
    const state = scene.state ?? foldChat(structuredClone(scene.chat)).state;
    await page.evaluate(([chat, s]) => window.__install(chat, s), [scene.chat, state]);
    const click = async (sel) => { await page.locator(sel).first().click(); };
    const chip = async () => (await page.locator('#avereth-action-chip > span[role="status"]').textContent()) || '';
    // "Kampf beginnen" as the player opens it (its head), when it is folded
    const openFight = async () => { if (!(await page.locator('details.avereth-combat-start').evaluate((d) => d.open))) await page.locator('details.avereth-combat-start > summary').click(); };
    const draft = () => page.evaluate(() => { const d = window.__composer.selected(); return d ? { selection: d.selection, label: d.label } : null; });
    return { page, errors, click, chip, draft, state, openFight };
}
const shape = (sel) => sel?.kind === 'phase' ? sel.steps.map((x) => `${x.kind}${x.dir ? ':' + x.dir : ''}${x.skill ? ':' + x.skill : ''}`) : [sel?.kind];

test('HUD-01: both melee classes start a fight from the HUD with "Näher gehen" and an attack, in either order', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        for (const [who, scene] of [['Rogue', ROGUE], ['Warrior', WARRIOR]]) {
            // step first, then the attack (M1-E-31008 turn 11): until af18150d the attack replaced the step
            let t = await open(browser, scene);
            assert.equal(t.state.encounter ?? null, null, `${who}: before a fight`);
            await t.openFight();
            await t.click(`[data-avereth-action="move:closer"]`);
            await t.click(`[data-avereth-aim="${scene.foe}"]`);
            await t.click(`[data-avereth-action="${scene.attack}"]`);
            let d = await t.draft();
            assert.ok(d, `${who}: the step and the attack are one sendable action (chip: ${await t.chip()})`);
            assert.deepEqual(shape(d.selection), ['move:closer', `attack:${scene.attack.slice(6)}`], who);
            assert.equal(d.selection.steps[0].target, scene.foe);
            assert.match(d.label, /^Näher gehen · [^→]+ → /, who);
            assert.equal(await t.page.locator('#avereth-action-send-row').isHidden(), false);
            assert.deepEqual(t.errors, []);
            await t.page.close();
            // the attack first, then the step (M1-G-31015 turn 16 with the step the hint now names)
            t = await open(browser, scene);
            await t.openFight();
            await t.click(`[data-avereth-aim="${scene.foe}"]`);
            await t.click(`[data-avereth-action="${scene.attack}"]`);
            assert.equal(await t.draft(), null, `${who}: the attack alone stays out of reach (no approach without his choice)`);
            assert.match(await t.chip(), /no movement was declared with it \(step closer first\) — „Näher gehen“ zusätzlich wählen/, who);
            // N1-B-41003 Zug 15: the hint promises the attack only where the step brings it into reach. Wolf A at MEDIUM
            // (Rogue): the step reaches SHORT and the attack stays out (ENT-421 N5 B, approach only); the Goblin Lookout
            // at SHORT (Warrior): step and attack go together. Until the N1 fix both said "gehen dann zusammen".
            if (who === 'Rogue') {
                assert.match(await t.chip(), /der Schritt bringt dich näher, für den Angriff reicht er noch nicht \(er bleibt aus\)/, who);
                assert.doesNotMatch(await t.chip(), /gehen dann zusammen/, who);
            } else assert.match(await t.chip(), /Schritt und Angriff gehen dann zusammen/, who);
            await t.click(`[data-avereth-action="move:closer"]`);
            d = await t.draft();
            assert.deepEqual(shape(d?.selection), ['move:closer', `attack:${scene.attack.slice(6)}`], who);
            assert.deepEqual(t.errors, []);
            await t.page.close();
        }
    } finally { await browser.close(); }
});

test('HUD-01: a step closer as side action goes before the attack; the order stays his to turn', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, ROGUE);
        await t.openFight();
        await t.click(`[data-avereth-aim="${ROGUE.foe}"]`);
        await t.click(`[data-avereth-action="${ROGUE.attack}"]`);
        await t.page.selectOption('#avereth-minor', 'move:closer');
        const d = await t.draft();
        assert.deepEqual(shape(d?.selection), ['move:closer', 'attack:rogue.basic_attack']);
        // turned by him: the step after the attack is out of reach again, said as before
        await t.click('#avereth-order');
        assert.equal(await t.draft(), null);
        assert.match(await t.chip(), /step closer first/);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('HUD-01 protected: "Zurückweichen" with an attack is not combined; a mark stops the send and names "Entfernen"', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, WARRIOR);
        await t.openFight();
        await t.click(`[data-avereth-action="move:away"]`);
        await t.click(`[data-avereth-aim="${WARRIOR.foe}"]`);
        await t.click(`[data-avereth-action="${WARRIOR.attack}"]`);
        assert.equal(await t.draft(), null, 'the attack replaced the step back, as before');
        assert.equal(await t.page.inputValue('#avereth-minor'), '');
        // typed words with a mark that is no action: the send is stopped and says how to send the words alone
        await t.page.fill('#send_textarea', 'I step in close to the sling-wielding lookout and swing my sword at it.');
        await t.click('#send_but');
        const status = (await t.page.locator('#avereth-action-status').textContent()) || '';
        assert.match(status, /^HUD-Auswahl nicht sendbar: .*step closer first.*\(oder „Entfernen“: nur der Text wird gesendet\)$/);
        assert.equal(await t.page.evaluate(() => window.__sent), 0, 'the stand-in send was not reached');
        // "Entfernen" clears the mark: the words go alone
        await t.click('#avereth-action-clear');
        await t.click('#send_but');
        assert.equal(await t.page.evaluate(() => window.__sent), 1);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('P03 G19/G20: two flanks in the current HUD, direction or separate focus before a Wave', { skip }, async () => {
    const { projectBands } = await import('../../src/party_line.js');
    const chat = gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user22_277.jsonl.gz', import.meta.url)))
        .toString().trim().split('\n').slice(1, 28).map(row => JSON.parse(row));
    const state = structuredClone(foldChat(chat).state);
    const [a, b] = [1, 2].map(n => 'mon.mossback_warrens_c1_l1_e1_' + n);
    Object.assign(state.encounter.line.x, {pc: 0, [a]: -1, [b]: 1});
    projectBands(state.encounter);
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, {chat, state});
        await t.click('[data-avereth-action="move:closer"]');
        assert.equal(await t.draft(), null);
        assert.match(await t.chip(), /Richtung wählen/);
        assert.ok(await t.page.locator('#avereth-way').isVisible());
        await t.page.selectOption('#avereth-way', 'left');
        const alone = (await t.draft()).selection;
        assert.deepEqual([alone.kind, alone.dir, alone.direction, alone.target], ['move', 'closer', 'left', null]);
        await t.click('[data-avereth-action="skill:mage.arcane_wave"]');
        await t.click('[data-avereth-aim="' + b + '"]');
        const first = (await t.draft()).selection.steps;
        assert.deepEqual([first[0].target, first[0].direction, first[1].target, first[1].band], [null, 'left', b, 'MEDIUM']);
        await t.page.selectOption('#avereth-move-target', a);
        const named = (await t.draft()).selection.steps;
        assert.deepEqual([named[0].target, named[0].direction, named[1].target, named[1].band], [a, undefined, b, 'MEDIUM']);
        assert.equal(await t.page.evaluate(() => window.__sent), 0);
        assert.deepEqual(t.errors, []);
    } finally { await browser.close(); }
});
