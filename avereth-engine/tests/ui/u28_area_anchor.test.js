// User28 U28-02 (testrun_10b/user-20261212-025145-287, T18 M37/M38): before the fight at the Glimmerdeep he aimed Arcane Wave
// at the band MEDIUM, where both crystal beetles stood. The HUD said "vor ihm am Zug möglich: Crystal Beetle A, Crystal
// Beetle B (das gewählte Band bleibt)"; both beetles (INIT 8) sprinted to ENGAGED before him (INIT 7), the band was empty
// and the wave was not cast (combat.js BAND_LOST, no MP). A foe as anchor (aim 'target': the area follows the foe to its
// band on his turn, .281 GPT-280-05) existed, but only through the fight's table, and the band's note read as a promise.
// Here: the composer names both ways side by side (a fixed band, a foe as anchor), and warns that foes who may act first
// can leave a fixed band. The fight rules and the initiative are unchanged.
// The real composer (src/action_composer.js) in a real Chromium on a stand-in of SillyTavern's chat and send form, as
// tests/ui/hud10_target.test.js; the state is User28's own before M37, folded here.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { foldChat } from '../../src/host.js';
import { renderHud } from '../../src/hud.js';
import { loadContentPack } from '../../src/content.js';
import { validateActionSelection } from '../../src/action_input.js';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { scanHud, markHud } from '../../tools/st_live/live/hud.mjs';
import { naturalText } from '../../src/action_text.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const F = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user28_287_trade.json.gz', import.meta.url))));
const BEFORE_M37 = F.chat.slice(0, 37);
const A = 'mon.glimmerdeep_grotto_c1_l1_e1_1', B = 'mon.glimmerdeep_grotto_c1_l1_e1_2';
const WAVE = 'action:skill:mage.arcane_wave';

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
        getCurrentChatId: () => 'u28', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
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
    return { page, errors, state, content, chip, draft, scan: () => page.evaluate(scanHud), use };
}



const targetsText = (t) => t.page.locator('#avereth-action-targets').innerText();
const hint = (t) => t.page.locator('#avereth-aim-hint').innerText();
const pressed = (t, sel) => t.page.locator(`#avereth-action-targets ${sel}`).getAttribute('aria-pressed');

test('U28 T18 (state before M37): the area attack offers a fixed band and each foe as anchor, side by side and named', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, BEFORE_M37);
        assert.ok(!t.state.encounter, 'before the fight');
        assert.equal(await t.use(WAVE), 'ok');
        const keys = (await t.scan()).map((a) => a.key);
        assert.ok(keys.includes('band:MEDIUM'), keys.join(' '));
        assert.ok(keys.includes(`aim:${A}`) && keys.includes(`aim:${B}`), 'each beetle can be chosen as anchor in the same row');
        const text = await targetsText(t);
        assert.match(text, /Festes Band:\s*MEDIUM · Crystal Beetle A, Crystal Beetle B/);
        assert.match(text, /Gegner als Anker:\s*Crystal Beetle A · MEDIUM\s*Crystal Beetle B · MEDIUM/);
        // User29 P23 (Fachplan §6 P23): the general text says what the engine checks (the reference foe's band; the anchor followed)
        assert.equal(await hint(t), 'Festes Band: zielt auf das Band, in dem der gewählte Gegner jetzt steht; verlässt er es vor seinem Zug oder fällt aus, entfällt der Angriff (ohne Kosten), auch wenn andere dort stehen. Gegner als Anker: die Fläche folgt dem Gegner in sein Band; ob sie dort jemanden trifft, prüft die Engine bei seinem Zug.');
        assert.doesNotMatch(await hint(t), /trifft, wer bei seinem Zug in diesem Band steht/, 'no promise the engine does not keep (U28-02-R1)');
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('U28 T18: a fixed band with foes who may act first is a warning, not a promise', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, BEFORE_M37);
        assert.equal(await t.use(WAVE), 'ok');
        assert.equal(await t.use('band:MEDIUM'), 'ok');
        const d = await t.draft();
        assert.ok(d, `a draft (chip: ${await t.chip()})`);
        assert.equal(d.selection.aim, 'band');
        assert.equal(d.selection.band, 'MEDIUM');
        assert.match(d.label, /^Arcane Wave → Band MEDIUM · trifft: Crystal Beetle A, Crystal Beetle B · 14 MP · vor ihm am Zug möglich: Crystal Beetle A, Crystal Beetle B \(festes Band\)$/);
        assert.doesNotMatch(d.label, /das gewählte Band bleibt/);
        // User29 P23: the fixed band is the band of the reference foe (the selection's target) now; it leaving or falling ends the attack
        assert.equal(d.selection.target, A);
        assert.equal(await hint(t), 'Achtung: Crystal Beetle A, Crystal Beetle B können vor ihm handeln. Die Fläche zielt auf das Band MEDIUM, in dem Crystal Beetle A jetzt steht. Verlässt Crystal Beetle A es vor seinem Zug oder fällt aus, entfällt der Angriff (ohne Kosten), auch wenn andere dort stehen. Einen Gegner als Anker wählen, damit die Fläche ihm folgt.');
        assert.equal(await pressed(t, '[data-avereth-band="MEDIUM"]'), 'true');
        assert.equal(await pressed(t, `[data-avereth-aim="${A}"]`), 'false');
        // the selection the engine books is the one of before: the band binds the attack (expected_band, ENT-308)
        const checked = validateActionSelection(d.selection, t.state, t.content);
        assert.ok(checked.ok, checked.reason);
        assert.equal(checked.mapped.intent.expected_band, 'MEDIUM');
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

test('U28 T18: one click on a beetle as anchor – the wave follows it to its band on his turn', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, BEFORE_M37);
        assert.equal(await t.use(WAVE), 'ok');
        assert.equal(await t.use('band:MEDIUM'), 'ok');
        assert.equal(await t.use(`aim:${A}`), 'ok');
        const d = await t.draft();
        assert.ok(d, `a draft (chip: ${await t.chip()})`);
        assert.equal(d.selection.aim, 'target');
        assert.equal(d.selection.target, A);
        assert.match(d.label, /^Arcane Wave → Ziel Crystal Beetle A · trifft: Crystal Beetle A, Crystal Beetle B · 14 MP · vor ihm am Zug möglich: Crystal Beetle A, Crystal Beetle B \(folgt dem Ziel\)$/);
        // User29 P23: no promise whom it strikes there; the engine checks reach and the struck on his turn
        assert.equal(await hint(t), 'Crystal Beetle A, Crystal Beetle B können vor ihm handeln. Die Fläche folgt Crystal Beetle A in das Band, in dem er bei seinem Zug steht. Ob sie dort jemanden trifft und ob es in Reichweite liegt, prüft die Engine erst dann.');
        assert.equal(await pressed(t, `[data-avereth-aim="${A}"]`), 'true');
        assert.equal(await pressed(t, '[data-avereth-band="MEDIUM"]'), 'false');
        // the existing foe anchor (.281 GPT-280-05): no band binds the attack, the foe is checked again on his turn
        const checked = validateActionSelection(d.selection, t.state, t.content);
        assert.ok(checked.ok, checked.reason);
        assert.equal(checked.mapped.intent.expected_band, undefined);
        assert.equal(checked.mapped.intent.target, A);
        // and back: the band again is the fixed band
        assert.equal(await t.use('band:MEDIUM'), 'ok');
        assert.equal((await t.draft()).selection.aim, 'band');
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

// User29 P27 (Fachplan §6 P27): the send click with an empty field writes his natural sentence for the choice, not the
// HUD label (the click fills the field before ST sends it; reserve sees it already filled). Found in the AP5 review: the
// click path still wrote the label, only reserve wrote the sentence.
test('U29 P27: an empty field sent with a HUD choice carries his natural sentence; a typed text stays his', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, BEFORE_M37);
        assert.equal(await t.use(WAVE), 'ok');
        assert.equal(await t.use(`aim:${A}`), 'ok');
        const d = await t.draft();
        assert.ok(d, `a draft (chip: ${await t.chip()})`);
        const expected = naturalText(d.selection, t.state, t.content);
        assert.ok(expected && expected !== d.label, `a sentence of its own (${expected})`);
        await t.page.click('#send_but');
        const sent = await t.page.evaluate(() => window.__sent.slice());
        assert.deepEqual(sent, [expected]);
        assert.doesNotMatch(sent[0], /→|MP|vor ihm am Zug/, 'none of the label\'s machine words');
        // a text he wrote himself is sent as written
        await t.page.fill('#send_textarea', 'I raise my hands and let the wave go.');
        await t.page.click('#send_but');
        assert.equal((await t.page.evaluate(() => window.__sent.slice())).at(-1), 'I raise my hands and let the wave go.');
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});

// User29 P04 (Fachplan §6 P04, E1): before a fight, with a foe here, the HUD offers the sprint as his whole action beside
// the attacks and the step; the final ST hud_matrix case warrior-pre-MEDIUM-aware-sprint-hud found no such control (the
// composer's filter outside a fight kept only attacks and steps, though action_input offered the sprint)
test('U29 P04: before a fight the sprint is a control of the HUD; its draft is the sprint, sent as his sentence', { skip }, async () => {
    const browser = await pw.chromium.launch();
    try {
        const t = await open(browser, BEFORE_M37);
        assert.ok(!t.state.encounter, 'before the fight');
        const keys = (await t.scan()).map((a) => a.key);
        assert.ok(keys.includes('action:sprint:closer') && keys.includes('action:sprint:away'), keys.join(' '));
        assert.equal(await t.use('action:sprint:closer'), 'ok');
        const d = await t.draft();
        assert.equal(d?.selection.kind, 'sprint');
        assert.equal(d.selection.dir, 'closer');
        assert.equal(validateActionSelection(d.selection, t.state, t.content).ok, true);
        await t.page.click('#send_but');
        assert.deepEqual(await t.page.evaluate(() => window.__sent.slice()), [naturalText(d.selection, t.state, t.content)]);
        assert.deepEqual(t.errors, []);
        await t.page.close();
    } finally { await browser.close(); }
});
