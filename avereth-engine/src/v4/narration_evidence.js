// Arch-P4 (§13.7.3): the one narration check a P path still reads – is a quote of the extractor a literal clause of the
// reply's narration that states an event as happening (not dialogue, not negated, planned, remembered or hearsay)? Read by
// a party agreement and a paid treatment of a member (party.js, world.js recover), a surrender (surrender.js), a reading of
// his name (knowledge.js) and a plan's quote (threads.js). The checks of ordinary D/V/S lines (a sighting's view, a
// forced relocation, a presence, a summary, a movement) are gone with the lines they guarded.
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
