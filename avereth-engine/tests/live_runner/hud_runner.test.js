// Mechanikrunde N10 B (ENT-426): the HUD-capable runner. The player sees the HUD's controls with their keys and may
// play a turn with them; the driver performs the steps as real actions in the page (tools/st_live/live/hud.mjs,
// driver.mjs act). The pure parts here; the page part in a real Chromium on a page with the product's own payment row
// (src/ui/view/hub.js paymentsHtml) and a stand-in of SillyTavern's chat (no SillyTavern, no provider). The same runner in
// a real SillyTavern: tools/st_live/hud_matrix_smoke.mjs (npm run smoke:st:isolated -- --mode hud_matrix).
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseStep, hudText, HUD_HOWTO, scanHud } from '../../tools/st_live/live/hud.mjs';
import { parseDecision, screenText, scriptedPlayer, playerSystemPrompt, MAX_HUD_STEPS } from '../../tools/st_live/live/players.mjs';
import { options } from '../../tools/st_live/live/run_live.mjs';
import { loadGuide } from '../../tools/st_live/live/guide.mjs';
import { Driver, loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { paymentsHtml } from '../../src/ui/view/hub.js';

// ------------------------------------------------------------------------------------------------ the decision
test('N10 B decision: "hud" names control keys (a value after "="); a turn may be HUD only, words only, or both', () => {
    assert.deepEqual(parseStep('pay:dec.pay.t16.s1'), { key: 'pay:dec.pay.t16.s1', value: null });
    assert.deepEqual(parseStep('action-mode=hud_roleplay'), { key: 'action-mode', value: 'hud_roleplay' });
    assert.deepEqual(parseStep(' give-qty:obj.x = 2 '), { key: 'give-qty:obj.x', value: '2' });
    for (const bad of ['', '   ', '=x', 7, null, 'x'.repeat(200)]) assert.equal(parseStep(bad), null, String(bad));
    const hudOnly = parseDecision('{"hud":["select-skill:mage.flame_lance","select-target:mon.b","action-send"],"milestone":"m","stop":false}');
    assert.deepEqual(hudOnly.decision.hud, ['select-skill:mage.flame_lance', 'select-target:mon.b', 'action-send']);
    assert.equal(hudOnly.decision.message, '');
    const mixed = parseDecision('{"message":"I shout to Dole!","hud":["action-send"],"stop":false}').decision;
    assert.deepEqual([mixed.message, mixed.hud], ['I shout to Dole!', ['action-send']]);
    // words only: as before, no "hud" field
    assert.equal('hud' in parseDecision('{"message":"I look around.","stop":false}').decision, false);
    assert.equal('hud' in parseDecision('{"message":"x","hud":[],"stop":false}').decision, false);
    assert.match(parseDecision('{"stop":false}').error, /"message" must be .* or "hud" names controls/);
    assert.match(parseDecision(`{"hud":${JSON.stringify(Array(MAX_HUD_STEPS + 1).fill('a'))},"stop":false}`).error, /at most 8 control keys/);
    assert.match(parseDecision('{"hud":"action-send","stop":false}').error, /"hud" must be a list/);
    // a stop carries no steps
    assert.equal('hud' in parseDecision('{"hud":["a"],"stop":true,"stop_reason":"done"}').decision, false);
});

test('N10 B screen: the controls with their keys and the rules of their use stand with them; the system prompt is unchanged', () => {
    const view = { messages: [{ mesid: 1, user: false, text: 'The goblins close in.' }], hud: 'HP 20/20', toasts: [],
        hudActions: [
            { key: 'select-skill:mage.flame_lance', kind: 'button', label: 'Flame Lance', where: 'combat' },
            { key: 'select-target:mon.a', kind: 'button', label: 'Goblin A', where: 'combat', closed: 'out of reach' },
            { key: 'action-mode', kind: 'choice', label: 'Bedeutung des Begleittexts', where: 'draft', value: 'hud_free', options: [{ value: 'hud_free', label: 'Auch Handlungen' }, { value: 'hud_roleplay', label: 'Nur Rollenspiel' }] },
            { key: 'tab-trade', kind: 'button', label: 'Handel', where: 'tabs', pressed: true },
        ], hudStatus: 'Ziel außer Reichweite.' };
    const s = screenText(view);
    assert.match(s, /\[HUD — CONTROLS YOU CAN USE \(key — label\)\]/);
    assert.ok(s.includes(HUD_HOWTO));
    assert.match(s, /combat panel:\n- select-skill:mage\.flame_lance — "Flame Lance"\n- select-target:mon\.a — "Goblin A" \(closed: out of reach\)/);
    assert.match(s, /- action-mode=<value> — "Bedeutung des Begleittexts" \(now hud_free; values: hud_free "Auch Handlungen", hud_roleplay "Nur Rollenspiel"\)/);
    assert.match(s, /tab row:\n- tab-trade — "Handel" \[selected\]/);
    assert.match(s, /status under the input: Ziel außer Reichweite\./);
    // HUD-03 (M1-D-31007-T1 turn 8): the chip says what he chose, or why nothing can be sent yet, before the status line
    assert.match(screenText({ ...view, hudChip: 'Basic Attack → Wolf A: step closer first — „Näher gehen“ zusätzlich wählen' }), /\nyour HUD choice: Basic Attack → Wolf A: step closer first — „Näher gehen“ zusätzlich wählen\nstatus under the input:/);
    assert.doesNotMatch(s, /your HUD choice/);
    // without controls on the screen nothing of it is shown, as before
    assert.doesNotMatch(screenText({ ...view, hudActions: [] }), /HUD — CONTROLS/);
    assert.doesNotMatch(playerSystemPrompt(loadGuide('current_test'), { username: 'Alaric' }), /CONTROLS YOU CAN USE|"hud"/);
    assert.equal(hudText([]), '');
});

test('N10 B scripted player: a step with HUD keys (with or without words); --hud on by default, off plays messages only', async () => {
    const p = scriptedPlayer({ steps: [{ hud: ['tab-trade'] }, { hud: ['pay:dec.1', 'pay-yes:dec.1'], milestone: 'pay' }, { say: 'I sit down.', hud: ['action-send'] }] });
    const v = { messages: [] };
    assert.deepEqual((await p.decide(v, { turn: 1 })).hud, ['tab-trade']);
    const d2 = await p.decide(v, { turn: 1, look: 1 });
    assert.deepEqual([d2.hud, d2.message, d2.milestone], [['pay:dec.1', 'pay-yes:dec.1'], '', 'pay']);
    const d3 = await p.decide(v, { turn: 2 });
    assert.deepEqual([d3.hud, d3.message], [['action-send'], 'I sit down.']);
    assert.equal((await p.decide(v, { turn: 3 })).stop, true);
    // "~prefix": the first open control of the screen whose key starts with it (keys the page makes, e.g. destinations)
    const q = scriptedPlayer({ steps: [{ hud: ['~travel:', '~action-mode=hud_free', '~gone:', 'action-send'] }] });
    const seen = { messages: [], hudActions: [{ key: 'travel:loc.a', closed: 'Gesperrt' }, { key: 'travel:loc.b' }, { key: 'action-mode' }] };
    assert.deepEqual((await q.decide(seen, { turn: 1 })).hud, ['travel:loc.b', 'action-mode=hud_free', 'gone:', 'action-send']);
    assert.equal(options([], {}).hud, true);
    assert.equal(options(['--hud', 'off'], {}).hud, false);
    assert.equal(options(['--hud', 'on'], {}).hud, true);
});

// ------------------------------------------------------------------------------------------------ in a real browser
const pw = loadPlaywright();
const rows = [{ id: 'dec.pay.t16.s1', route: 'sale', amount: 1, amountText: '1 gold', payee: 'Malessa', what: 'F-Rank Feral Dog Pelt', enough: true, afterText: '61 gold' }];
// a stand-in of SillyTavern's page: its chat, input and send button; the action draft's controls as the composer makes
// them (ids and data attributes), the tab row with a pane holding the product's payment row
const PAGE = `<!doctype html><html><body>
<div id="chat"></div>
<div id="send_form"><div id="avereth-action-composer"><span id="avereth-action-status" role="status"></span>
 <section class="avereth-action-controls">
  <button type="button" data-avereth-select-skill="mage.flame_lance">Flame Lance</button>
  <button type="button" data-avereth-select-target="mon.a" disabled title="Ziel außer Reichweite">Goblin A</button>
  <button type="button" data-avereth-select-target="mon.b">Goblin B</button>
  <label id="avereth-travel-stealth" class="av-check"><input type="checkbox"> <span>Leise gehen</span></label>
  <select id="avereth-action-mode" aria-label="Bedeutung des Begleittexts"><option value="hud_free">Auch Handlungen im Text berücksichtigen</option><option value="hud_roleplay">Text ist nur Rollenspiel</option></select>
  <button id="avereth-action-send" type="button">Aktion senden</button>
  <details class="avereth-combat-start"><summary>Kampf beginnen</summary><div><button type="button" data-avereth-action="move:closer">Näher gehen</button></div></details>
  <button id="avereth-action-revise" type="button" hidden>versteckt</button>
 </section></div>
 <textarea id="send_textarea"></textarea><button id="send_but" type="button">Send</button><div id="mes_stop" style="display:none"></div></div>
<div id="avereth-tabs" role="tablist"><button type="button" id="avereth-tab-trade" class="av-tab" data-av-tab="trade" role="tab">Handel</button></div>
<div role="tabpanel" aria-labelledby="avereth-tab-trade" id="pane-trade" hidden></div>
<script>
const chat = [{ is_user: false, is_system: false, mes: 'Greeting.', extra: {} }];
window.log = [];
window.SillyTavern = { getContext: () => ({ chat, onlineStatus: 'Valid', getCurrentChatId: () => 'chat-1', characters: [{ avatar: 'card.png' }], characterId: 0 }) };
const render = () => { document.getElementById('chat').innerHTML = chat.map((m, i) => '<div class="mes" mesid="' + i + '" is_user="' + m.is_user + '"><div class="mes_text">' + m.mes + '</div></div>').join(''); };
render();
const post = (text, reply) => { chat.push({ is_user: true, is_system: false, mes: text, extra: {} }); render(); setTimeout(() => { chat.push({ is_user: false, is_system: !!reply.system, mes: reply.text, extra: {} }); render(); }, 120); };
const area = document.getElementById('send_textarea');
document.getElementById('send_but').addEventListener('click', () => { if (window.refuse) { document.getElementById('avereth-action-status').textContent = window.refuse; return; } if (!area.value.trim()) return; const t = area.value; area.value = ''; window.log.push(['send', t]); post(t, { text: 'The world answers.' }); });
const choice = {};
for (const b of document.querySelectorAll('[data-avereth-select-skill],[data-avereth-select-target]')) b.addEventListener('click', () => {
  const k = b.dataset.avereth ?? (b.hasAttribute('data-avereth-select-skill') ? 'skill' : 'target');
  choice[k] = b.getAttribute('data-avereth-select-skill') || b.getAttribute('data-avereth-select-target'); b.setAttribute('aria-pressed', 'true'); window.log.push(['pick', k, choice[k]]); });
document.getElementById('avereth-action-send').addEventListener('click', () => {
  const mode = document.getElementById('avereth-action-mode').value, words = area.value; area.value = '';
  window.log.push(['action', choice.skill, choice.target, mode, words, document.querySelector('#avereth-travel-stealth input').checked]);
  post('Flame Lance → Goblin B' + (words ? '\\n' + words : ''), { text: 'The lance strikes.' }); });
const pane = document.getElementById('pane-trade');
document.getElementById('avereth-tab-trade').addEventListener('click', (e) => { pane.hidden = !pane.hidden; e.target.setAttribute('aria-selected', String(!pane.hidden)); });
window.payRow = (html) => { pane.innerHTML = html; };
pane.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.avPay) { window.log.push(['ask', b.dataset.avPay]); window.payRow(window.confirmHtml); }
  else if (b.dataset.avPayNo) { window.payRow(window.rowHtml); }
  else if (b.dataset.avPayYes) { window.log.push(['pay', b.dataset.avPayYes]); post('#pay ' + b.dataset.avPayYes, { text: 'SOLD', system: true }); }
});
</script></body></html>`;

test('N10 B in Chromium: the runner sees the controls a player sees and uses them with real clicks; sending ends the steps', { skip: pw ? false : 'Playwright not installed' }, async (t) => {
    const browser = await pw.chromium.launch();
    t.after(() => browser.close());
    const page = await (await browser.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
    await page.setContent(PAGE);
    await page.evaluate(([row, confirm]) => { window.rowHtml = row; window.confirmHtml = confirm; window.payRow(row); }, [paymentsHtml(rows), paymentsHtml(rows, { confirm: rows[0].id })]);
    const driver = new Driver(page, { quietMs: 200, turnTimeoutMs: 20000 });
    const keys = async () => (await driver.hudActions()).map((a) => a.key);
    const log = () => page.evaluate(() => window.log);
    // what is on the screen: the hidden revise button and the closed pane's payment row are not
    const first = await driver.hudActions();
    assert.deepEqual(first.map((a) => a.key), ['select-skill:mage.flame_lance', 'select-target:mon.a', 'select-target:mon.b', 'travel-stealth', 'action-mode', 'action-send', 'open:combat-start', 'tab-trade']);
    // a folded section: its head is a control (open:<name>); what it holds is not on the screen until it is opened
    assert.equal(first.find((a) => a.key === 'open:combat-start').open, false);
    assert.match(hudText(first), /- open:combat-start — "Kampf beginnen" \(a folded section: closed; using it opens it\)/);
    let o = await driver.act({ hud: ['open:combat-start'] });
    assert.deepEqual([o.ok, o.looked], [true, true]);
    assert.ok((await keys()).includes('action:move:closer'));
    assert.equal((await driver.hudActions()).find((a) => a.key === 'open:combat-start').open, true);
    assert.equal(first.find((a) => a.key === 'select-target:mon.a').closed, 'Ziel außer Reichweite');
    assert.deepEqual(first.find((a) => a.key === 'action-mode').options.map((o) => o.value), ['hud_free', 'hud_roleplay']);
    assert.equal(first.find((a) => a.key === 'travel-stealth').kind, 'toggle');
    // a tab opened: nothing sent, the screen changed (the payment row is there now)
    let r = await driver.act({ hud: ['tab-trade'] });
    assert.deepEqual([r.ok, r.looked], [true, true]);
    assert.ok((await keys()).includes('pay:dec.pay.t16.s1'));
    assert.match((await driver.hudActions()).find((a) => a.key === 'pay:dec.pay.t16.s1').label, /Verkaufen…/);
    // the first click asks; its confirmation is a control of its own
    r = await driver.act({ hud: ['pay:dec.pay.t16.s1'] });
    assert.equal(r.looked, true);
    assert.ok((await keys()).includes('pay-yes:dec.pay.t16.s1'));
    assert.ok((await keys()).includes('pay-no:dec.pay.t16.s1'));
    // a closed or unknown control: nothing is done, nothing sent; HUD-02 (Mechanik-Naturtest 10.12.2026, M1-F-31010/31013
    // "key=Mage"): no end of the run, a look with what happened (until then: {ok: false}, the run stopped)
    r = await driver.act({ hud: ['select-target:mon.a', 'action-send'] });
    assert.deepEqual([r.ok, r.looked, r.note], [true, true, 'the control "select-target:mon.a" is closed; nothing was sent']);
    r = await driver.act({ hud: ['pay-yes:dec.other'] });
    assert.deepEqual([r.ok, r.looked, r.note], [true, true, '"pay-yes:dec.other" is no control on the screen (use only the keys listed); nothing was sent']);
    r = await driver.act({ message: 'I choose Mage.', hud: ['key=Mage'] });
    assert.deepEqual([r.ok, r.looked, r.steps[0].problem], [true, true, 'no such control on the screen']);
    assert.match(screenText({ messages: [], lookNote: r.note }), /\[YOUR LAST HUD STEPS\]\n"key" is no control on the screen/);
    assert.equal((await page.evaluate(() => SillyTavern.getContext().chat.length)), 1);
    // the confirmation sends the turn (#pay through the product's own row); a step after it is not done
    r = await driver.act({ hud: ['pay-yes:dec.pay.t16.s1', 'action-send'] });
    assert.equal(r.ok, true, r.problem);
    assert.deepEqual(r.steps.map((x) => x.ok), [true, false]);
    assert.equal(r.steps[1].problem, 'not done: an earlier step sent the turn');
    assert.deepEqual((await log()).filter((x) => x[0] === 'pay'), [['pay', 'dec.pay.t16.s1']]);
    assert.equal(await page.evaluate(() => SillyTavern.getContext().chat.at(-2).mes), '#pay dec.pay.t16.s1');
    // a combat action with words: the words typed first, then skill, target, choice, toggle, send (real clicks)
    r = await driver.act({ message: 'I shout to Dole!', hud: ['select-skill:mage.flame_lance', 'select-target:mon.b', 'action-mode=hud_roleplay', 'travel-stealth=on', 'action-send'] });
    assert.equal(r.ok, true, r.problem);
    assert.deepEqual((await log()).at(-1), ['action', 'mage.flame_lance', 'mon.b', 'hud_roleplay', 'I shout to Dole!', true]);
    assert.match(await page.evaluate(() => SillyTavern.getContext().chat.at(-2).mes), /^Flame Lance → Goblin B\nI shout to Dole!$/);
    // a selection that sends nothing, with words: the words go with SillyTavern's send button
    r = await driver.act({ message: 'I keep my distance.', hud: ['select-skill:mage.flame_lance'] });
    assert.equal(r.ok, true, r.problem);
    assert.deepEqual((await log()).at(-1), ['send', 'I keep my distance.']);
    // HUD-02 (M1-G-31015, M1-E-31008): a send the game refuses (its status line says why, the words stay in the input) is a
    // look with the refusal; a message lost without a refusal still stops the run
    await page.evaluate(() => { window.refuse = 'HUD-Auswahl nicht sendbar: Ziel außer Reichweite.'; });
    const t0 = Date.now();
    r = await driver.act({ message: 'I swing at it.', hud: ['select-skill:mage.flame_lance'] });
    assert.deepEqual([r.ok, r.looked, r.note], [true, true, 'the game did not send your turn: HUD-Auswahl nicht sendbar: Ziel außer Reichweite.']);
    assert.ok(Date.now() - t0 < 15000, 'the refusal is seen at once, not after the send timeout');
    await page.evaluate(() => { window.refuse = null; document.getElementById('avereth-action-status').textContent = ''; document.getElementById('send_but').disabled = true; });
    r = await driver.act({ message: 'I swing at it.', hud: ['select-skill:mage.flame_lance'] });
    assert.deepEqual([r.ok, r.problem], [false, 'the message did not arrive in the chat']);
    await page.evaluate(() => { document.getElementById('send_but').disabled = false; document.getElementById('send_textarea').value = ''; });
    // the view carries the controls and the draft's status line
    await page.evaluate(() => { document.getElementById('avereth-action-status').textContent = 'Ziel außer Reichweite.'; });
    const view = await driver.view();
    assert.ok(view.hudActions.some((a) => a.key === 'action-send'));
    assert.equal(view.hudStatus, 'Ziel außer Reichweite.');
    assert.match(screenText(view), /status under the input: Ziel außer Reichweite\./);
    // HUD-03: the chip's own words while it is shown, none while it is hidden
    assert.equal(view.hudChip, null);
    await page.evaluate(() => { const c = document.createElement('div'); c.id = 'avereth-action-chip'; c.innerHTML = '<span role="status">Basic Attack → Wolf A:  step closer first</span><button id="avereth-action-clear" type="button">Entfernen</button>'; document.getElementById('avereth-action-composer').append(c); });
    assert.equal((await driver.view()).hudChip, 'Basic Attack → Wolf A: step closer first');
    await page.evaluate(() => { document.getElementById('avereth-action-chip').hidden = true; });
    assert.equal((await driver.view()).hudChip, null);
    await page.evaluate(() => document.getElementById('avereth-action-chip').remove());
    driver.hudOff = true;
    assert.deepEqual((await driver.view()).hudActions, []);
    // scanHud is self-contained (it runs in the page): no reference to this module's scope
    assert.doesNotMatch(String(scanHud), /\bimport\b|\brequire\(/);
});
