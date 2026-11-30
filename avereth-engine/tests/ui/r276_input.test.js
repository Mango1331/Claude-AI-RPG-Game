// .276 (review of .275, B5–B7): the action area keeps its keys and its clicks to itself (src/ui/view/guard.js). The
// effect in SillyTavern itself (no swipe, no regenerate, no confirmation or pane action by a double-click) is checked in
// the host by tools/st_live/fix276_smoke.mjs; here the rules as pure functions.
import test from 'node:test';
import assert from 'node:assert/strict';
import { AREA_KEYS, keepKeys, clickGuard, controlKey } from '../../src/ui/view/guard.js';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { installPartyPanel } from '../../src/ui_party.js';

const click = (key, { detail = 1, x = 100, y = 100, t = 0, toggle = false } = {}) => ({ key, detail, x, y, t, toggle });

test('B6: the second click of a double-click never confirms the row its first click opened', () => {
    const g = clickGuard();
    assert.equal(g(click('data-av-abandon=q1', { t: 0 })), true, 'the first click opens the confirmation');
    assert.equal(g(click('data-av-abandon-yes=q1', { detail: 2, t: 180 })), false, 'the second click of the double-click is held back');
    assert.equal(g(click('data-av-abandon-yes=q1', { detail: 3, t: 300 })), false, 'a triple click as well');
    assert.equal(g(click('data-av-abandon-yes=q1', { t: 1400 })), true, 'a deliberate click later confirms');
    // the same for every second step: drop of a contract piece, a payment, a class choice put off, a give row
    for (const [open, yes] of [['data-av-drop-ask=i1', 'data-av-drop-yes=i1'], ['data-av-pay=d1', 'data-av-pay-yes=d1'],
        ['data-av-decline=dec.class.e', 'data-av-decline-yes=dec.class.e'], ['data-party-action=remove|data-ref=npc.a', 'data-party-yes=remove']]) {
        const h = clickGuard();
        assert.equal(h(click(open)), true);
        assert.equal(h(click(yes, { detail: 2, t: 150 })), false, yes);
    }
});

test('B6: a quick second click at the same place counts as part of the double-click even when the browser does not', () => {
    const g = clickGuard();
    g(click('data-av-abandon=q1', { t: 0, x: 200, y: 300 }));
    // the pointer moved a few pixels (beyond the system's double-click square): detail 1, still within 600 ms and 12 px
    assert.equal(g(click('data-av-abandon-yes=q1', { t: 260, x: 207, y: 304 })), false);
    // far away (a deliberate click on "Abbrechen" next to it) acts at once
    assert.equal(g(click('data-av-abandon-no=q1', { t: 300, x: 290, y: 300 })), true);
});

test('B7: a double-click on a tab opens its pane; nothing in the pane is hit by the second click', () => {
    const g = clickGuard();
    assert.equal(g(click('#avereth-tab-party', { toggle: true, t: 0 })), true, 'the tab opens its pane');
    assert.equal(g(click('data-party-action=remove|data-ref=npc.a', { detail: 2, t: 170 })), false, 'the pane control under the old tab position');
    const h = clickGuard();
    h(click('#avereth-tab-travel', { toggle: true }));
    assert.equal(h(click('data-avereth-travel=go:loc.a', { detail: 2, t: 200 })), false, 'no travel draft');
    // where the tab row does not move, the second click hits the same tab: it toggles once (the pane stays open)
    const k = clickGuard();
    k(click('#avereth-tab-quests', { toggle: true }));
    assert.equal(k(click('#avereth-tab-quests', { detail: 2, t: 160, toggle: true })), false);
    // a disclosure or a tab that came under the pointer only shows something: it opens (no send, no booking, no draft)
    const d = clickGuard();
    d(click('SUMMARY:Ossen · follow', { toggle: true }));
    assert.equal(d(click('SUMMARY:Taktik anfragen', { t: 120, toggle: true })), true, 'the pane grew upwards: "Taktik anfragen" opens');
    assert.equal(d(click('data-party-action=wait|data-ref=npc.ossen', { t: 200 })), false, 'an action there does not act');
});

test('Quick repeated clicks on the same control still act (no extra dialog, no lost step)', () => {
    const g = clickGuard();
    assert.equal(g(click('data-av-pt-plus=STR')), true);
    assert.equal(g(click('data-av-pt-plus=STR', { detail: 2, t: 150 })), true, 'a stepper counts each click');
    assert.equal(g(click('data-av-pt-plus=STR', { detail: 3, t: 300 })), true);
    // a second click elsewhere, or a keyboard activation, is never held back
    assert.equal(g(click('data-av-pt-minus=STR', { t: 350, x: 160 })), true);
    assert.equal(g(click('data-av-assign-yes=points', { detail: 0, t: 360, x: 160 })), true, 'keyboard (detail 0)');
    // a stale first click far away does not start a sequence
    const h = clickGuard();
    h(click('data-av-board=1', { t: 0, x: 10, y: 10 }));
    assert.equal(h(click('data-av-turnin=q1', { detail: 2, t: 100, x: 400, y: 300 })), true);
});

test('controlKey: the identity of a control across redraws', () => {
    const el = (attrs, tag = 'BUTTON', text = '') => ({ id: attrs.id || '', tagName: tag, textContent: text, attributes: Object.entries(attrs).filter(([k]) => k !== 'id').map(([name, value]) => ({ name, value })) });
    assert.equal(controlKey(el({ id: 'avereth-tab-party' })), '#avereth-tab-party');
    assert.equal(controlKey(el({ 'data-av-abandon': 'q1', class: 'x' })), 'data-av-abandon=q1');
    assert.equal(controlKey(el({ 'data-party-action': 'remove', 'data-ref': 'npc.a' })), 'data-party-action=remove|data-ref=npc.a');
    assert.notEqual(controlKey(el({ 'data-party-action': 'remove', 'data-ref': 'npc.a' })), controlKey(el({ 'data-party-action': 'remove', 'data-ref': 'npc.b' })));
    assert.equal(controlKey(el({}, 'SUMMARY', ' Mehr (3) ')), 'SUMMARY:Mehr (3)');
});

test('B5: the keys the area handles go no further; Escape and other keys reach SillyTavern', () => {
    const target = new EventTarget(), key = (k) => { const e = new Event('keydown', { cancelable: true }); Object.defineProperty(e, 'key', { value: k }); target.dispatchEvent(e); return e.cancelBubble; };
    keepKeys(target);
    for (const k of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown', 'Enter', ' ']) assert.equal(key(k), true, k);
    for (const k of ['Escape', 'Tab', 'a', 'F5']) assert.equal(key(k), false, k);
    assert.ok(AREA_KEYS.has('Enter'), 'Ctrl+Enter (regenerate) and Alt+Enter (continue) on a control of the area stay there');
    keepKeys(target); // installed once
    assert.equal(key('ArrowRight'), true);
});

// B7 (D3): the Party pane on the same minimal stand-in for its few DOM calls as tests/ui/e10_party_pane.test.js
class El {
    constructor(tag) { Object.assign(this, { tagName: tag.toUpperCase(), children: [], parent: null, dataset: {}, attrs: {}, text: '', hidden: false, open: false, disabled: false, className: '', id: '' }); }
    set textContent(t) { this.children = []; this.text = String(t); }
    get textContent() { return this.text + this.children.map((c) => (typeof c === 'string' ? c : c.textContent)).join(''); }
    append(...xs) { for (const x of xs) { if (typeof x !== 'string') { x.remove(); x.parent = this; } this.children.push(x); } }
    replaceChildren() { for (const c of this.children) if (typeof c !== 'string') c.parent = null; this.children = []; this.text = ''; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return this.attrs[k] ?? null; }
    after(n) { n.remove(); const p = this.parent; p.children.splice(p.children.indexOf(this) + 1, 0, n); n.parent = p; }
    remove() { if (this.parent) { this.parent.children.splice(this.parent.children.indexOf(this), 1); this.parent = null; } }
    get nextElementSibling() { return this.parent?.children.slice(this.parent.children.indexOf(this) + 1).find((c) => typeof c !== 'string') || null; }
    focus() { focusedEl = this; }
    closest(sel) { assert.equal(sel, '[data-party-tactics]'); for (let n = this; n; n = n.parent) if ('partyTactics' in n.dataset) return n; return null; }
    *all() { for (const c of this.children) if (typeof c !== 'string') { yield c; yield* c.all(); } }
    querySelectorAll(sel) {
        if (sel === 'button,input,select') return [...this.all()].filter((n) => ['BUTTON', 'INPUT', 'SELECT'].includes(n.tagName));
        if (sel === 'input:checked') return [...this.all()].filter((n) => n.tagName === 'INPUT' && n.checked);
        throw new Error(`selector ${sel}`);
    }
}
let focusedEl = null;
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;

test('B7 (D3): dismissing a companion and disbanding the party ask again in the same row; only "Ja, …" sends', () => {
    const prior = globalThis.document;
    globalThis.document = { createElement: (tag) => new El(tag) };
    try {
        const s = foldChat(SC.s09_party.chat).state, sent = [], box = new El('div');
        installPartyPanel(box, { state: () => s, content: () => content, revision: () => 'r1', blocked: () => '', send: (t) => sent.push(t), tell: () => {} }).open();
        const buttons = () => [...box.all()].filter((n) => n.tagName === 'BUTTON');
        const find = (re) => buttons().find((b) => re.test(b.textContent));
        const remove = find(/^Entfernen · /), disband = find(/^Party auflösen$/);
        assert.ok(remove && disband, 'both are offered with companions here');
        remove.onclick();
        const row = remove.nextElementSibling;
        assert.equal(row?.dataset.partyAsk, 'remove');
        assert.match(row.textContent, /wirklich aus der Party entlassen\? Ob sie wieder mitkommt, entscheidet sie selbst\./);
        assert.equal(focusedEl?.textContent, 'Abbrechen', 'the safe choice has the focus');
        assert.deepEqual(sent, [], 'asking sends nothing');
        find(/^Abbrechen$/).onclick();
        assert.equal(remove.nextElementSibling?.dataset?.partyAsk, undefined, 'cancelled: the row is gone');
        disband.onclick();
        assert.equal(disband.nextElementSibling?.dataset.partyAsk, 'disband');
        assert.deepEqual(sent, []);
        find(/^Ja, auflösen$/).onclick();
        assert.deepEqual(sent, ['#party disband']);
        remove.onclick();
        find(/^Ja, entlassen$/).onclick();
        assert.deepEqual(sent, ['#party disband', `#party remove ${remove.dataset.ref}`]);
        // everything else sends at once as before (no new dialog): waiting here, coming along, an invitation
        const wait = find(/^(Hier warten|Mitkommen) · /);
        if (wait) { wait.onclick(); assert.match(sent.at(-1), /^#party (wait|follow) /); }
    } finally { globalThis.document = prior; }
});
