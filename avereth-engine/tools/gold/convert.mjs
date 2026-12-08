// Architekturtransformation Paket 1C (ENT-417, Fachplan §13.2.3): wertgleiche Anpassung von Aufzeichnungen und Testdaten
// des bisherigen Münzsystems (Kupfer/Silber/Gold, 10/10) an die Einheitswährung Gold. 1 cp = 1 Gold.
//
//   text(str)   jede Geldsumme der alten Wörter ("two silver", "a silver and five coppers", "12 cp", "1 Gold 9 Copper",
//               "the two-silver fee") wird "<n> gold"; eine Summe ohne ganze Kupfer ("a half-copper") und Material
//               ("a silver ring", "two copper pots") bleiben wörtlich stehen
//   json(v)     Felder *_cp heißen *_gold, coin_cp und cp heißen gold, currency_quote entfällt; jeder Text wie text(), ein Text,
//               der selbst eine JSON-Antwort ist (aufgezeichnete Modellantwort), wird als JSON angepasst
//   call(c)     eine aufgezeichnete Modellantwort (chat-completions-Eintrag) wie json()
//   recording(v) eine ganze Aufzeichnung (Chat mit Datensätzen): wie json(), die Hashes der Datensätze (text_hash,
//               input_hash, action_input_hash) passen danach zur angepassten Nachricht, wo sie vorher passten
//
// Gesondert gekennzeichnete Vergleichsprobe: historische Originale werden nie überschrieben (tools/corpus/run.mjs --gold
// wendet es beim Laden an). Nicht idempotent: "20 gold" ist im alten System 2000 Kupfer – jede Aufzeichnung genau einmal.
// Der Leser ist der des Ausgangsstands A0, eingefroren in legacy_economy.mjs; kein Produktcode importiert dieses Werkzeug.
import { coinEvidence } from './legacy_economy.mjs';
import { hash32 } from '../../src/util.js';
import { actionPrefix } from '../../src/action_input.js';

const LEGACY = { rules: { currency: { copper_per_silver: 10, silver_per_gold: 10 } } };
// words that may follow a coin phrase: the end of it, a rate, a coin noun, a function word ("two silver for the pelt",
// "a copper each", "five copper pieces", "two silver and the form"); any other word after it makes the coin word the
// material of a thing ("a silver ring", "two copper pots"), unless number and coin are joined by a hyphen ("the
// two-silver fee")
const FOLLOW = new Set(['for', 'each', 'per', 'apiece', 'a', 'an', 'and', 'or', 'to', 'from', 'in', 'into', 'on', 'onto', 'across', 'over', 'as',
    'at', 'then', 'i', 'we', 'he', 'she', 'they', 'you', 'it', 'is', 'was', 'are', 'were', 'be', 'the', 'that', 'this', 'those', 'these', 'his', 'her',
    'my', 'your', 'their', 'our', 'its', 'now', 'back', 'total', 'altogether', 'more', 'less', 'already', 'plus', 'with', 'if', 'but', 'so', 'no',
    'not', 'down', 'up', 'upfront', 'off', 'out', 'toward', 'towards', 'by', 'under', 'yes', 'done', 'please', 'only', 'still', 'too', 'here', 'there',
    'coin', 'coins', 'piece', 'pieces', 'flat', 'even', 'apiece', 'between', 'among', 'which', 'who', 'what', 'when', 'where', 'will', 'would', 'can',
    'could', 'should', 'must', 'shall', 'may', 'might', 'do', 'does', 'did', 'has', 'have', 'had', 'tonight', 'today', 'tomorrow', 'later', 'again',
    'fair', 'deal', 'cp', 'copper', 'coppers', 'silver', 'silvers', 'gold', 'golds', 'than', 'either', 'like', 'since', 'until', 'till', 'after',
    'before', 'while', 'once', 'about', 'around', 'against', 'without', 'within', 'through', 'beside', 'next', 'just', 'well', 'also', 'how', 'why']);
// Round 2 (the leftovers of round 1 in the converted fixtures): a verb or a money noun after the coin phrase makes it money
// as well ("five silver rests at the belt", "the two silver crossed the counter", "the 10 copper gate fee" stays a thing:
// "gate"), and a counted plural coin is always money ("Eight coppers went into his palm"); "a copper sphere" stays
const MONEY_NEXT = new Set(['rests', 'rest', 'rested', 'lies', 'lay', 'sits', 'sat', 'crossed', 'crosses', 'cross', 'split', 'splits', 'owed',
    'owing', 'owe', 'suits', 'suit', 'covers', 'cover', 'covered', 'counted', 'vanished', 'stacked', 'promised', 'works', 'paid', 'pays', 'held',
    'went', 'goes', 'go', 'gone', 'changed', 'changes', 'left', 'remains', 'remain', 'remained', 'landed', 'clinked', 'buys', 'bought', 'gets',
    'got', 'makes', 'made', 'stays', 'stay', 'stayed', 'sounds', 'seems', 'nothing', 'together', 'instead', 'short', 'extra', 'last',
    'yesterday', 'ready', 'all', 'fee', 'fees', 'toll', 'tolls', 'registration', 'reward', 'rewards', 'bounty', 'wage', 'wages', 'price',
    'fare', 'fares', 'bid', 'credit', 'deposit', 'debt', 'tip', 'payment', 'charge', 'cost', 'rent', 'fine', 'verification', 'treatment', 'of',
    // replay corpus (Paket 1C review): "the forty copper posted on it", "the 35 copper waited", "Two silver rang on the
    // counter", "two silver laid in his palm", "four silver offered for it", "Two copper says the snake eats him",
    // "forty copper same day", "Two silver whenever you're ready", "Four silver full for the run", "the copper payout"
    'payout', 'payouts', 'posted', 'waited', 'waits', 'waiting', 'rang', 'laid', 'says', 'offered', 'same', 'whenever', 'full']);
// 'all': every old amount (the first and only conversion of an original); 'rest': only what round 1 left as it was and
// round 2 reads as money, never a phrase with gold in it (a converted fixture already holds "<n> gold")
let MODE = 'all';
const KEEP_BEFORE = new Set(['the', 'a', 'an', 'all', 'these', 'those', 'his', 'her', 'my', 'your', 'their', 'our', 'its', 'both', 'level',
    'rank', 'tier', 'day', 'turn', 'floor', 'room', 'no', 'number', 'page', 'chapter', 'part', 'step', 'stage', 'row', 'line', 'item', 'slot']);
const roundOne = (after) => FOLLOW.has(after);
const roundTwo = (after, own) => FOLLOW.has(after) || MONEY_NEXT.has(after) || /\b(?:coppers|silvers)$/i.test(own);

/** Old money of a text as "<n> gold", value-equal; material and amounts of no whole Copper unchanged. */
export function text(str) {
    if (typeof str !== 'string' || !/copper|silver|gold|\d\s*(?:cp|c|s|g)\b/i.test(str)) return str;
    // a sum never runs over a bracket, a quotation mark, a colon or a line ("(.144): \"four copper each\"" is 4, not
    // 148); the old engine's own "70 cp (7 Silver)" is one amount
    return blockKeys(str.split(/([()"“”:;\n])/).map((part, i) => (i % 2 ? part : segment(part))).join('')
        .replace(/(\d+) gold \((\d+) gold\)/g, (m, a, b) => (a === b ? `${a} gold` : m)));
}

// a fact report the narrator wrote into his reply (Runtime V3: <avereth>{"coin":[{"cp":-20,…}]}</avereth>): its keys like
// json()'s (the numbers are whole Copper and stay, 1 cp = 1 Gold); idempotent
const blockKeys = (str) => (str.includes('<avereth>') ? str.replace(/<avereth>([\s\S]*?)<\/avereth>/g, (m, body) => `<avereth>${body
    .replace(/"(?:coin_cp|cp)"(\s*:)/g, '"gold"$1').replace(/"([A-Za-z0-9_]+)_cp"(\s*:)/g, '"$1_gold"$2')}</avereth>`) : str);

// a number set off from the coin by a mark and going on into a word that is no number, coin or rate starts the next
// phrase ("Registration's two silver, one time", "Two silver. One-time."): the old reader took it for the shorthand
// "one silver five" and gave up on the whole text; the converter reads the coin phrase without it (same offsets)
const SPELLED = 'one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve';
const NUMBERISH = new RegExp(`^(?:\\d+|${SPELLED}|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|copper|coppers|silver|silvers|gold|golds|cp|for|each|yes|done|please|a|an|per|apiece)$`, 'i');
// a count written with the multiplication sign ("Fang ×2, 20 cp", the engine's own lists) is no number of the amount
const masked = (str) => str.replace(/×(\d+)/g, (m, n) => `×${'q'.repeat(n.length)}`).replace(new RegExp(`(\\b(?:coppers?|silvers?|gold)\\s*[,.;!?—–]\\s*)(\\d+|${SPELLED})(?=[\\s-]+([A-Za-z]+))`, 'gi'),
    (m, head, n, after) => (NUMBERISH.test(after) ? m : head + 'q'.repeat(n.length)));
// "a copper six", "the copper six", "Copper six it is" (b18-rogue): six coppers, as the old engine read the fee; put in
// the usual order ("six copper") and then converted like any amount
const INVERTED = new RegExp(`\\b(?:(a|the)\\s+)?(C|c)opper\\s+(${SPELLED})\\b(?=\\s*(?:[,.;!?"”]|it\\b|$))`, 'gi');
const inverted = (str) => str.replace(INVERTED, (m, article, c, n) => {
    const the = /^the$/i.test(article || '');
    const capital = the ? false : article ? /^A/.test(article) : c === 'C';
    const words = `${n.toLowerCase()} copper`;
    return `${the ? `${article} ` : ''}${capital ? words[0].toUpperCase() + words.slice(1) : words}`;
});

function segment(input) {
    if (!/copper|silver|gold|\d\s*(?:cp|c|s|g)\b/i.test(input)) return input;
    const str = inverted(input);
    const sums = merged(str, (coinEvidence(masked(str), LEGACY).sums || []).filter((x) => x.cp !== null));
    // one amount the old reader cannot read ("one silver ten") made it give up on the whole text: each sentence and each
    // part set off by a dash keeps its own amounts (a sum never runs over a sentence end, Build .138)
    const parts = sums.length ? null : str.split(/((?<=[.!?])\s+|\s*[—–]\s*)/);
    if (parts && parts.length > 1) return parts.map((part, i) => (i % 2 ? part : segment(part))).join('');
    if (!sums.length) return coinNouns(str);
    let out = '';
    let last = 0;
    for (const x of sums) {
        let start = x.raw_start;
        let end = x.raw_end;
        while (end > start && /[^a-z0-9]/i.test(str[end - 1])) end--;
        if (start < last) continue;
        // a coin abbreviation inside a token is no money: an id, a hash or a file name ("live_0930c.json", "d45d864c",
        // "\\u2019s", "2560339c"), a label or a version ("9C-2a", "Paket 1C", "4.0c", "7c. In a dungeon …")
        const own0 = str.slice(start, end);
        const short = /\d\s*(?:cp|c|s|g)$/i.test(own0);
        if (start > 0 && /[A-Za-z_]/.test(str[start - 1])) continue;
        // a coin word joined to the next word names a thing or a measure ("a silver-hilted blade", "a copper-count's worth")
        if (/^-[A-Za-z]/.test(str.slice(end))) continue;
        if (short && (/[A-Z]$/.test(own0) || /\./.test(own0) || /\d{5,}[a-z]+$/i.test(own0) || (start > 0 && /[0-9.]/.test(str[start - 1])) || /^[-./_]?[A-Za-z0-9]/.test(str.slice(end))
            || (/^\s*$/.test(str.slice(0, start)) && /^\.\s+[A-Z]/.test(str.slice(end))))) continue;
        // a unit letter set off by a space is a measure, not silver ("in 2 s", "within 900 s"); an age by decade neither
        // ("| 50s, political", "early 20s"). Copper keeps its spaced shorthand ("bunks 2 c", an A0 recording), a price its
        // short silver ("for 1s", "common 10s, fine 14s")
        if (short && (/\d\s+s$/i.test(own0) || (/^[1-9]0s$/i.test(own0) && /(?:\||\b(?:early|mid|late|his|her|their))\s*$/i.test(str.slice(0, start))))) continue;
        const after = str.slice(end).match(/^\s*([a-z]+)/i)?.[1]?.toLowerCase();
        const hyphen = /[a-z0-9]-(?:copper|coppers|silver|silvers|gold)$/i.test(str.slice(start, end));
        const own1 = str.slice(start, end);
        const ends = !after || /^\s*[^\sa-z]/i.test(str.slice(end)) || hyphen;
        const closed = MODE === 'rest' ? !ends && !roundOne(after) && roundTwo(after, own1) && !/gold|\d\s*g\b/i.test(own1)
            : ends || roundTwo(after, own1);
        if (!closed) continue;
        // bare numbers before the amount, set off by commas, are a range or a count of the same coin, never added to it
        // ("four, five silver" is 40 to 50, not 90; "three, and six coppers"): each is its value in that coin
        let lead = '';
        let from = start;
        const bare = own1.match(/^((?:[a-z0-9-]+,\s*)+)(and\s+)?(?=\S)/i);
        if (bare && !/copper|silver|gold|\d\s*(?:cp|c|s|g)\b/i.test(bare[1])) {
            const coin = own1.match(/\b(coppers?|silvers?|golds?)\s*$/i)?.[1];
            const words = bare[1].split(',').map((w) => w.trim()).filter(Boolean);
            // "a fine one, forty copper", "for the three, and two copper", "all three, fourteen copper the lot", "Level 1,
            // 5 Silver": the number counts or names a thing, not coins
            const prev = str.slice(0, start).match(/([A-Za-z]+)\s*$/)?.[1]?.toLowerCase();
            const pronoun = (/^one$/i.test(words[0]) && Boolean(prev)) || KEEP_BEFORE.has(prev);
            const values = words.map((w) => (coin ? coinEvidence(`${w} ${coin}`, LEGACY).cp : null));
            if (!pronoun && (!values.length || !values.every(Number.isInteger))) continue;
            lead = pronoun ? bare[0] : `${values.join(', ')}, ${bare[2] || ''}`;
            from = start + bare[0].length;
        }
        // the value of these words alone ("Three coppers" of "Three coppers, then a fourth added" is 3; the addition stays)
        const own = coinEvidence(str.slice(from, end), LEGACY).cp ?? x.cp;
        out += `${str.slice(last, start)}${lead}${own} gold`;
        last = end;
    }
    return coinNouns(out + str.slice(last));
}

// One amount in several coins ("eight copper and a single silver piece" is 18, "five silver and eleven gold" 1150): the old
// reader gave it as one sum per coin; as gold it is one amount, else it would read as two ("several amounts"). Sums whose
// coins repeat ("1 gold 4 silver and 7 silver 2 copper") are two prices and stay apart.
const COINS = (t) => new Set([...String(t).toLowerCase().matchAll(/\b(copper|silver|gold)s?\b|\d\s*(cp|c|s|g)\b/g)]
    .map((m) => m[1] || { cp: 'copper', c: 'copper', s: 'silver', g: 'gold' }[m[2]]));
function merged(str, sums) {
    const out = [];
    for (const x of sums) {
        const prev = out.at(-1);
        const gap = prev ? str.slice(prev.raw_end, x.raw_start) : null;
        if (prev && /^\s*,?\s*(?:and|plus)\s*$/i.test(gap)) {
            const a = COINS(str.slice(prev.raw_start, prev.raw_end));
            const b = COINS(str.slice(x.raw_start, x.raw_end));
            if (a.size && b.size && [...a].every((c) => !b.has(c))) {
                out[out.length - 1] = { ...prev, cp: prev.cp + x.cp, raw_end: x.raw_end };
                continue;
            }
        }
        out.push(x);
    }
    return out;
}

// A copper without a number of its own ("another copper for the wash", "a few copper coins") is one gold for one
// copper: the coin word becomes gold where it names money (a word that may follow a coin phrase, or the end), never
// a thing of copper ("copper pots", "a copper-bottomed kettle"). Silver without a number has no value-equal word and
// stays as it is.
function coinNouns(str) {
    return str.replace(/(^|[^A-Za-z-])(coppers?)\b(?!-)(?=(\s*[^\sA-Za-z]|\s+([A-Za-z]+)|\s*$))/gi, (m, before, word, rest, next) => {
        const money = MODE === 'rest' ? Boolean(next) && !roundOne(next.toLowerCase()) && roundTwo(next.toLowerCase(), word)
            : !next || roundTwo(next.toLowerCase(), word);
        return money ? `${before}${word[0] === 'C' ? 'Gold' : 'gold'}` : m;
    });
}

const KEY = (k) => (k === 'coin_cp' || k === 'cp' ? 'gold' : k.replace(/_cp$/, '_gold'));

/** A JSON text adapted token by token like json(), its format kept (keys, texts, currency_quote pairs). */
function tokens(src) {
    const VAL = String.raw`(?:null|"(?:[^"\\]|\\.)*")`;
    return src.replace(/"(?:[^"\\]|\\.)*"/g, (tok, at) => {
        const value = JSON.parse(tok);
        const isKey = /^\s*:/.test(src.slice(at + tok.length, at + tok.length + 8));
        const next = isKey ? KEY(value) : json(value);
        return next === value ? tok : JSON.stringify(next);
    }).replace(new RegExp(String.raw`,\s*"currency_quote"\s*:\s*${VAL}`, 'g'), '')
        .replace(new RegExp(String.raw`"currency_quote"\s*:\s*${VAL}\s*,\s*`, 'g'), '');
}

/** Fields and texts of a recorded value, value-equal; a text that is a JSON answer is adapted as JSON. */
export function json(v) {
    if (typeof v === 'string') return answer(v);
    if (Array.isArray(v)) return v.map(json);
    if (!v || typeof v !== 'object') return v;
    const out = {};
    for (const [k, x] of Object.entries(v)) {
        if (k === 'currency_quote') continue;
        out[KEY(k)] = json(x);
    }
    return out;
}

// a recorded model answer: JSON (bare, fenced, or after a <think> block) is adapted as JSON and written back in place
function answer(s) {
    const m = s.match(/^(\s*(?:<think>[\s\S]*?<\/think>\s*)?(?:```(?:json)?\s*)?)[[{]/i);
    if (m) {
        const start = m[1].length;
        for (let end = s.length; end > start; end--) {
            if (!/[\]}]/.test(s[end - 1])) continue;
            const body = s.slice(start, end);
            try { JSON.parse(body); } catch { continue; /* not this end */ }
            const next = tokens(body);
            return next === body ? s : s.slice(0, start) + next + s.slice(end);
        }
    }
    return text(s);
}

// The bindings of a recorded chat to its own texts (src/host.js, src/v4/revisions.js, src/action_input.js): a record's
// text_hash, input_hash and action_input_hash, a decision card's source input_hash, a revision link avereth_parent or
// avereth_reply_parent ("index/swipe/hash of the text"), a HUD input's base_revision (the hash of the chat before it).
// Each one that held before holds for the adapted texts after; one that did not hold stays as it was.
const canonical = (x) => JSON.stringify(x, (_k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, v[k]])) : v));
/** Every text of a message (mes, each swipe) and every HUD input: its hash before → its hash adapted. */
function textHashes(v, map = new Map()) {
    if (Array.isArray(v)) { for (const x of v) textHashes(x, map); return map; }
    if (!v || typeof v !== 'object') return map;
    const text = (t) => { if (typeof t === 'string') map.set(hash32(t), hash32(json(t))); };
    text(v.mes);
    if (Array.isArray(v.swipes)) v.swipes.forEach(text);
    if (v.avereth_action_input && typeof v.avereth_action_input === 'object') map.set(hash32(canonical(v.avereth_action_input)), hash32(canonical(json(v.avereth_action_input))));
    for (const x of Object.values(v)) textHashes(x, map);
    return map;
}
const PLAIN = new Set(['text_hash', 'input_hash', 'action_input_hash']);
const LINK = new Set(['avereth_parent', 'avereth_reply_parent']);
const linked = (x, map) => (typeof x === 'string' ? x.replace(/^(\d+\/\d+\/)([0-9a-f]{8})$/, (m, a, h) => (map.has(h) ? a + map.get(h) : m)) : x);
function rehash(v, map) {
    if (Array.isArray(v)) return v.map((x) => rehash(x, map));
    if (!v || typeof v !== 'object') return v;
    const out = {};
    for (const [k, x] of Object.entries(v)) out[k] = PLAIN.has(k) && map.has(x) ? map.get(x) : LINK.has(k) ? linked(x, map) : rehash(x, map);
    return out;
}
function rehashText(text, map) {
    return text.replace(/("(?:text_hash|input_hash|action_input_hash)"\s*:\s*")([0-9a-f]{8})(")/g, (m, a, h, b) => (map.has(h) ? a + map.get(h) + b : m))
        .replace(/("(?:avereth_parent|avereth_reply_parent)"\s*:\s*"\d+\/\d+\/)([0-9a-f]{8})(")/g, (m, a, h, b) => (map.has(h) ? a + map.get(h) + b : m));
}
const isChat = (a) => Array.isArray(a) && a.length > 0 && a.every((m) => m && typeof m === 'object' && typeof m.mes === 'string' && 'is_user' in m);
/** HUD inputs bound to the chat before them: the binding of the adapted chat (in place in `after`), message by message
 * (a later prefix holds the earlier inputs and records); the record's own copy and hash of its input follow it.
 * Returns the replaced values: bases (old → new base_revision), hashes (adapted → final action_input_hash). */
function revisions(before, after, out = { bases: new Map(), hashes: new Map() }) {
    if (isChat(before) && Array.isArray(after) && after.length === before.length) {
        for (let i = 0; i < before.length; i++) {
            const input = before[i]?.extra?.avereth_action_input, now = after[i]?.extra?.avereth_action_input;
            if (!input || !now) continue;
            const r = before[i].extra.avereth, ar = after[i].extra.avereth;
            const was = input.base_revision;
            if (typeof was === 'string' && was === actionPrefix(before, i)) {
                const next = actionPrefix(after, i);
                now.base_revision = next;
                if (ar?.action_input?.base_revision === was) ar.action_input.base_revision = next;
                out.bases.set(was, next);
            }
            if (r && ar && r.action_input_hash === hash32(canonical(input))) {
                const next = hash32(canonical(now));
                if (ar.action_input_hash !== next) out.hashes.set(ar.action_input_hash, next);
                ar.action_input_hash = next;
            }
        }
        return out;
    }
    if (Array.isArray(before)) before.forEach((x, k) => revisions(x, after?.[k], out));
    else if (before && typeof before === 'object') for (const [k, x] of Object.entries(before)) if (k !== 'currency_quote') revisions(x, after?.[KEY(k)], out);
    return out;
}

// Offsets into a message text (src/v4/world.js, an offer line's evidence: {source_reference: {message, text_hash},
// ranges: [{start, end}]}) move with the adapted text, so that a range holds the same words after: a token diff of the
// two texts (Myers) maps each position; a range over replaced words covers their replacement.
const TOKEN = /\s+|[A-Za-z0-9]+|[^\sA-Za-z0-9]/g;
function matched(a, b, limit = 4000) {
    const n = a.length, m = b.length, off = n + m + 1;
    const v = new Int32Array(2 * off + 2);
    const trace = [];
    for (let d = 0; d <= Math.min(n + m, limit); d++) {
        trace.push(v.slice());
        for (let k = -d; k <= d; k += 2) {
            let x = k === -d || (k !== d && v[off + k - 1] < v[off + k + 1]) ? v[off + k + 1] : v[off + k - 1] + 1;
            let y = x - k;
            while (x < n && y < m && a[x] === b[y]) { x++; y++; }
            v[off + k] = x;
            if (x >= n && y >= m) {
                const match = new Int32Array(n).fill(-1);
                let [i, j] = [n, m];
                for (let e = d; e >= 0 && (i > 0 || j > 0); e--) {
                    const w = trace[e], q = i - j;
                    const pk = q === -e || (q !== e && w[off + q - 1] < w[off + q + 1]) ? q + 1 : q - 1;
                    const px = e ? w[off + pk] : 0, py = e ? px - pk : 0;
                    while (i > px && j > py) { i--; j--; match[i] = j; }
                    [i, j] = [px, py];
                }
                return match;
            }
        }
    }
    return null;
}
/** (old text, adapted text) → (position, end) → the position in the adapted text, or null if the texts do not align. */
function shifter(old, now) {
    const A = [...old.matchAll(TOKEN)], B = [...now.matchAll(TOKEN)];
    const match = matched(A.map((t) => t[0]), B.map((t) => t[0]));
    if (!match) return null;
    const before = [], after = [];
    let last = 0;
    for (let i = 0; i < A.length; i++) { if (match[i] >= 0) last = B[match[i]].index + B[match[i]][0].length; before[i] = last; }
    let next = now.length;
    for (let i = A.length - 1; i >= 0; i--) { if (match[i] >= 0) next = B[match[i]].index; after[i] = next; }
    return (pos, end) => {
        if (pos >= old.length) return now.length;
        let lo = 0, hi = A.length - 1;
        while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (A[mid].index <= pos) lo = mid; else hi = mid - 1; }
        if (match[lo] >= 0) return B[match[lo]].index + (pos - A[lo].index);
        if (match[lo] < 0 && pos === A[lo].index && !end) return before[lo];
        return end ? after[lo] : before[lo];
    };
}
/** Every message text of `v` that adapting changes: adapted text hash → the position map from its old text. */
function textPairs(v, out = new Map()) {
    if (Array.isArray(v)) { for (const x of v) textPairs(x, out); return out; }
    if (!v || typeof v !== 'object') return out;
    const text = (t) => { if (typeof t !== 'string') return; const now = json(t); if (now !== t && typeof now === 'string') out.set(hash32(now), [t, now]); };
    text(v.mes);
    if (Array.isArray(v.swipes)) v.swipes.forEach(text);
    for (const x of Object.values(v)) textPairs(x, out);
    return out;
}
const shifters = new Map();
function reranged(ranges, pair) {
    const key = pair[1];
    if (!shifters.has(key)) { if (shifters.size > 500) shifters.clear(); shifters.set(key, shifter(pair[0], pair[1])); }
    const f = shifters.get(key);
    return f ? ranges.map((r) => (r && Number.isInteger(r.start) && Number.isInteger(r.end) ? { ...r, start: f(r.start, false), end: f(r.end, true) } : r)) : ranges;
}
function reranges(v, pairs) {
    if (!pairs.size) return v;
    if (Array.isArray(v)) return v.map((x) => reranges(x, pairs));
    if (!v || typeof v !== 'object') return v;
    const out = {};
    for (const [k, x] of Object.entries(v)) out[k] = reranges(x, pairs);
    const pair = pairs.get(v.source_reference?.text_hash);
    if (pair && Array.isArray(v.ranges)) out.ranges = reranged(v.ranges, pair);
    return out;
}
function rerangesText(text, pairs) {
    if (!pairs.size) return text;
    return text.replace(/("source_reference"\s*:\s*\{\s*"message"\s*:\s*\d+\s*,\s*"text_hash"\s*:\s*"([0-9a-f]{8})"\s*\}\s*,\s*"ranges"\s*:\s*)(\[[^\]]*\])/g, (m, head, h, list) => {
        const pair = pairs.get(h);
        if (!pair) return m;
        const now = reranged(JSON.parse(list), pair);
        let k = 0;
        return head + list.replace(/("start"\s*:\s*)\d+(\s*,\s*"end"\s*:\s*)\d+/g, (x, a, b) => { const r = now[k++]; return `${a}${r.start}${b}${r.end}`; });
    });
}

/** A whole recording (a chat with its records and answers, or any value holding one): json() with its records' hashes
 * and evidence ranges kept true to the adapted messages. */
export function recording(v) {
    const out = reranges(rehash(json(v), textHashes(v)), textPairs(v));
    revisions(v, out);
    return out;
}
/** Outputs recorded on the texts of `sources` (a replay reference on its corpus): json() with their hashes and evidence
 * ranges moved to the adapted texts, as recording() moves them in the recording itself. */
export function adaptedTo(v, sources) {
    return reranges(rehash(json(v), textHashes(sources)), textPairs(sources));
}

/** A recorded chat-completions entry: its answer adapted like json(). */
export function call(c) {
    if (!c?.response?.choices?.length) return c;
    const r = structuredClone(c);
    for (const ch of r.response.choices) if (typeof ch.message?.content === 'string') ch.message.content = answer(ch.message.content);
    return r;
}

// Einmalige Anpassung der Testfixtures (Paket 1C, gesondert gekennzeichneter Commit): jede Datei genau einmal, die
// Originale liegen am Ausgangsstand A0 (851f6278). Replay-Korpus, Referenz und Zielkorpus werden nie so geschrieben.
// Die Datei wird Token für Token angepasst (Schlüssel, Texte, currency_quote-Paare); ihr Format bleibt.
//   node tools/gold/convert.mjs --fixtures <file.json|file.json.gz|file.jsonl>...
export function fixtureText(raw, { lines = false, rest = false } = {}) {
    MODE = rest ? 'rest' : 'all';
    try { return fixtureOnce(raw, lines); } finally { MODE = 'all'; }
}
function fixtureOnce(raw, lines) {
    const parse = (t) => (lines ? t.split('\n').map((l) => (l.trim() ? JSON.parse(l) : null)) : JSON.parse(t));
    const before = parse(raw);
    const map = textHashes(before);
    let out = rerangesText(rehashText(lines ? raw.split('\n').map((l) => (l.trim() ? tokens(l) : l)).join('\n') : tokens(raw), map), textPairs(before));
    // a chat as lines (SillyTavern .jsonl): its first line is the chat's metadata, the messages follow
    const chat = (v) => (lines ? v.filter(Boolean).filter((m) => typeof m.mes === 'string') : v);
    const { bases, hashes } = revisions(chat(before), chat(parse(out)));
    if (bases.size) out = out.replace(/("base_revision"\s*:\s*")([0-9a-f]{8})(")/g, (m, a, h, b) => (bases.has(h) ? a + bases.get(h) + b : m));
    if (hashes.size) out = out.replace(/("action_input_hash"\s*:\s*")([0-9a-f]{8})(")/g, (m, a, h, b) => (hashes.has(h) ? a + hashes.get(h) + b : m));
    parse(out);
    return out;
}
// round 2 on a fixture converted by round 1 (only its leftovers, see MONEY_NEXT):
//   node tools/gold/convert.mjs --fixtures-rest <file>...
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href && /^--fixtures(?:-rest)?$/.test(process.argv[2])) {
    const fs = await import('node:fs');
    const zlib = await import('node:zlib');
    const rest = process.argv[2] === '--fixtures-rest';
    for (const f of process.argv.slice(3)) {
        if (/(^|\/)tests\/(replay|corpus)\//.test(f)) throw new Error(`${f}: historical corpus, converted only on load`);
        const gz = f.endsWith('.gz');
        const raw = gz ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8');
        const out = fixtureText(raw, { lines: /\.jsonl(\.gz)?$/.test(f), rest });
        if (out === raw) continue;
        fs.writeFileSync(f, gz ? zlib.gzipSync(out) : out);
        console.log(`converted ${f}`);
    }
}
