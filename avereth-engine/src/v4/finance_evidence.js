// Build .142 – finance consolidation (patch_plans_10b/PATCH_PAYMENT_CONSOLIDATION.md §3, §5.2): the one pure check of
// money claims against the text they come from. No state, no provider, no hidden chat history. It finds the words a
// claim quotes, reads their complete money group (economy.coinEvidence), and does only the calculation the claim
// names (since .144 S2 only one total; a unit price only for one unit). Every result says what it is:
//   verified      the amount is complete and carried by the named calculation;
//   missing       no source, no unique place of the words, or no amount in them (never "0 cp");
//   incomplete    the money continues ("and the silver", "then a fourth") or cannot be finished;
//   contradicted  the assigned figures disagree, so no single amount is left.
// Only verified can move money; the caller decides the rest (repair, clarification, nothing). Meaning – who pays whom,
// whether an offer binds – is the model's; this file only says whether its words carry its numbers. A weaker or
// missing result never falls back to a looser search of the whole text.
import { coinEvidence, numberRuns, NUMBER_WORDS } from '../economy.js';
import { normText } from '../util.js';

export const EVIDENCE = Object.freeze({ VERIFIED: 'verified', MISSING: 'missing', INCOMPLETE: 'incomplete', CONTRADICTED: 'contradicted' });
const result = (state, extra = {}) => ({ state, cp: null, reported_cp: null, reported_mismatch: false, reason: null, source: null, calculation: null, ...extra });

/** Letters and digits kept (lowercase, accents dropped), every other run one space; each kept place knows its raw offset. */
function view(text) {
    const raw = String(text ?? '');
    let flat = '';
    const at = [];
    let gap = true;
    for (let i = 0; i < raw.length; i++) {
        const ch = raw[i].normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
        if (/^[a-z0-9]$/.test(ch)) { flat += ch; at.push(i); gap = false; }
        else if (!gap) { flat += ' '; at.push(i); gap = true; }
    }
    if (flat.endsWith(' ')) { flat = flat.slice(0, -1); at.pop(); }
    return { flat, at, raw };
}
const flatten = (text) => view(text).flat.trim();

/**
 * Where the quoted words stand in the source (raw offsets), searched inside `within` when given. Found once: found;
 * nowhere: missing; more than once: ambiguous (which act it belongs to is then not known).
 */
export function findQuote(source, quote, within = null) {
    if (within && (!Number.isInteger(within.start) || !Number.isInteger(within.end))) return { state: 'missing' };
    const q = flatten(quote);
    if (!q) return { state: 'missing' };
    const v = view(source);
    const hits = [];
    for (let k = v.flat.indexOf(q); k >= 0; k = v.flat.indexOf(q, k + 1)) {
        // whole words only
        if ((k > 0 && v.flat[k - 1] !== ' ') || (k + q.length < v.flat.length && v.flat[k + q.length] !== ' ')) continue;
        const start = v.at[k];
        const end = v.at[k + q.length - 1] + 1;
        if (start > 1 && /[-–]/.test(v.raw[start - 1]) && /[a-z0-9]/i.test(v.raw[start - 2])) continue;
        if (within && (start < within.start || end > within.end)) continue;
        hits.push({ start, end });
    }
    if (!hits.length) return { state: 'missing' };
    if (hits.length > 1) return { state: 'ambiguous', hits };
    return { state: 'found', ...hits[0] };
}

export function speechPassages(source) {
    const matches = [...source.matchAll(/"[^"]*"|“[^”]*”|«[^»]*»/g)];
    return matches.map((match, i) => {
        const start = match.index + 1, end = start + match[0].length - 2;
        const previousEnd = i ? matches[i - 1].index + matches[i - 1][0].length : 0;
        const before = source.slice(previousEnd, start - 1).split(/\r?\n/).at(-1);
        const after = source.slice(end + 1, matches[i + 1]?.index).split(/[.!?\n]/)[0];
        return { start, end, before, after };
    });
}

const passageAt = (passages, at) => passages.find(p => p.start <= at.start && p.end >= at.end);
export const SPEECH_TAG = String.raw`(?:said|says?|asked|asks?|replied|replies|answered|answers?|offered|offers?|added|adds?|called|calls?|cut in)`;

function namedSpeakers(source, passage, at, people) {
    const sentence = sentenceOf(source, at.start, at.end);
    return people.filter(person => person.names.some(name => {
        const named = `\\b${escape(name)}\\b`;
        const leading = new RegExp(String.raw`(?:^|[.!?])\s*,?\s*${named}\s*(?::|\s+(?:then\s+)?${SPEECH_TAG}\b)`, 'i');
        if (!passage) return leading.test(source.slice(sentence.start, at.start).split(/[,;](?=\s)/).at(-1));
        const trailing = new RegExp(String.raw`^\s*(?:${named}\s+${SPEECH_TAG}\b|${SPEECH_TAG}\s+${named})`, 'i');
        return leading.test(passage.before) || (/,\s*$/.test(source.slice(passage.start, passage.end)) && trailing.test(passage.after));
    }));
}

const goodsMentioned = (text, goods) => {
    const words = new Set(flatten(text).replace(/s\b/g, '').split(' '));
    return goods.length > 0 && goods.every(name => words.has(flatten(name).replace(/s$/, '').split(' ').at(-1)));
};

/** Recover a contiguous commercial clause from a model quote joined with editorial ellipses. */
export function commercialAnchor(source, said, pricing, bid = null) {
    const whole = findQuote(source, said);
    const raw = String(source ?? '');
    const parts = String(said || '').split(/\.{3,}|…/).map(text => text.trim());
    const passages = bid ? speechPassages(raw) : [];
    const speakers = (at, passage = passageAt(passages, at)) => namedSpeakers(raw, passage, at, bid.people);
    const otherSpeaker = (people) => people.some(person => person.id !== bid.buyer);
    const conflict = { state: EVIDENCE.CONTRADICTED, reason: 'bid_evidence_conflict' };
    if (whole.state === 'found' && bid && pricing?.quote && parts.length === 1) {
        const price = findQuote(raw, pricing.quote, whole);
        const ranges = price.state === 'found' ? [price] : price.hits || [];
        if (ranges.some(at => otherSpeaker(speakers(at)))) return conflict;
    }
    if (parts.length < 2 || !pricing?.quote || (!bid && whole.state !== 'missing')) return whole;
    // Normalized quote matching ignores ellipses and other punctuation, including dialogue boundaries.
    const missing = { state: 'missing' };
    let previousEnd = 0;
    let anchor;
    let recoveredPrice;
    for (const part of parts) {
        const at = findQuote(raw, part);
        if (at.state !== 'found' || at.start < previousEnd) return missing;
        previousEnd = at.end;
        const passage = passageAt(passages, at);
        const named = bid ? speakers(at, passage) : [];
        if (bid && otherSpeaker(named)) return conflict;
        if (bid) {
            // Each monetary fragment must repeat the same single price, even if the quote supplied to us matches
            // only one of them. The selected fragment also needs its own connection to the goods and buyer.
            const prices = coinEvidence(part, bid.content).sums || [];
            recoveredPrice ??= prices[0]?.cp;
            if (prices.some(price => price.cp !== recoveredPrice)) return conflict;
            const text = raw.slice(at.start, at.end);
            const goodsHere = goodsMentioned(text, bid.goods) || (passage && /\b(?:it|them|my bid)\b/i.test(text)
                && goodsMentioned(passage.before, bid.goods));
            if (!named.length || !goodsHere) continue;
        }
        if (!anchor && flatten(part) !== flatten(pricing.quote) && findQuote(raw, pricing.quote, at).state === 'found') anchor = at;
    }
    return anchor || missing;
}

/** The sentence (raw range) around a range: from after the last . ! ? ; or line break before it to the next one. */
export function sentenceOf(source, start, end = start) {
    const raw = String(source ?? '');
    let a = start;
    while (a > 0 && !/[.!?;\n]/.test(raw[a - 1])) a--;
    let b = end;
    while (b < raw.length && !/[.!?;\n]/.test(raw[b])) b++;
    return { start: a, end: b };
}

/**
 * Build .281 (Wirtschaftsreview U2/S6, ENT-365): the clause of a handover around its money words (a raw range): from the
 * last clause boundary before them (comma, semicolon, colon, dash, quotation mark, bracket) to the next one after, inside
 * their sentence. Whether that coin changes hands now is read there, at the handover itself; a promise in speech or an
 * earlier favour told elsewhere in the same sentence is another clause and decides nothing about it.
 */
export function clauseOf(source, start, end = start) {
    const raw = String(source ?? '');
    const sentence = sentenceOf(raw, start, end);
    const boundary = /[,;:—–"“”«»()]/;
    let a = start;
    while (a > sentence.start && !boundary.test(raw[a - 1])) a--;
    let b = end;
    while (b < sentence.end && !boundary.test(raw[b])) b++;
    return { start: a, end: b };
}

const KIND = { copper: 'copper', coppers: 'copper', cp: 'copper', silver: 'silver', silvers: 'silver', gold: 'gold', golds: 'gold' };
const kindsIn = (text) => new Set([...String(text).toLowerCase().matchAll(/\b(copper|coppers|cp|silver|silvers|gold|golds)\b/g)].map((m) => KIND[m[1]]));
// the money goes on right after the quoted words: "three copper and the silver", "…, then a fourth added"
// Build .281 (S5): the number words are the coin reader's own (before, "thirteen", "fourteen" and "sixty" were missing here)
const NUMBER_WORD = String.raw`(?:\d+|a\s+few|several|${NUMBER_WORDS.join('|')})`;
const RANGE_AFTER = new RegExp(String.raw`^\s*(?:(?:or|to)\s+${NUMBER_WORD}\b|[-–]\s*\d|or\s+so\b|or\s+(?:more|less|thereabouts)\b)`, 'i');
const RANGE_BEFORE = new RegExp(String.raw`(?:\b${NUMBER_WORD}\s+(?:or|to)\s+|\d\s*[-–]\s*)$`, 'i');
const CONTINUES = /^\s*,?\s*(?:and|plus|with|then)\s+(?:(?:the|some|a|an|his|her|my|your|that|this|those|these|few|couple|another|more)\s+)*(?:gold|silver|copper|coins?|coppers|silvers|golds|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|more)\b/i;

/** When the player takes a named sum, a reply can name its currency first, then its count
 * ("the silvers ..., three of them"). Both witnesses must independently specify the same sum.
 * Nothing here establishes a handover, its source, or consent to pay. */
export function countedReceipt(source, money, within, content, take) {
    if (!take || !within) return null;
    const claimed = findQuote(source, money.quote, within);
    if (claimed.state !== 'found') return null;
    const body = source.slice(claimed.start, claimed.end);
    const counted = /^(?:the\s+)?([a-z]+)(\s+coins?)?\b([^,;:.!?—–]*?)[,—–]\s*([^,;:.!?—–]+?)(?:\s+of\s+them)?$/i.exec(body);
    if (!counted || (!counted[2] && !counted[1].endsWith('s')) || !KIND[counted[1].toLowerCase()]) return null;
    const sentence = sentenceOf(source, claimed.start, claimed.end);
    // The count must have only one possible coin group. Do not select one unit of a mixed
    // handover, a quantity for another plural, a range, or the quantity of a separate offer.
    if (kindsIn(source.slice(sentence.start, sentence.end)).size !== 1 || kindsIn(counted[3]).size || /\b[a-z]{3,}s\b(?!['’])/i.test(counted[3])
        || numberRuns(counted[3]).length || CONTINUES.test(source.slice(claimed.end, sentence.end))) return null;
    const amount = counted[4];
    const readCount = coinEvidence(`${amount} ${counted[1]}`, content);
    const group = readCount.sums[0];
    if (!readCount.complete || readCount.sums.length !== 1 || group.raw_start !== 0 || !Number.isSafeInteger(group.cp) || group.cp <= 0) return null;
    const chosen = moneyLiteral(take.quote, take.object, { content });
    if (chosen.state !== EVIDENCE.VERIFIED || chosen.cp !== group.cp || !kindsIn(take.object).has(KIND[counted[1].toLowerCase()])) return null;
    const endOfAct = claimed.start + body.search(/[,—–]/);
    return result(EVIDENCE.VERIFIED, { cp: group.cp, reason: 'chosen_counted_receipt',
        source: { ranges: [claimed], money: [{ start: endOfAct, end: endOfAct }, claimed] }, calculation: { basis: 'literal', amounts: [group.cp] } });
}

/**
 * The complete money group a claim quotes. `currencyQuote` may name the coin of a bare number ("two") when the same
 * sentence names exactly one coin ("I have three silver—I'll give two"): the coin is inherited, never the number.
 */
export function moneyLiteral(source, quote, { content, currencyQuote = null, within = null, scope = null } = {}) {
    if (typeof quote !== 'string' || !quote.trim()) return result(EVIDENCE.MISSING, { reason: 'no_money_quote' });
    const q = findQuote(source, quote, within);
    // the same money words said more than once ("Seventeen copper for everything. … Seventeen copper, four pelts, nine
    // fangs. Done?") are that amount only if every place reads it alike; each place is kept for the later checks
    if (q.state === 'ambiguous') {
        const each = q.hits.map((h) => moneyLiteral(source, quote, { content, currencyQuote, within: h, scope: scope || within }));
        if (each.every((r) => r.state === EVIDENCE.VERIFIED && r.cp === each[0].cp))
            return result(EVIDENCE.VERIFIED, { cp: each[0].cp, reason: each[0].reason, source: { ranges: each.flatMap((r) => r.source?.ranges || []), money: each.flatMap((r) => moneyRanges(r)) }, calculation: each[0].calculation });
        return result(EVIDENCE.MISSING, { reason: 'quote_ambiguous' });
    }
    if (q.state !== 'found') return result(EVIDENCE.MISSING, { reason: 'quote_not_found' });
    const raw = String(source);
    // A quoted prefix/suffix of one mixed-currency group is never a complete handover.
    const sen = sentenceOf(raw, q.start, q.end);
    for (const sum of coinEvidence(raw.slice(sen.start, sen.end), content).sums || []) {
        let start = sen.start + sum.raw_start;
        let end = Math.min(sen.end, sen.start + sum.raw_end);
        while (end > start && /[^a-z0-9]/i.test(raw[end - 1])) end--;
        // Build .281 (ENT-359): money of no exact whole-Copper amount ("three quarters of a silver", "half the forty
        // copper") is no amount in any part of it
        if (sum.cp === null && start < q.end && q.start < end)
            return result(EVIDENCE.INCOMPLETE, { reason: 'money_incomplete', source: { ranges: [{ start, end }] } });
        // A preceding goods count ("a fine one, forty copper") is not a coin constituent; a fraction is ("half a silver")
        if (start < q.start && !sum.fraction && !kindsIn(raw.slice(start, q.start)).size) start = q.start;
        if (start < q.end && q.start < end && (start < q.start || end > q.end))
            return result(EVIDENCE.INCOMPLETE, { reason: 'partial_money_group', source: { ranges: [{ start, end }] } });
    }
    const text = raw.slice(q.start, q.end);
    const range = { start: q.start, end: q.end };
    const sentence = sentenceOf(raw, q.start, q.end);
    if (CONTINUES.test(raw.slice(q.end, sentence.end))) return result(EVIDENCE.INCOMPLETE, { reason: 'money_continues', source: { ranges: [range] } });
    // a range or an estimate is no single amount: "a copper or two per plate", "two to three silver", "five or so"
    if (RANGE_AFTER.test(raw.slice(q.end, sentence.end)) || RANGE_BEFORE.test(raw.slice(sentence.start, q.start)))
        return result(EVIDENCE.CONTRADICTED, { reason: 'price_range', source: { ranges: [range] } });
    const ev = coinEvidence(text, content);
    if (!ev.complete) return result(EVIDENCE.INCOMPLETE, { reason: 'money_incomplete', source: { ranges: [range] } });
    const sums = ev.sums || [];
    if (!sums.length) {
        const numbers = numberRuns(text);
        if (numbers.length !== 1) return result(EVIDENCE.MISSING, { reason: numbers.length ? 'several_numbers' : 'no_amount', source: { ranges: [range] } });
        if (typeof currencyQuote !== 'string' || !currencyQuote.trim()) return result(EVIDENCE.MISSING, { reason: 'currency_missing', source: { ranges: [range] } });
        // the coin of a bare number comes from its own sentence, or from the delta's own commercial words around it (its
        // said: "Plates at four copper each … Gland at six. Gel at four."), and only where exactly one coin kind stands
        const around = scope || within;
        const zone = around && around.start <= q.start && q.end <= around.end
            ? around : sentence;
        // the coin word may stand more than once there ("four copper … another copper"): it is the same coin
        const cq = findQuote(raw, currencyQuote, zone);
        const c = cq.state === 'ambiguous' ? cq.hits[0] : cq;
        const kinds = cq.state !== 'missing' ? kindsIn(raw.slice(c.start, c.end)) : new Set();
        if (kinds.size !== 1 || kindsIn(raw.slice(zone.start, zone.end)).size !== 1) return result(EVIDENCE.MISSING, { reason: 'currency_not_unique', source: { ranges: [range] } });
        // Build .281 (ENT-359): a fraction with the bare number ("two and a half", "three quarters") is read by the coin
        // reader with that coin: exact whole Copper ("two and a half" silver = 25 cp) or incomplete, never the bare 2 or 3
        const bare = coinEvidence(`${text} ${[...kinds][0]}`, content);
        const fraction = bare.sums.find((x) => x.fraction);
        if (fraction && (bare.sums.length !== 1 || !bare.complete || fraction.cp === null))
            return result(EVIDENCE.INCOMPLETE, { reason: 'money_incomplete', source: { ranges: [range] } });
        const cp = fraction ? fraction.cp : coinEvidence(`${numbers[0]} ${[...kinds][0]}`, content).cp;
        return result(EVIDENCE.VERIFIED, { cp, reason: 'coin_from_sentence', source: { ranges: [range, { start: c.start, end: c.end }], money: [range] }, calculation: { basis: 'literal', amounts: [cp] } });
    }
    const values = [...new Set(sums.map((x) => x.cp))];
    // Quote spans may include "the pair, the fang ...". Rate checks start at the actual money, never at quote end.
    const sourceRanges = { ranges: [range], money: sums.map(x => ({ start: q.start + x.raw_start, end: q.start + x.raw_end })) };
    // the same sum said twice ("eighty-four copper—eight silver and four") is that sum
    // coins of different kinds joined only by "and"/"plus" are one handful ("eight copper and a single silver piece" =
    // 18); anything else between them (a comma, a dash, "or", "that is") may be an equivalent, an alternative or
    // another price
    const gaps = sums.slice(1).map((x, i) => text.slice(sums[i].raw_end, x.raw_start));
    const units = sums.flatMap((x) => [...kindsIn(text.slice(x.raw_start, x.raw_end))]);
    const joined = sums.length > 1 && gaps.every((g) => /^\s+(?:and|plus)\s+$/i.test(g));
    if (joined && values.length > 1 && new Set(units).size === units.length && units.length === sums.length && ev.cp === sums.reduce((a, x) => a + x.cp, 0))
        return result(EVIDENCE.VERIFIED, { cp: ev.cp, reason: 'literal_handful', source: sourceRanges, calculation: { basis: 'literal', amounts: sums.map((x) => x.cp) } });
    // "five copper and five copper" is no single reading (ten, or the same five twice): never the partial five
    if (joined && new Set(units).size !== units.length) return result(EVIDENCE.CONTRADICTED, { reason: 'several_amounts', source: { ranges: [range] }, calculation: { basis: 'literal', amounts: sums.map((x) => x.cp) } });
    if (values.length > 1) return result(EVIDENCE.CONTRADICTED, { reason: 'several_amounts', source: { ranges: [range] }, calculation: { basis: 'literal', amounts: values } });
    return result(EVIDENCE.VERIFIED, { cp: values[0], reason: 'literal', source: sourceRanges, calculation: { basis: 'literal', amounts: values } });
}

/**
 * A price claim of the model against the reply (§3.3): basis total (the quoted money is the price of exactly this
 * lot or line), unit (only for one unit: its total) or unknown; a unit price for several units and the positions of a
 * lot are no price any more (Build .144 S2, total_required). `within`: the
 * place of the delta's own commercial words (`said`), searched first. The reported number is kept beside the result.
 */
// a rate right after the money ("four copper a plate", "two silver each", "one silver five a night", "per pelt"): those
// words make the literal a unit price, never the total of more than one unit (gate 2; §3.3 "14 × 4 cp = 56, a lot total
// of 4 is not proven by the unit price 4"). "a <noun>" counts only with a word of the goods themselves ("a fair deal" is
// no rate).
const RATE = /^\s*,?\s*(?:each|apiece|a\s+piece|per\s+[a-z'-]+|a\s+(?:head|night|day|week|hour|month)|(?:a|an|the|for\s+each|for\s+every)\s+([a-z'-]+))\b/i;
const stem = (w) => String(w).toLowerCase().replace(/(?:es|s)$/, '');
// the places of the money words themselves (not of the coin word a bare number takes from its sentence)
const moneyRanges = (r) => r?.source?.money || (r?.source?.ranges || []).slice(0, 1);
function rateAfter(source, end, goods = []) {
    const m = String(source ?? '').slice(end, end + 48).match(RATE);
    if (!m) return null;
    if (!m[1]) return m[0].trim();
    const words = new Set(goods.flatMap((g) => String(g || '').toLowerCase().split(/[^a-z]+/)).filter((x) => x.length > 2).map(stem));
    return words.has(stem(m[1])) || ['piece', 'unit', 'item'].includes(stem(m[1])) ? m[0].trim() : null;
}

export function priceEvidence(pricing, { source, content, units = 1, lines = null, reported = null, within = null, goods = [], ownCurrency = false } = {}) {
    const done = (r) => ({ ...r, reported_cp: Number.isInteger(reported) ? reported : null, reported_mismatch: r.state === EVIDENCE.VERIFIED && Number.isInteger(reported) && r.cp !== reported });
    if (!pricing || typeof pricing !== 'object' || !pricing.basis || pricing.basis === 'unknown') return done(result(EVIDENCE.MISSING, { reason: 'pricing_unknown' }));
    const literal = (p) => {
        // Build .144 (S2, plan §7.1): a new NPC price carries its own coin word (ownCurrency); a bare number with a coin
        // word taken from its sentence is no binding total
        // The amount belongs to this line. Its currency may come from another sentence of
        // the same offer. Use the existing speech boundary so a second speaker cannot price it.
        const scope = ownCurrency && p.currency_quote && within ? passageAt(speechPassages(source),within) : null;
        const near = within ? moneyLiteral(source,p.quote,{content,currencyQuote:p.currency_quote,within,scope}) : null;
        return near || result(EVIDENCE.MISSING, { reason: 'no_action_anchor' });
    };
    // Build .144 (finance simplification S2): a new price binds only as ONE total in its own words for exactly these
    // units. A price per unit is that total only for one unit; for more units, and for a sum of part prices
    // (positions), nothing is multiplied or added up from prose: the price stays open (total_required) until a total is
    // named. Stored engine prices and their arithmetic (trade.linePrice, pickLines) are not read here.
    if (pricing.basis === 'unit' && units !== 1) return done(result(EVIDENCE.MISSING, { reason: 'total_required' }));
    if (pricing.basis === 'positions') return done(result(EVIDENCE.MISSING, { reason: 'total_required' }));
    if (pricing.basis === 'total' || pricing.basis === 'unit') {
        const m = literal(pricing);
        if (m.state !== EVIDENCE.VERIFIED) return done(m);
        const rate = units !== 1 ? moneyRanges(m).map((r) => rateAfter(source, r.end, goods)).find(Boolean) ?? null : null;
        if (rate) return done(result(EVIDENCE.CONTRADICTED, { reason: 'unit_price_as_total', source: m.source, calculation: { basis: 'total', amounts: [m.cp], rate } }));
        return done({ ...m, calculation: { basis: 'total', amounts: [m.cp], quantities: [] } });
    }
    return done(result(EVIDENCE.MISSING, { reason: 'pricing_unknown' }));
}

/**
 * A condition the narration states around a price that the model may have missed (§4.2): only strong open-condition
 * words, in the sentence of the price and the next one. This can only make an offer non-binding (and ask the existing
 * repair); it never proves that an offer binds. A plain choice ("if you want it") is no such word.
 */
// connectors of a condition still to happen (an approval, a time, a delivery, an inspection: the cases reproduced on
// .141, §4.2), never a past one ("the appraiser approved yesterday") and never the addressee's own choice ("when you want")
// (a told past is no condition: "she said when he caught her eye", "once he had paid")
const PAST = String.raw`(?:[a-z]+ed|was|were|had|did|caught|saw|came|went|took|gave|said|paid|made|got|left|found|told|knew|brought|sold|bought|held|kept|set|put|ran|sat|stood|began|spoke|met|heard|felt|lay|led|meant|rose|fell|threw|wore|won|wrote|drew|grew|struck|swung|broke|chose|drove|ate|drank|hung|shook|spent|sent|built|lost|thought|caught)`;
const SUBJECT = String.raw`(?:the|he|she|they|it|i|we|my|his|her|our|their)`;
const OPEN_CONDITION = new RegExp(String.raw`\b(?:unless|pending|provided(?:\s+that)?|providing|assuming|subject\s+to|as\s+soon\s+as|depending\s+on|(?:once|after)\s+(?:${SUBJECT}|you)\b(?!\s+(?:[a-z'-]+\s+)?${PAST}\b)|when\s+${SUBJECT}\b(?!\s+(?:[a-z'-]+\s+)?${PAST}\b)|only\s+(?:if|for|when|once)\b|approv(?:e|es|al|ing)\b)\b`, 'i');
const CONDITIONAL_IF = /\bif\b(?!\s+anyone\s+(?:wants?|chooses?|prefers?)\b|\s+you(?:\s+(?:want|like|choose|prefer|accept|would\s+rather)|['’]d\s+rather|['’]re\s+(?:wanting|leaving|selling|eating|up\s+for))\b)/i;
const PRICE_TIMING = /^(?:\s+for\s+[^,;"”]+?)?\s+(?:tomorrow|the next day)\s*[,"”]?\s*$/i;
const TRADE_RETURN = /^(?:tomorrow,?\s+)?(?:you (?:must|have to|need to)\s+)?(?:bring\s+(.+?)(?=\s+(?:back|again|tomorrow)\b)|(?:come back|return)(?:\s+(?:tomorrow|later))?\s+with\s+([^"”]+))/i;
function tradeReturn(text, goods) {
    const mention = text.match(TRADE_RETURN)?.slice(1).find(Boolean);
    return mention && (/^(?:it|them)\b/i.test(mention) || goods.some(name => goodsMentioned(mention, [name])));
}

export function openConditionNear(source, start, end, within = null) {
    const raw = String(source ?? '');
    const a = sentenceOf(raw, start, end);
    // the next sentence carries a condition of this price only when it names no price of its own ("Fifty-six copper the
    // lot. The appraiser has to approve first." – but not "Core, two silver tonight or … when they come down")
    const following = a.end < raw.length ? sentenceOf(raw, Math.min(raw.length, a.end + 1)) : null;
    const next = following && !kindsIn(raw.slice(following.start, following.end)).size ? following : null;
    const statement = raw.slice(a.start, a.end).split(/\bbecause\b/i)[0];
    const quoted = within ? raw.slice(Math.max(within.start,a.start),Math.min(within.end,a.end)) : statement;
    const nextWords = raw.slice(within?.end ?? end,a.end).trimStart().replace(/^,\s*/, '');
    const conditional = quoted.match(CONDITIONAL_IF) || (/^if\s/i.test(nextWords) ? nextWords.match(CONDITIONAL_IF) : null);
    const direct = statement.match(OPEN_CONDITION) || conditional || raw.slice(end, a.end).match(PRICE_TIMING);
    if (direct) return direct[0];
    const goods = within?.goods || [];
    const tail = raw.slice(end, a.end).match(/^[^,;"”]*[,;]\s*([^"”]+)/)?.[1];
    if (goods.length && tail && tradeReturn(tail, goods)) return tail.trim();
    if (!next) return null;
    const follow = raw.slice(next.start, next.end);
    // A separate sentence can add a prerequisite. Incidental temporal language
    // inside a resale explanation does not qualify the previous price.
    const leading = follow.trimStart().replace(/^["“]/, '');
    const qualifier = leading.match(OPEN_CONDITION);
    if (goods.length && tradeReturn(leading, goods)) {
        const passage = passageAt(speechPassages(raw), { start, end });
        const sameSpeech = passage ? next.start < passage.end : !/["“”«»]/.test(raw.slice(end, next.start));
        if (sameSpeech) return leading.trim();
    }
    return follow.match(/\b(?:must|has to|have to|needs? to)\b.*\b(?:first|approve|check|inspect)\b/i)?.[0]
        ?? (qualifier?.index === 0 ? qualifier[0] : null);
}

// --------------------------------------------------------------------------------------------------- outgoing coin
// §5.2: the narrow core of an act in which Alaric himself hands over coin, its money argument directly after the
// verb (and a recipient): "I pay Tam five copper", "give two to Bree", "here are the two silver", "tip the boy a
// copper". Anything else is not proven here and stays unclear for the handler (a concrete clarification), never a
// payment because some verb and some number stand somewhere in the message.
const GIVING = String.raw`(?:pay|pays|paying|paid|repay|repays|repaying|repaid|tip|tips|tipping|tipped|give|gives|giving|hand|hands|handing|toss|tosses|tossing|slide|slides|sliding|press|presses|pressing)`;
const LEAD = String.raw`(?:(?:^|[^a-z'])(?:i|we)\s+)?(?:(?:'ll|will|now|then|just|quickly|gladly|also|simply)\s+)*`;
const DET = String.raw`(?:(?:the|my|these|those|this|that|your|his|her|their)\s+)?`;
const HANDING = new RegExp(String.raw`(?:^|["“\s])(?:here(?:'s|\s+is|\s+are)|take\s+(?:this|these|them|it))\s*,?\s*${DET}$`, 'i');
// money a sentence claims for Alaric: "pay me", "I'll take that fifty copper", "collect my wages", "you owe me"
const CLAIM = /\b(?:pay|give|hand)\s+(?:me|us)\b|\bpay\s+up\b|\bowe[sd]?\s+(?:me|us)\b|\b(?:take|takes|taking|collect|collects|collecting|get|gets|getting|receive|receives|receiving|claim|claims|claiming|want|wants|need|needs|expect|expects)\b[^.;!?]{0,30}\b(?:coins?|coppers?|silvers?|golds?|cp|wages?|pay|payment|fee|money|reward|share|cut|due)\b/i;
const IMPERATIVE_TAKE = /(?:^|["“,.;!?:]\s*)take\s+(?:this|these|it|them|the|my)\b/gi;
export const claimsMoney = (text) => CLAIM.test(String(text || '').replace(/[‘’]/g, "'").replace(IMPERATIVE_TAKE, ' '));

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const label = (n) => String(n || '').toLowerCase().split(',')[0].replace(/^the\s+/, '').trim();

/**
 * Is `money.quote` the coin Alaric hands over in this act, to this payee, and for how much (§5)?
 * names: [{id, names[]}] of present people; payee: the command's `to`. Returns
 *   { state: verified|missing|incomplete|contradicted, act: outgoing|claim|other|unclear, cp, reason }.
 * `act: outgoing` only for the narrow core; `claim` when the act asks for his own money; `other` when it pays
 * someone else or another amount. A payment verb alone without money ("I pay for the room") is `act: will` with
 * state missing: a known obligation may give its price, never an invented one.
 */
export function payArgument(message, c, { content, present = [], directOnly = false } = {}) {
    const raw = String(message ?? '');
    const quoteAt = typeof c?.quote === 'string' ? findQuote(raw, c.quote) : { state: 'missing' };
    const within = quoteAt.state === 'found' ? quoteAt : null;
    const payee = (present.find((p) => p.id === c?.to)?.names || []).map(label).filter((n) => n.length >= 2);
    const others = present.filter((p) => p.id !== c?.to).flatMap((p) => p.names.map(label)).filter((n) => n.length >= 3 && !payee.includes(n));
    // K1 (GPT-K-04, K0-24042 E4: "I pay the clerk two silver" to the payee the engine labels "the guard"): a payee is
    // also named by a word of their own role or look (knowledge.personWords) that names no one else present; a word
    // several present people share names none of them
    const sharedWords = new Set(present.filter((p) => p.id !== c?.to).flatMap((p) => p.words || []));
    const payeeWords = (present.find((p) => p.id === c?.to)?.words || []).filter((w) => !sharedWords.has(w));
    const recipientWords = String.raw`(?:him|her|them|you|it|${[...payee, ...others].map((n) => escape(n).replace(/\s+/g, '\\s+')).join('|') || 'x^'}|the\s+[a-z'-]+(?:\s+[a-z'-]+)?)`;
    // the particles of the same verbs ("hand over", "pay back", "give back") belong to them; no further verbs
    // When replacing a model's amount, the complete source sentence must itself start
    // with an affirmative payment. A quoted fragment inside a question or refusal cannot authorize it.
    const start = directOnly ? String.raw`^[\s"'“”*]*` : '';
    const CORE = new RegExp(String.raw`${start}${LEAD}${GIVING}\s+(?:(?:back|over)\s+)?(?:${recipientWords}\s+)?(?:(?:back|over)\s+)?${DET}$`, 'i');
    const money = c?.money && typeof c.money === 'object' ? c.money : null;
    const actText = within ? raw.slice(within.start, within.end) : String(c?.quote || '');
    if (!within) return { state: EVIDENCE.MISSING, act: 'unclear', cp: null, reason: 'no_action_anchor' };
    if (!money) {
        const will = new RegExp(String.raw`(?:^|[^a-z'])(?:pay|pays|paying|repay|repays|settle\s+up|settle\s+(?:the|my)\s+(?:bill|debt|tab|account))\b(?!\s+(?:me|us|up|attention|heed|a\s+visit|respects?|mind|homage|no\s+mind)\b)`, 'i').test(actText);
        return { state: EVIDENCE.MISSING, act: claimsMoney(actText) ? 'claim' : will ? 'will' : 'unclear', cp: null, reason: 'no_money_argument' };
    }
    // Build .180 (P2-1, batch 12./13.11.2026 Warrior T5): the same money words more than once inside the act this
    // command quotes ("I slide two silver across the counter. "Here's the two silver …"") are that coin only if every
    // place reads the same amount and none of them asks for his own money or pays someone else; the coin is then paid
    // once (one command, one amount), never once per place. Different amounts, or any place of a claim or of another
    // payee, stay ambiguous as before.
    const m = findQuote(raw, money.quote, within);
    if (m.state === 'found') return moneyAct(m);
    if (m.state === 'ambiguous') {
        const each = m.hits.map(moneyAct);
        const one = each.every((r) => Number.isInteger(r.cp) && r.cp === each[0].cp && r.state === each[0].state);
        if (one && each[0].state === EVIDENCE.CONTRADICTED) return each.find((r) => r.act === 'other') || each[0];
        if (one && each[0].state === EVIDENCE.VERIFIED && !each.some((r) => r.act === 'claim' || r.act === 'other'))
            return { ...each[0], act: each.some((r) => r.act === 'outgoing') ? 'outgoing' : 'unclear', places: each.map((r) => r.source) };
    }
    return { state: EVIDENCE.MISSING, act: claimsMoney(actText) ? 'claim' : 'unclear', cp: null, reason: m.state === 'ambiguous' ? 'money_ambiguous' : 'money_not_found' };

    function moneyAct(at) {
        const sentence = sentenceOf(raw, at.start, at.end);
        const lit = moneyLiteral(raw, money.quote, { content, currencyQuote: money.currency_quote ?? null, within: sentence });
        // the act around the money: from the clause start (last , ; — before the verb is allowed) to the clause end
        const before = raw.slice(sentence.start, at.start).toLowerCase().replace(/[‘’]/g, "'");
        const after = raw.slice(at.end, sentence.end).toLowerCase();
        const clauseAfter = after.split(/[,;—–]/)[0];
        const act = `${before} ${raw.slice(at.start, at.end)} ${clauseAfter}`;
        // coin laid down for the other side: "I put two silver on the counter", "slide the coins across the desk"; since
        // .180 (P2-1, batch 12./13.11.2026 Rogue T5) also coin counted out and laid down there in the same clause: "I count
        // out two silver and slide them across the counter", "count out two silver onto the desk"
        const SURFACE = String.raw`(?:down\s+)?(?:on|onto|across|over)\s+(?:the|his|her|their)\s+(?:counter|desk|table|bar|board|ledger|tray)\b`;
        const layBefore = new RegExp(String.raw`${start}${LEAD}(?:put|puts|putting|place|places|placing|lay|lays|laying|set|sets|setting|push|pushes|pushing|slide|slides|sliding)\s+${DET}$`, 'i').test(before);
        // his own counting, never someone he asks to count ("I ask her to count out …")
        const countBefore = new RegExp(String.raw`${start}(?:^|["“*(]|\b(?:i|we|then|and)\s)\s*(?:(?:'ll|will|now|then|just|quickly|carefully|slowly)\s+)*(?:count|counts|counting)\s+out\s+${DET}$`, 'i').test(before);
        const onSurface = new RegExp(String.raw`^\s*${SURFACE}`).test(after);
        const thenLaid = new RegExp(String.raw`^\s*,?\s*(?:and\s+(?:then\s+)?|then\s+)(?:put|puts|place|places|lay|lays|set|sets|push|pushes|slide|slides)\s+(?:them|it)\s+${SURFACE}`).test(after);
        const laid = ((layBefore || countBefore) && onSurface) || (countBefore && thenLaid);
        const hands = directOnly ? new RegExp(start + HANDING.source, 'i') : HANDING;
        let kind = CORE.test(before) || hands.test(before) || laid ? 'outgoing' : 'unclear';
        // Positive argument boundary, not a blacklist of goods/material names. OR282-A01: the payment's own purpose, as
        // the command names it, may stand right after the money ("pay the two silver registration fee" for the
        // registration fee): it is what the coin is for, no other goods
        const purpose = String(c?.for || '').toLowerCase().replace(/[‘’]/g, "'").trim().replace(/^(?:the|a|an|my|his|her|their|this|that)\s+/, '');
        const rest = purpose && after.trimStart().startsWith(purpose) ? after.trimStart().slice(purpose.length) : after;
        if (!/^\s*(?:(?:coins?|pieces?|fee|payment)\b\s*)?(?:$|[,;.!?—–*]|(?:to|for|toward|towards|on|onto|across|over|as|and|then|i|we)\b)/i.test(rest)) kind = 'unclear';
        // into his own purse, or coin someone gave him: not his outgoing coin
        if (kind === 'outgoing' && (/^\s*(?:back\s+)?(?:in|into|to)\s+(?:my|myself|his own|her own)\b/.test(after) || /^\s*(?:that\s+|which\s+)?(?:he|she|they|you)\s+(?:gave|paid|handed)\s+(?:me|us)\b/.test(after))) kind = 'unclear';
        if (claimsMoney(act) && kind !== 'outgoing') kind = 'claim';
        if (c?.recipient_quote) {
            // OR282-B01: the payee may be named in another sentence of the same message ("Here is the two-silver fee." I
            // hand the clerk two silver): found once there, it binds as in the money's own sentence; not found, as before
            const inSentence = findQuote(raw, c.recipient_quote, sentence);
            const r = inSentence.state === 'found' ? inSentence : findQuote(raw, c.recipient_quote);
            const words = r.state === 'found' ? label(raw.slice(r.start, r.end)) : null;
            const byOwnWord = !!words && normText(words).replace(/[^\p{L}\p{N} ]+/gu, ' ').split(' ').some((w) => payeeWords.includes(w));
            if (!words || (payee.length && !payee.some((n) => words.includes(n) || n.includes(words)) && !byOwnWord && !/^(?:him|her|them|you)$/.test(words))) kind = kind === 'claim' ? 'claim' : 'other';
        }
        // the act pays someone else who is present and named, not the payee
        const actLow = act.toLowerCase();
        if (kind === 'outgoing' && others.some((n) => new RegExp(`\\b${escape(n)}\\b`).test(actLow)) && !payee.some((n) => new RegExp(`\\b${escape(n)}\\b`).test(actLow))) kind = 'other';
        if (directOnly && (raw[sentence.end] === '?' || openConditionNear(raw, at.start, at.end)
            || coinEvidence(raw.slice(sentence.start, sentence.end), content).sums?.some(s => s.cp !== lit.cp))) kind = 'unclear';
        if (lit.state !== EVIDENCE.VERIFIED) return { state: lit.state, act: kind, cp: null, reason: lit.reason };
        if (Number.isInteger(c?.amount_cp) && lit.cp !== c.amount_cp) return { state: EVIDENCE.CONTRADICTED, act: kind === 'outgoing' ? 'other' : kind, cp: lit.cp, reason: 'amount_differs' };
        return { state: EVIDENCE.VERIFIED, act: kind, cp: lit.cp, reason: lit.reason, source: { start: at.start, end: at.end } };
    }
}

/** A player's own price words for a limit or an agreed price (§4.1): total or unit × the selected units. */
export function playerPrice(message, evidence, { content, units = 1, goods = [], anchor = null } = {}) {
    if (!evidence || typeof evidence !== 'object') return result(EVIDENCE.MISSING, { reason: 'no_price_evidence' });
    // .281 Etappe 5 (Wirtschaftsreview U4; ENT-361): words that stand more than once in his message ("Five copper? Fine. I
    // buy it for at most five copper.") are read where the command's own quote (anchor: his exact words of this step,
    // the planner's typed source) holds them once; anywhere else, or twice there too, they stay ambiguous
    let within = findQuote(message, evidence.quote);
    if (within.state === 'ambiguous' && typeof anchor === 'string' && anchor.trim()) {
        const clause = findQuote(message, anchor);
        if (clause.state === 'found') within = findQuote(message, evidence.quote, clause);
    }
    return priceEvidence({ basis: evidence.basis, quote: evidence.quote, currency_quote: evidence.currency_quote ?? null }, { source: message, content, units, goods, within });
}
