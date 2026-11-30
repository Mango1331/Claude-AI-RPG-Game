// A minimal DOM stand-in for the trade panel (src/ui_trade.js) and the party panel: only the calls they make.
export class El {
    constructor(tag) { Object.assign(this, { tagName: String(tag).toUpperCase(), children: [], parent: null, dataset: {}, attrs: {}, _text: '', hidden: false, open: false, disabled: false, className: '', id: '', checked: false, _value: '', listeners: {} }); if (this.tagName === 'SELECT') this._selected = -1; }
    set textContent(t) { for (const c of this.children) if (typeof c !== 'string') c.parent = null; this.children = []; this._text = String(t); }
    get textContent() { return this._text + this.children.map((c) => (typeof c === 'string' ? c : c.textContent)).join(''); }
    append(...xs) { for (const x of xs) { if (typeof x !== 'string') { x.remove(); x.parent = this; } this.children.push(x); } if (this.tagName === 'SELECT' && this._selected < 0 && this.options.length) this._selected = 0; }
    add(o) { this.append(o); }
    replaceChildren(...xs) { for (const c of this.children) if (typeof c !== 'string') c.parent = null; this.children = []; this._text = ''; if (this.tagName === 'SELECT') this._selected = -1; this.append(...xs); }
    remove() { if (this.parent) { this.parent.children.splice(this.parent.children.indexOf(this), 1); this.parent = null; } }
    after(n) { n.remove(); const p = this.parent; p.children.splice(p.children.indexOf(this) + 1, 0, n); n.parent = p; }
    get nextElementSibling() { return this.parent?.children.slice(this.parent.children.indexOf(this) + 1).find((c) => typeof c !== 'string') || null; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return this.attrs[k] ?? null; }
    addEventListener(t, f) { (this.listeners[t] ||= []).push(f); }
    click() { if (this.disabled) return false; for (const f of this.listeners.click || []) f({ target: this, preventDefault() {} }); if (typeof this.onclick === 'function') this.onclick({ target: this }); return true; }
    focus() { El.focused = this; }
    get options() { return this.children.filter((c) => typeof c !== 'string' && c.tagName === 'OPTION'); }
    get value() { if (this.tagName === 'SELECT') return this.options[this._selected]?._value ?? ''; return this._value; }
    set value(v) { if (this.tagName === 'SELECT') { this._selected = this.options.findIndex((o) => o._value === String(v)); return; } this._value = String(v); }
    get selectedLabel() { return this.options[this._selected]?.textContent ?? null; }
    get valueAsNumber() { return this._value.trim() === '' ? NaN : Number(this._value); }
    *all() { for (const c of this.children) if (typeof c !== 'string') { yield c; yield* c.all(); } }
    closest(sel) { if (sel === '[data-party-tactics]') { for (let n = this; n; n = n.parent) if ('partyTactics' in n.dataset) return n; return null; } throw new Error('closest ' + sel); }
    querySelectorAll(sel) {
        if (sel === 'input[data-row]') return [...this.all()].filter((n) => n.tagName === 'INPUT' && 'row' in n.dataset);
        if (sel === 'button,input,select') return [...this.all()].filter((n) => ['BUTTON', 'INPUT', 'SELECT'].includes(n.tagName));
        if (sel === 'input:checked') return [...this.all()].filter((n) => n.tagName === 'INPUT' && n.checked);
        throw new Error('selector ' + sel);
    }
}
export function installDom() {
    globalThis.document = { createElement: (tag) => new El(tag) };
    globalThis.Option = function Option(text, value) { const o = new El('option'); o.textContent = text; o._value = String(value); return o; };
}
