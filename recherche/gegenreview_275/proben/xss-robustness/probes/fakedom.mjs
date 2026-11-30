// A small stand-in for the DOM calls the Avereth composer, hub and turn cards make (review probe; no browser in Node).
// It keeps a real tree for elements made with createElement/append AND parses every innerHTML write into nodes with an
// HTML tokenizer written close to the WHATWG rules for start tags, attributes (double-quoted, single-quoted, unquoted),
// end tags, comments and character references. So a broken-out attribute or an injected element in a string the product
// writes shows up as a real element/attribute here, as it would in a browser.
// Every innerHTML write is recorded in `writes` ({label, html, nodes}).

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
// (an SVG <title> inside inline SVG is an ordinary element for the HTML parser; the product writes no HTML <title>)
const RAWTEXT = new Set(['script', 'style', 'textarea']);
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" };
export const decodeEntities = (s) => String(s).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, n) => {
    if (n[0] === '#') { const c = n[1].toLowerCase() === 'x' ? parseInt(n.slice(2), 16) : parseInt(n.slice(1), 10); return Number.isFinite(c) ? String.fromCodePoint(c) : m; }
    return ENT[n.toLowerCase()] ?? m;
});

/** Tokenize HTML: [{type:'start'|'end'|'text'|'comment', name, attrs:[[name, value]], selfClosing, raw}] */
export function tokenize(html) {
    const out = [];
    let i = 0;
    const n = html.length;
    const isAlpha = (c) => /[a-zA-Z]/.test(c || '');
    const ws = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\f' || c === '\r';
    let text = '';
    const flush = () => { if (text) { out.push({ type: 'text', value: decodeEntities(text), raw: text }); text = ''; } };
    while (i < n) {
        const c = html[i];
        if (c !== '<') { text += c; i++; continue; }
        // comment
        if (html.startsWith('<!--', i)) { flush(); const e = html.indexOf('-->', i + 4); const end = e < 0 ? n : e + 3; out.push({ type: 'comment', raw: html.slice(i, end) }); i = end; continue; }
        if (html[i + 1] === '!' || html[i + 1] === '?') { flush(); const e = html.indexOf('>', i); const end = e < 0 ? n : e + 1; out.push({ type: 'comment', raw: html.slice(i, end) }); i = end; continue; }
        const closing = html[i + 1] === '/';
        const s = i + (closing ? 2 : 1);
        if (!isAlpha(html[s])) { text += c; i++; continue; } // "<" followed by a non-letter is text
        flush();
        let j = s;
        while (j < n && !ws(html[j]) && html[j] !== '/' && html[j] !== '>') j++;
        const name = html.slice(s, j).toLowerCase();
        const attrs = [];
        let selfClosing = false;
        // attributes
        for (;;) {
            while (j < n && (ws(html[j]) || html[j] === '/')) { if (html[j] === '/' && html[j + 1] === '>') selfClosing = true; j++; }
            if (j >= n || html[j] === '>') break;
            let a = j;
            // attribute name: up to whitespace, "/", ">" or "=" (a leading "=" is part of the name per spec)
            if (html[j] === '=') j++;
            while (j < n && !ws(html[j]) && html[j] !== '/' && html[j] !== '>' && html[j] !== '=') j++;
            const an = html.slice(a, j).toLowerCase();
            while (j < n && ws(html[j])) j++;
            let av = '';
            if (html[j] === '=') {
                j++;
                while (j < n && ws(html[j])) j++;
                if (html[j] === '"' || html[j] === "'") {
                    const q = html[j]; const e = html.indexOf(q, j + 1); const end = e < 0 ? n : e;
                    av = html.slice(j + 1, end); j = Math.min(n, end + 1);
                } else {
                    a = j;
                    while (j < n && !ws(html[j]) && html[j] !== '>') j++;
                    av = html.slice(a, j);
                }
            }
            attrs.push([an, decodeEntities(av)]);
        }
        const end = j < n ? j + 1 : n;
        out.push({ type: closing ? 'end' : 'start', name, attrs, selfClosing, raw: html.slice(i, end) });
        i = end;
        if (!closing && RAWTEXT.has(name)) {
            const close = html.toLowerCase().indexOf(`</${name}`, i);
            const stop = close < 0 ? n : close;
            if (stop > i) out.push({ type: 'text', value: html.slice(i, stop), raw: html.slice(i, stop), rawtext: name });
            i = stop;
        }
    }
    flush();
    return out;
}

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

export function makeDom() {
    const writes = [];
    const all = [];
    let active = null;

    class El {
        constructor(tag) {
            this.tagName = String(tag).toUpperCase();
            this.childNodes = [];
            this.parentNode = null;
            this.dataset = {};
            this.attrs = {};
            this.style = {};
            this.listeners = {};
            this._html = null;
            this.hidden = false; this.disabled = false; this.open = false; this.checked = false; this.readOnly = false;
            this.value = ''; this.id = ''; this.className = ''; this.title = ''; this.type = ''; this.tabIndex = 0;
            this.options = [];
            this.virtual = false;
            this._virt = new Map();
            all.push(this);
        }
        get children() { return this.childNodes.filter((c) => c instanceof El); }
        get parentElement() { return this.parentNode; }
        get firstChild() { return this.childNodes[0] ?? null; }
        get nextElementSibling() { const p = this.parentNode; if (!p) return null; const k = p.children; return k[k.indexOf(this) + 1] || null; }
        get classList() {
            const el = this;
            const get = () => el.className.split(/\s+/).filter(Boolean);
            return {
                add: (...c) => { el.className = [...new Set([...get(), ...c])].join(' '); },
                remove: (...c) => { el.className = get().filter((x) => !c.includes(x)).join(' '); },
                contains: (c) => get().includes(c),
                toggle: (c, on) => { const has = get().includes(c); const want = on === undefined ? !has : !!on; if (want && !has) el.className = [...get(), c].join(' '); if (!want && has) el.className = get().filter((x) => x !== c).join(' '); return want; },
            };
        }
        get textContent() { return this.childNodes.map((c) => (c instanceof El ? c.textContent : c.text)).join(''); }
        set textContent(t) { for (const c of this.children) c.parentNode = null; this.childNodes = t === '' || t == null ? [] : [{ text: String(t) }]; this._html = null; }
        get innerHTML() { return this._html ?? ''; }
        set innerHTML(h) {
            const html = String(h);
            for (const c of this.children) c.parentNode = null;
            this.childNodes = [];
            this._virt.clear();
            this._html = html;
            const nodes = buildInto(this, html);
            writes.push({ label: labelOf(this), html, el: this, nodes });
        }
        insertAdjacentHTML(_where, h) { const html = String(h); const nodes = buildInto(this, html); writes.push({ label: `${labelOf(this)} (adjacent)`, html, el: this, nodes }); }
        get valueAsNumber() { return this.value === '' ? NaN : Number(this.value); }
        _take(x) { if (x instanceof El) { x.remove(); x.parentNode = this; return x; } return { text: String(x) }; }
        append(...xs) { for (const x of xs) this.childNodes.push(this._take(x)); }
        prepend(...xs) { this.childNodes.unshift(...xs.map((x) => this._take(x))); }
        appendChild(x) { this.append(x); return x; }
        after(...xs) { const p = this.parentNode; if (!p) return; const taken = xs.map((x) => p._take(x)); p.childNodes.splice(p.childNodes.indexOf(this) + 1, 0, ...taken); }
        remove() { const p = this.parentNode; if (p) { p.childNodes.splice(p.childNodes.indexOf(this), 1); this.parentNode = null; } }
        replaceChildren(...xs) { for (const c of this.children) c.parentNode = null; this.childNodes = []; this._html = null; this.append(...xs); if (this.tagName === 'SELECT') this.options = this.children; }
        add(opt) { this.append(opt); this.options = this.children; }
        setAttribute(k, v) { v = String(v); if (k === 'id') this.id = v; else if (k === 'class') this.className = v; else if (k.startsWith('data-')) this.dataset[camel(k.slice(5))] = v; else this.attrs[k] = v; }
        getAttribute(k) { return attrOf(this, k); }
        removeAttribute(k) { delete this.attrs[k]; }
        hasAttribute(k) { return attrOf(this, k) !== null; }
        get attributes() {
            const out = [];
            if (this.id) out.push({ name: 'id', value: this.id });
            if (this.className) out.push({ name: 'class', value: this.className });
            for (const [k, v] of Object.entries(this.attrs)) out.push({ name: k, value: v });
            for (const [k, v] of Object.entries(this.dataset)) out.push({ name: `data-${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, value: String(v) });
            return out;
        }
        addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
        removeEventListener() {}
        dispatchEvent(ev) { fire(this, ev.type, ev); return true; }
        click() { fire(this, 'click', { type: 'click' }); }
        focus() { active = this; }
        blur() { if (active === this) active = null; }
        scrollIntoView() {}
        setSelectionRange() {}
        isSameNode(o) { return o === this; }
        contains(o) { for (let x = o; x; x = x.parentNode) if (x === this) return true; return false; }
        matches(sel) { const f = parseList(sel); return f ? f(this) : false; }
        closest(sel) { const f = parseList(sel); if (!f) return null; for (let x = this; x; x = x.parentNode) if (x instanceof El && f(x)) return x; return null; }
        *descendants() { for (const c of this.children) { yield c; yield* c.descendants(); } }
        querySelectorAll(sel) { const f = parseList(sel); if (!f) return []; return [...this.descendants()].filter((x) => f(x, this)); }
        querySelector(sel) {
            const f = parseList(sel);
            if (f) { for (const x of this.descendants()) if (f(x, this)) return x; }
            return null;
        }
    }

    function fire(el, type, ev) {
        const event = Object.assign({ type, target: el, preventDefault() { this.defaultPrevented = true; }, stopPropagation() { this.stopped = true; }, stopImmediatePropagation() { this.stopped = true; } }, ev);
        if (!event.target) event.target = el;
        // bubble: the element, then its ancestors, then the document
        const chain = [];
        for (let x = el; x; x = x.parentNode) chain.push(x);
        // capture listeners of the document first (the composer registers its intercept so)
        for (const fn of document._capture[type] || []) { fn(event); if (event.stopped) return event; }
        for (const x of chain) {
            const on = x[`on${type}`];
            if (typeof on === 'function') on.call(x, event);
            for (const fn of x.listeners[type] || []) fn.call(x, event);
            if (event.stopped) return event;
        }
        for (const fn of document._bubble[type] || []) fn(event);
        return event;
    }

    function attrOf(el, name) {
        if (name === 'id') return el.id || null;
        if (name === 'class') return el.className || null;
        if (name.startsWith('data-')) { const k = camel(name.slice(5)); return k in el.dataset ? String(el.dataset[k]) : null; }
        if (name === 'hidden') return el.hidden ? '' : null;
        if (name === 'disabled') return el.disabled ? '' : null;
        if (name === 'open') return el.open ? '' : null;
        return name in el.attrs ? el.attrs[name] : null;
    }
    const labelOf = (el) => { const parts = []; for (let x = el; x && parts.length < 4; x = x.parentNode) parts.unshift(`${x.tagName.toLowerCase()}${x.id ? `#${x.id}` : ''}${x.className ? `.${x.className.split(/\s+/)[0]}` : ''}`); return parts.join('>'); };

    /** Parse html into child nodes of `root` (tree by the tokenizer; void and unclosed elements handled simply). */
    function buildInto(root, html) {
        const made = [];
        const stack = [root];
        for (const t of tokenize(html)) {
            const top = stack.at(-1);
            if (t.type === 'text') top.childNodes.push({ text: t.value });
            else if (t.type === 'start') {
                const el = new El(t.name);
                el.fromHtml = true;
                el.rawTag = t.raw;
                el.attrList = t.attrs;
                for (const [k, v] of t.attrs) {
                    if (k === 'id') el.id = v; else if (k === 'class') el.className = v;
                    else if (k.startsWith('data-')) el.dataset[camel(k.slice(5))] = v;
                    else if (k === 'hidden') el.hidden = true; else if (k === 'disabled') el.disabled = true; else if (k === 'open') el.open = true;
                    else if (k === 'value') { el.value = v; el.attrs.value = v; } else if (k === 'checked') el.checked = true;
                    else if (k === 'selected') { el.selected = true; el.attrs.selected = ''; }
                    else if (k === 'type') { el.type = v; el.attrs.type = v; } else if (k === 'title') { el.title = v; el.attrs.title = v; }
                    else if (k === 'max' || k === 'min') { el[k] = v; el.attrs[k] = v; }
                    else el.attrs[k] = v;
                }
                el.parentNode = top;
                top.childNodes.push(el);
                made.push(el);
                if (!VOID.has(t.name) && !t.selfClosing) stack.push(el);
            } else if (t.type === 'end') {
                const k = stack.findLastIndex((x, idx) => idx > 0 && x.tagName === t.name.toUpperCase());
                if (k > 0) stack.length = k;
            }
        }
        // selects: options and the value of the selected one
        for (const el of made) if (el.tagName === 'SELECT') { el.options = el.children.filter((c) => c.tagName === 'OPTION'); const sel = el.options.find((o) => o.selected) || el.options[0]; el.value = sel ? sel.value : ''; }
        return made;
    }

    // ---- selectors: comma lists of descendant chains of compounds (tag, #id, .class, [attr], [attr="v"], :is, :not, :checked, :disabled)
    const cache = new Map();
    function splitTop(src, sepRe) {
        const out = []; let depth = 0, q = null, cur = '';
        for (let i = 0; i < src.length; i++) {
            const c = src[i];
            if (q) { cur += c; if (c === '\\') { cur += src[++i] ?? ''; } else if (c === q) q = null; continue; }
            if (c === '"' || c === "'") { q = c; cur += c; continue; }
            if (c === '\\') { cur += c + (src[++i] ?? ''); continue; }
            if (c === '(' || c === '[') depth++;
            if (c === ')' || c === ']') depth--;
            if (depth === 0 && sepRe.test(c)) { out.push(cur); cur = ''; continue; }
            cur += c;
        }
        out.push(cur);
        return out;
    }
    const unesc = (s) => s.replace(/\\([0-9a-fA-F]{1,6} ?|.)/g, (_, x) => (/^[0-9a-fA-F]{1,6} ?$/.test(x) ? String.fromCodePoint(parseInt(x, 16)) : x));
    function parseCompound(src) {
        const tests = []; let i = 0, tag = null;
        const m = /^(?:[a-zA-Z][\w-]*|\*)/.exec(src);
        if (m) { tag = m[0].toUpperCase(); i = m[0].length; }
        while (i < src.length) {
            const rest = src.slice(i); let x;
            if ((x = /^#((?:\\.|[\w-])+)/.exec(rest))) { const v = unesc(x[1]); tests.push((el) => el.id === v); }
            else if ((x = /^\.((?:\\.|[\w-])+)/.exec(rest))) { const v = unesc(x[1]); tests.push((el) => el.className.split(/\s+/).includes(v)); }
            else if ((x = /^\[([\w-]+)(?:=(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|([^\]]*)))?\]/.exec(rest))) {
                const name = x[1], has = x[2] !== undefined || x[3] !== undefined || x[4] !== undefined;
                const v = has ? unesc(x[2] ?? x[3] ?? x[4]) : null;
                tests.push((el) => { const a = attrOf(el, name); return a !== null && (!has || a === v); });
            }
            else if ((x = /^:(not|is)\(/.exec(rest))) {
                let d = 1, k = x[0].length;
                while (k < rest.length && d) { if (rest[k] === '(') d++; if (rest[k] === ')') d--; k++; }
                const inner = parseList(rest.slice(x[0].length, k - 1));
                if (!inner) return null;
                tests.push(x[1] === 'not' ? (el) => !inner(el) : (el) => inner(el));
                x = [rest.slice(0, k)];
            }
            else if ((x = /^:checked/.exec(rest))) tests.push((el) => !!el.checked);
            else if ((x = /^:disabled/.exec(rest))) tests.push((el) => !!el.disabled);
            else return null;
            i += x[0].length;
        }
        return (el) => (!tag || tag === '*' || el.tagName === tag) && tests.every((t) => t(el));
    }
    function parseChain(src) {
        const parts = splitTop(src.trim(), /\s/).filter(Boolean).map(parseCompound);
        if (!parts.length || parts.some((p) => !p)) return null;
        return (el, scope = null) => {
            if (!parts.at(-1)(el)) return false;
            let k = parts.length - 2;
            for (let x = el.parentNode; x && k >= 0; x = x.parentNode) { if (x instanceof El && parts[k](x)) k--; if (x === scope && k >= 0) { /* ancestors above the scope still count, as in the DOM */ } }
            return k < 0;
        };
    }
    function parseList(sel) {
        if (cache.has(sel)) return cache.get(sel);
        const chains = splitTop(String(sel), /,/).map(parseChain);
        const f = chains.some((c) => !c) ? null : (el, scope) => chains.some((c) => c(el, scope));
        if (!f) unsupported.add(sel);
        cache.set(sel, f);
        return f;
    }
    const unsupported = new Set();

    const body = new El('body');
    const document = {
        _capture: {}, _bubble: {},
        body,
        createElement: (tag) => new El(tag),
        getElementById: (id) => [...body.descendants()].find((x) => x.id === id) || null,
        querySelector: (sel) => body.querySelector(sel),
        querySelectorAll: (sel) => body.querySelectorAll(sel),
        addEventListener(type, fn, capture) { ((capture ? this._capture : this._bubble)[type] ||= []).push(fn); },
        removeEventListener() {},
        get activeElement() { return active; },
    };
    class Option extends El { constructor(text = '', value = '') { super('option'); this.textContent = text; this.value = String(value); } }
    class MutationObserver { constructor(fn) { this.fn = fn; } observe() {} disconnect() {} }
    const CSS = { escape: (s) => String(s).replace(/[^a-zA-Z0-9_\u0080-\uffff-]/g, (c) => `\\${c}`) };
    return { document, El, Option, MutationObserver, CSS, writes, all, fire, unsupported, body, setActive: (el) => { active = el; } };
}

/** Put the fake DOM into the globals the product code reads. */
export function installGlobals(dom) {
    globalThis.document = dom.document;
    globalThis.Option = dom.Option;
    globalThis.MutationObserver = dom.MutationObserver;
    globalThis.CSS = dom.CSS;
    if (!globalThis.Event) globalThis.Event = class { constructor(type, init = {}) { this.type = type; Object.assign(this, init); } };
    return dom;
}
