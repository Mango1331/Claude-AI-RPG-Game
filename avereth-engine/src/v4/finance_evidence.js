// Build .142 – finance consolidation (patch_plans_10b/PATCH_PAYMENT_CONSOLIDATION.md §3, §5.2): the one pure check of
// money claims against the text they come from. No state, no provider, no hidden chat history. It finds the words a
// claim quotes, reads their complete money group (economy.goldEvidence), and does only the calculation the claim
// names (since .144 S2 only one total; a unit price only for one unit). Every result says what it is:
//   verified      the amount is complete and carried by the named calculation;
//   missing       no source, no unique place of the words, or no amount in them (never "0 gold");
//   incomplete    the money continues ("and the gold", "then a fourth"), cannot be finished, or is named in a coin
//                 Avereth does not have (silver, copper: other_coin; never converted, GPT-W-03);
//   contradicted  the assigned figures disagree, so no single amount is left.
// Only verified can move money; the caller decides the rest (repair, clarification, nothing). Meaning – who pays whom,
// whether an offer binds – is the model's; this file only says whether its words carry its numbers. A weaker or
// missing result never falls back to a looser search of the whole text.
//
// Mechanikrunde N9 B (ENT-425, Fachplan Naturtest-Mechanikverbesserungen §12.6): FROZEN. No further phrase rules (KR2 had
// added six); a money sentence this reader does not prove is no reason for a new rule. Where the player's consent is the
// open question – a payment of an offer's exact lines, a sale the reply told, coin handed to him – the engine makes a
// confirmation card instead (native_pay.js, commands.js purchaseCard, world.js saleCard/receiptCard). Any change of
// this file needs a decision of its own (tests/replay/naturtest_finance.test.js holds its digest).
//
// Nutzertest D3 (ENT-430, variant B, decision of 10.12.2026): the extractor's reported price of an offer or bid is trusted
// where the report's own words say that amount in gold (reportedPrice): the reader confirms the number, it no longer
// derives it from one exact quote. Interrupted speech ("— she counted on her fingers —"), the same price said twice, or
// goods counts beside it ("five fangs, three sacs") no longer lose a named total; money elsewhere in the reply is none. Kept: one coin (silver, copper and foreign coin never become
// gold), a price per piece is no lot total, a range is no price, an open condition keeps an offer from binding, a price
// of another speaker is none, and the player still accepts every offer himself.
import { goldEvidence, numberRuns, NUMBER_WORDS } from '../economy.js';

export const EVIDENCE = Object.freeze({ VERIFIED: 'verified', MISSING: 'missing', INCOMPLETE: 'incomplete', CONTRADICTED: 'contradicted' });
const result = (state, extra = {}) => ({ state, gold: null, reported_gold: null, reported_mismatch: false, reason: null, source: null, calculation: null, ...extra });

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
    // Naturtest KR2-05: a part that is the price quote itself ("Two bundles … I'll say two gold the pair and throw in …"
    // with that clause as its quote) is the commercial clause of an offer when no longer part carries the quote
    let quoted;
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
            const prices = goldEvidence(part).sums || [];
            recoveredPrice ??= prices[0]?.gold;
            if (prices.some(price => price.gold !== recoveredPrice)) return conflict;
            const text = raw.slice(at.start, at.end);
            const goodsHere = goodsMentioned(text, bid.goods) || (passage && /\b(?:it|them|my bid)\b/i.test(text)
                && goodsMentioned(passage.before, bid.goods));
            if (!named.length || !goodsHere) continue;
        }
        if (!anchor && flatten(part) !== flatten(pricing.quote) && findQuote(raw, pricing.quote, at).state === 'found') anchor = at;
        if (!bid && !quoted && flatten(part) === flatten(pricing.quote)) quoted = at;
    }
    return anchor || quoted || missing;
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

// the coin words a text names: gold, the one coin; silver and copper as the words of a coin Avereth does not have
const KIND = { copper: 'copper', coppers: 'copper', cp: 'copper', silver: 'silver', silvers: 'silver', gold: 'gold', golds: 'gold' };
const kindsIn = (text) => new Set([...String(text).toLowerCase().matchAll(/\b(copper|coppers|cp|silver|silvers|gold|golds)\b/g)].map((m) => KIND[m[1]]));
// the money goes on right after the quoted words: "three copper and the silver", "…, then a fourth added"
// Build .281 (S5): the number words are the coin reader's own (before, "thirteen", "fourteen" and "sixty" were missing here)
const NUMBER_WORD = String.raw`(?:\d+|a\s+few|several|${NUMBER_WORDS.join('|')})`;
const RANGE_AFTER = new RegExp(String.raw`^\s*(?:(?:or|to)\s+${NUMBER_WORD}\b|[-–]\s*\d|or\s+so\b|or\s+(?:more|less|thereabouts)\b)`, 'i');
const RANGE_BEFORE = new RegExp(String.raw`(?:\b${NUMBER_WORD}\s+(?:or|to)\s+|\d\s*[-–]\s*)$`, 'i');
const CONTINUES = /^\s*,?\s*(?:and|plus|with|then)\s+(?:(?:the|some|a|an|his|her|my|your|that|this|those|these|few|couple|another|more)\s+)*(?:gold|silver|copper|coins?|coppers|silvers|golds|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|more)\b/i;

/**
 * User29 P10 (Fachplan §6, GPT-FP03): the coin of a bare price number from a connected price speech of the same speaker.
 * Only when all hold: the number stands in a speech passage, alone in its clause and followed by no count of things
 * ("two rooms"); its sentence refers back to a price ("on top of that", "besides", "extra", "more", "as well", "too");
 * one of the two passages before it in the same paragraph names exactly one whole gold sum; no other coin, no other
 * speaker (the speech tags around the passages name one and the same speaker, at least once) and no paragraph break
 * lies between. Returns the range of that coin word, or null.
 */
const REFERS_BACK = /\b(?:on\s+top(?:\s+of\s+(?:that|it|this))?|besides|extra|more|as\s+well|too)\b/i;
const AFTER_BARE = /^\s*(?:$|[,.;:!?—–"”’)]|on\s+top\b|more\b|extra\b|besides\b|as\s+well\b|too\b|for\s+(?:it|that|this|the|a|an|your|his|her)\b)/i;
function speakerOf(p) {
    const tag = SPEECH_TAG;
    const after = String(p.after || '').match(new RegExp(String.raw`^\s*,?\s*(?:(?:the|a|an)\s+)?([a-z'-]+)\s+(?:then\s+)?${tag}\b|^\s*,?\s*${tag}\s+(?:(?:the|a|an)\s+)?([a-z'-]+)`, 'i'));
    const before = String(p.before || '').match(new RegExp(String.raw`(?:^|\s)(?:(?:the|a|an)\s+)?([a-z'-]+)\s+${tag}\s*[:,]?\s*$`, 'i'));
    const who = after?.[1] || after?.[2] || before?.[1] || null;
    return who ? who.toLowerCase() : null;
}
function passageCoin(raw, q, numbers) {
    if (numbers.length !== 1) return null;
    const passages = speechPassages(raw);
    const i = passages.findIndex((p) => p.start <= q.start && p.end >= q.end);
    if (i < 1) return null;
    const clause = clauseOf(raw, q.start, q.end);
    if (numberRuns(raw.slice(clause.start, clause.end)).length !== 1) return null;
    const number = [...raw.slice(q.start, q.end).matchAll(BARE_NUMBER)][0];
    if (!number || !AFTER_BARE.test(raw.slice(q.start + number.index + number[0].length, clause.end))) return null;
    const sentence = sentenceOf(raw, q.start, q.end);
    if (!REFERS_BACK.test(raw.slice(q.end, sentence.end)) && !REFERS_BACK.test(raw.slice(q.start, q.end))) return null;
    for (let k = i - 1; k >= Math.max(0, i - 2); k--) {
        const g = passages[k];
        const between = raw.slice(g.start, q.start);
        if (/\n\s*\n/.test(between)) return null;
        const words = raw.slice(g.start, g.end);
        const kinds = kindsIn(words);
        if (!kinds.size) continue;
        if (kinds.size !== 1 || !kinds.has('gold') || kindsIn(between).size !== 1) return null;
        const sums = goldEvidence(words).sums || [];
        if (sums.length !== 1 || !Number.isSafeInteger(sums[0].gold) || sums[0].fraction) return null;
        const who = passages.slice(k, i + 1).map(speakerOf).filter(Boolean);
        if (!who.length || new Set(who).size !== 1) return null;
        const c = [...words.toLowerCase().matchAll(/\bgolds?\b/g)][0];
        return { start: g.start + c.index, end: g.start + c.index + c[0].length };
    }
    return null;
}

/**
 * The complete money group a claim quotes. A bare number ("two") is gold when its sentence (or the `scope` of its offer)
 * names gold and no other coin ("I have three gold—I'll give two"): the coin is inherited, never the number.
 */
export function moneyLiteral(source, quote, { within = null, scope = null } = {}) {
    if (typeof quote !== 'string' || !quote.trim()) return result(EVIDENCE.MISSING, { reason: 'no_money_quote' });
    const q = findQuote(source, quote, within);
    // the same money words said more than once ("Seventeen copper for everything. … Seventeen copper, four pelts, nine
    // fangs. Done?") are that amount only if every place reads it alike; each place is kept for the later checks
    if (q.state === 'ambiguous') {
        const each = q.hits.map((h) => moneyLiteral(source, quote, { within: h, scope: scope || within }));
        if (each.every((r) => r.state === EVIDENCE.VERIFIED && r.gold === each[0].gold))
            return result(EVIDENCE.VERIFIED, { gold: each[0].gold, reason: each[0].reason, source: { ranges: each.flatMap((r) => r.source?.ranges || []), money: each.flatMap((r) => moneyRanges(r)) }, calculation: each[0].calculation });
        return result(EVIDENCE.MISSING, { reason: 'quote_ambiguous' });
    }
    if (q.state !== 'found') return result(EVIDENCE.MISSING, { reason: 'quote_not_found' });
    const raw = String(source);
    // A quoted part of one money group is never a complete handover.
    const sen = sentenceOf(raw, q.start, q.end);
    for (const sum of goldEvidence(raw.slice(sen.start, sen.end)).sums || []) {
        let start = sen.start + sum.raw_start;
        let end = Math.min(sen.end, sen.start + sum.raw_end);
        while (end > start && /[^a-z0-9]/i.test(raw[end - 1])) end--;
        // Build .281 (ENT-359): money of no exact whole amount ("half a gold", "half the forty gold") is no amount in any
        // part of it; Paket 1C (GPT-W-03): nor is a sum in silver or copper
        if (sum.gold === null && start < q.end && q.start < end)
            return result(EVIDENCE.INCOMPLETE, { reason: sum.other ? 'other_coin' : 'money_incomplete', source: { ranges: [{ start, end }] } });
        // A preceding goods count ("a fine one, forty gold") is not a coin constituent; a fraction is ("half a dozen gold")
        if (start < q.start && !sum.fraction && !kindsIn(raw.slice(start, q.start)).size) start = q.start;
        if (start < q.end && q.start < end && (start < q.start || end > q.end))
            return result(EVIDENCE.INCOMPLETE, { reason: 'partial_money_group', source: { ranges: [{ start, end }] } });
    }
    const text = raw.slice(q.start, q.end);
    const range = { start: q.start, end: q.end };
    const sentence = sentenceOf(raw, q.start, q.end);
    if (CONTINUES.test(raw.slice(q.end, sentence.end))) return result(EVIDENCE.INCOMPLETE, { reason: 'money_continues', source: { ranges: [range] } });
    // a range or an estimate is no single amount: "a gold or two per plate", "two to three gold", "five or so"
    if (RANGE_AFTER.test(raw.slice(q.end, sentence.end)) || RANGE_BEFORE.test(raw.slice(sentence.start, q.start)))
        return result(EVIDENCE.CONTRADICTED, { reason: 'price_range', source: { ranges: [range] } });
    const ev = goldEvidence(text);
    if (!ev.complete) return result(EVIDENCE.INCOMPLETE, { reason: 'money_incomplete', source: { ranges: [range] } });
    const sums = ev.sums || [];
    if (!sums.length) {
        const numbers = numberRuns(text);
        if (numbers.length !== 1) return result(EVIDENCE.MISSING, { reason: numbers.length ? 'several_numbers' : 'no_amount', source: { ranges: [range] } });
        // the coin of a bare number comes from its own sentence, or from the offer's own words around it (its said:
        // "Plates at four gold each … Gland at six. Gel at four."), and only where gold is the one coin named there
        const around = scope || within;
        const zone = around && around.start <= q.start && q.end <= around.end
            ? around : sentence;
        const kinds = kindsIn(raw.slice(zone.start, zone.end));
        if (!kinds.has('gold')) {
            // User29 P10 (GPT-FP03): the gold of the same speaker's price speech just before ("Eight gold," she said. …
            // "Dinner's two on top of that"), never the number itself, never a sum
            const from = kinds.size ? null : passageCoin(raw, q, numbers);
            if (!from) return result(EVIDENCE.MISSING, { reason: 'currency_missing', source: { ranges: [range] } });
            return result(EVIDENCE.VERIFIED, { gold: numbers[0], reason: 'currency_from_passage', source: { ranges: [range, from], money: [range] }, calculation: { basis: 'literal', amounts: [numbers[0]] } });
        }
        if (kinds.size !== 1) return result(EVIDENCE.INCOMPLETE, { reason: 'other_coin', source: { ranges: [range] } });
        const c = [...raw.slice(zone.start, zone.end).toLowerCase().matchAll(/\bgolds?\b/g)][0];
        // Build .281 (ENT-359): a fraction with the bare number ("two and a half", "three quarters") is read with the
        // coin: exact whole gold or incomplete, never the bare 2 or 3
        const bare = goldEvidence(`${text} gold`);
        const fraction = bare.sums.find((x) => x.fraction);
        if (fraction && (bare.sums.length !== 1 || !bare.complete || fraction.gold === null))
            return result(EVIDENCE.INCOMPLETE, { reason: 'money_incomplete', source: { ranges: [range] } });
        const gold = fraction ? fraction.gold : numbers[0];
        if (!Number.isSafeInteger(gold)) return result(EVIDENCE.INCOMPLETE, { reason: 'money_incomplete', source: { ranges: [range] } });
        return result(EVIDENCE.VERIFIED, { gold, reason: 'coin_from_sentence', source: { ranges: [range, { start: zone.start + c.index, end: zone.start + c.index + c[0].length }], money: [range] }, calculation: { basis: 'literal', amounts: [gold] } });
    }
    const values = [...new Set(sums.map((x) => x.gold))];
    // Quote spans may include "the pair, the fang ...". Rate checks start at the actual money, never at quote end.
    const sourceRanges = { ranges: [range], money: sums.map(x => ({ start: q.start + x.raw_start, end: q.start + x.raw_end })) };
    // the same sum said twice ("eighty gold — eighty") is that sum; "five gold and five gold" is no single reading (ten,
    // or the same five twice): never the partial five
    const gaps = sums.slice(1).map((x, i) => text.slice(sums[i].raw_end, x.raw_start));
    const joined = sums.length > 1 && gaps.every((g) => /^\s+(?:and|plus)\s+$/i.test(g));
    if (joined) return result(EVIDENCE.CONTRADICTED, { reason: 'several_amounts', source: { ranges: [range] }, calculation: { basis: 'literal', amounts: sums.map((x) => x.gold) } });
    if (values.length > 1) return result(EVIDENCE.CONTRADICTED, { reason: 'several_amounts', source: { ranges: [range] }, calculation: { basis: 'literal', amounts: values } });
    return result(EVIDENCE.VERIFIED, { gold: values[0], reason: 'literal', source: sourceRanges, calculation: { basis: 'literal', amounts: values } });
}

/**
 * A price claim of the model against the reply (§3.3): basis total (the quoted money is the price of exactly this
 * lot or line), unit (only for one unit: its total) or unknown; a unit price for several units and the positions of a
 * lot are no price any more (Build .144 S2, total_required). `within`: the
 * place of the delta's own commercial words (`said`), searched first. The reported number is kept beside the result.
 */
// a rate right after the money ("four gold a plate", "two gold each", "per pelt"): those words make the literal a unit
// price, never the total of more than one unit (gate 2; §3.3 "14 × 4 gold = 56, a lot total of 4 is not proven by the
// unit price 4"). "a <noun>" counts only with a word of the goods themselves ("a fair deal" is no rate).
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

export function priceEvidence(pricing, { source, units = 1, reported = null, within = null, goods = [], ownCurrency = false } = {}) {
    const done = (r) => ({ ...r, reported_gold: Number.isInteger(reported) ? reported : null, reported_mismatch: r.state === EVIDENCE.VERIFIED && Number.isInteger(reported) && r.gold !== reported });
    if (!pricing || typeof pricing !== 'object' || !pricing.basis || pricing.basis === 'unknown') return done(result(EVIDENCE.MISSING, { reason: 'pricing_unknown' }));
    const literal = (p) => {
        // Build .144 (S2, plan §7.1): the amount belongs to this line. With ownCurrency its coin word may come from
        // another sentence of the same offer, inside its speech, so that a second speaker cannot price it.
        const scope = ownCurrency && within ? passageAt(speechPassages(source),within) : null;
        const near = within ? moneyLiteral(source,p.quote,{within,scope}) : null;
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
        if (rate) return done(result(EVIDENCE.CONTRADICTED, { reason: 'unit_price_as_total', source: m.source, calculation: { basis: 'total', amounts: [m.gold], rate } }));
        return done({ ...m, calculation: { basis: 'total', amounts: [m.gold], quantities: [] } });
    }
    return done(result(EVIDENCE.MISSING, { reason: 'pricing_unknown' }));
}

/**
 * Nutzertest D3 (ENT-430): the reported price of an offer or bid, confirmed by the reply's own words. Where the strict
 * reading above finds no single amount (no unique place of its words, several numbers, an interrupted quote), the reported
 * number binds when the report's own words (`said`, found whole or in its parts between dashes and ellipses, at every place
 * they stand; or `within`) say it as money: a whole gold sum, or a bare number in a sentence that names no other coin and
 * is no count of things ("fifty-six nails", "five fangs"). Money elsewhere in the reply (his purse, another speaker, the
 * player's own offer) is none. Sentences with another coin, an incomplete sum or a range carry none. With more than one unit
 * a rate after it ("four gold each") makes it a unit price, never the total.
 */
const RATE_WORD = /^\s*(?:each|apiece|a\s+piece|per)\b/i;
const BARE_NUMBER = new RegExp(String.raw`\b${NUMBER_WORD}(?:[-\s]+${NUMBER_WORD})*\b`, 'gi');
// what may follow a bare price: the end of its clause, "for …", "the lot", "in all / in coin / total", "whole"
const BARE_AFTER = /^\s*(?:$|[,.;:!?—–"”’)]|(?:for|whole|total|altogether|flat|even|the\s+lot|in\s+(?:all|coin|total|full))\b)/i;
// a price "for" other goods than these ("4 gold for the staff" for the robe) is that article's, never this lot's; a
// generic word ("for the lot", "for all of it", "for the night") names no other article
const FOR_GOODS = /^\s*,?\s*for\s+([^,.;:!?—–"”()]+)/i;
const GENERIC_GOODS = /^\s*(?:(?:the|a|an|this|that|these|those|all|of|my|your|whole|it|them|both|each|every|one)\s+)*(?:lot|all|everything|it|them|both|the\s+lot|set|pair|bunch|whole|total|one|each|night|day|week|now|today|you|me)\b/i;
const otherGoods = (after, goods) => { const m = after.match(FOR_GOODS); return !!m && goods.length > 0 && !GENERIC_GOODS.test(m[1]) && !goodsMentioned(m[1], goods); };
function saidZones(source, said) {
    const raw = String(source ?? '');
    const whole = findQuote(raw, said);
    if (whole.state === 'found') return [whole];
    if (whole.state === 'ambiguous') return whole.hits;
    return String(said || '').split(/\s*(?:—|–|--|\.{3}|…)\s*/).filter((part) => flatten(part).length >= 8).flatMap((part) => {
        const at = findQuote(raw, part);
        return at.state === 'found' ? [at] : at.state === 'ambiguous' ? at.hits : [];
    });
}
export function reportedPrice(source, reported, { within = null, said = null, units = 1, goods = [], bid = null } = {}) {
    if (!Number.isSafeInteger(reported) || reported < 0) return result(EVIDENCE.MISSING, { reason: 'no_reported_price' });
    const raw = String(source ?? '');
    const zones = within ? [within] : said ? saidZones(raw, said) : [];
    // a bid's words in the speech of another person here are no words of its buyer (commercialAnchor's check)
    const passages = bid ? speechPassages(raw) : [];
    if (bid && zones.some((z) => namedSpeakers(raw, passageAt(passages, z), z, bid.people).some((p) => p.id !== bid.buyer)))
        return result(EVIDENCE.CONTRADICTED, { reason: 'bid_evidence_conflict' });
    const hits = [];
    for (const zone of zones) {
        // the zone's sentences, whole (a price said right after the quoted words belongs to them)
        const sen = sentenceOf(raw, zone.start, zone.end);
        for (const m of raw.slice(sen.start, sen.end).matchAll(/[^.!?;\n]+/g)) {
            const start = sen.start + m.index, text = m[0];
            const ev = goldEvidence(text);
            const sums = ev.sums || [];
            if (!ev.complete || sums.some((x) => x.other || x.gold === null)) continue;
            for (const x of sums) {
                if (x.gold !== reported) continue;
                const at = { start: start + x.raw_start, end: start + x.raw_end };
                const own = sentenceOf(raw, at.start, at.end);
                if (RANGE_AFTER.test(raw.slice(at.end, own.end)) || RANGE_BEFORE.test(raw.slice(own.start, at.start))) continue;
                if (otherGoods(raw.slice(at.end, own.end), goods)) continue;
                hits.push({ ...at, rate: units !== 1 ? rateAfter(raw, at.end, goods) : null });
            }
            if (sums.length || kindsIn(text).size) continue;
            for (const n of text.matchAll(BARE_NUMBER)) {
                if (numberRuns(n[0]).length !== 1 || numberRuns(n[0])[0] !== reported) continue;
                const after = text.slice(n.index + n[0].length);
                const rate = RATE_WORD.test(after);
                if ((!rate && !BARE_AFTER.test(after)) || otherGoods(after, goods)) continue;
                hits.push({ start: start + n.index, end: start + n.index + n[0].length, rate: rate && units !== 1 ? 'rate' : null });
            }
        }
    }
    if (!hits.length) return result(EVIDENCE.MISSING, { reason: 'reported_not_in_reply' });
    const firm = hits.find((h) => !h.rate);
    if (!firm) return result(EVIDENCE.CONTRADICTED, { reason: 'unit_price_as_total', source: { ranges: [hits[0]] }, calculation: { basis: 'total', amounts: [reported], rate: hits[0].rate } });
    const at = { start: firm.start, end: firm.end };
    return result(EVIDENCE.VERIFIED, { gold: reported, reason: 'reported_in_reply', source: { ranges: [at], money: [at] }, calculation: { basis: 'total', amounts: [reported], quantities: [] } });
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
// User30 .289 A3 (C30-A3 M192 "I'd not go higher even if you sit here till the bells ring noon"; GPT-Gegenreview A3): a
// concessive "even if / even when / even once / even after / no matter if" says the price holds whatever happens, and a
// comparing "as if" compares: neither is a condition of the price (a language rule of the connector, never of one phrase)
const CONCESSIVE = String.raw`(?<!\b(?:even|as|no\s+matter)\s+)`;
const OPEN_CONDITION = new RegExp(String.raw`\b(?:unless|pending|provided(?:\s+that)?|providing|assuming|subject\s+to|as\s+soon\s+as|depending\s+on|${CONCESSIVE}(?:once|after)\s+(?:${SUBJECT}|you)\b(?!\s+(?:[a-z'-]+\s+)?${PAST}\b)|${CONCESSIVE}when\s+${SUBJECT}\b(?!\s+(?:[a-z'-]+\s+)?${PAST}\b)|only\s+(?:if|for|when|once)\b|approv(?:e|es|al|ing)\b)\b`, 'i');
// User29 P07 (GPT-FP03): "if you pay now / up front / in advance / today" is met by the purchase itself, no reservation
// of the offer; only these words, alone in their condition ("if you pay the toll first", "… now and the master agrees" stay)
const CONDITIONAL_IF = /(?<!\b(?:even|as|no\s+matter)\s+)\bif\b(?!\s+anyone\s+(?:wants?|chooses?|prefers?)\b|\s+you(?:\s+(?:want|like|choose|prefer|accept|would\s+rather)|['’]d\s+rather|['’]re\s+(?:wanting|leaving|selling|eating|up\s+for))\b|\s+you\s+pay\s+(?:now|up\s?front|in\s+advance|today)\b(?!\s+(?:and|or|but)\b))/i;
const PRICE_TIMING = /^(?:\s+for\s+[^,;"”]+?)?\s+(?:tomorrow|the next day)\s*[,"”]?\s*$/i;
const TRADE_RETURN = /^(?:tomorrow,?\s+)?(?:you (?:must|have to|need to)\s+)?(?:bring\s+(.+?)(?=\s+(?:back|again|tomorrow)\b)|(?:come back|return)(?:\s+(?:tomorrow|later))?\s+with\s+([^"”]+))/i;
function tradeReturn(text, goods) {
    const mention = text.match(TRADE_RETURN)?.slice(1).find(Boolean);
    return mention && (/^(?:it|them)\b/i.test(mention) || goods.some(name => goodsMentioned(mention, [name])));
}

// User29 P07 (GPT-FP03): a clause of the sentence that names a price or a ware's worth of its own ("stabling's nothing to
// you unless you've a horse") holds its condition for itself; a clause that is only a condition ("…, if the master
// approves", "…, but only once the steward signs") still holds the whole sentence
const OWN_PRICE = new RegExp(String.raw`\b(?:nothing|free|${NUMBER_WORD})\b|\b(?:gold|silver|copper|coins?)\b`, 'i');
const CONDITION_FIRST = /^\s*(?:(?:but|and|though|only)\s+)*(?:if|unless|once|when|whenever|provided|providing|as\s+long\s+as|assuming|pending|subject\s+to|as\s+soon\s+as|after|depending\s+on)\b/i;
function otherClauses(raw, a, own) {
    const out = [];
    let at = a.start;
    for (const m of raw.slice(a.start, a.end).matchAll(/[,;:—–()]/g)) {
        const e = a.start + m.index;
        if (e > at) out.push({ start: at, end: e });
        at = e + 1;
    }
    if (at < a.end) out.push({ start: at, end: a.end });
    return out.filter((c) => c.end <= own.start || c.start >= own.end);
}
/** The statement of the price with the clauses of other wares (their own price or worth and their own condition) blanked. */
function ownStatement(raw, a, start, end) {
    const own = clauseOf(raw, start, end);
    let text = raw.slice(a.start, a.end);
    for (const c of otherClauses(raw, a, own)) {
        const words = raw.slice(c.start, c.end);
        if (CONDITION_FIRST.test(words) || !OWN_PRICE.test(words)) continue;
        if (!(OPEN_CONDITION.test(words) || CONDITIONAL_IF.test(words))) continue;
        text = text.slice(0, c.start - a.start) + ' '.repeat(c.end - c.start) + text.slice(c.end - a.start);
    }
    return text;
}

export function openConditionNear(source, start, end, within = null) {
    const raw = String(source ?? '');
    const a = sentenceOf(raw, start, end);
    // the next sentence carries a condition of this price only when it names no price of its own ("Fifty-six copper the
    // lot. The appraiser has to approve first." – but not "Core, two silver tonight or … when they come down")
    const following = a.end < raw.length ? sentenceOf(raw, Math.min(raw.length, a.end + 1)) : null;
    const next = following && !kindsIn(raw.slice(following.start, following.end)).size ? following : null;
    const statement = ownStatement(raw, a, start, end).split(/\bbecause\b/i)[0];
    const quoted = within ? raw.slice(Math.max(within.start,a.start),Math.min(within.end,a.end)) : statement;
    const nextWords = raw.slice(within?.end ?? end,a.end).trimStart().replace(/^,\s*/, '');
    const conditional = quoted.match(CONDITIONAL_IF) || (/^if\s/i.test(nextWords) ? nextWords.match(CONDITIONAL_IF) : null);
    const direct = statement.match(OPEN_CONDITION) || conditional || raw.slice(end, a.end).match(PRICE_TIMING);
    if (direct) return direct[0];
    const goods = within?.goods || [];
    // User29 P07 (GPT-FP03): a return asked for binds this price only in the clause right after it ("…, come back with
    // them tomorrow"), never in the clause of another ware further on ("…, come back with the hide, and the tusks …")
    const tail = raw.slice(end, a.end).match(/^[^,;"”]*[,;]\s*((?:tomorrow,\s*)?[^,;"”]+)/)?.[1];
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

/**
 * User30 .289 A3 (C30-A3 M196 condition "the skeleton bones and dust stay with Alaric"; GPT-Gegenreview A3): words that
 * only say which of his goods are no part of a lot – they stay with him, are kept, left out, excepted – delimit the
 * lot; they are no open condition of its price. It is a delimitation only when the words name goods of his outside the
 * lot (outside: their names), none of the lot's own (inside) that is not also one outside, and nothing still to happen
 * (an open-condition word, an "if", a time or a step first): "the pelts stay with you until you bring the fangs" stays
 * a condition.
 */
const KEEPS = /\b(?:stays?|staying|remains?|remaining|keeps?|keeping|kept|(?:goes|go|going)\s+back|back\s+(?:in|into|with|to)\b|not\s+(?:part\s+of|included|in\s+(?:it|the\s+(?:deal|lot|bargain|price)))|excluded|excluding|except(?:ing)?|apart\s+from|other\s+than|save\s+for|without|leav(?:e|es|ing)\s+out|left\s+out|elsewhere|somewhere\s+else)\b/i;
const STILL_TO_HAPPEN = /\b(?:first|tomorrow|tonight|later|until|till|before|after|by\s+(?:dawn|noon|dusk|nightfall|morning|evening)|once|when|must|has\s+to|have\s+to|needs?\s+to)\b/i;
export function lotDelimitation(text, outside = [], inside = []) {
    const t = String(text ?? '');
    if (!t.trim() || !KEEPS.test(t) || OPEN_CONDITION.test(t) || CONDITIONAL_IF.test(t) || STILL_TO_HAPPEN.test(t)) return false;
    const head = (name) => flatten(name).replace(/s$/, '').split(' ').at(-1);
    const outer = new Set(outside.map(head));
    if (!outside.some((name) => goodsMentioned(t, [name]))) return false;
    return !inside.some((name) => !outer.has(head(name)) && goodsMentioned(t, [name]));
}

// --------------------------------------------------------------------------------------------------- outgoing coin
// §5.2: the narrow core of an act in which Alaric himself hands over coin, its money argument directly after the
// verb (and a recipient): "I pay Tam five gold", "give two to Bree", "here are the two gold", "tip the boy a gold". Anything else is not proven here and stays unclear for the handler (a concrete clarification), never a
// payment because some verb and some number stand somewhere in the message.
const GIVING = String.raw`(?:pay|pays|paying|paid|repay|repays|repaying|repaid|tip|tips|tipping|tipped|give|gives|giving|hand|hands|handing|toss|tosses|tossing|slide|slides|sliding|press|presses|pressing)`;
const LEAD = String.raw`(?:(?:^|[^a-z'])(?:i|we)\s+)?(?:(?:'ll|will|now|then|just|quickly|gladly|also|simply)\s+)*`;
const DET = String.raw`(?:(?:the|my|these|those|this|that|your|his|her|their)\s+)?`;
const HANDING = new RegExp(String.raw`(?:^|["“\s])(?:here(?:'s|\s+is|\s+are)|take\s+(?:this|these|them|it))\s*,?\s*${DET}$`, 'i');
// money a sentence claims for Alaric: "pay me", "I'll take that fifty gold", "collect my wages", "you owe me"
const CLAIM = /\b(?:pay|give|hand)\s+(?:me|us)\b|\bpay\s+up\b|\bowe[sd]?\s+(?:me|us)\b|\b(?:take|takes|taking|collect|collects|collecting|get|gets|getting|receive|receives|receiving|claim|claims|claiming|want|wants|need|needs|expect|expects)\b[^.;!?]{0,30}\b(?:coins?|coppers?|silvers?|golds?|cp|wages?|pay|payment|fee|money|reward|share|cut|due)\b/i;
const IMPERATIVE_TAKE = /(?:^|["“,.;!?:]\s*)take\s+(?:this|these|it|them|the|my)\b/gi;
export const claimsMoney = (text) => CLAIM.test(String(text || '').replace(/[‘’]/g, "'").replace(IMPERATIVE_TAKE, ' '));

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const label = (n) => String(n || '').toLowerCase().split(',')[0].replace(/^the\s+/, '').trim();
// Paket 1B: recipient words name the payee only where the payee's name stands as their own head, never as the owner of
// someone else ("petch's sister", "the assistant of the clerk": somebody else; "old petch": him)
const namesHead = (words, n) => {
    const at = words.indexOf(n);
    return at >= 0 && !/^['’]s?\b/.test(words.slice(at + n.length)) && !/\bof\s+(?:the\s+)?$/.test(words.slice(0, at));
};

/**
 * Paket 2, GPT-P1-02 (review of Paket 1; Fachplan §13.2.2 b, ENT-413): the recipient his own payment words name where the
 * planner gave none (recipient_quote null) – read only in the narrow core of the act, as above: the words between his
 * paying verb and the coin or the fee ("I pay the guildmaster 20 gold", "hand the porter the fee"), or "to …" right
 * after them ("20 gold to the clerk's assistant", "the fee only to the guildmaster himself"). No person is resolved
 * here; the caller decides whether those words are the desk. Null when his words name no recipient.
 */
export function namedRecipient(message, c, present = []) {
    const raw = String(message ?? '');
    const q = typeof c?.quote === 'string' ? findQuote(raw, c.quote) : { state: 'missing' };
    if (q.state !== 'found') return null;
    const sentence = sentenceOf(raw, q.start, q.end);
    const text = raw.slice(q.start, Math.max(q.end, sentence.end));
    const low = text.toLowerCase().replace(/[‘’]/g, "'");
    const names = present.flatMap((p) => (p.names || []).map(label)).filter((n) => n.length >= 2);
    const NOT_SOMEONE = String.raw`(?:registration|membership|guild\s+fee|fee|fees|coins?|gold|money|payment|sum|amount|rest|full|whole|usual|same|required|price|cost|bill|tab)\b`;
    const who = String.raw`(?:${names.map((n) => escape(n).replace(/\s+/g, '\\s+')).join('|') || 'x^'}|him|her|them|you|(?:the|a|an)\s+(?!${NOT_SOMEONE})[a-z'-]+(?:\s+(?!(?:fee|gold|coins?)\b)[a-z'-]+){0,3}?)`;
    const m = c?.money?.quote ? findQuote(text, c.money.quote) : { state: 'missing' };
    const fee = /\b(?:the|my|his|her|your)\s+(?:(?!(?:the|my|his|her|your)\b)[a-z0-9-]+\s+){0,2}?fee\b/.exec(low);
    const at = m.state === 'found' ? m : fee ? { start: fee.index, end: fee.index + fee[0].length } : null;
    if (!at) return null;
    const before = low.slice(0, at.start), after = low.slice(at.end);
    const verb = new RegExp(String.raw`${GIVING}\s+(?:(?:back|over)\s+)?(${who})\s+(?:(?:back|over)\s+)?${DET}$`, 'i').exec(before);
    const to = new RegExp(String.raw`^\s*(?:(?:coins?|pieces?|fee|payment)\b\s*)?(?:(?:only|just|directly|personally|straight)\s+)?(?:in(?:to)?\s+the\s+hands?\s+of|to)\s+(${who})(?:\s+(?:himself|herself|themselves|alone|in person))?\s*(?:$|[,;.!?—–*"”]|\b(?:and|then|for|to|as|so)\b)`, 'i').exec(after);
    return (verb || to)?.[1] ?? null;
}

/**
 * Arch-P5 fix (GPT-P34-02; A0-24049 #24: "Two fish stews — that's six gold up front, yes?" I hand her the coins): an order
 * asked as a question and paid in the same message. Does his message, after the order's own words, hand his coin over in
 * an act of his own (the giving verbs of payArgument's core: "I hand her the coins", "here's the money")? Returns the gold
 * amounts the order's words name (none, one or several), so the caller can hold them against the stored total. A
 * question alone, a promise, or coin asked of him is none of it.
 */
export function orderPaidNow(message, quote) {
    const raw = String(message ?? '');
    const at = typeof quote === 'string' ? findQuote(raw, quote) : { state: 'missing' };
    if (at.state !== 'found') return null;
    const COIN = String.raw`(?:\d+\s+|[a-z]+\s+)?(?:gold\s+)?(?:coins?|money|gold|payment)\b`;
    // his own act now: "I hand her the coins", "here's the money"; never one he will, would or may do, later or once
    // something else happened
    const act = new RegExp(String.raw`(?:(?:^|[^a-z'])(?:i|we)\s+(?:(?:now|then|just|quickly|gladly|also|simply)\s+)*${GIVING}\s+(?:(?:back|over)\s+)?(?:(?:him|her|them|you)\s+)?(?:(?:back|over)\s+)?|(?:^|["“\s])(?:here(?:'s|\s+is|\s+are))\s*,?\s*)${DET}${COIN}`, 'i');
    const after = raw.slice(at.end).split(/(?<=[.!?]["”]?)\s+/).filter((x) => x.trim() && !/\?\s*["”]?\s*$/.test(x));
    const hit = after.find((x) => act.test(x) && !CLAIM.test(x) && !/'ll\b|\b(?:will|would|could|might|shall|later|tomorrow|after|once|when|if|until)\b/i.test(x));
    if (!hit) return null;
    const amounts = [...new Set((goldEvidence(raw.slice(at.start, at.end)).sums || []).map((x) => x.gold).filter(Number.isInteger))];
    return { act: hit.trim(), amounts };
}

/**
 * Is `money.quote` the coin Alaric hands over in this act, to this payee, and for how much (§5)?
 * names: [{id, names[]}] of present people; payee: the command's `to`. Returns
 *   { state: verified|missing|incomplete|contradicted, act: outgoing|claim|other|unclear, gold, reason }.
 * `act: outgoing` only for the narrow core; `claim` when the act asks for his own money; `other` when it pays
 * someone else or another amount. A payment verb alone without money ("I pay for the room") is `act: will` with
 * state missing: a known obligation may give its price, never an invented one.
 */
/**
 * Naturtest KR2-02 (§13.2.2 b; P1-A-31001 #16: "Twenty gold the once — done. I'll register, sign your rolls"): his own
 * agreement to an amount, in his words: the money words with a word of agreement in their clause ("Twenty gold the once
 * — done.", "Twenty gold, deal!", "Done — twenty gold."), or the money words echoed as a question and agreed in the next
 * sentence alone ("Twenty gold? Done."). Never a question, a refusal ("no deal", "not done"), a condition ("if it's twenty
 * gold, deal") or someone else's words. It reads agreement only; what it agrees to is the caller's check.
 */
const AGREE = String.raw`(?:done|deal|agreed|settled|fair\s+enough|(?:it'?s|that'?s)\s+a\s+deal|you'?ve\s+(?:got\s+)?a\s+deal|i\s+agree)`;
export function agreesToAmount(message, moneyQuote) {
    const raw = String(message ?? '').replace(/[‘’]/g, "'");
    const at = typeof moneyQuote === 'string' && moneyQuote.trim() ? findQuote(raw, moneyQuote.replace(/[‘’]/g, "'")) : { state: 'missing' };
    if (at.state !== 'found') return false;
    const sentence = sentenceOf(raw, at.start, at.end);
    const before = raw.slice(sentence.start, at.start), after = raw.slice(at.end, sentence.end);
    if (/\b(?:if|unless|should|whether|would|might)\b/i.test(before)) return false;
    const closes = (i) => raw[i] !== '?';
    const tail = String.raw`\s*[!"”*)]*\s*$`;
    if (closes(sentence.end) && new RegExp(String.raw`^[^,;:—–?!]{0,30}[,:—–]\s*(?:then\s+|and\s+)?${AGREE}${tail}`, 'i').test(after)) return true;
    if (closes(sentence.end) && new RegExp(String.raw`(?:^|["“*(\s])${AGREE}\s*[,:—–]+\s*(?:(?:it'?s|that'?s)\s+)?$`, 'i').test(before)
        && /^[^,;:—–]{0,30}$/.test(after)) return true;
    // "Twenty gold? Done." – the echo alone, then his agreement as a sentence of its own
    if (raw[sentence.end] === '?' && /^\s*["“*]?\s*$/.test(before) && /^[^,;:—–]{0,30}$/.test(after)) {
        const next = raw.slice(sentence.end + 1);
        return new RegExp(String.raw`^\s*(?:then\s+)?${AGREE}\s*[.!]`, 'i').test(next);
    }
    return false;
}

export function payArgument(message, c, { present = [] } = {}) {
    const raw = String(message ?? '');
    const quoteAt = typeof c?.quote === 'string' ? findQuote(raw, c.quote) : { state: 'missing' };
    const within = quoteAt.state === 'found' ? quoteAt : null;
    const payee = (present.find((p) => p.id === c?.to)?.names || []).map(label).filter((n) => n.length >= 2);
    const others = present.filter((p) => p.id !== c?.to).flatMap((p) => p.names.map(label)).filter((n) => n.length >= 3 && !payee.includes(n));
    const recipientWords = String.raw`(?:him|her|them|you|it|${[...payee, ...others].map((n) => escape(n).replace(/\s+/g, '\\s+')).join('|') || 'x^'}|the\s+[a-z'-]+(?:\s+[a-z'-]+)?)`;
    // the particles of the same verbs ("hand over", "pay back", "give back") belong to them; no further verbs
    const CORE = new RegExp(String.raw`${LEAD}${GIVING}\s+(?:(?:back|over)\s+)?(?:${recipientWords}\s+)?(?:(?:back|over)\s+)?${DET}$`, 'i');
    // Naturtest KR2-06 (P1-D-31009 #4 "hand it back with twenty gold for the registration"): the coin handed together
    // with a thing of the same act ("hand her the form with twenty gold", "give it back along with the fee's twenty") –
    // the same giving verb, one short object, then with / along with / and and the money; never "without", never a
    // second verb in between
    const ALONG = new RegExp(String.raw`${LEAD}${GIVING}\s+(?:(?:back|over)\s+)?(?:${recipientWords}\s+)?(?:it|them|this|that|${DET}[a-z'-]+(?:\s+[a-z'-]+)?)\s+(?:(?:back|over)\s+)?(?:(?:along\s+|together\s+)?with|and)\s+${DET}$`, 'i');
    const money = c?.money && typeof c.money === 'object' ? c.money : null;
    const actText = within ? raw.slice(within.start, within.end) : String(c?.quote || '');
    if (!within) return { state: EVIDENCE.MISSING, act: 'unclear', gold: null, reason: 'no_action_anchor' };
    if (!money) {
        const will = new RegExp(String.raw`(?:^|[^a-z'])(?:pay|pays|paying|repay|repays|settle\s+up|settle\s+(?:the|my)\s+(?:bill|debt|tab|account))\b(?!\s+(?:me|us|up|attention|heed|a\s+visit|respects?|mind|homage|no\s+mind)\b)`, 'i').test(actText);
        return { state: EVIDENCE.MISSING, act: claimsMoney(actText) ? 'claim' : will ? 'will' : 'unclear', gold: null, reason: 'no_money_argument' };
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
        const one = each.every((r) => Number.isInteger(r.gold) && r.gold === each[0].gold && r.state === each[0].state);
        if (one && each[0].state === EVIDENCE.CONTRADICTED) return each.find((r) => r.act === 'other') || each[0];
        if (one && each[0].state === EVIDENCE.VERIFIED && !each.some((r) => r.act === 'claim' || r.act === 'other'))
            return { ...each[0], act: each.some((r) => r.act === 'outgoing') ? 'outgoing' : 'unclear', places: each.map((r) => r.source) };
    }
    return { state: EVIDENCE.MISSING, act: claimsMoney(actText) ? 'claim' : 'unclear', gold: null, reason: m.state === 'ambiguous' ? 'money_ambiguous' : 'money_not_found' };

    function moneyAct(at) {
        const sentence = sentenceOf(raw, at.start, at.end);
        const lit = moneyLiteral(raw, money.quote, { within: sentence });
        // Naturtest KR2-08 (P1-D-31007-T1 #4 "I pay the twenty gold and sign the registration form", money quote "I pay
        // the twenty gold": "NOT REGISTERED — no free payment was proposed"): a money quote that carries his giving verb
        // before the coin is read as the bare coin would be, the act around the coin itself (before and after it). One
        // coin inside the quote only; a quote without the verb ("the two gold deposit") keeps its own bounds as before
        const coin = lit.state === EVIDENCE.VERIFIED && lit.source?.money?.length === 1 ? lit.source.money[0] : null;
        const swallowed = coin && coin.start > at.start && coin.end <= at.end
            && new RegExp(String.raw`(?:^|[^a-z'])${GIVING}\b`, 'i').test(raw.slice(at.start, coin.start));
        const inner = swallowed ? coin : at;
        // the act around the money: from the clause start (last , ; — before the verb is allowed) to the clause end
        const before = raw.slice(sentence.start, inner.start).toLowerCase().replace(/[‘’]/g, "'");
        const after = raw.slice(inner.end, sentence.end).toLowerCase();
        const clauseAfter = after.split(/[,;—–]/)[0];
        const act = `${before} ${raw.slice(inner.start, inner.end)} ${clauseAfter}`;
        // coin laid down for the other side: "I put two silver on the counter", "slide the coins across the desk"; since
        // .180 (P2-1, batch 12./13.11.2026 Rogue T5) also coin counted out and laid down there in the same clause: "I count
        // out two silver and slide them across the counter", "count out two silver onto the desk"
        const SURFACE = String.raw`(?:down\s+)?(?:on|onto|across|over)\s+(?:the|his|her|their)\s+(?:counter|desk|table|bar|board|ledger|tray)\b`;
        const layBefore = new RegExp(String.raw`${LEAD}(?:put|puts|putting|place|places|placing|lay|lays|laying|set|sets|setting|push|pushes|pushing|slide|slides|sliding)\s+${DET}$`, 'i').test(before);
        // his own counting, never someone he asks to count ("I ask her to count out …")
        const countBefore = new RegExp(String.raw`(?:^|["“*(]|\b(?:i|we|then|and)\s)\s*(?:(?:'ll|will|now|then|just|quickly|carefully|slowly)\s+)*(?:count|counts|counting)\s+out\s+${DET}$`, 'i').test(before);
        const onSurface = new RegExp(String.raw`^\s*${SURFACE}`).test(after);
        const thenLaid = new RegExp(String.raw`^\s*,?\s*(?:and\s+(?:then\s+)?|then\s+)(?:put|puts|place|places|lay|lays|set|sets|push|pushes|slide|slides)\s+(?:them|it)\s+${SURFACE}`).test(after);
        const laid = ((layBefore || countBefore) && onSurface) || (countBefore && thenLaid);
        let kind = CORE.test(before) || HANDING.test(before) || ALONG.test(before) || laid ? 'outgoing' : 'unclear';
        // Positive argument boundary, not a blacklist of goods/material names. OR282-A01: the payment's own purpose, as
        // the command names it, may stand right after the money ("pay the two silver registration fee" for the
        // registration fee): it is what the coin is for, no other goods
        const purpose = String(c?.for || '').toLowerCase().replace(/[‘’]/g, "'").trim().replace(/^(?:the|a|an|my|his|her|their|this|that)\s+/, '');
        const rest = purpose && after.trimStart().startsWith(purpose) ? after.trimStart().slice(purpose.length) : after;
        // Naturtest KR2-06 (P1-B-31004 #7 "I pay her the four gold now"): the present of the act itself – now, right away, at
        // once – stands where the act ends; a later time ("tomorrow", "when …") or a condition ("now if …") does not
        if (!/^\s*(?:(?:coins?|pieces?|fee|payment)\b\s*)?(?:(?:(?:right\s+)?now|right\s+away|at\s+once|straight\s+away|immediately|here\s+and\s+now)\b\s*)?(?:$|[,;.!?—–*]|(?:to|for|toward|towards|on|onto|across|over|as|and|then|i|we)\b)/i.test(rest)) kind = 'unclear';
        // into his own purse, or coin someone gave him: not his outgoing coin
        if (kind === 'outgoing' && (/^\s*(?:back\s+)?(?:in|into|to)\s+(?:my|myself|his own|her own)\b/.test(after) || /^\s*(?:that\s+|which\s+)?(?:he|she|they|you)\s+(?:gave|paid|handed)\s+(?:me|us)\b/.test(after))) kind = 'unclear';
        if (claimsMoney(act) && kind !== 'outgoing') kind = 'claim';
        if (c?.recipient_quote) {
            // OR282-B01: the payee may be named in another sentence of the same message ("Here is the two-silver fee." I
            // hand the clerk two silver): found once there, it binds as in the money's own sentence; not found, as before
            const inSentence = findQuote(raw, c.recipient_quote, sentence);
            const r = inSentence.state === 'found' ? inSentence : findQuote(raw, c.recipient_quote);
            const words = r.state === 'found' ? label(raw.slice(r.start, r.end)) : null;
            // Nutzertest D3 (ENT-430; M4-G-31027 #16 "the big drover" for the drovers): the planner's payee stands where his
            // recipient words only describe someone; they name another payee when they name another person here, or name the
            // payee as the owner of someone else ("Petch's sister"); recipient words that are not his own (the planner's label,
            // not in his message) decide nothing
            const another = words && others.some((n) => namesHead(words, n) || n.includes(words) || words.includes(n));
            const owner = words && payee.some((n) => new RegExp(`\\b${escape(n)}\\b`).test(words));
            if (words && payee.length && !payee.some((n) => namesHead(words, n) || n.includes(words)) && !/^(?:him|her|them|you)$/.test(words) && (another || owner)) kind = kind === 'claim' ? 'claim' : 'other';
        }
        // the act pays someone else who is present and named, not the payee
        const actLow = act.toLowerCase();
        if (kind === 'outgoing' && others.some((n) => new RegExp(`\\b${escape(n)}\\b`).test(actLow)) && !payee.some((n) => new RegExp(`\\b${escape(n)}\\b`).test(actLow))) kind = 'other';
        if (lit.state !== EVIDENCE.VERIFIED) return { state: lit.state, act: kind, gold: null, reason: lit.reason };
        if (Number.isInteger(c?.amount_gold) && lit.gold !== c.amount_gold) return { state: EVIDENCE.CONTRADICTED, act: kind === 'outgoing' ? 'other' : kind, gold: lit.gold, reason: 'amount_differs' };
        return { state: EVIDENCE.VERIFIED, act: kind, gold: lit.gold, reason: lit.reason, source: { start: at.start, end: at.end } };
    }
}

/** A player's own price words for a limit or an agreed price (§4.1): total or unit × the selected units. */
export function playerPrice(message, evidence, { units = 1, goods = [], anchor = null } = {}) {
    if (!evidence || typeof evidence !== 'object') return result(EVIDENCE.MISSING, { reason: 'no_price_evidence' });
    // .281 Etappe 5 (Wirtschaftsreview U4; ENT-361): words that stand more than once in his message ("Five copper? Fine. I
    // buy it for at most five copper.") are read where the command's own quote (anchor: his exact words of this step,
    // the planner's typed source) holds them once; anywhere else, or twice there too, they stay ambiguous
    let within = findQuote(message, evidence.quote);
    if (within.state === 'ambiguous' && typeof anchor === 'string' && anchor.trim()) {
        const clause = findQuote(message, anchor);
        if (clause.state === 'found') within = findQuote(message, evidence.quote, clause);
    }
    return priceEvidence({ basis: evidence.basis, quote: evidence.quote }, { source: message, units, goods, within });
}
