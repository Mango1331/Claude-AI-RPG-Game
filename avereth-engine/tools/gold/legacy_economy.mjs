// EINGEFROREN – Architekturtransformation Paket 1C: der Münzleser des bisherigen Systems (Kupfer/Silber/Gold, 10/10)
// unverändert aus src/economy.js am Ausgangsstand A0 851f6278 (rules.currency copper_per_silver 10, silver_per_gold 10).
// Nur für tools/gold/convert.mjs: wertgleiche Anpassung alter Aufzeichnungen und Testdaten an die Einheitswährung
// Gold (1 cp = 1 Gold). Kein Produktcode importiert diese Datei.

// Coin arithmetic (Core #22): whole Copper, exact transactions, normalisation, no invented change.

export function splitCoin(cp, content) {
    const cps = content.rules.currency.copper_per_silver;
    const spg = content.rules.currency.silver_per_gold;
    const gold = Math.floor(cp / (cps * spg));
    const silver = Math.floor((cp % (cps * spg)) / cps);
    const copper = cp % cps;
    return { gold, silver, copper };
}

export function formatCoin(cp, content) {
    const { gold, silver, copper } = splitCoin(cp, content);
    const parts = [];
    if (gold) parts.push(`${gold} Gold`);
    if (silver) parts.push(`${silver} Silver`);
    if (copper || !parts.length) parts.push(`${copper} Copper`);
    return parts.join(' ');
}

/** Parse "5 Silver", "2 gold 3 copper", "12c", "1s 5c" into Copper. Returns null if unparseable. */
export function parseCoin(text, content) {
    const cps = content.rules.currency.copper_per_silver;
    const spg = content.rules.currency.silver_per_gold;
    const re = /(-?\d+)\s*(gold|g|silver|s|copper|c|cp)\b/gi;
    let m;
    let total = 0;
    let found = false;
    while ((m = re.exec(String(text)))) {
        found = true;
        const n = parseInt(m[1], 10);
        const u = m[2].toLowerCase();
        total += u.startsWith('g') ? n * cps * spg : u.startsWith('s') ? n * cps : n;
    }
    return found ? total : null;
}

/** Validate a coin delta for an entity; returns {ok, value, error}. */
export function applyCoin(currentCp, deltaCp) {
    if (!Number.isInteger(deltaCp)) return { ok: false, error: 'coin amounts must be whole Copper' };
    const value = currentCp + deltaCp;
    if (value < 0) return { ok: false, error: `insufficient coin (${currentCp} cp, needs ${-deltaCp} cp)` };
    return { ok: true, value };
}

// Patch 3 (live 18.10.2026: the chartmaker asked "two silver", the extractor wrote 200 cp, the engine read two gold
// and the story rewrote the price to fit): an amount the story says in words is read by the engine itself, in its own
// units. Numbers as digits or words ("two silver", "a silver and five coppers", "twelve coppers", "a dozen copper").
const SMALL = { a: 1, an: 1, one: 1, single: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, dozen: 12, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };

const ORDINAL = { second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10 };

/** Build .281 (S5): the number words every reader shares (finance_evidence builds its range words from them). */
export const NUMBER_WORDS = Object.freeze(Object.keys(SMALL));

// Build .281 (Wirtschaftsreview B2/S5, ENT-359): one reading of numbers for every money path (offer, bid, gift, his own
// payment) and the plain number readers below. A digit group with thousands separators ("1,200") and a decimal ("2.5")
// are one number each; two separate digit groups are never added up ("1,200" was read as 1 + 200, "5, 10" as 15).
const DIGITS = String.raw`(?<![\d.,])(?:\d{1,3}(?:,\d{3})+|\d+\.\d+)(?!\d|[.,]\d)`;
const COIN_TOKEN = new RegExp(String.raw`${DIGITS}|[a-z0-9]+(?:'[a-z0-9]+)*`, 'g');
const PLAIN_TOKEN = new RegExp(String.raw`${DIGITS}|[a-z0-9]+`, 'g');
/** The value of a digit token ("3", "1,200", "2.5"), else null. */
const digitValue = (w) => /^\d[\d,]*(?:\.\d+)?$/.test(String(w)) ? Number(String(w).replace(/,/g, '')) : null;

/** "two", "twenty-five", "a hundred", "3", "1,200", "a dozen" -> number, or null. */
function numberOf(words) {
    const w = words.filter((x, i) => x && x !== 'and' && !(['a', 'an'].includes(x) && words[i + 1] === 'single'));
    if (!w.length) return null;
    if (w.length === 1 && digitValue(w[0]) !== null) return digitValue(w[0]);
    // two digit groups side by side are two numbers, never their sum
    if (w.filter((x) => digitValue(x) !== null).length > 1) return null;
    let total = 0;
    let cur = 0;
    for (const x of w) {
        if (digitValue(x) !== null) cur += digitValue(x);
        else if (x === 'hundred') cur = (cur || 1) * 100;
        else if (x === 'dozen') cur = (cur || 1) * 12;
        else if (SMALL[x] !== undefined) cur += SMALL[x];
        else return null;
    }
    total += cur;
    return total || null;
}

/** Build .281: a run of number words as an exact [numerator, denominator] ("2.5" = [25, 10]); a decimal stands alone. */
function rational(words) {
    const n = numberOf(words);
    if (n === null) return null;
    const decimal = words.find((w) => /^\d+\.\d+$/.test(w));
    if (!decimal) return [n, 1];
    if (words.filter((w) => w && w !== 'and').length !== 1) return null;
    return [Number(decimal.replace('.', '')), 10 ** decimal.split('.')[1].length];
}

// Build .281 (ENT-359): a fraction of a coin is read exactly or not at all. "half" stands before its money ("half a
// silver", "half a dozen copper") or after it ("a silver and a half"); a quarter or an ordinal part ("three quarters of a
// silver", "a tenth of a gold") needs its "of". A result that is no whole Copper ("three quarters of a silver" = 7.5)
// is incomplete; nothing is rounded, and no fraction is dropped from its money.
const HALVES = new Set(['half', 'halves']);
// Build .107: the words after which a coin phrase is over ("one silver five for the pelt", "… a night", "… each"); .281
// GR1: the same end of the phrase decides whether a trailing "and a half" is the coin's
const PHRASE_END = /^(?:for|each|yes|done|please|a|an|per|apiece)$/;
const QUARTERS = new Set(['quarter', 'quarters']);
function denominator(w, of) {
    if (HALVES.has(w)) return 2;
    if (!of) return null;
    if (QUARTERS.has(w)) return 4;
    const n = ORDINAL[w] ?? ORDINAL[String(w).replace(/s$/, '')];
    return n > 2 ? n : null;
}

/** Numeric/word amounts share one tokenizer; apostrophes inside words are never currency separators. */
/**
 * Build .142: the tokenizer's view of a text with, for every character of it, the offset in the raw text. Lowercase,
 * curly apostrophes straight, dashes as spaces, and a digit and its unit apart ("5cp" → "5 cp"); the money groups the
 * reader finds are given back as raw ranges, so a check can show and compare exactly the words it read.
 */
function cleanView(raw) {
    let base = '';
    const at = [];
    for (let i = 0; i < raw.length; i++) {
        let ch = raw[i].toLowerCase();
        if (ch.length !== 1) ch = raw[i];
        if (/[‘’‛′]/.test(ch)) ch = "'";
        if (/[-–—]/.test(ch)) ch = ' ';
        base += ch; at.push(i);
    }
    let clean = '';
    const map = [];
    let last = 0;
    for (const m of base.matchAll(/(\d)\s*(cp|c|s|g)\b/g)) {
        for (let k = last; k <= m.index; k++) { clean += base[k]; map.push(at[k]); }
        clean += ' '; map.push(at[m.index] + 1);
        const unit = m.index + m[0].length - m[2].length;
        for (let k = unit; k < m.index + m[0].length; k++) { clean += base[k]; map.push(at[k]); }
        last = m.index + m[0].length;
    }
    for (let k = last; k < base.length; k++) { clean += base[k]; map.push(at[k]); }
    map.push(raw.length);
    return { clean, map };
}

export function coinEvidence(text, content) {
    const { clean, map } = cleanView(String(text ?? ''));
    const tokens = [...clean.matchAll(COIN_TOKEN)].map(m => ({ word: m[0], start: m.index, end: m.index + m[0].length }));
    const parts = [];
    let complete = true;
    const currency = content.rules.currency;
    const COIN = /^(?:gold|golds|g|silver|silvers|s|copper|coppers|cp|c)$/;
    // Build .281: two tokens of one phrase stand with nothing but spaces between them
    const tight = (a, b) => a >= 0 && b < tokens.length && clean.slice(tokens[a].end, tokens[b].start).trim() === '';
    const fractionWord = (t) => !!t && (HALVES.has(t.word) || QUARTERS.has(t.word));
    // Build .138 (corpus b17-warrior#134: "Ten and eighteen. Forty copper." read as 68): the amount's number words
    // end at a sentence boundary; numbers of the sentence before are other prices
    const runBefore = (k) => {
        let j = k;
        while (j > 0 && (digitValue(tokens[j - 1].word) !== null || SMALL[tokens[j - 1].word] !== undefined || ['hundred', 'and'].includes(tokens[j - 1].word))
            && !/[.;!?]/.test(clean.slice(tokens[j - 1].end, tokens[j].start))) j--;
        while (j < k && tokens[j].word === 'and') j++;
        return j;
    };
    for (let i = 0; i < tokens.length; i++) {
        if (!COIN.test(tokens[i].word)) continue;
        const unit = tokens[i].word[0];
        const factor = unit === 'g' ? currency.copper_per_silver * currency.silver_per_gold : unit === 's' ? currency.copper_per_silver : 1;
        // value: the number of coins as [numerator, denominator] (Build .281, ENT-359: exact, never rounded)
        let j, value, fraction = false, unclear = false;
        if (fractionWord(tokens[i - 1]) && tight(i - 1, i)) {
            // Build .281: a fraction right before the coin: "a half silver", "two and a half silver", "three quarters silver"
            const f = i - 1, den = HALVES.has(tokens[f].word) ? 2 : 4;
            const num = tight(f - 1, f) ? numberOf([tokens[f - 1].word]) : null;
            if (num === null) { complete = false; continue; } // "half silver" names no amount
            j = f - 1; value = [num, den]; fraction = true;
            if (tokens[f - 2]?.word === 'and' && tight(f - 2, f - 1)) {
                const w = runBefore(f - 2);
                const whole = w < f - 2 ? rational(tokens.slice(w, f - 2).map(t => t.word)) : null;
                if (whole) { value = [whole[0] * den + num * whole[1], whole[1] * den]; j = w; }
            }
        } else {
            j = runBefore(i);
            value = rational(tokens.slice(j, i).map(t => t.word));
            if (value === null) {
                // An unquantified currency is not zero: "eight copper and the silver" is only a partial sum.
                if (/^(?:gold|golds|silver|silvers|copper|coppers|cp)$/.test(tokens[i].word)) complete = false;
                continue; // a gold necklace or a person's initial names no price
            }
            // Build .107 (audit of .106: "five silver and not a copper less" read as two prices): "not a (single) copper"
            // names no sum of its own; it insists on the other one
            if (tokens[j - 1]?.word === 'not' || (tokens[j - 1]?.word === 'single' && tokens[j - 3]?.word === 'not')) continue;
            // .282 K6 (GPT-281-E5-05): an amount the reader cannot hold whole is unclear, never a part of it: a magnitude it
            // has no word for before the run ("two thousand five hundred" was 500), a sign ("minus five", "-5" was +5), a
            // number past the exact integers ("9007199254740993" was …992)
            const raw = String(text ?? '');
            const rawStart = map[tokens[j].start];
            const signed = tokens[j - 1]?.word === 'minus' || /[-−–]\s*$/.test(raw.slice(Math.max(0, rawStart - 2), rawStart));
            const magnitude = /^(?:thousands?|millions?|billions?)$/.test(tokens[j - 1]?.word || '') || tokens.slice(j, i).some((t) => /^(?:thousands?|millions?|billions?)$/.test(t.word));
            const huge = tokens.slice(j, i).some((t) => /^\d[\d,]*$/.test(t.word) && t.word.replace(/,/g, '').length > 15) || !Number.isSafeInteger(value[0]);
            if (signed || magnitude || huge) { complete = false; continue; }
            // Build .281: a fraction before the number: "half a silver" (5), "three quarters of a silver" (7.5)
            let k = j - 1;
            const of = tokens[k]?.word === 'of' && tight(k, j);
            if (of) k--;
            const den = k >= 0 && tight(k, of ? k + 1 : j) ? denominator(tokens[k].word, of) : null;
            if (den) {
                const num = tight(k - 1, k) ? numberOf([tokens[k - 1].word]) : null;
                value = [value[0] * (num ?? 1), value[1] * den]; fraction = true; j = num !== null ? k - 1 : k;
            } else {
                // a half (or a quarter of) the words do not make exact ("half the forty copper", "a quarter of the forty
                // copper") is no amount of its own; "the east quarters, two silver a night" names lodging, no fraction
                let h = j - 1;
                for (let skip = 0; skip < 2 && ['of', 'the'].includes(tokens[h]?.word) && tight(h, h + 1); skip++) h--;
                const ofPart = tokens[h + 1]?.word === 'of';
                if ((HALVES.has(tokens[h]?.word) || (ofPart && QUARTERS.has(tokens[h]?.word))) && tight(h, h + 1)) { unclear = true; fraction = true; j = h; }
            }
        }
        let end = tokens[i].end;
        // Build .281: a fraction after the coin: "a silver and a half" (15). .281 GR1 (ENT-359): only where the half ends
        // the coin's phrase (the text's end, a mark, or a word that ends a coin phrase, PHRASE_END); a half the next word
        // goes on from is that word's, not the coin's: "a half-loaf", "a half loaf of bread", "a half dozen eggs", and a
        // half before another coin ("… and a half silver") is that coin's.
        if (!fraction && tokens[i + 1]?.word === 'and' && fractionWord(tokens[i + 3]) && tight(i, i + 1) && tight(i + 1, i + 2) && tight(i + 2, i + 3)) {
            const num = numberOf([tokens[i + 2].word]);
            const after = tokens[i + 4];
            if (num !== null && (!after || !tight(i + 3, i + 4) || PHRASE_END.test(after.word))) {
                const den = HALVES.has(tokens[i + 3].word) ? 2 : 4;
                value = [value[0] * den + num * value[1], value[1] * den]; fraction = true; end = tokens[i + 3].end;
            }
        }
        const n = value[0] / value[1];
        // whole Copper only: "three quarters of a silver" (7.5 cp) or "2.25 silver" is no amount of whole coin
        let amount = (value[0] * factor) % value[1] === 0 ? (value[0] * factor) / value[1] : null;
        // Common silver shorthand: "one silver eight" = one silver + eight copper.
        // Never silently ignore a dangling numeric suffix or invent its unit elsewhere.
        const next = tokens[i + 1], after = tokens[i + 2];
        const small = (t) => !!t && (/^\d+$/.test(t.word) || (SMALL[t.word] !== undefined && !['a', 'an'].includes(t.word)));
        if (!fraction && small(next) && !/^(?:gold|golds|silver|silvers|copper|coppers|cp|c|s|g)$/.test(after?.word || '')) {
            const lower = numberOf([next.word]);
            // Build .107: "one silver five a night" is the same shorthand before a rate
            const boundary = !after || /[,;.!?]/.test(clean.slice(next.end, after.start)) || PHRASE_END.test(after.word);
            if (unit !== 's' || lower === null || lower >= currency.copper_per_silver || !boundary || amount === null)
                return { cp: null, mentions: amount === null ? [] : [amount], compound: false, complete, sums: [] };
            amount += lower; end = next.end;
        } else if (!fraction && amount !== null && unit === 's' && next?.word === 'and' && small(after) && clean.slice(next.end, after.start).trim() === ''
            && (!tokens[i + 3] || /[,;.!?]/.test(clean.slice(after.end, tokens[i + 3].start)))) {
            // Build .138 (batch 20 #106: "eighty-four copper—eight silver and four"): the same shorthand with "and" at
            // the end of the phrase; "two silver and four plates" names no copper
            const lower = numberOf([after.word]);
            if (lower !== null && lower < currency.copper_per_silver) { amount += lower; end = after.end; }
        }
        // Build .138 (batch 20 #218: "Three coppers, then a fourth added after a moment's thought" was booked as 3): a
        // coin added to the same handover. "a fourth added" counts to four; "two more" adds two; any other addition
        // ("a few more") leaves the sum unresolved. A later unrelated number ("the fourth stall") adds nothing.
        // Build .281: nothing is added to a fraction or to an amount of no whole Copper; it stays unresolved
        const tail = clean.slice(end).split(/[.;!?]/)[0];
        const ordinal = tail.match(/^[\s,]*(?:then|and|plus|with)\s+(?:a|an)\s+(second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth)(?:\s+(?:one|coin|piece))?\s+(?:added|on top|more|besides|for good measure)\b/);
        const more = tail.match(/^[\s,]*(?:then|and|plus)\s+([a-z0-9]+(?: (?!more\b)[a-z]+)?|another)(?:\s+more)?(?:\s+(?:coins?|pieces?))?(?=\s*(?:,|$|added\b|on top\b|for good measure\b))/);
        const vague = /^[\s,]*(?:then|and|plus)\s+(?:a few|some|several|a couple)\s+more\b/.test(tail);
        if (ordinal) {
            const count = ORDINAL[ordinal[1]];
            if (!fraction && amount !== null && count === n + 1) amount += factor; else complete = false;
        } else if (more && (more[1] === 'another' || /\bmore\b/.test(more[0]))) {
            const extra = more[1] === 'another' ? 1 : numberOf(more[1].split(' '));
            if (extra === null || fraction || amount === null || !Number.isInteger(extra)) complete = false; else amount += extra * factor;
        } else if (vague) complete = false;
        if (unclear || amount === null) { complete = false; amount = null; }
        parts.push({ cp: amount, unit, start: tokens[j].start, end, fraction });
    }
    const cp = parts.length && parts.every((p) => p.cp !== null) ? parts.reduce((n, p) => n + p.cp, 0) : null;
    // "one silver and five copper" is one sum; two prices with intervening prose are not.
    // Build .138: one mixed sum runs from the higher unit to the lower ("eighty-four copper—eight silver" is two sums)
    const rank = { g: 3, s: 2, c: 1 };
    const compound = cp !== null && new Set(parts.map(p => p.unit)).size === parts.length
        && parts.every((p, i) => !i || (rank[p.unit] < rank[parts[i - 1].unit] && /^[\s,]*(?:and\s*)?$/.test(clean.slice(parts[i - 1].end, p.start))));
    // Build .138: the sums the text says, each mixed-currency sum ("one gold four silver") once, in falling units; the
    // trade reading compares them ("140 copper — that's 1 gold 4 silver" says one sum twice)
    // Build .281 (ENT-359): a sum with no exact whole-Copper amount stays in the list with cp null, its place known, so a
    // quote of a part of it ("a silver" of "half a silver") is never read as an amount; fraction marks a sum whose
    // fraction words belong to it
    const sums = [];
    for (const [i, p] of parts.entries()) {
        const prev = parts[i - 1];
        if (prev && rank[p.unit] < rank[prev.unit] && /^[\s,]*(?:and\s*)?$/.test(clean.slice(prev.end, p.start))) {
            const last = sums.at(-1);
            last.cp = last.cp === null || p.cp === null ? null : last.cp + p.cp; last.end = p.end;
            if (p.fraction) last.fraction = true;
        } else sums.push({ cp: p.cp, start: p.start, end: p.end, ...(p.fraction ? { fraction: true } : {}) });
    }
    // Build .142: each sum also as its range in the raw text (raw_start inclusive, raw_end exclusive)
    for (const x of sums) { x.raw_start = map[x.start]; x.raw_end = map[x.end - 1] + 1; }
    return { cp, mentions: parts.filter((p) => p.cp !== null).map(p => p.cp), compound, complete, sums };
}

/** "two silver" -> 20; "a silver and five coppers" -> 15; no stated whole-coin amount -> null. */
export function coinFromWords(text, content) {
    return coinEvidence(text, content).cp;
}

/** Every explicit amount, including abbreviations; components of a mixed-currency sum stay separate. */
export function coinMentions(text, content) {
    return coinEvidence(text, content).mentions;
}

// Build .281 (S5): the plain number readers below are views of the same tokens and numbers as the coin reader: one
// number per digit group ("1,200" is 1200, never 1 and 200 or their sum 201), and two digit groups side by side are two
// numbers ("5 10" is 5 and 10, never 15).
const plainWords = (text) => [...String(text ?? '').toLowerCase().replace(/[-–]/g, ' ').matchAll(PLAIN_TOKEN)].map((m) => m[0]);
const runWord = (w) => digitValue(w) !== null || (SMALL[w] !== undefined && !['a', 'an', 'single'].includes(w)) || w === 'hundred';
function numberRunsOf(text) {
    const runs = [];
    let run = [];
    for (const w of plainWords(text)) {
        if (runWord(w)) {
            if (digitValue(w) !== null && run.some((x) => digitValue(x) !== null)) { runs.push(run); run = []; }
            run.push(w);
        } else if (run.length) { runs.push(run); run = []; }
    }
    if (run.length) runs.push(run);
    return runs;
}

/** Every number a text says, in digits or words ("two", "twelve", "twenty five", "200"). */
export function numbersIn(text) {
    const out = new Set();
    for (const run of numberRunsOf(text)) {
        const n = numberOf(run);
        if (n !== null) out.add(n);
        for (const w of run) { const m = numberOf([w]); if (m !== null && !['a', 'an'].includes(w)) out.add(m); }
    }
    return out;
}

/** Build .142: the numbers a text names, one per run of number words ("twenty-four" is 24, not 20 and 4). */
export function numberRuns(text) {
    return numberRunsOf(text).map((run) => numberOf(run)).filter((n) => n !== null);
}

/** Build .138: the number a text ends with, in digits or words ("…, fifty-six" -> 56), or null. */
export function trailingNumber(text) {
    const words = plainWords(text);
    const run = [];
    while (words.length && (runWord(words.at(-1)) || words.at(-1) === 'and') && !(digitValue(words.at(-1)) !== null && run.some((x) => digitValue(x) !== null))) run.unshift(words.pop());
    while (run[0] === 'and') run.shift();
    return run.length ? numberOf(run) : null;
}
