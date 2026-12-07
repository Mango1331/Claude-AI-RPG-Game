// Build .107 (technical audit of .106): a few World claims change mechanical state on the story's word alone, an
// involuntary relocation of Alaric (arrive.forced_by) and a known person's arrival from elsewhere (enter). Such a claim
// needs a literal clause of the reply's narration that states the event as happening: not dialogue (threats, plans and
// offers are spoken), not negated, not hypothetical or planned, not a memory, a thought or hearsay. This is a narrow
// literal check of the extractor's own quote, no reading of the story: a clause it cannot confirm is refused, and the
// story goes on as the engine has it (the person not here, Alaric where he was).
import { findQuote, speechPassages } from './finance_evidence.js';
import { normText } from '../util.js';

// Build .108: contractions are read before the apostrophes go ("they'll haul him" is a plan). 'll is will, n't not;
// 'd is had before a past participle ("they'd carried him", also across one adverb) and would otherwise.
const PARTICIPLE = /^(?:been|gone|done|come|become|run|seen|taken|given|thrown|fallen|swept|led|brought|kept|left|felt|held|caught|got|gotten|made|found|lost|struck|torn|worn|drawn|blown|shown|known|flown|\w+ed|\w+en)$/;
const ADVERB = /^(?:already|just|never|always|long|since|all|both|only|once|then|even|often|soon|again|also|still)$/;
const expand = (x) => normText(x)
    .replace(/n't\b/g, ' not').replace(/'ll\b/g, ' will')
    .replace(/'d(\s+)([a-z]+)(?:(\s+)([a-z]+))?/g, (m, s1, w1, s2, w2) => {
        const next = ADVERB.test(w1) && w2 && !ADVERB.test(w2) ? w2 : w1;
        return ` ${PARTICIPLE.test(next) && !ADVERB.test(next) ? 'had' : 'would'}${s1}${w1}${s2 && w2 ? s2 + w2 : ''}`;
    });
const flat = (x) => expand(x).replace(/'/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// words with clause marks kept as ',' tokens: the clause around a quote is read from its own sentence
const tokens = (x) => expand(x).replace(/'/g, '').replace(/[,;:\u2013\u2014]/g, ' , ').replace(/[^a-z0-9,]+/g, ' ').trim().split(/\s+/).filter(Boolean);
// spoken words are no narrated event: "…", “…”, «…», and single quotes ‘…’ / '…' that open at a word start and close
// before a space or a mark (Build .108: "'I'll drag you there,' the guard threatened"); an apostrophe inside a word
// (I'll, the guard's) opens or closes nothing
const narrationOnly = (prose) => String(prose || '').replace(/[\u2018\u2019\u201b]/g, "'")
    .replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, ' | ')
    .replace(/(^|[\s(\[\u2013\u2014])'(?=[A-Za-z0-9])[^\n]*?[^\s']'(?=[\s.,!?;:)\u2013\u2014]|$)/g, '$1 | ');
const has = (text, words) => ` ${text} `.includes(` ${words} `);
/** Where the quote's words lie in a sentence's tokens (clause marks inside the quote are skipped), or null. */
function locate(t, q) {
    for (let i = 0; i < t.length; i++) {
        let j = 0, k = i;
        while (k < t.length && j < q.length) {
            if (t[k] === ',' && j > 0) { k++; continue; }
            if (t[k] !== q[j]) break;
            j++; k++;
        }
        if (j === q.length) return { i, end: k };
    }
    return null;
}

const NEGATED = /\b(?:not|never|nobody|nothing|nowhere|neither|nor|no one|nearly|almost|cannot|cant|didnt|doesnt|dont|wasnt|werent|isnt|arent|hadnt|hasnt|wont|wouldnt|couldnt|shouldnt|failed to)\b/;
const UNREAL = /\b(?:will|would|could|might|may|shall|should|must|going to|about to|if|unless|or else|threat\w*|plans?|planned|planning|intends?|intended|wants? to|wanted to|tries to|tried to|try to|attempt\w*|promis\w*|ready to|meant to|means to|expects?|expected)\b/;
const RECALLED = /\b(?:remember\w*|recall\w*|reminisc\w*|dream\w*|imagin\w*|thought|thinks?|thinking|wonder\w*|pictur\w*|memor\w*|years ago|long ago|used to)\b/;
const HEARSAY = /\b(?:heard|hears|rumou?rs?|rumou?red|news|letter|message|said that|says that|told him that|word was|mention\w*)\b/;

/** A visual descriptor is a label. For a long, lightly paraphrased descriptor,
 * the two unique quoted ends may identify one narrated sentence. Store only
 * words from the actual source. This never supplies the separate sighting proof. */
export function visualDetail(prose, descriptor) {
    if (typeof descriptor !== 'string') return null;
    if (narratedEvent(prose, descriptor, {minWords:2}).ok) return descriptor;
    const words = descriptor.match(/[\p{L}\p{N}]+/gu) || [];
    if (words.length < 9) return null;
    const first = findQuote(prose, words.slice(0,4).join(' '));
    const last = findQuote(prose, words.slice(-4).join(' '));
    if (first.state !== 'found' || last.state !== 'found' || last.start < first.end) return null;
    const source = prose.slice(first.start,last.end);
    if (source.length > 240 || /[.!?\n]/.test(source)) return null;
    const reported = words.map(word => word.toLowerCase());
    const actual = source.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
    let left = 0, right = 0;
    while (left < Math.min(actual.length, reported.length) && actual[left] === reported[left]) left++;
    while (right < Math.min(actual.length, reported.length)-left && actual.at(-1-right) === reported.at(-1-right)) right++;
    if (Math.max(actual.length,reported.length)-left-right > 2) return null;
    return narratedEvent(prose,source,{minWords:2}).ok ? source : null;
}

/**
 * Is `quote` a literal clause of the reply's narration that states an actual event?
 * @returns {{ok: true} | {ok: false, why: string}}
 */
export function narratedEvent(prose, quote, { minWords = 3 } = {}) {
    const q = tokens(quote).filter((t) => t !== ',');
    if (q.length < minWords) return { ok: false, why: 'no quoted clause of the reply' };
    if (!has(flat(prose), q.join(' '))) return { ok: false, why: 'its words are not in the reply' };
    let found = null;
    for (const sentence of narrationOnly(prose).split(/[.!?\u2026\n|]+/)) {
        const t = tokens(sentence);
        const at = locate(t, q);
        if (at) { found = { t, ...at }; break; }
    }
    if (!found) return { ok: false, why: 'it is spoken, not narrated' };
    // a negation or a plan belongs to its own clause ("Before he could react, two men seized him" stands); a memory or
    // hearsay frames the whole sentence before the quote (Build .108: "He remembered the night, when the guards …")
    const lead = found.t.slice(0, found.i);
    const clause = [...lead.slice(lead.lastIndexOf(',') + 1), ...q].join(' ');
    const sentence = [...lead, ...q].join(' ');
    if (NEGATED.test(clause)) return { ok: false, why: 'the reply negates it' };
    if (UNREAL.test(clause)) return { ok: false, why: 'it is planned, threatened or hypothetical, not happening' };
    if (RECALLED.test(sentence)) return { ok: false, why: 'it is remembered or imagined, not happening now' };
    if (HEARSAY.test(sentence)) return { ok: false, why: 'it is reported, not shown' };
    // the quote's own words, then the rest of its sentence (where the story tells what the event did)
    return { ok: true, quote: found.t.slice(found.i, found.end), rest: found.t.slice(found.end) };
}

/** Retain only the quoted speech the reply actually brings to the observer at this place.
 * Quotation alone also occurs in memories, conversations behind a barrier and imagined dialogue. */
export function overheardWords(prose, text, listener) {
    const reported = speechPassages(String(text || ''));
    if (reported.length !== 1) return null;
    const words = text.slice(reported[0].start, reported[0].end);
    const source = findQuote(prose, words);
    if (source.state !== 'found') return null;
    const speech = speechPassages(prose).find(p => p.start <= source.start && p.end >= source.end);
    if (!speech) return null;
    const frame = flat(speech.before.split(/[.!?;]/).at(-1));
    const self = flat(listener || '');
    const heard = self && ` ${frame} `.includes(` ${self} heard `);
    // For outward speech, the annotation must independently locate the same source. A voice
    // in another scene merely quoted by the reply supplies no words to this observer.
    const origin = flat(reported[0].before).split(' ').slice(0, 4);
    const carries = origin.length === 4 && origin[0] === 'from' && frame.startsWith(origin.join(' ') + ' ') && /\bvoice (?:carries|carried) out\b/.test(frame);
    if (!(heard || carries) || NEGATED.test(frame) || UNREAL.test(frame) || RECALLED.test(frame)
        || HEARSAY.test(heard ? frame.replace(`${flat(listener)} heard `, '') : frame)) return null;
    return prose.slice(source.start, source.end);
}

// Build .108: what moves someone by itself (carried, dragged, swept, fell, swallowed …), and what only seizes or sets
// something off (grabbed, arrested, a portal, the floor gives way): the latter moves him only with a direction told
const MOVES = /^(?:carr(?:y|ies|ied|ying)|drag\w*|haul\w*|shov\w*|threw|throw\w*|thrown|toss\w*|hurl\w*|fling\w*|flung|sweep\w*|swept|wash\w*|fall|falls|falling|fell|fallen|plung\w*|tumbl\w*|slid|slide\w*|swallow\w*|teleport\w*|whisk\w*|transport\w*|abduct\w*|kidnap\w*|march\w*|frogmarch\w*|escort\w*|bundl\w*|led|took|taken|brought|deliver\w*|blown|blew|suck\w*|tore|torn)$/;
const SETS_OFF = /^(?:grabb?\w*|seiz\w*|snatch\w*|arrest\w*|captur\w*|pull\w*|push\w*|yank\w*|lift\w*|drop\w*|slip\w*|collaps\w*|cave\w*|crumbl\w*|portal|current|flood\w*|blast\w*|gave|give|gives)$/;
const DIRECTION = /^(?:into|to|toward|towards|through|down|out|across|away|off|onto|over|under|along|up|downstream|overboard)$/;
const DESTINATION = /^(?:to|into|onto|toward|towards)$/;
const STOP = new Set([',', 'and', 'but', 'while', 'where', 'as', 'before', 'after', 'when', 'until', 'then', 'so', 'with']);
const FILLER = new Set(['the', 'and', 'his', 'her', 'its', 'their', 'this', 'that', 'from', 'with', 'some', 'one']);
const content = (words) => words.filter((w) => w.length > 2 && !FILLER.has(w)).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w));

/**
 * An involuntary relocation of Alaric the reply narrates (arrive.forced_by, Builds .107/.108): a narrated event whose
 * moving word binds Alaric as its object or an intransitive/passive subject, and whose destination, where
 * the sentence tells one ("… to the gap in the rocks"), is the arrival's place.
 * @param {{self?: string[], target?: string[], above?: string[]}} who self: Alaric's names; target: the arrival's own
 *   names; above: its enclosing places (a told destination may name only these)
 */
export function forcedRelocation(prose, quote, { self = ['alaric'], target = [], above = [] } = {}) {
    const ev = narratedEvent(prose, quote);
    if (!ev.ok) return ev;
    const w = [...ev.quote, ...ev.rest];
    const own = new Set(['him', 'he', 'himself', ...self.flatMap((x) => flat(x).split(' ')).filter((x) => x.length > 2)]);
    // An object immediately after the verb, or a subject joined only by
    // auxiliaries/adverbs. Mere proximity also matched spectators and helpers.
    const object = k => own.has(w[k + 1]) && w[k + 1] !== 'he';
    const subject = (k, passive) => {
        for (let j = Math.max(0,k-4); j < k; j++) {
            if (!own.has(w[j])) continue;
            const bridge = w.slice(j+1,k);
            if (!bridge.every(x => /^(?:was|were|is|are|be|been|being|had|has|have)$/.test(x) || /ly$/.test(x))) continue;
            if (!passive || bridge.some(x => /^(?:was|were|is|are|be|been|being)$/.test(x))) return true;
        }
        return false;
    };
    const falls = /^(?:fall|falls|falling|fell|fallen|plung\w*|tumbl\w*|slid|slide\w*|slip\w*)$/;
    const opens = (t, k) => SETS_OFF.test(t) && (!/^(?:gave|give|gives)$/.test(t) || w[k + 1] === 'way');
    if (!ev.quote.some((t, k) => MOVES.test(t) || opens(t, k))) return { ok: false, why: 'it names no relocation' };
    const moved = w.some((t, k) => (MOVES.test(t) && (object(k) || subject(k, true) || (falls.test(t) && subject(k, false)))))
        || w.some((t, k) => opens(t, k) && (object(k) || (falls.test(t) && subject(k, false))) && w.slice(k + 1).some((x) => DIRECTION.test(x)));
    if (!moved) return { ok: false, why: 'it does not move Alaric himself' };
    // where the sentence tells a destination, it is the arrival's place (or only a place around it)
    const told = [];
    for (let k = 0; k < w.length; k++) {
        if (!DESTINATION.test(w[k])) continue;
        const phrase = [];
        for (let j = k + 1; j < w.length && !STOP.has(w[j]); j++) phrase.push(w[j]);
        if (content(phrase).length) told.push(content(phrase));
    }
    const names = target.map(x => content(flat(x).split(' '))).filter(x => x.length);
    const enclosing = above.map(x => content(flat(x).split(' '))).filter(x => x.length);
    // Match the recorded name or an unqualified head (ditch for roadside ditch).
    // Extra distinguishing words must agree: south gate cannot match north gate.
    // An enclosing place is evidence only when it is the entire told destination.
    const matches = p => names.some(name => name.every(x => p.includes(x))
        || (p.includes(name.at(-1)) && p.every(x => name.includes(x))))
        || enclosing.some(name => name.every(x => p.includes(x)) && p.every(x => name.includes(x)));
    if (told.length && names.length && !told.every(matches))
        return { ok: false, why: 'the destination it tells is not the place of the arrival' };
    return { ok: true };
}

/**
 * A known person's own arrival or presence the reply narrates (enter, Build .107): the clause names them (a name or a
 * short role of theirs) and shows something besides the name. Speech at the place counts ("said the guard, leaning on
 * the rail"); a mere mention, a denial, a plan or hearsay does not.
 * @param {string[]} labels the person's names and short role words
 */
export function narratedPresence(prose, quote, labels) {
    const ev = narratedEvent(prose, quote);
    if (!ev.ok) return ev;
    // Build .110: the audible voice can identify its owner ("Osser's voice"), but an owned cart or portrait cannot.
    // Keep this local to person evidence; forced movement and literal quote validation retain their normalization.
    const q = flat(expand(quote).replace(/'s(?=\s+voice\b)/g, ''));
    const words = new Set(q.split(' '));
    const named = labels.map(flat).filter((l) => l && l.split(' ').length <= 3)
        .filter((l) => l.split(' ').filter((w) => w.length > 2 && !['the', 'and'].includes(w)).every((w) => words.has(w)) && l.split(' ').some((w) => w.length > 2));
    if (!named.length) return { ok: false, why: 'the quoted clause does not name them' };
    const own = new Set(named.flatMap((l) => l.split(' ')));
    const rest = [...words].filter((w) => w.length > 2 && !own.has(w) && !['the', 'and', 'from', 'with'].includes(w));
    return rest.length ? { ok: true } : { ok: false, why: 'only their name is mentioned' };
}

/**
 * K2: the short clauses of the reply's narration that begin where it names a person by one of their labels (a name, role
 * or look of up to three words): the label and the next words up to the end of its clause, at most `max` more. Judging
 * such a clause, not the whole sentence, keeps an aside before it ("as promised") or a subordinate clause after it
 * ("watched the count without pretense that she wasn't") out of the verdict on what the person does. A label right after
 * "no" names nobody present. Spoken words are not narration (narrationOnly).
 * @param {string[]} labels the person's names, role and short descriptors
 */
export function namingClauses(prose, labels, { max = 6 } = {}) {
    const names = labels.map((l) => flat(l).split(' ').filter(Boolean)).filter((l) => l.length && l.length <= 3);
    const out = new Set();
    for (const sentence of narrationOnly(prose).split(/[.!?…\n|]+/)) {
        const t = tokens(sentence);
        for (const name of names) for (let i = 0; i + name.length <= t.length; i++) {
            if (!name.every((w, k) => t[i + k] === w) || t[i - 1] === 'no') continue;
            const after = [];
            for (let j = i + name.length; j < t.length && t[j] !== ',' && after.length < max; j++) after.push(t[j]);
            for (let n = 1; n <= after.length; n++) out.add([...name, ...after.slice(0, n)].join(' '));
        }
    }
    return [...out];
}

/**
 * .269 (User19 T9): a standpoint the extractor joined from several narrated clauses ("…mud, and the track led …").
 * The whole quote counts as narrated only when it is one narrated clause, or when every part of it (split at ", and",
 * ", then", ";" or a full stop) is itself a narrated clause (narratedEvent: no negation, plan, memory or hearsay) and
 * the parts follow the reply's order in the same or directly following sentences. Nothing beyond what each part says
 * is confirmed: a part that is missing, out of order or far apart rejects the whole standpoint.
 * @returns {{ok: boolean, parts?: string[], why?: string}}
 */
export function narratedSummary(prose, quote) {
    const whole = narratedEvent(prose, quote);
    if (whole.ok) return { ok: true, parts: [String(quote)] };
    const parts = String(quote || '').split(/\s*(?:,\s*(?:and|then)\s+|;\s*|\.\s+)/i).map((x) => x.trim()).filter(Boolean);
    if (parts.length < 2) return whole;
    const sentences = narrationOnly(prose).split(/[.!?\u2026\n|]+/).map(tokens);
    let last = null;
    for (const part of parts) {
        const ev = narratedEvent(prose, part);
        if (!ev.ok) return { ok: false, why: `part "${part.slice(0, 60)}": ${ev.why}` };
        const q = tokens(part).filter((t) => t !== ',');
        const k = sentences.findIndex((t, i) => (last == null || i >= last) && locate(t, q));
        if (k < 0) return { ok: false, why: `part "${part.slice(0, 60)}" does not follow the previous part` };
        if (last != null && k - last > 1) return { ok: false, why: `part "${part.slice(0, 60)}" is not next to the previous part` };
        last = k;
    }
    return { ok: true, parts };
}

/** Only a retry trigger, never authority to book travel. */
export function movementEvidence(prose) {
    return narrationOnly(prose).split(/[.!?\n|]+/).some(sentence =>
        /\b(?:Alaric|he)\b/i.test(sentence) && /\b(?:walked|reached|entered|returned|stood|crossed|stepped|emerged)\b/i.test(sentence)
        && narratedEvent(prose, sentence.trim()).ok);
}
