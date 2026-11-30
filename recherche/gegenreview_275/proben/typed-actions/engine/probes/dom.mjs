// A small stand-in for the DOM calls src/ui/view/hub.js makes (no browser in this review): elements with attributes,
// innerHTML parsing of the hub's own well-formed markup, a selector matcher for the selectors the hub uses, bubbling
// events. Probe tooling only (private copy); an unknown selector part throws, so nothing is matched by accident.
const VOID = new Set(['input', 'br', 'img', 'hr', 'meta', 'link']);
const decode = (t) => t.replace(/&amp;/g, '\u0000').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\u0000/g, '&');
const camel = (k) => k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const kebab = (k) => k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const BOOL = ['hidden', 'disabled', 'open', 'checked', 'selected', 'readOnly'];

export class TextNode {
    constructor(text) { this.nodeType = 3; this.textContent = text; this.parentNode = null; }
}
export class El {
    constructor(tag, doc) {
        this.nodeType = 1; this.tagName = tag.toUpperCase(); this.doc = doc; this.attrs = new Map(); this.childNodes = []; this.parentNode = null; this.listeners = [];
        this._value = undefined;
        this.dataset = new Proxy({}, {
            get: (_, k) => (typeof k === 'string' ? this.attrs.get(`data-${kebab(k)}`) : undefined),
            set: (_, k, v) => { this.attrs.set(`data-${kebab(k)}`, String(v)); return true; },
            has: (_, k) => this.attrs.has(`data-${kebab(k)}`),
            ownKeys: () => [...this.attrs.keys()].filter((k) => k.startsWith('data-')).map((k) => camel(k.slice(5))),
            getOwnPropertyDescriptor: (_, k) => (this.attrs.has(`data-${kebab(k)}`) ? { enumerable: true, configurable: true, value: this.attrs.get(`data-${kebab(k)}`) } : undefined),
        });
        this.classList = {
            add: (...c) => { this.className = [...new Set([...this._classes(), ...c])].join(' '); },
            remove: (...c) => { this.className = this._classes().filter((x) => !c.includes(x)).join(' '); },
            contains: (c) => this._classes().includes(c),
            toggle: (c, force) => { const on = force === undefined ? !this._classes().includes(c) : !!force; if (on) this.classList.add(c); else this.classList.remove(c); return on; },
        };
    }
    _classes() { return (this.attrs.get('class') || '').split(/\s+/).filter(Boolean); }
    setAttribute(k, v) { this.attrs.set(k, String(v)); }
    getAttribute(k) { return this.attrs.has(k) ? this.attrs.get(k) : null; }
    hasAttribute(k) { return this.attrs.has(k); }
    removeAttribute(k) { this.attrs.delete(k); }
    get attributes() { return [...this.attrs].map(([name, value]) => ({ name, value })); }
    get id() { return this.attrs.get('id') || ''; } set id(v) { this.attrs.set('id', String(v)); }
    get className() { return this.attrs.get('class') || ''; } set className(v) { this.attrs.set('class', String(v)); }
    get type() { return this.attrs.get('type') || ''; } set type(v) { this.attrs.set('type', String(v)); }
    get title() { return this.attrs.get('title') || ''; } set title(v) { this.attrs.set('title', String(v)); }
    get max() { return this.attrs.get('max') || ''; }
    get tabIndex() { return Number(this.attrs.get('tabindex') ?? -1); } set tabIndex(v) { this.attrs.set('tabindex', String(v)); }
    get value() {
        if (this._value !== undefined) return this._value;
        if (this.tagName === 'SELECT') { const o = this.querySelectorAll('option'); return (o.find((x) => x.attrs.has('selected')) || o[0])?.getAttribute('value') ?? ''; }
        return this.attrs.get('value') ?? '';
    }
    set value(v) { this._value = String(v); }
    get children() { return this.childNodes.filter((n) => n.nodeType === 1); }
    get firstChild() { return this.childNodes[0] || null; }
    get parentElement() { return this.parentNode; }
    _adopt(n) { if (n.parentNode) n.parentNode.childNodes.splice(n.parentNode.childNodes.indexOf(n), 1); n.parentNode = this; return n; }
    append(...ns) { for (const n of ns) this.childNodes.push(this._adopt(typeof n === 'string' ? new TextNode(n) : n)); }
    prepend(...ns) { const add = ns.map((n) => this._adopt(typeof n === 'string' ? new TextNode(n) : n)); this.childNodes.unshift(...add); }
    remove() { if (this.parentNode) { this.parentNode.childNodes.splice(this.parentNode.childNodes.indexOf(this), 1); this.parentNode = null; } }
    contains(n) { for (let x = n; x; x = x.parentNode) if (x === this) return true; return false; }
    get textContent() { return this.childNodes.map((n) => n.textContent).join(''); }
    set textContent(t) { for (const c of this.childNodes) c.parentNode = null; this.childNodes = []; if (t !== '') this.append(new TextNode(String(t))); }
    set innerHTML(html) {
        for (const c of this.childNodes) c.parentNode = null;
        this.childNodes = [];
        const stack = [this];
        const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:\s+[^\s"<>=/]+(?:="[^"]*")?)*)\s*(\/?)>|([^<]+)/g;
        let m, last = 0;
        while ((m = re.exec(html))) {
            if (m.index !== last) throw new Error(`unparsed markup at ${last}: ${html.slice(last, last + 60)}`);
            last = re.lastIndex;
            if (m[5] !== undefined) { stack.at(-1).append(new TextNode(decode(m[5]))); continue; }
            if (m[2] === undefined) continue;
            const tag = m[2].toLowerCase();
            if (m[1]) { while (stack.length > 1 && stack.at(-1).tagName !== tag.toUpperCase()) stack.pop(); if (stack.length > 1) stack.pop(); continue; }
            const el = new El(tag, this.doc);
            for (const a of m[3].matchAll(/([^\s"<>=/]+)(?:="([^"]*)")?/g)) el.attrs.set(a[1], decode(a[2] ?? ''));
            stack.at(-1).append(el);
            if (!VOID.has(tag) && !m[4]) stack.push(el);
        }
        if (last !== html.length) throw new Error(`unparsed tail: ${html.slice(last, last + 60)}`);
    }
    get innerHTML() { return this.childNodes.map((n) => (n.nodeType === 3 ? n.textContent : n.outerHTML)).join(''); }
    get outerHTML() { return `<${this.tagName.toLowerCase()}${[...this.attrs].map(([k, v]) => ` ${k}="${v}"`).join('')}>${this.innerHTML}</${this.tagName.toLowerCase()}>`; }
    *descendants() { for (const c of this.children) { yield c; yield* c.descendants(); } }
    matches(sel) { return parseSelector(sel).some((parts) => parts.every((p) => p(this))); }
    closest(sel) { for (let n = this; n && n.nodeType === 1; n = n.parentNode) if (n.matches(sel)) return n; return null; }
    querySelectorAll(sel) { const list = parseSelector(sel); return [...this.descendants()].filter((n) => list.some((parts) => parts.every((p) => p(n)))); }
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    addEventListener(type, fn, capture = false) { this.listeners.push({ type, fn, capture: !!capture }); }
    focus() { this.doc.activeElement = this; }
    scrollIntoView() {}
}
for (const p of BOOL) {
    const attr = p.toLowerCase();
    Object.defineProperty(El.prototype, p, {
        get() { return this.attrs.has(attr); },
        set(v) {
            const was = this.attrs.has(attr);
            if (v) this.attrs.set(attr, ''); else this.attrs.delete(attr);
            // a details element reports its toggle (the hub listens to it)
            if (p === 'open' && this.tagName === 'DETAILS' && was !== !!v) fire(this, 'toggle', {}, { bubbles: false });
        },
    });
}
const unescape = (v) => v.replace(/\\(.)/g, '$1');
function parseSelector(sel) {
    return splitTop(sel).map((one) => {
        let rest = one.trim();
        const parts = [];
        const take = (re, make) => { const m = re.exec(rest); if (!m) return false; rest = rest.slice(m[0].length); parts.push(make(m)); return true; };
        while (rest) {
            if (take(/^\[([\w-]+)="((?:\\.|[^"\\])*)"\]/, (m) => (n) => n.attrs.get(m[1]) === unescape(m[2]))) continue;
            if (take(/^\[([\w-]+)\]/, (m) => (n) => n.attrs.has(m[1]))) continue;
            if (take(/^\.([\w-]+)/, (m) => (n) => n._classes().includes(m[1]))) continue;
            if (take(/^#([\w-]+)/, (m) => (n) => n.id === m[1])) continue;
            if (take(/^:not\(\[hidden\]\)/, () => (n) => !n.attrs.has('hidden'))) continue;
            if (take(/^:not\(:disabled\)/, () => (n) => !n.attrs.has('disabled'))) continue;
            if (take(/^:disabled/, () => (n) => n.attrs.has('disabled'))) continue;
            if (take(/^[a-zA-Z][\w-]*/, (m) => (n) => n.tagName === m[0].toUpperCase())) continue;
            throw new Error(`selector not supported by the probe DOM: ${one}`);
        }
        return parts;
    });
}
function splitTop(sel) { const out = []; let depth = 0, quote = false, cur = ''; for (let i = 0; i < sel.length; i++) { const c = sel[i]; if (c === '\\') { cur += c + sel[++i]; continue; } if (c === '"') quote = !quote; if (!quote && (c === '[' || c === '(')) depth++; if (!quote && (c === ']' || c === ')')) depth--; if (c === ',' && !depth && !quote) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out; }

/** Dispatch an event as the browser does: capture down, then bubble up; a disabled control gets no click. */
export function fire(target, type, init = {}, { bubbles = true } = {}) {
    if (type === 'click' && target.closest?.('button:disabled, input:disabled, select:disabled')) return null;
    const e = { type, target, defaultPrevented: false, stopped: false, ...init, preventDefault() { this.defaultPrevented = true; }, stopPropagation() { this.stopped = true; }, stopImmediatePropagation() { this.stopped = true; } };
    const path = []; for (let n = target; n; n = n.parentNode) path.push(n);
    for (const n of [...path].reverse()) { for (const l of n.listeners) if (l.type === type && l.capture && !e.stopped) l.fn(e); }
    for (const n of bubbles ? path : [target]) { for (const l of n.listeners) if (l.type === type && !l.capture && !e.stopped) l.fn(e); }
    return e;
}
export function installDom() {
    const doc = { activeElement: null, createElement: (tag) => new El(tag, doc), getElementById: () => null };
    globalThis.document = doc;
    globalThis.CSS = { escape: (s) => String(s).replace(/[^a-zA-Z0-9_-]/g, (c) => `\\${c}`) };
    return doc;
}
export const click = (el) => { if (!el) throw new Error('no element to click'); return fire(el, 'click'); };
