// E10 (UI masterplan §6.9, D3): the Party pane in its own click path, on a minimal stand-in for the few DOM calls it
// makes (no browser in the Node suite). The archived state s08_handel: Ossen follows Alaric and is credited with the
// dock bear (quest.party_work) before the turn-in (46); after it his share of 165 cp is a claim the desk paid at once
// (47). No archived state has a claim still due, so one copy marks the same claim unpaid: paying it is money out and
// asked again in the same row first; only "Ja, zahlen" sends, and exactly #party pay <claim> <due>.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { installPartyPanel } from '../../src/ui_party.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const CHAT = SC.s08_handel.chat;
const CLAIM = 'quest.rid_the_coldwell_boathouses_of_the_dock_bear/npc.ossen';

/** The few element calls installPartyPanel makes, nothing more (an unknown selector fails the test). */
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
    focus() { focused = this; }
    closest(sel) { assert.equal(sel, '[data-party-tactics]'); for (let n = this; n; n = n.parent) if ('partyTactics' in n.dataset) return n; return null; }
    *all() { for (const c of this.children) if (typeof c !== 'string') { yield c; yield* c.all(); } }
    querySelectorAll(sel) {
        if (sel === 'button,input,select') return [...this.all()].filter((n) => ['BUTTON', 'INPUT', 'SELECT'].includes(n.tagName));
        if (sel === 'input:checked') return [...this.all()].filter((n) => n.tagName === 'INPUT' && n.checked);
        throw new Error(`selector ${sel}`);
    }
}
let focused = null;
globalThis.document = { createElement: (tag) => new El(tag) };

function pane(state, { stamp = () => 'r1' } = {}) {
    const sent = [], told = [], box = new El('div');
    const api = installPartyPanel(box, { state: () => state, content: () => content, revision: stamp, blocked: () => '', send: (t) => sent.push(t), tell: (t) => told.push(t) });
    api.open();
    const buttons = () => [...box.all()].filter((n) => n.tagName === 'BUTTON');
    return { box, sent, told, buttons, find: (re) => buttons().find((b) => re.test(b.textContent)) };
}

test('E10 Party pane: the contract work credited to a companion is shown with the contract (quest.party_work)', () => {
    const s = foldChat(CHAT, 46).state, quest = s.quests['quest.rid_the_coldwell_boathouses_of_the_dock_bear'];
    assert.deepEqual(quest.party_work['mon.creaturedock_bear'], ['pc', 'npc.ossen']);
    const p = pane(s);
    assert.ok(p.box.textContent.includes(`Angerechnet: ${quest.title}`), 'Ossen\'s line names the contract');
    // once the contract is done the line is gone (only active contracts)
    const after = pane(foldChat(CHAT, 47).state);
    assert.ok(!after.box.textContent.includes('Angerechnet:'));
    assert.deepEqual([...p.sent, ...after.sent], [], 'opening and reading send nothing');
});

test('E10 Party pane (D3): paying a claim asks again in the same row; only "Ja, zahlen" sends exactly #party pay <claim> <due>', () => {
    const paid = foldChat(CHAT, 47).state;
    assert.equal(paid.party.claims[CLAIM].paid, 165, 'the archived claim was paid at the desk');
    assert.equal(pane(paid).find(/^Anspruch bezahlen/), undefined, 'nothing due, nothing to pay');
    const s = structuredClone(paid);
    s.party.claims[CLAIM].paid = 0;
    const p = pane(s), pay = p.find(/^Anspruch bezahlen/);
    assert.match(pay.textContent, /165 gold/);
    pay.onclick();
    const row = pay.nextElementSibling;
    assert.equal(row?.dataset.partyConfirm, '1');
    assert.match(row.textContent, /Wirklich zahlen\? Die Münzen gehen sofort über\./);
    assert.equal(focused?.textContent, 'Abbrechen', 'the safe choice has the focus');
    pay.onclick();
    assert.equal(p.buttons().filter((b) => b.dataset.partyPayYes).length, 1, 'a second click adds no second row');
    assert.deepEqual(p.sent, [], 'asking sends nothing');
    p.find(/^Abbrechen$/).onclick();
    assert.equal(pay.nextElementSibling?.dataset?.partyConfirm, undefined, 'cancelled: the row is gone');
    assert.deepEqual(p.sent, []);
    pay.onclick();
    p.find(/^Ja, zahlen$/).onclick();
    assert.deepEqual(p.sent, [`#party pay ${CLAIM} 165`]);
});

test('E10 Party pane: a changed world between asking and "Ja, zahlen" sends nothing and says so', () => {
    const s = structuredClone(foldChat(CHAT, 47).state);
    s.party.claims[CLAIM].paid = 0;
    let stamp = 'r1';
    const p = pane(s, { stamp: () => stamp });
    p.find(/^Anspruch bezahlen/).onclick();
    stamp = 'r2';
    p.find(/^Ja, zahlen$/).onclick();
    assert.deepEqual(p.sent, []);
    assert.deepEqual(p.told, ['Die Welt hat sich geändert. Auswahl prüfen.']);
});
