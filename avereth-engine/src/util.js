// Small shared helpers. Zero dependencies; runs in the browser (SillyTavern) and in Node (tests).

// The build: manifest.json "version" matches (SillyTavern shows it under Manage extensions). Shown in the extension's
// settings, in #audit and on every message record it writes, so a chat export says which build handled each turn
// (live run 26.09. 23:09 ran 8132a25, the state of main, while the fixes were on the branch). Raise it with every change.
export const ENGINE_VERSION = '4.3.0-c.6.6.294';
// The revision line the V4 narrator contract carries (content/narrator/Avereth_Narrator_Contract_v4.txt): the engine
// shows whether the character card holds the current contract (live run 30.09.2026 22:41 ran on a card from before 4.1.2).
// Build .283 (IMM) changes no model contract: the card's contract revision stays the one of .282. User24 on .283 changes
// the planner contract (plan-c0.5, planner.js) and the narrator's task lines of the engine context (commands.js tradeWalk,
// world.js corrections), not the card: its revision stays the one of .282
// User29 P18 (.288): the card's people rule gains the name rule (no new person by a known person's name; NEW NAMES first)
// User30 .289 changes no model contract on the card (planner, extractor vocabulary and engine lines only): it stays .288
export const NARRATOR_CONTRACT_REVISION = 'Contract revision: 4.3.0-c.6.6.294';

export const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];

export function bandIndex(band) {
    const i = BANDS.indexOf(band);
    if (i < 0) throw new Error(`unknown Range Band: ${band}`);
    return i;
}

export function bandName(index) {
    return BANDS[Math.max(0, Math.min(BANDS.length - 1, index))];
}

/**
 * .281 F0 (Fachplan F §4.8, F-P12; ENT-330): an id for a HUD draft, a selection or a request lease. crypto.randomUUID
 * exists only in a secure context (HTTPS or localhost); SillyTavern over http:// in a LAN has none, and the HUD input
 * failed there. The fallback draws the same 122 random bits from crypto.getRandomValues (every context), else from time
 * and Math.random (as src/v4/request_control.js did). An id only names a draft: it coordinates nothing across tabs (Web
 * Locks need a secure context as well; the settings panel says so: index.js secureContextNote).
 */
export function randomId() {
    const c = globalThis.crypto;
    if (typeof c?.randomUUID === 'function') {
        try { return c.randomUUID(); } catch { /* an insecure context can expose the name without the function */ }
    }
    if (typeof c?.getRandomValues === 'function') {
        const b = c.getRandomValues(new Uint8Array(16));
        b[6] = (b[6] & 0x0f) | 0x40;
        b[8] = (b[8] & 0x3f) | 0x80;
        const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
        return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
    }
    return `${Date.now()}-${Math.random()}`;
}

export function clone(value) {
    if (value === undefined) return undefined;
    return typeof structuredClone === 'function' ? structuredClone(value) : JSON.parse(JSON.stringify(value));
}

export function clamp(x, lo, hi) {
    return Math.max(lo, Math.min(hi, x));
}

/** Round half away from zero (Core #11: round ONCE to the nearest whole number). */
export function roundHalfUp(x) {
    return x < 0 ? -Math.round(-x) : Math.round(x);
}

/** Keep full precision but strip binary noise for display (3.7500000000000004 -> 3.75). */
export function num(x) {
    return Math.round(x * 1e9) / 1e9;
}

export function slug(text) {
    return String(text).toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_-]+/g, '_');
}

/** Normalise user/LLM text for matching: lower case, straight quotes, single spaces. */
export function normText(text) {
    return String(text ?? '')
        .replace(/[‘’‛′]/g, "'")
        .replace(/[“”‟″]/g, '"')
        .replace(/[–—−]/g, '-')
        .replace(/…/g, '...')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim();
}

/** 32-bit FNV-1a hash as 8-char hex; used to fingerprint user input (swipe safety). */
export function hash32(text) {
    let h = 0x811c9dc5;
    const s = String(text);
    for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, '0');
}

const STOPWORDS = new Set(('a an and are as at be but by for from has have he her his i in into is it its me my of on or ' +
    'our she so than that the their them then there they this to was we were what when where which who will with you your ' +
    'him not no do does did can could would should up down out over under again very just also only why').split(' '));

/** Tokeniser for lexical retrieval (BM25). Keeps words >= 2 chars, light plural stemming. */
export function tokenize(text) {
    const out = [];
    for (const raw of normText(text).split(/[^a-z0-9']+/)) {
        let w = raw.replace(/^'+|'+$/g, '').replace(/'s$/, '');
        if (w.length < 2 || STOPWORDS.has(w)) continue;
        if (w.length > 4 && w.endsWith('ies')) w = w.slice(0, -3) + 'y';
        else if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1);
        out.push(w);
    }
    return out;
}

/** Rough token estimate. Calibrated on Testrun-v1 (GLM-5.3-Flash, English prompts): 4.24-4.47 chars/token. */
export function estimateTokens(text) {
    return Math.ceil(String(text).length / 4.3);
}

export function formatClock(minute) {
    const day = Math.floor(minute / 1440) + 1;
    const m = ((minute % 1440) + 1440) % 1440;
    const hh = String(Math.floor(m / 60)).padStart(2, '0');
    const mm = String(m % 60).padStart(2, '0');
    const hour = Math.floor(m / 60);
    const part = hour < 5 ? 'night' : hour < 9 ? 'early morning' : hour < 12 ? 'morning' : hour < 14 ? 'midday'
        : hour < 18 ? 'afternoon' : hour < 21 ? 'evening' : 'night';
    return `Day ${day}, ${hh}:${mm} (${part})`;
}

/**
 * Word replacements for the narrator's text ("ledger=register, tapestry=weave"): whole words, plural -s kept, case
 * kept. A word the model overuses stays overused when a ban list names it (priming); replacing it keeps it out of the
 * chat and so out of the next prompt (Testrun 4: "ledger" three times in a Guild hall despite the preset's ban list).
 */
export function parseSwaps(spec) {
    return String(spec || '').split(/[,;\n]+/).map((x) => x.split('=').map((w) => w.trim())).filter(([a, b]) => /^[A-Za-z][A-Za-z' -]*$/.test(a || '') && /^[A-Za-z][A-Za-z' -]*$/.test(b || ''));
}

export function swapWords(text, swaps = []) {
    let out = String(text);
    for (const [from, to] of swaps) {
        out = out.replace(new RegExp(`\\b(${from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(s?)\\b`, 'gi'), (m, w, plural) => {
            const cased = w.length > 1 && w === w.toUpperCase() ? to.toUpperCase() : w[0] === w[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to;
            return cased + plural;
        });
    }
    return out;
}

/**
 * The presentation layer's retired state blocks (Megumin <Blocks>, <World_State>, <Character_Sheet>, <New_NPC>,
 * <NPC_Update>): the engine owns that state and renders the HUD (Runtime V3). A block cut off at the end of a reply
 * (no closing tag) is removed too.
 */
export const TRACKER_TAGS = ['Blocks', 'World_State', 'Character_Sheet', 'New_NPC', 'NPC_Update'];
const TRACKER_RES = TRACKER_TAGS.map((t) => new RegExp(`<${t}\\b[^>]*>[\\s\\S]*?(?:</${t}>|$)`, 'g'));

export function hasTrackerBlocks(text) {
    return TRACKER_TAGS.some((t) => new RegExp(`<${t}\\b`).test(String(text || '')));
}

export function stripTrackerBlocks(text) {
    let out = String(text || '');
    for (const re of TRACKER_RES) out = out.replace(re, '');
    return out.replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * User29 P35: reasoning markup in narrator prose. Complete <think>…</think> blocks are removed; a lone <think> or
 * </think> loses only the tag (no text is cut for its length). Every removed piece is kept as {at, text[, put]}: `at` is
 * its offset in the cleaned text, `put` the paragraph break that stands in its place when the tag glued two words
 * (User29 #22: "Then it came.</think>The boar's breath"). restoreReasoning rebuilds the text it was given byte for byte (in the runtime: the reply after the tracker strip).
 * Whitespace after a removed piece that already follows whitespace (or the start) goes with it, so no blank lead remains.
 */
const REASONING_RE = /<think>[\s\S]*?<\/think>|<\/?think>/gi;
export function stripReasoning(text) {
    const src = String(text ?? '');
    if (!/<\/?think>/i.test(src)) return { text: src, removed: [] };
    let out = '', last = 0;
    const removed = [];
    for (const m of src.matchAll(REASONING_RE)) {
        out += src.slice(last, m.index);
        let end = m.index + m[0].length;
        const before = out.length ? out[out.length - 1] : '';
        const after = src[end] ?? '';
        let put = '';
        if (!before || /\s/.test(before)) {
            while (end < src.length && /\s/.test(src[end]) && !/<\/?think>/i.test(src.slice(end, end + 8))) end++;
        } else if (after && !/\s/.test(after)) put = '\n\n';
        removed.push({ at: out.length, text: src.slice(m.index, end), ...(put ? { put } : {}) });
        out += put;
        last = end;
    }
    out += src.slice(last);
    // a trailing gap left by a removed tail block is whitespace only: kept with the last piece
    const tail = out.length - out.trimEnd().length;
    if (tail && removed.length && removed[removed.length - 1].at + (removed[removed.length - 1].put?.length || 0) >= out.length - tail) {
        const r = removed[removed.length - 1];
        const cut = out.length - tail;
        if (r.at >= cut) { r.text = out.slice(cut, r.at) + r.text; r.at = cut; out = out.slice(0, cut); }
    }
    return { text: out, removed };
}

/** The text stripReasoning was given, from its cleaned text and removed pieces. */
export function restoreReasoning(text, removed = []) {
    let out = String(text ?? '');
    for (const r of [...removed].sort((a, b) => b.at - a.at)) out = out.slice(0, r.at) + r.text + out.slice(r.at + (r.put?.length || 0));
    return out;
}

/** Display name of an item: the content pack's, else the name the narrator gave it (state.item_names), else its id. */
export function itemLabel(state, content, id) {
    return content.items.get(id)?.name || state?.item_names?.[id] || String(id).replace(/_/g, ' ');
}

export function uniq(list) {
    return [...new Set(list)];
}

export function joinList(list, empty = 'none') {
    return list && list.length ? list.join(', ') : empty;
}

// User30 .289 (B3, C30-06): one of a kind as a display names it ("boars" → "boar", "grey wolves" → "grey wolf"): the head
// noun (its last word) in the singular; words with no plural form of their own stay. Display only: ids, species and
// matching keep their words.
const ONE_IRREGULAR = { mice: 'mouse', lice: 'louse', geese: 'goose', oxen: 'ox', teeth: 'tooth', feet: 'foot', children: 'child', people: 'person', dice: 'die', women: 'woman' };
// "bones": the content's kind "risen bones" (lore.json, Old Crown Catacombs) is one creature ("Risen Bones A")
const ONE_SAME = new Set(['deer', 'sheep', 'fish', 'swine', 'moose', 'bison', 'elk', 'salmon', 'trout', 'cattle', 'vermin', 'species', 'series', 'cyclops', 'aurochs', 'kin', 'undead', 'dead', 'bones']);
export function oneOfKind(text) {
    const words = String(text ?? '').split(/(\s+)/);
    const i = words.length - 1;
    const w = words[i];
    const low = w.toLowerCase();
    if (low.length <= 3 || ONE_SAME.has(low) || !/^[a-z-]+$/i.test(w)) return text;
    const keep = (one) => (w[0] === w[0].toUpperCase() ? one[0].toUpperCase() + one.slice(1) : one);
    let one = ONE_IRREGULAR[low] || null;
    if (!one && /men$/.test(low) && !/(?:amen|omen|imen|ymen)$/.test(low)) one = low.replace(/men$/, 'man');
    else if (!one && /(?:us|is|ss|ous)$/.test(low)) return text;
    else if (!one && /[^aeiou]ies$/.test(low)) one = low.replace(/ies$/, 'y');
    else if (!one && /ieves$/.test(low)) one = low.replace(/ves$/, 'f');
    else if (!one && /[lr]ves$/.test(low)) one = low.replace(/ves$/, 'f');
    else if (!one && /(?:kni|wi|li)ves$/.test(low)) one = low.replace(/ves$/, 'fe');
    else if (!one && /(?:ss|sh|ch|x|z)es$/.test(low)) one = low.replace(/es$/, '');
    else if (!one && /s$/.test(low)) one = low.replace(/s$/, '');
    if (!one) return text;
    words[i] = keep(one);
    return words.join('');
}
