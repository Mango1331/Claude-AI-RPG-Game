// Reviewer's stand-in DOM for Node (no browser, no library): enough of the DOM for the Avereth composer, hub, party,
// trade, draft buttons, turn cards and background layer to run unchanged. Not a general DOM. Behaviours that matter to
// the probes follow the browser: capture/bubble dispatch with stopPropagation, on<event> handlers, <details> toggle
// events (queued, coalesced), disabled buttons ignore click(), select/option values, MutationObserver (attributes,
// childList), innerHTML parse/serialise, CSS selectors (compound, descendant/child, :not, :is, attribute operators).

const VOID = new Set(['input', 'br', 'img', 'hr', 'meta', 'link', 'wbr', 'source', 'col']);
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => String(s).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return Object.hasOwn(ENT, e) ? ENT[e] : m;
});
const camel = (s) => s.replace(/-([a-z])/g, (_m, c) => c.toUpperCase());
const dash = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

// ------------------------------------------------------------------------------------------------ selectors
function unescapeCss(s) {
    return s.replace(/\\([0-9a-fA-F]{1,6})\s?|\\(.)/g, (_m, hex, ch) => (hex ? String.fromCodePoint(parseInt(hex, 16)) : ch));
}
function splitTop(s, sep) {
    const out = []; let depth = 0, quote = null, cur = '';
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (quote) { cur += c; if (c === '\\') { cur += s[++i] ?? ''; } else if (c === quote) quote = null; continue; }
        if (c === '"' || c === "'") { quote = c; cur += c; continue; }
        if (c === '\\') { cur += c + (s[++i] ?? ''); continue; }
        if (c === '(' || c === '[') depth++;
        if (c === ')' || c === ']') depth--;
        if (c === sep && depth === 0) { out.push(cur); cur = ''; continue; }
        cur += c;
    }
    out.push(cur);
    return out.map((x) => x.trim()).filter((x) => x.length);
}
const selCache = new Map();
function parseSelectorList(sel) {
    if (selCache.has(sel)) return selCache.get(sel);
    const list = splitTop(sel, ',').map(parseComplex);
    selCache.set(sel, list);
    return list;
}
function parseComplex(s) {
    // -> [{comb: null|' '|'>'|'+'|'~', compound: [...tests]}]
    const parts = []; let i = 0, comb = null;
    const n = s.length;
    while (i < n) {
        // whitespace / combinators
        let sawSpace = false;
        while (i < n && /\s/.test(s[i])) { i++; sawSpace = true; }
        if (i < n && '>+~'.includes(s[i])) { comb = s[i]; i++; while (i < n && /\s/.test(s[i])) i++; } else if (sawSpace && parts.length) comb = ' ';
        if (i >= n) break;
        const tests = [];
        while (i < n && !/\s/.test(s[i]) && !'>+~'.includes(s[i])) {
            const c = s[i];
            if (c === '*') { i++; continue; }
            if (c === '#' || c === '.') {
                let j = i + 1, name = '';
                while (j < n && (/[\w-]/.test(s[j]) || s[j] === '\\' || s.charCodeAt(j) > 127)) { if (s[j] === '\\') { name += s[j] + (s[j + 1] ?? ''); j += 2; } else name += s[j++]; }
                name = unescapeCss(name);
                tests.push(c === '#' ? (el) => el.id === name : (el) => el.classList.contains(name));
                i = j; continue;
            }
            if (c === '[') {
                let j = i + 1, depth = 1, quote = null, body = '';
                for (; j < n; j++) {
                    const d = s[j];
                    if (quote) { if (d === '\\') { body += d + (s[++j] ?? ''); continue; } if (d === quote) quote = null; body += d; continue; }
                    if (d === '"' || d === "'") { quote = d; body += d; continue; }
                    if (d === ']') { depth--; if (!depth) break; }
                    body += d;
                }
                i = j + 1;
                const m = /^\s*([\w:-]+)\s*(?:([*^$~|]?=)\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|([^\s\]]+)))?\s*$/s.exec(body);
                if (!m) throw new Error(`selector attribute: [${body}]`);
                const name = m[1], op = m[2], val = m[2] ? unescapeCss(m[3] ?? m[4] ?? m[5] ?? '') : null;
                tests.push((el) => {
                    const v = el.getAttribute(name);
                    if (v === null) return false;
                    if (!op) return true;
                    if (op === '=') return v === val;
                    if (op === '*=') return val !== '' && v.includes(val);
                    if (op === '^=') return val !== '' && v.startsWith(val);
                    if (op === '$=') return val !== '' && v.endsWith(val);
                    if (op === '~=') return v.split(/\s+/).includes(val);
                    if (op === '|=') return v === val || v.startsWith(`${val}-`);
                    return false;
                });
                continue;
            }
            if (c === ':') {
                const m = /^:([\w-]+)/.exec(s.slice(i));
                if (!m) throw new Error(`selector pseudo: ${s.slice(i)}`);
                i += m[0].length;
                let arg = null;
                if (s[i] === '(') {
                    let depth = 1, j = i + 1;
                    for (; j < n; j++) { if (s[j] === '(') depth++; else if (s[j] === ')') { depth--; if (!depth) break; } }
                    arg = s.slice(i + 1, j); i = j + 1;
                }
                const name = m[1];
                if (name === 'not') { const inner = parseSelectorList(arg); tests.push((el) => !inner.some((cx) => matchComplex(el, cx))); }
                else if (name === 'is' || name === 'where') { const inner = parseSelectorList(arg); tests.push((el) => inner.some((cx) => matchComplex(el, cx))); }
                else if (name === 'disabled') tests.push((el) => el.disabled === true);
                else if (name === 'enabled') tests.push((el) => ['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(el.tagName) && !el.disabled);
                else if (name === 'checked') tests.push((el) => el.checked === true || (el.tagName === 'OPTION' && el.selected));
                else if (name === 'empty') tests.push((el) => el.childNodes.length === 0);
                else throw new Error(`selector pseudo not supported: :${name}`);
                continue;
            }
            const m = /^[a-zA-Z][\w-]*/.exec(s.slice(i));
            if (!m) throw new Error(`selector: cannot parse "${s}" at ${i}`);
            const tag = m[0].toUpperCase();
            tests.push((el) => el.tagName === tag);
            i += m[0].length;
        }
        parts.push({ comb: parts.length ? comb || ' ' : null, tests });
        comb = null;
    }
    return parts;
}
function matchComplex(el, parts, idx = parts.length - 1) {
    const part = parts[idx];
    if (!part.tests.every((t) => t(el))) return false;
    if (idx === 0) return true;
    const comb = part.comb;
    if (comb === '>') return !!el.parentElement && matchComplex(el.parentElement, parts, idx - 1);
    if (comb === ' ') { for (let p = el.parentElement; p; p = p.parentElement) if (matchComplex(p, parts, idx - 1)) return true; return false; }
    if (comb === '+') { const p = el.previousElementSibling; return !!p && matchComplex(p, parts, idx - 1); }
    if (comb === '~') { for (let p = el.previousElementSibling; p; p = p.previousElementSibling) if (matchComplex(p, parts, idx - 1)) return true; return false; }
    return false;
}
const matchesSel = (el, sel) => parseSelectorList(sel).some((cx) => matchComplex(el, cx));

// ------------------------------------------------------------------------------------------------ events
export class Event {
    constructor(type, init = {}) {
        this.type = type; this.bubbles = !!init.bubbles; this.cancelable = init.cancelable !== false;
        this.defaultPrevented = false; this._stop = false; this._stopNow = false; this.target = null; this.currentTarget = null;
        this.eventPhase = 0;
        for (const k of ['key', 'shiftKey', 'isComposing', 'ctrlKey', 'altKey', 'metaKey']) if (k in init) this[k] = init[k];
    }
    preventDefault() { if (this.cancelable) this.defaultPrevented = true; }
    stopPropagation() { this._stop = true; }
    stopImmediatePropagation() { this._stop = true; this._stopNow = true; }
}

// ------------------------------------------------------------------------------------------------ nodes
let DOC = null;
const observers = new Set();
function notify(target, record) {
    for (const ob of observers) {
        for (const w of ob._watch) {
            if (w.target !== target) continue;
            if (record.type === 'attributes' && (!w.opts.attributes || (w.opts.attributeFilter && !w.opts.attributeFilter.includes(record.attributeName)))) continue;
            if (record.type === 'childList' && !w.opts.childList) continue;
            ob._queue.push({ ...record, target });
            if (!ob._scheduled) { ob._scheduled = true; queueMicrotask(() => { ob._scheduled = false; const q = ob._queue.splice(0); if (q.length) ob._cb(q, ob); }); }
        }
    }
}
export class MutationObserver {
    constructor(cb) { this._cb = cb; this._watch = []; this._queue = []; this._scheduled = false; observers.add(this); }
    observe(target, opts = {}) { this._watch.push({ target, opts }); }
    disconnect() { this._watch = []; }
}

class NodeBase {
    constructor() { this.parentNode = null; }
    get parentElement() { return this.parentNode && this.parentNode.nodeType === 1 ? this.parentNode : null; }
    get ownerDocument() { return DOC; }
    remove() { if (this.parentNode) this.parentNode._removeChild(this); }
    get nextSibling() { const p = this.parentNode; if (!p) return null; return p.childNodes[p.childNodes.indexOf(this) + 1] || null; }
    get previousSibling() { const p = this.parentNode; if (!p) return null; return p.childNodes[p.childNodes.indexOf(this) - 1] || null; }
    get nextElementSibling() { for (let n = this.nextSibling; n; n = n.nextSibling) if (n.nodeType === 1) return n; return null; }
    get previousElementSibling() { for (let n = this.previousSibling; n; n = n.previousSibling) if (n.nodeType === 1) return n; return null; }
    after(...nodes) { const p = this.parentNode; if (!p) return; let ref = this.nextSibling; for (const x of nodes) p._insert(toNode(x), ref); }
    before(...nodes) { const p = this.parentNode; if (!p) return; for (const x of nodes) p._insert(toNode(x), this); }
    isSameNode(o) { return o === this; }
    get isConnected() { for (let n = this; n; n = n.parentNode) if (n === DOC) return true; return false; }
}
export class Text extends NodeBase {
    constructor(data) { super(); this.nodeType = 3; this.data = String(data); }
    get textContent() { return this.data; }
    set textContent(v) { this.data = String(v); }
}
const toNode = (x) => (x instanceof NodeBase ? x : new Text(String(x)));

class ClassList {
    constructor(el) { this.el = el; }
    _list() { return (this.el.getAttribute('class') || '').split(/\s+/).filter(Boolean); }
    contains(c) { return this._list().includes(c); }
    add(...cs) { const l = this._list(); for (const c of cs) if (!l.includes(c)) l.push(c); this.el.setAttribute('class', l.join(' ')); }
    remove(...cs) { this.el.setAttribute('class', this._list().filter((c) => !cs.includes(c)).join(' ')); }
    toggle(c, force) { const has = this.contains(c), want = force === undefined ? !has : !!force; if (want) this.add(c); else this.remove(c); return want; }
}
const BOOL = { hidden: 'hidden', disabled: 'disabled', readOnly: 'readonly', multiple: 'multiple', required: 'required' };
const STR = { id: 'id', title: 'title', type: null, name: 'name', min: 'min', max: 'max', step: 'step', placeholder: 'placeholder', href: 'href', src: 'src' };

export class Element extends NodeBase {
    constructor(tag) {
        super();
        this.nodeType = 1; this.tagName = String(tag).toUpperCase(); this.localName = String(tag).toLowerCase();
        this.childNodes = []; this._attrs = new Map(); this._listeners = []; this._value = undefined; this._checked = undefined; this._selected = undefined;
        this.classList = new ClassList(this);
        const el = this;
        this.dataset = new Proxy({}, {
            get: (_t, k) => (typeof k === 'string' ? (el._attrs.has(`data-${dash(k)}`) ? el._attrs.get(`data-${dash(k)}`) : undefined) : undefined),
            set: (_t, k, v) => { el.setAttribute(`data-${dash(k)}`, String(v)); return true; },
            has: (_t, k) => typeof k === 'string' && el._attrs.has(`data-${dash(k)}`),
            deleteProperty: (_t, k) => { el.removeAttribute(`data-${dash(k)}`); return true; },
            ownKeys: () => [...el._attrs.keys()].filter((k) => k.startsWith('data-')).map((k) => camel(k.slice(5))),
            getOwnPropertyDescriptor: (_t, k) => (el._attrs.has(`data-${dash(k)}`) ? { enumerable: true, configurable: true, value: el._attrs.get(`data-${dash(k)}`) } : undefined),
        });
        const styleStore = {};
        this.style = new Proxy(styleStore, {
            set: (t, k, v) => { t[k] = v; notify(el, { type: 'attributes', attributeName: 'style' }); return true; },
            get: (t, k) => (k === 'setProperty' ? (n, v) => { t[n] = v; notify(el, { type: 'attributes', attributeName: 'style' }); } : k === 'getPropertyValue' ? (n) => t[n] ?? '' : k === 'removeProperty' ? (n) => { delete t[n]; } : t[k] ?? ''),
        });
    }
    // ---- attributes
    getAttribute(n) { return this._attrs.has(n) ? this._attrs.get(n) : null; }
    hasAttribute(n) { return this._attrs.has(n); }
    setAttribute(n, v) {
        const before = this._attrs.get(n);
        this._attrs.set(n, String(v));
        if (n === 'open' && this.tagName === 'DETAILS' && before === undefined) queueToggle(this);
        notify(this, { type: 'attributes', attributeName: n });
    }
    removeAttribute(n) {
        if (!this._attrs.has(n)) return;
        this._attrs.delete(n);
        if (n === 'open' && this.tagName === 'DETAILS') queueToggle(this);
        notify(this, { type: 'attributes', attributeName: n });
    }
    toggleAttribute(n, force) { const want = force === undefined ? !this._attrs.has(n) : !!force; if (want) this.setAttribute(n, ''); else this.removeAttribute(n); return want; }
    get attributes() { return [...this._attrs].map(([name, value]) => ({ name, value })); }
    get className() { return this.getAttribute('class') || ''; }
    set className(v) { this.setAttribute('class', v); }
    get open() { return this._attrs.has('open'); }
    set open(v) { if (v) { if (!this._attrs.has('open')) this.setAttribute('open', ''); } else this.removeAttribute('open'); }
    get tabIndex() { return this._attrs.has('tabindex') ? Number(this._attrs.get('tabindex')) : (['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'SUMMARY', 'A'].includes(this.tagName) ? 0 : -1); }
    set tabIndex(v) { this.setAttribute('tabindex', String(v)); }
    get type() { return this.getAttribute('type') || (this.tagName === 'INPUT' ? 'text' : this.tagName === 'BUTTON' ? 'submit' : this.tagName === 'SELECT' ? 'select-one' : this.tagName === 'TEXTAREA' ? 'textarea' : ''); }
    set type(v) { this.setAttribute('type', v); }
    // ---- form values
    get value() {
        if (this.tagName === 'SELECT') { const o = this._selectedOption(); return o ? o.value : ''; }
        if (this.tagName === 'OPTION') return this._attrs.has('value') ? this._attrs.get('value') : this.textContent;
        if (this.tagName === 'INPUT' || this.tagName === 'TEXTAREA') return this._value !== undefined ? this._value : (this.tagName === 'TEXTAREA' ? this.textContent : this.getAttribute('value') ?? '');
        return this.getAttribute('value') ?? '';
    }
    set value(v) {
        if (this.tagName === 'SELECT') { const opts = this.options; const hit = opts.find((o) => o.value === String(v)); for (const o of opts) o._selected = o === hit; this._noneCount = hit ? null : opts.length; return; }
        if (this.tagName === 'OPTION') { this.setAttribute('value', v); return; }
        if (this.tagName === 'INPUT' || this.tagName === 'TEXTAREA') { this._value = String(v ?? ''); return; }
        this.setAttribute('value', v);
    }
    get valueAsNumber() { const v = this.value; return v === '' || v == null ? NaN : Number(v); }
    get options() { return this.querySelectorAll('option'); }
    get selectedIndex() { const o = this._selectedOption(); return o ? this.options.indexOf(o) : -1; }
    _selectedOption() {
        const opts = this.options;
        const explicit = opts.filter((o) => o._selected === true);
        if (explicit.length) return explicit.at(-1);
        // a value was set that no option has: nothing is selected (as in the browser) until the options change
        if (this._noneCount != null && this._noneCount === opts.length && opts.every((o) => o._selected === false)) return null;
        const marked = opts.filter((o) => o._selected === undefined && o._attrs.has('selected'));
        if (marked.length) return marked.at(-1);
        return opts.find((o) => o._selected !== false) || opts[0] || null;
    }
    add(option) { this.append(option); }
    get selected() { if (this._selected !== undefined) return this._selected; const sel = this.closest('select'); return sel ? sel._selectedOption() === this : this._attrs.has('selected'); }
    set selected(v) { const sel = this.closest('select'); if (sel && v) for (const o of sel.options) o._selected = false; this._selected = !!v; }
    get checked() { return this._checked !== undefined ? this._checked : this._attrs.has('checked'); }
    set checked(v) { this._checked = !!v; }
    // ---- tree
    get children() { return this.childNodes.filter((n) => n.nodeType === 1); }
    get firstChild() { return this.childNodes[0] || null; }
    get lastChild() { return this.childNodes.at(-1) || null; }
    get firstElementChild() { return this.children[0] || null; }
    _insert(node, ref = null) {
        if (node === ref) ref = node.nextSibling;
        if (node.parentNode) node.parentNode._removeChild(node, true);
        const i = ref ? this.childNodes.indexOf(ref) : -1;
        if (i < 0) this.childNodes.push(node); else this.childNodes.splice(i, 0, node);
        node.parentNode = this;
        notify(this, { type: 'childList', addedNodes: [node], removedNodes: [] });
    }
    _removeChild(node) {
        const i = this.childNodes.indexOf(node);
        if (i < 0) return;
        this.childNodes.splice(i, 1); node.parentNode = null;
        if (DOC && DOC.activeElement && (DOC.activeElement === node || (node.nodeType === 1 && node.contains(DOC.activeElement)))) DOC.activeElement = DOC.body;
        notify(this, { type: 'childList', addedNodes: [], removedNodes: [node] });
    }
    append(...xs) { for (const x of xs) this._insert(toNode(x)); }
    appendChild(x) { this._insert(x); return x; }
    prepend(...xs) { const ref = this.childNodes[0] || null; for (const x of xs) this._insert(toNode(x), ref); }
    insertBefore(x, ref) { this._insert(x, ref); return x; }
    removeChild(x) { this._removeChild(x); return x; }
    replaceChildren(...xs) { for (const c of [...this.childNodes]) this._removeChild(c); this.append(...xs); }
    contains(n) { for (let x = n; x; x = x.parentNode) if (x === this) return true; return false; }
    get textContent() { return this.childNodes.map((c) => c.textContent).join(''); }
    set textContent(v) { this.replaceChildren(); if (v !== '' && v != null) this._insert(new Text(String(v))); }
    get innerText() { return this.textContent; }
    set innerText(v) { this.textContent = v; }
    get innerHTML() { return this.childNodes.map(serialize).join(''); }
    set innerHTML(html) { this.replaceChildren(); for (const n of parseHTML(String(html))) this._insert(n); }
    get outerHTML() { return serialize(this); }
    insertAdjacentHTML(where, html) {
        const nodes = parseHTML(String(html));
        if (where === 'beforeend') for (const n of nodes) this._insert(n);
        else if (where === 'afterbegin') { const ref = this.childNodes[0] || null; for (const n of nodes) this._insert(n, ref); }
        else throw new Error(`insertAdjacentHTML ${where}`);
    }
    *_descendants() { for (const c of this.childNodes) if (c.nodeType === 1) { yield c; yield* c._descendants(); } }
    querySelectorAll(sel) { const list = parseSelectorList(sel); return [...this._descendants()].filter((el) => list.some((cx) => matchComplex(el, cx))); }
    querySelector(sel) { const list = parseSelectorList(sel); for (const el of this._descendants()) if (list.some((cx) => matchComplex(el, cx))) return el; return null; }
    matches(sel) { return matchesSel(this, sel); }
    closest(sel) { for (let n = this; n && n.nodeType === 1; n = n.parentNode) if (matchesSel(n, sel)) return n; return null; }
    // ---- events
    addEventListener(type, fn, opts = false) { const capture = typeof opts === 'boolean' ? opts : !!opts?.capture; this._listeners.push({ type, fn, capture, once: typeof opts === 'object' && !!opts?.once }); }
    removeEventListener(type, fn, opts = false) { const capture = typeof opts === 'boolean' ? opts : !!opts?.capture; this._listeners = this._listeners.filter((l) => !(l.type === type && l.fn === fn && l.capture === capture)); }
    dispatchEvent(ev) { return dispatch(this, ev); }
    click() {
        if (this.disabled && ['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(this.tagName)) return;
        const ev = new Event('click', { bubbles: true, cancelable: true });
        if (this.tagName === 'INPUT' && this.type === 'checkbox') {
            this.checked = !this.checked;
            dispatch(this, ev);
            if (ev.defaultPrevented) this.checked = !this.checked; else { dispatch(this, new Event('input', { bubbles: true })); dispatch(this, new Event('change', { bubbles: true })); }
            return;
        }
        dispatch(this, ev);
        if (!ev.defaultPrevented && this.tagName === 'SUMMARY' && this.parentNode?.tagName === 'DETAILS') this.parentNode.open = !this.parentNode.open;
    }
    get _rendered() {
        for (let n = this, child = null; n && n.nodeType === 1; child = n, n = n.parentNode) {
            if (n._attrs.has('hidden')) return false;
            if (n.tagName === 'DETAILS' && child && !n._attrs.has('open') && !(child.tagName === 'SUMMARY' && child.parentNode === n)) return false;
        }
        return true;
    }
    focus() { if (this.disabled || !this.isConnected || !this._rendered) return; if (DOC) DOC.activeElement = this; }
    blur() { if (DOC && DOC.activeElement === this) DOC.activeElement = DOC.body; }
    scrollIntoView() {}
    setSelectionRange() {}
    getBoundingClientRect() { return { x: 0, y: 0, width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }; }
}
for (const [prop, attr] of Object.entries(BOOL)) Object.defineProperty(Element.prototype, prop, {
    get() { return this._attrs.has(attr); }, set(v) { if (v) { if (!this._attrs.has(attr)) this.setAttribute(attr, ''); } else this.removeAttribute(attr); }, configurable: true });
for (const [prop, attr] of Object.entries(STR)) if (attr) Object.defineProperty(Element.prototype, prop, {
    get() { return this.getAttribute(attr) ?? ''; }, set(v) { this.setAttribute(attr, v); }, configurable: true });

const toggles = new Set();
let toggleTimer = null;
function queueToggle(el) {
    toggles.add(el);
    if (!toggleTimer) toggleTimer = setTimeout(() => { toggleTimer = null; const list = [...toggles]; toggles.clear(); for (const d of list) dispatch(d, new Event('toggle', { bubbles: false, cancelable: false })); }, 0);
}

function dispatch(target, ev) {
    ev.target = target;
    const path = [];
    for (let n = target; n; n = n.parentNode) path.push(n);
    const call = (node, phase) => {
        ev.currentTarget = node; ev.eventPhase = phase;
        const listeners = (node._listeners || []).filter((l) => l.type === ev.type && (phase === 2 || l.capture === (phase === 1)));
        // at target: capturing listeners first, then the handler property and the bubbling ones (browser order since 2019)
        const ordered = phase === 2 ? [...listeners.filter((l) => l.capture), '__prop__', ...listeners.filter((l) => !l.capture)] : phase === 3 ? ['__prop__', ...listeners] : listeners;
        for (const l of ordered) {
            if (ev._stopNow) return;
            if (l === '__prop__') { const h = node[`on${ev.type}`]; if (typeof h === 'function') { try { const r = h.call(node, ev); if (r === false) ev.preventDefault(); } catch (err) { (DOC?._errors || []).push(err); if (DOC?._throwListenerErrors) throw err; } } continue; }
            if (l.once) node._listeners = node._listeners.filter((x) => x !== l);
            try { l.fn.call(node, ev); } catch (err) { (DOC?._errors || []).push(err); if (DOC?._throwListenerErrors) throw err; }
        }
    };
    for (let i = path.length - 1; i >= 1; i--) { call(path[i], 1); if (ev._stop) return !ev.defaultPrevented; }
    call(path[0], 2);
    if (ev._stop || !ev.bubbles) return !ev.defaultPrevented;
    for (let i = 1; i < path.length; i++) { call(path[i], 3); if (ev._stop) break; }
    return !ev.defaultPrevented;
}

// ------------------------------------------------------------------------------------------------ HTML
function serialize(n) {
    if (n.nodeType === 3) return escText(n.data);
    const attrs = [...n._attrs].map(([k, v]) => ` ${k}="${escAttr(v)}"`).join('');
    if (VOID.has(n.localName)) return `<${n.localName}${attrs}>`;
    return `<${n.localName}${attrs}>${n.childNodes.map(serialize).join('')}</${n.localName}>`;
}
export function parseHTML(html) {
    const root = { childNodes: [], tag: null }, stack = [root];
    const top = () => stack.at(-1);
    const push = (node) => { const t = top(); if (t.el) { t.el.childNodes.push(node); node.parentNode = t.el; } else root.childNodes.push(node); };
    let i = 0;
    const n = html.length;
    while (i < n) {
        const lt = html.indexOf('<', i);
        if (lt < 0) { push(new Text(decode(html.slice(i)))); break; }
        if (lt > i) push(new Text(decode(html.slice(i, lt))));
        if (html.startsWith('<!--', lt)) { const e = html.indexOf('-->', lt); i = e < 0 ? n : e + 3; continue; }
        const close = /^<\/([a-zA-Z][\w:-]*)\s*>/.exec(html.slice(lt, lt + 80));
        if (close) {
            const tag = close[1].toLowerCase();
            const at = stack.findLastIndex((f) => f.tag === tag);
            if (at > 0) stack.length = at;
            i = lt + close[0].length; continue;
        }
        const open = /^<([a-zA-Z][\w:-]*)/.exec(html.slice(lt, lt + 80));
        if (!open) { push(new Text('<')); i = lt + 1; continue; }
        const tag = open[1].toLowerCase();
        let j = lt + open[0].length;
        const el = new Element(tag);
        let selfClose = false;
        for (;;) {
            while (j < n && /\s/.test(html[j])) j++;
            if (j >= n) break;
            if (html[j] === '>') { j++; break; }
            if (html[j] === '/' && html[j + 1] === '>') { selfClose = true; j += 2; break; }
            const am = /^([^\s=>\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/.exec(html.slice(j));
            if (!am) { j++; continue; }
            el._attrs.set(am[1].toLowerCase() === am[1] ? am[1] : am[1], decode(am[2] ?? am[3] ?? am[4] ?? ''));
            j += am[0].length;
        }
        // implied end tags of the few lists the product writes
        if (tag === 'option' && top().tag === 'option') stack.pop();
        if (tag === 'li' && top().tag === 'li') stack.pop();
        if ((tag === 'dt' || tag === 'dd') && (top().tag === 'dt' || top().tag === 'dd')) stack.pop();
        push(el);
        if (el.tagName === 'DETAILS' && el._attrs.has('open')) queueToggle(el);
        if (!VOID.has(tag) && !selfClose) stack.push({ tag, el });
        i = j;
    }
    return root.childNodes;
}

// ------------------------------------------------------------------------------------------------ document
class Document extends Element {
    constructor() { super('#document'); this.nodeType = 9; this._errors = []; this._throwListenerErrors = false; this.activeElement = null; this.defaultView = { Event }; }
    createElement(tag) { return new Element(tag); }
    createTextNode(t) { return new Text(t); }
    getElementById(id) { for (const el of this._descendants()) if (el.id === id) return el; return null; }
    get documentElement() { return this.children[0]; }
}

/** Install the stand-in page into globalThis; returns the document. */
export function installDom() {
    DOC = new Document();
    const htmlEl = new Element('html'), body = new Element('body');
    DOC._insert(htmlEl); htmlEl._insert(body);
    DOC.body = body; DOC.activeElement = body;
    body.innerHTML = '<div id="bg1"></div><div id="sheld"><div id="chat"></div><div id="form_sheld"><form id="send_form"><textarea id="send_textarea"></textarea>'
        + '<div id="rightSendForm"><div id="mes_stop" class="mes_stop"></div><div id="send_but"></div></div></form></div></div><div id="extensions_settings2"></div>';
    globalThis.document = DOC;
    globalThis.Event = Event;
    globalThis.MutationObserver = MutationObserver;
    globalThis.CSS = { escape: (v) => String(v).replace(/[^a-zA-Z0-9_\u0080-￿-]/g, (c) => `\\${c}`).replace(/^(\d)/, (_m, d) => `\\3${d} `) };
    globalThis.Option = function Option(text, value) { const o = new Element('option'); if (text != null && text !== '') o.textContent = String(text); if (value !== undefined) o.setAttribute('value', String(value)); return o; };
    globalThis.Image = class { set src(v) { this._src = v; setTimeout(() => (globalThis.__brokenImages?.has(v) ? this.onerror?.() : this.onload?.()), 0); } get src() { return this._src; } };
    globalThis.innerHeight = 900;
    return DOC;
}
export const flush = async (ms = 0) => { await new Promise((r) => setTimeout(r, ms)); await new Promise((r) => setTimeout(r, 0)); };
