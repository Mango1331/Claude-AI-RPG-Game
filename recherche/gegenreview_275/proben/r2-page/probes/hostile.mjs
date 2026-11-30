// Hostile strings for the escape probes: every display text of a folded state (or of a record) gets a payload, the same
// payload for the same original text (so equalities the engine relies on stay equal). The analysis parses what the product
// writes with the tokenizer of fakedom.mjs and reports (1) injected elements, (2) injected or broken-out attributes,
// (3) raw payload fragments, (4) payloads that do not come back intact after decoding (double escaping, cut entities).
import { tokenize, decodeEntities } from './fakedom.mjs';

const ids = new Map();
let counter = 0;
const idOf = (text) => { if (!ids.has(text)) ids.set(text, ++counter); return ids.get(text); };
export const MARK = /⟦H(\d+)⟧/g;
/** The payload of marker n: breaks out of element text, double- and single-quoted attributes, SVG text/title, a template. */
export const tail = (n) => `"><img src=x onerror=alert(${n})><xss-el data-pwn="${n}">'</span></button></option></select></title></text></svg><script>alert(${n})</script>&lt;i&gt;\`\${alert(${n})}\` javascript:alert(${n})//`;
/** A short head for sinks that cut the text (15 or 60 characters): the special characters first. */
export const head = (n) => `<xss-el x="'>&⟦H${n}⟧`;

// keys whose string values are texts shown to the player (names, titles, quotes, descriptions, facts); ids and enums stay
const TEXT_KEYS = new Set(['name', 'full_name', 'known_name', 'registered_name', 'title', 'label', 'text', 'traits', 'o', 'what', 'why', 'goal', 'task', 'client',
    'desired_end_state', 'description', 'flavor', 'unit', 'in_name', 'place', 'quote', 'said', 'input', 'manifest', 'keeper', 'leader', 'affiliation', 'species',
    'condition', 'note', 'evidence', 'reason', 'for', 'theme', 'control', 'armed', 'newName', 'line', 'action_error', 'error', 'summary', 'giver', 'reward', 'skill_name', 'weapon']);
const TEXT_ARRAYS = new Set(['descriptors', 'actions', 'extra', 'engine_lines', 'names', 'effects', 'steps']);
// never touched: record plumbing and what must stay machine-readable
const SKIP_KEYS = new Set(['id', 'kind', 'status', 'mode', 'type', 't', 'p', 's', 'by', 'at', 'to', 'from', 'who', 'about', 'seen', 'witnesses', 'location', 'parent', 'holder', 'slot', 'band',
    'rule', 'stance', 'visibility', 'truth', 'template', 'anchor', 'class', 'rank', 'use', 'known', 'source', 'seed', 'situation', 'key', 'keys', 'context', 'sig', 'input_hash', 'text_hash',
    'action_input_hash', 'base_revision', 'engine_version', 'v', 'route', 'purpose', 'model', 'raw', 'answer', 'prompt', 'messages']);

/** A deep copy of `value` with every display text made hostile. mode: 'suffix' (text + payload) | 'prefix' (short head + text + payload). */
export function mutate(value, { mode = 'suffix', idSet = null } = {}) {
    const known = idSet || new Set();
    const hostile = (v) => {
        if (!v || known.has(v) || MARK.test(v)) { MARK.lastIndex = 0; return v; }
        MARK.lastIndex = 0;
        const n = idOf(v);
        return mode === 'prefix' ? `${head(n)}${v}${tail(n)}` : `${v}⟦H${n}⟧${tail(n)}`;
    };
    const walk = (v, key, inTextArray) => {
        if (typeof v === 'string') {
            if (SKIP_KEYS.has(key)) return v;
            if (TEXT_KEYS.has(key) || inTextArray) return hostile(v);
            // any other multi-word string is a text too (ids and enums have no blank)
            return /\s/.test(v) && !/^[\[{]/.test(v) ? hostile(v) : v;
        }
        if (!v || typeof v !== 'object') return v;
        if (Array.isArray(v)) return v.map((x) => walk(x, key, TEXT_ARRAYS.has(key)));
        const out = {};
        for (const [k, x] of Object.entries(v)) out[k] = walk(x, k, false);
        return out;
    };
    return walk(value, '', false);
}
/** Every id of a state: keys of its tables and the values of id fields (never mutated). */
export function idsOf(state) {
    const set = new Set();
    const walk = (v) => {
        if (!v || typeof v !== 'object') return;
        if (Array.isArray(v)) { v.forEach(walk); return; }
        for (const [k, x] of Object.entries(v)) { if (/[._]/.test(k) || /^\d+$/.test(k)) set.add(k); if (k === 'id' && typeof x === 'string') set.add(x); walk(x); }
    };
    walk(state);
    return set;
}

const HOSTILE_TAGS = new Set(['img', 'script', 'xss-el', 'iframe', 'i']);
const OK_ATTR = /^[a-z][a-z0-9-]*$/;
/**
 * Analyse one HTML string the product wrote. Returns {findings: [...], markers: Set, tags: Map, attrs: Set}.
 * A finding: {kind: 'element'|'attribute'|'raw'|'mangled'|'rawtext', detail, context}
 */
export function analyse(html, { baselineAttrs = null } = {}) {
    const findings = [];
    const markers = new Set();
    const attrs = new Set();
    const tags = new Map();
    const toks = tokenize(html);
    const checkRoundTrip = (decoded, where) => {
        for (const m of decoded.matchAll(MARK)) {
            const n = Number(m[1]);
            markers.add(n);
            const rest = decoded.slice(m.index + m[0].length);
            const want = tail(n);
            let k = 0;
            while (k < want.length && k < rest.length && rest[k] === want[k]) k++;
            // intact (k === want.length) or cut by a slice of the product (anything else follows). Mangled: where the payload
            // has a special character the decoded text has an entity instead (escaped twice)
            if (k < want.length && /^&(amp|lt|gt|quot|#39|apos);/.test(rest.slice(k)) && /["'<>&]/.test(want[k]))
                findings.push({ kind: 'mangled', detail: `marker ${n} in ${where}: expected ${JSON.stringify(want.slice(k, k + 12))} got ${JSON.stringify(rest.slice(k, k + 24))}`, context: decoded.slice(Math.max(0, m.index - 30), m.index + 80) });
            const before = decoded.slice(Math.max(0, m.index - 12), m.index);
            if (/&(amp|gt|#39|quot);$/.test(before)) findings.push({ kind: 'mangled', detail: `marker ${n} in ${where}: an entity stands before the marker (escaped twice)`, context: decoded.slice(Math.max(0, m.index - 40), m.index + 30) });
        }
    };
    for (const t of toks) {
        if (t.type === 'text') {
            if (t.rawtext) { if (MARK.test(t.value)) findings.push({ kind: 'rawtext', detail: `payload inside <${t.rawtext}>`, context: t.value.slice(0, 120) }); MARK.lastIndex = 0; continue; }
            checkRoundTrip(t.value, 'text');
            continue;
        }
        if (t.type !== 'start') continue;
        tags.set(t.name, (tags.get(t.name) || 0) + 1);
        if (HOSTILE_TAGS.has(t.name)) findings.push({ kind: 'element', detail: `<${t.name}> created`, context: t.raw.slice(0, 160) });
        for (const [k, v] of t.attrs) {
            attrs.add(`${t.name}@${k}`);
            const bad = !OK_ATTR.test(k) || /^on/.test(k) || ['src', 'href', 'data-pwn', 'srcdoc', 'formaction', 'xlink:href'].includes(k)
                || (baselineAttrs && !baselineAttrs.has(`${t.name}@${k}`));
            if (bad) findings.push({ kind: 'attribute', detail: `<${t.name}> got attribute "${k}"`, context: t.raw.slice(0, 200) });
            if (/^\s*javascript:/i.test(v) && ['href', 'src', 'action', 'formaction', 'xlink:href'].includes(k)) findings.push({ kind: 'attribute', detail: `javascript: url in ${k}`, context: t.raw.slice(0, 200) });
            checkRoundTrip(v, `attribute ${k}`);
        }
    }
    for (const frag of ['<img src=x', '<xss-el', '<script>alert(', 'onerror=alert(1)>']) {
        // a raw fragment counts only when it is markup, i.e. not preceded by an escaped "<" (the tokenizer already saw it)
        if (html.includes(frag) && frag.startsWith('<')) findings.push({ kind: 'raw', detail: `raw "${frag}" in the output`, context: html.slice(Math.max(0, html.indexOf(frag) - 60), html.indexOf(frag) + 80) });
    }
    return { findings, markers, tags, attrs };
}
export const markerCount = () => counter;
export const markerText = (n) => [...ids.entries()].find(([, v]) => v === n)?.[0];
export { decodeEntities };
