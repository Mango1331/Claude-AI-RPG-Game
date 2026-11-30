// Q6: the Party panel of .275 (src/ui_party.js, changed in E2/E10: labels by sceneHandle, credited work, pay confirmation)
// drawn for every prefix state of older chats, on the stand-in the product's own test uses for its few DOM calls
// (tests/ui/e10_party_pane.test.js). Counts exceptions and "undefined"/"null" in what it shows.
import { ROOTS, mod, productContent, fixtures, loadJsonl, REPO, R } from './lib.mjs';
import fs from 'node:fs';
class El {
    constructor(tag) { Object.assign(this, { tagName: String(tag).toUpperCase(), children: [], parent: null, dataset: {}, attrs: {}, text: '', hidden: false, open: false, disabled: false, className: '', id: '', style: {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false } }); }
    set textContent(t) { this.children = []; this.text = String(t); }
    get textContent() { return this.text + this.children.map((c) => (typeof c === 'string' ? c : c.textContent)).join(''); }
    set innerHTML(t) { this.children = []; this.text = String(t); }
    get innerHTML() { return this.textContent; }
    append(...xs) { for (const x of xs) { if (typeof x !== 'string') { x.remove(); x.parent = this; } this.children.push(x); } }
    prepend(...xs) { for (const x of xs) { if (typeof x !== 'string') { x.remove(); x.parent = this; } this.children.unshift(x); } }
    replaceChildren(...xs) { for (const c of this.children) if (typeof c !== 'string') c.parent = null; this.children = []; this.text = ''; this.append(...xs); }
    setAttribute(k, v) { this.attrs[k] = String(v); } getAttribute(k) { return this.attrs[k] ?? null; } removeAttribute(k) { delete this.attrs[k]; }
    addEventListener() {} dispatchEvent() {}
    after(n) { n.remove(); const p = this.parent; p.children.splice(p.children.indexOf(this) + 1, 0, n); n.parent = p; }
    remove() { if (this.parent) { this.parent.children.splice(this.parent.children.indexOf(this), 1); this.parent = null; } }
    get nextElementSibling() { return this.parent?.children.slice(this.parent.children.indexOf(this) + 1).find((c) => typeof c !== 'string') || null; }
    focus() {} contains() { return false; }
    closest() { return null; }
    *all() { for (const c of this.children) if (typeof c !== 'string') { yield c; yield* c.all(); } }
    querySelector() { return null; }
    querySelectorAll(sel) { if (sel === 'button,input,select') return [...this.all()].filter((n) => ['BUTTON', 'INPUT', 'SELECT'].includes(n.tagName)); if (sel === 'input:checked') return []; return []; }
}
globalThis.document = { createElement: (tag) => new El(tag), activeElement: null };
const root = ROOTS.p275;
const host = await mod(root, 'src/host.js'), ui = await mod(root, 'src/ui_party.js');
const content = await productContent(root);
let states = 0, drawn = 0, threw = 0, odd = 0, withParty = 0, buttons = 0; const samples = [];
const sweep = (name, chat) => {
    for (let end = 1; end <= chat.length; end++) {
        const s = host.foldChat(chat, end).state;
        if (!s.meta?.started || !s.entities.pc?.sheet) continue;   // the composer is hidden without a campaign
        states++;
        try {
            const box = new El('div');
            const api = ui.installPartyPanel(box, { state: () => s, content: () => content, revision: () => 'r', blocked: () => '', send: () => {}, tell: () => {} });
            api.open?.(); api.draw?.(s); api.update?.();
            drawn++;
            if (s.party) withParty++;
            buttons += [...box.all()].filter((n) => n.tagName === 'BUTTON').length;
            const text = box.textContent + [...box.all()].map((n) => `${n.attrs['aria-label'] || ''} ${n.dataset.ref || ''}`).join(' ');
            if (/\bundefined\b|\bnull\b|\bNaN\b|\[object Object\]/.test(text)) { odd++; if (samples.length < 5) samples.push({ where: `${name}@${end}`, text: text.replace(/\s+/g, ' ').slice(0, 300) }); }
        } catch (e) { threw++; if (samples.length < 5) samples.push({ where: `${name}@${end}`, error: String(e.stack || e).split('\n').slice(0, 3).join(' | ').slice(0, 300) }); }
    }
};
for (const [k, v] of Object.entries(fixtures())) sweep(`fixture:${k}`, v.chat);
for (const f of fs.readFileSync(`${R}/agents/backcompat/out/q6_sample.txt`, 'utf8').split('\n').filter(Boolean).slice(0, 14)) sweep(f, loadJsonl(`${REPO}/${f}`));
console.log(JSON.stringify({ states, drawn, states_with_a_party: withParty, buttons_built: buttons, threw, odd_texts: odd }));
for (const x of samples) console.log(JSON.stringify(x));
