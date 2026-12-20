// Runtime V4: the agency guard between the command interpreter and the engine (docs/RUNTIME_V4_PLAN.md §4.6).
//
// The interpreter proposes commands; each one carries its evidence, the exact words of the player's message it rests
// on (`quote`). Before the engine resolves a command, this guard checks that evidence and the state. It only ever
// REMOVES a command: it never adds, completes or changes one. A command it removes is a probable misreading, not a
// failed attempt: nothing is booked and the narrator is not told about it (the removal goes to the audit trail).
//
// P0/S1 (docs/P0_BERICHT.md §5): the interpreter wrote 13 false commands on 256 messages, 11 of them commitments, and
// the rules against questions, memories, plans and other people's actions were already in its prompt. The guard is the
// deterministic second line, kept deliberately small:
//
//   evidence      a commitment whose quote is not in the message: word for word, or all its   no_evidence
//                 words in order within a few more of the message ("i say and push 2 silver"
//                 quoted as "i push 2 silver", live run 28.09.); every check below reads the
//                 message's own words
//   question      every sentence the quote touches is a question ("Could I take …?")     question
//   memory        a past-time anchor with a past verb ("I gave you the heads an hour ago") retrospective
//   plan          a future anchor with a future modal before the command's own verb        plan
//                 ("Tomorrow I'll take the fence job"; "Deal, I'll clear it tomorrow" stays: its verb is not "take")
//   purpose       a purpose frame ("I'm here to register", "so I can get my silver at the  purpose
//                 guild") for a Guild act that cannot happen where he is, with no go there before it in the message
//   negation      a negation right before the command's own verb ("I'm not paying")        negation
//   wish          a training or study he only wishes or asks for ("I'd like to learn …",   wish
//                 "teach me the ward"; Patch 9C-1)
//   other actor   the quote's subject is a person present, not Alaric ("the clerk takes …") npc_actor
//   other speech  the quote sits in someone else's quoted words ('"…," says the furrier')   npc_speech
//   state         drop/give/sell/use/equip of something he does not hold; a turn-in of a    not_held, same_message,
//                 contract taken in the same message; a registration already under way, or   redundant
//                 of a member ("*i sign the card*" after he paid)
//   referent      giving up a contract (it cannot be undone) whose words neither give it   unnamed
//                 up nor name it (the planner's own examples: abandon, give up, cancel, quit,
//                 drop; quest, contract, job, slip; or the contract's name): "Strike that one
//                 from my name", Mechanik-Naturtest M3-M-32045 #46, an answer about a told
//                 listing, gave up his only contract
//
// Only clear cases are removed. Everything else goes to the engine, whose guards refuse what cannot be done there.
import { normText } from '../util.js';
import { payArgument } from './finance_evidence.js';

// the words that name a thing ("boar meat" ~ "the meat"), as the world applier matches a want (src/v4/world.js sameWant)
const thingWords = (t) => normText(t).split(/[^a-z0-9]+/).map((w) => w.replace(/s$/, '')).filter((w) => w.length >= 3 && !['the', 'and', 'some', 'any', 'his', 'its', 'that', 'this'].includes(w));
const sameWant = (a, b) => { const k = thingWords(b); return thingWords(a).some((w) => k.includes(w)); };

/** Commands that commit Alaric to something (the dangerous kind of false agency; same list as the P0 scoring). */
export const COMMITMENTS = new Set(['secure', 'pay', 'trade', 'give', 'drop', 'use', 'offer.accept', 'offer.decline', 'passive.accept', 'passive.decline', 'development.accept', 'development.decline', 'quest.accept', 'quest.turn_in', 'quest.abandon', 'guild.register', 'guild.promote', 'journey.continue', 'field']);

/** The verbs that express a command's own act (for the negation and plan checks, not for recognising commands). */
export const LEMMAS = {
    secure:['secure','securing','pull','pulling','tighten','tightening','tug','tugging','tie','tying','fasten','lash','cinch','yank','sichere','sichern','ziehe','ziehen','spanne','spannen','binde','binden'],
    'journey.continue': ['ready', 'go', 'leave', 'depart', 'set off', 'continue'],
    go: ['approach', 'go', 'goes', 'going', 'went', 'head', 'heading', 'walk', 'walking', 'travel', 'travelling', 'traveling', 'ride', 'riding', 'return', 'returning', 'be at', 'set off', 'leave', 'leaving'],
    activity: ['sleep', 'sleeping', 'rest', 'resting', 'wait', 'waiting', 'work', 'working', 'train', 'training', 'gather', 'gathering', 'search', 'searching', 'study', 'studying', 'craft', 'crafting', 'learn', 'learning', 'practise', 'practising', 'practice', 'practicing', 'drill', 'drilling'],
    take: ['take', 'taking', 'pick up', 'picking up', 'grab', 'grabbing', 'pocket', 'collect', 'collecting'],
    drop: ['drop', 'dropping', 'put down', 'set down', 'leave', 'leaving'],
    give: ['give', 'giving', 'hand', 'handing'],
    use: ['use', 'using', 'drink', 'drinking', 'eat', 'eating', 'burn', 'burning'],
    pay: ['pay', 'paying', 'give', 'giving', 'hand over'],
    trade: ['buy', 'buying', 'purchase', 'take', 'get', 'order', 'sell', 'selling', 'accept', 'accepting', 'pay', 'paying'],
    'offer.accept': ['take', 'accept', 'accepting', 'pay', 'paying', 'buy', 'sell', 'selling'],
    'offer.decline': ['decline', 'refuse', 'pass'],
    // Patch 9C-2c: his answer to an offered development
    'passive.accept': ['accept', 'accepting', 'take', 'taking', 'embrace', 'embracing', 'let', 'welcome', 'yes'],
    'passive.decline': ['decline', 'declining', 'refuse', 'refusing', 'reject', 'rejecting', 'let', 'pass', 'no'],
    // 9C completion: the same for any offered development (a Passive or a Skill)
    'development.accept': ['accept', 'accepting', 'take', 'taking', 'embrace', 'embracing', 'let', 'welcome', 'yes', 'make', 'choose', 'choosing', 'select', 'selecting', 'pick', 'picking'],
    'development.decline': ['decline', 'declining', 'refuse', 'refusing', 'reject', 'rejecting', 'let', 'pass', 'no', 'keep'],
    'quest.accept': ['take', 'taking', 'accept', 'accepting', 'sign', 'signing', 'register', 'registering'],
    'quest.turn_in': ['turn', 'turning', 'hand', 'handing', 'deliver', 'delivering', 'report'],
    'quest.abandon': ['quit', 'quitting', 'abandon', 'give up', 'drop'],
    'guild.register': ['register', 'registering', 'join', 'joining', 'sign up'],
    'guild.promote': ['promote', 'promoted', 'promotion'],
    'board.read': ['read', 'reading', 'look', 'check'],
    equip: ['wear', 'put on', 'equip', 'switch'],
    unequip: ['take off', 'remove', 'stow', 'unequip'],
    // .300 AP-08: the field work of a Guild contract (planner field): take along, catch alive, drive off, clear, watch
    field: ['catch', 'catching', 'capture', 'capturing', 'grab', 'grabbing', 'rope', 'roping', 'lead', 'leading', 'guide', 'guiding', 'escort', 'escorting', 'bring', 'bringing',
        'drive', 'driving', 'chase', 'chasing', 'scare', 'scaring', 'clear', 'clearing', 'tear', 'tearing', 'pull down', 'break', 'breaking', 'disable', 'disabling', 'remove', 'removing',
        'keep watch', 'keeping watch', 'stand watch', 'standing watch', 'watch', 'watching', 'guard', 'guarding'],
};

/** The same acts in the past tense (the memory check: "I gave you the heads an hour ago", "I drank it yesterday"). */
export const PAST = {
    'journey.continue': ['left', 'departed', 'continued', 'set off'],
    go: ['went', 'walked', 'headed', 'travelled', 'traveled', 'rode', 'returned', 'came', 'left', 'gone'],
    activity: ['slept', 'rested', 'waited', 'worked', 'trained', 'gathered', 'searched', 'studied', 'crafted', 'learned', 'learnt', 'practised', 'practiced', 'drilled'],
    take: ['took', 'taken', 'picked up', 'grabbed', 'pocketed', 'collected'],
    drop: ['dropped', 'left', 'put down', 'set down'],
    give: ['gave', 'given', 'handed'],
    use: ['used', 'drank', 'drunk', 'ate', 'eaten', 'burned', 'burnt'],
    pay: ['paid', 'gave', 'given', 'handed over'],
    trade: ['bought', 'ordered', 'sold', 'took', 'taken', 'accepted', 'paid'],
    'offer.accept': ['took', 'taken', 'accepted', 'paid', 'bought', 'sold'],
    'offer.decline': ['declined', 'refused', 'passed'],
    'passive.accept': ['accepted', 'took', 'taken', 'embraced', 'welcomed'],
    'passive.decline': ['declined', 'refused', 'rejected', 'passed'],
    'development.accept': ['accepted', 'took', 'taken', 'embraced', 'welcomed', 'chose', 'chosen', 'selected', 'picked'],
    'development.decline': ['declined', 'refused', 'rejected', 'passed'],
    'quest.accept': ['took', 'taken', 'accepted', 'signed', 'registered'],
    'quest.turn_in': ['turned in', 'handed in', 'turned', 'handed', 'delivered', 'reported'],
    'quest.abandon': ['quit', 'abandoned', 'gave up', 'dropped'],
    'guild.register': ['registered', 'joined', 'signed up'],
    'guild.promote': ['promoted'],
    'board.read': ['read', 'looked', 'checked'],
    equip: ['wore', 'worn', 'put on', 'equipped'],
    unequip: ['took off', 'removed', 'stowed'],
    field: ['caught', 'captured', 'grabbed', 'roped', 'led', 'guided', 'escorted', 'brought', 'drove', 'driven', 'chased', 'scared', 'cleared', 'tore', 'torn', 'pulled down', 'broke', 'broken', 'disabled', 'removed', 'kept watch', 'stood watch', 'watched', 'guarded'],
};

// Guild acts need a Guild hall (plan §4.1): where he is, or reached by a go earlier in the same message.
const GUILD_ACTS = new Set(['guild.register', 'guild.promote', 'quest.turn_in', 'board.read']);
const HELD_ACTS = new Set(['drop', 'give', 'use', 'equip', 'unequip']);
const MONEY = /\b(?:silver|copper|gold|coins?|crowns?|pennies|penny|money)\b/i;

const RETRO_ANCHOR = /\b(?:ago|yesterday|earlier|already|previously|used to|the other day|before now|last (?:night|evening|week|month|year|time))\b/;
const CAME_FROM = /\b(?:came|come) (?:here |over |in |down |up )?from\b/;
const FUTURE_ANCHOR = /\b(?:tomorrow|later|next (?:morning|day|week|month|time)|some other time|another time|some ?day|in a few days|the day after)\b/;
const FUTURE_MODAL = "(?:will|'ll|ll|ill|shall|going to|gonna|plan to|intend to|want to)";
// .185: a deed only weighed ("whether I should", "I might", "thinking about") – a question joined to it by "and" keeps it one
const HEDGE = /\b(?:if|whether|might|maybe|perhaps|consider\w*|thinking|wonder\w*|should i|not sure|unsure)\b/;
const PURPOSE = /\b(?:so (?:that )?(?:i|we) (?:can|could|may|might)|in order to|to be able to|(?:i'm|im|i am) here to)\b/;
// Nutzertest N5 DESK-03 (N4-R-42008 #26 "*i walk up to the counter* morning. im here to register as an adventurer — and ive a
// wolf kill to turn in for that sheep contract", in the town itself with its Guild clerk: both desk steps dropped as the
// purpose of a later visit, NOTHING TO BOOK, while the story paid him out): "here" is where he is; where the desk way
// (commands.js deskWay) reaches the town's hall from here, "I'm here to …" is the desk step now. "so I can …", "in order
// to …" stay a purpose
const HERE_TO = /\b(?:i'm|im|i am) here to\b/;
const DESK_TYPES = new Set(['guild.register', 'quest.turn_in', 'guild.promote', 'board.read']);
// an inverted auxiliary opens a question ("Could I take …", "did the clerk already log …"), a wh-word with an auxiliary too
const QUESTION_START = /^(?:(?:could|can|may|might|should|shall|would|will|do|does|did|is|are|am|was|were|have|has)\s+(?:i|we|you|he|she|they|it|the|my|your|his|her|their|this|that)\b|(?:what|where|which|who|why)\s+(?:is|are|was|were|do|does|did|can|could|would|should|will)\b|how (?:much|many|long|far|do|does|can|could|would|should|is|are)\b)/;
// Patch 9C-1: a wish or a request to be taught is no lesson now ("I'd like to learn a fire spell", "teach me the ward")
const WISH = /\b(?:(?:i'd|id|i would|we'd|we would) (?:really )?(?:like|love|want) to|(?:i|we) (?:really )?(?:want|wish|hope|wanna) to|i wish i could|if only i could|wanna|(?:please )?teach me|show me how)\s+(?:[a-z']+\s+){0,3}?(?:learn|learning|train|training|study|studying|practi[sc]e|practi[sc]ing|be taught|master|how|the|a|an|your|that|this)\b|\b(?:please )?teach me\b/;
const LEARNING_KINDS = new Set(['train', 'study']);
const NEGATOR = "(?:not|never|n't|won't|wont|don't|dont|didn't|didnt|cannot|can't|cant|no longer|refuse to|refuses to|decline to)";
// .286 (OPT, C2-s286 T154: "Let's …" dropped as an NPC's deed): "let's" is his own first person too
const FIRST_PERSON = new Set(['i', "i'm", 'im', "i'll", 'ill', "i've", 'ive', "i'd", 'we', "we're", "we'll", "let's"]);
const SPEECH_VERB = /\b(?:says|said|asks|asked|replies|replied|shouts|calls|calls out|whispers|adds|mutters|offers|tells|answers|insists|demands|suggests|orders|snaps|grunts|yells|murmurs|explains|repeats|continues|warns|promises|sighs|laughs|growls|barks)\b/;
const DETERMINERS = new Set(['the', 'a', 'an', 'his', 'her', 'their', 'that', 'this']);
const PRONOUNS = new Set(['he', 'she', 'they']);
// words of a person's label that name no one ("Guild clerk": the clerk; "the guild" is no person)
const STOP = new Set(['the', 'a', 'an', 'of', 'at', 'in', 'on', 'and', 'guild', "guild's", "adventurers'", 'adventurers', 'hall']);

// QAB-01: what the planner prompt teaches as giving a contract up (planner.js CONTRACT_RULES: "I abandon the quest", "I give
// up this contract", "I cancel this job", handing its slip back; LEMMAS: quit, drop): its verbs, its nouns for a contract,
// or the contract's own name
const GIVE_UP = /\b(?:abandon(?:s|ed|ing)?|quit(?:s|ting)?|drop(?:s|ped|ping)?|cancel(?:s|led|ling|ed|ing)?|giv(?:e|es|ing)\s+(?:(?:it|this|that|them|the\s+\w+|my\s+\w+)\s+)?up)\b/;
const CONTRACT_NOUN = /\b(?:quests?|contracts?|jobs?|slips?)\b/;
const namesContract = (text, title) => CONTRACT_NOUN.test(text) || thingWords(title).filter((w) => w !== 'guild').some((w) => thingWords(text).includes(w));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const lemmaRe = (type) => (LEMMAS[type] || []).map(esc).join('|');
const pastRe = (type) => (PAST[type] || []).map(esc).join('|');

/** Lower case, straight quotes, no asterisks, single spaces; the same normalisation for message and quote. */
function flat(text) {
    return normText(String(text ?? '').replace(/\*/g, ' ')).replace(/\s+/g, ' ').trim();
}

/**
 * The sentences of a message with their spans in the flattened text. Sentence ends: . ! ? a line break, an asterisk
 * (the switch between narration and speech) and quotation marks.
 */
function sentences(message) {
    const src = normText(String(message ?? '')).replace(/\s+/g, ' ');
    const out = [];
    let start = 0;
    for (let i = 0; i <= src.length; i++) {
        const ch = src[i];
        // A question after a dash does not turn an independent preceding deed into a question.
        // .185 (natural batch 13.11.2026, Mage T22: "I'd like to accept the Mossback Warrens Level 1 contract — and what
        // can you tell me about the mossbacks …?" dropped the acceptance as a question): nor does one the dash joins
        // with "and", "but", "also" or "so", when the deed before it is no weighing ("I wonder whether I should accept
        // it — and what does it pay?" stays one question)
        const after = () => {
            const rest = flat(src.slice(i + 1));
            const bare = rest.replace(/^(?:and also|and|but|also|so),?\s+/, '');
            return bare === rest || !HEDGE.test(flat(src.slice(start, i))) ? bare : rest;
        };
        const end = i === src.length || '.!?*"\n'.includes(ch)
            || (ch === '-' && /^(?:i|we)\b/.test(flat(src.slice(start, i)))
                && (QUESTION_START.test(after()) || /^(?:what|where|who|how)'s\b/.test(after())));
        if (!end) continue;
        const raw = src.slice(start, ch === '?' || ch === '!' || ch === '.' ? i + 1 : i);
        const text = flat(raw);
        if (text) out.push({ text, question: /\?\s*$/.test(raw.trim()) });
        start = i + 1;
    }
    return out;
}

/** Words for anchoring a quote: edge punctuation off, apostrophes dropped ("I'm" = "Im"). */
const tokens = (t) => flat(t).split(' ').map((w) => w.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '').replace(/'/g, '')).filter(Boolean);

/**
 * Where a quote the message does not carry word for word stands in it: all of the quote's words, in their order, within
 * a window at most a few words longer than the quote. The interpreter may leave words out ("My name is Alaric Red *i say
 * and push 2 silver over the counter as i pay the fee*" quoted as "i push 2 silver over the counter as i pay the fee",
 * live run 28.09.2026); a word the message does not have, or words scattered over it, anchor nothing. Returns the
 * message's own words of that window (the evidence every check reads), or null.
 */
export function anchorQuote(message, quote) {
    const q = tokens(quote);
    if (!q.length) return null;
    const m = tokens(message);
    const slack = Math.max(2, Math.ceil(q.length / 4));
    let best = null;
    for (let start = 0; start < m.length; start++) {
        if (m[start] !== q[0]) continue;
        let end = start;
        for (let k = 1; k < q.length && end >= 0; k++) end = m.indexOf(q[k], end + 1);
        if (end < 0 || end - start + 1 > q.length + slack) continue;
        if (!best || end - start < best.end - best.start) best = { start, end };
    }
    return best ? m.slice(best.start, best.end + 1).join(' ') : null;
}

/** The sentences a quote touches (by its words), or null when the quote is not in the message. */
function touched(message, quote) {
    let q = flat(quote).replace(/[.!?,;:"]+$/g, '').trim();
    if (!q) return null;
    const m = flat(message);
    if (!m.includes(q)) {
        q = anchorQuote(message, quote);
        if (!q) return null;
    }
    const parts = sentences(message);
    const words = q.split(' ').filter((w) => w.length > 2 || /^(?:i|go|do|ok)$/.test(w));
    const hit = parts.filter((p) => words.some((w) => p.text.includes(w)) && (q.includes(p.text.replace(/[.!?]+$/, '')) || p.text.includes(q) || overlap(p.text, q)));
    return { parts: hit.length ? hit : parts.filter((p) => p.text.includes(q.split(' ')[0])), evidence: q };
}

function overlap(a, b) {
    const wa = new Set(a.replace(/[.!?,;:]/g, '').split(' '));
    const wb = b.replace(/[.!?,;:]/g, '').split(' ');
    return wb.filter((w) => wa.has(w)).length >= Math.min(3, wb.length);
}

const isQuestion = (s) => s.question || QUESTION_START.test(s.text);
// .286 (OPT Q1; CM-s285 T98, T152): the question mark of a sentence belongs to its last clause. Where a clause break (";", ":",
// a spaced dash) follows the quoted deed before the question, the question asks something beside the deed ("… back to town
// tonight; shall I fetch you at dawn?", "I walk toward their fire, calling: have you seen Dunny?"); the deed stands unless its
// own clause opens as a question or carries the question mark itself
// (a deed whose own clause sets a condition – "if the rain stops I'll go …" – or weighs it – "I wonder whether I should …" – is
// no deed now either way). Only for his ways (go): the natural cases were all ways; an acceptance, a payment or a handover
// with a question beside it keeps the protection of the whole sentence (.185 T22)
const CLAUSE_SEP = /;|:|\s-+\s|\s-+$/;
const CONDITIONAL = /^(?:if|when|whenever|once|unless|in case|as soon as|should)\b/;
const WEIGHING = /\b(?:whether|wonder(?:ing)?|might|maybe|perhaps|consider(?:ing)?|thinking about)\b/;
function questionBeside(text, q) {
    const at = q ? text.indexOf(q) : -1;
    if (at < 0) return false;
    const before = text.slice(0, at).split(CLAUSE_SEP).pop().trim();
    const after = text.slice(at + q.length);
    const own = `${before} ${q}`.trim();
    // the question beside it must ask something else: one that weighs the deed itself – an alternative ("; or should I stay?"),
    // or about it ("is that wise?", "would it be better …") – keeps the whole sentence a question (review K4, finding 5)
    const asked = after.split(CLAUSE_SEP).filter((x) => x.trim()).join(' ').trim().toLowerCase();
    return CLAUSE_SEP.test(after) && !QUESTION_START.test(own) && !CONDITIONAL.test(own) && !WEIGHING.test(own) && !/\?/.test(after.split(CLAUSE_SEP)[0])
        && !/^(?:or|is (?:that|it)|would (?:that|it)|should i|do you think)\b/.test(asked);
}

/** Heads of the labels and names of the people present ("Guild clerk" → clerk; "Reeve Aldous" → reeve, aldous). */
// where a label's name part ends: "Steward of the Eelmongers' Walk", "woman with a bait barrel" (live 30.09.2026 14:56:
// the "Walk" of Oss's label made "walk back to the city" the steward's deed)
const RELATION = new Set(['of', 'at', 'in', 'on', 'with', 'by', 'from', 'near', 'behind', 'beside', 'to', 'for', 'who', 'that']);
function actorWords(context) {
    const words = new Set();
    for (const p of context.present || []) {
        for (const n of p.names || []) {
            // each part of a label ("Oss, Steward of the Walk, broad man in an apron") names the person up to its first
            // relation word; what follows describes where they belong or what they carry
            for (const part of flat(n).replace(/[.;:()]/g, ' ').split(',')) {
                const t = part.trim().split(' ').filter(Boolean);
                const end = t.findIndex((w) => RELATION.has(w));
                for (const w of end < 0 ? t : t.slice(0, end)) if (w.length > 1 && !STOP.has(w) && !w.endsWith('ing')) words.add(w);
            }
        }
    }
    return words;
}

/** The quote's subject is someone present, not Alaric: "the clerk takes the basket from me …". */
function otherActor(quote, context) {
    const t = flat(quote).replace(/[.!?,;:"]/g, '').split(' ').filter(Boolean);
    if (!t.length || t.some((w) => FIRST_PERSON.has(w))) return false;
    if (PRONOUNS.has(t[0])) return true;
    const who = actorWords(context);
    if (who.has(t[0])) return true;
    return DETERMINERS.has(t[0]) && t.slice(1, 4).some((w) => who.has(w));
}

/** The quote is inside quoted words that the message gives to someone else ('"…," says the furrier'). */
function otherSpeech(message, quote, context) {
    const src = normText(String(message ?? ''));
    const q = tokens(quote).join(' ');
    const who = actorWords(context);
    const speaker = (clause) => {
        const w = flat(clause).replace(/[,.;:!?"]/g, ' ').split(' ').filter(Boolean);
        if (w.some((x) => FIRST_PERSON.has(x))) return false;
        return SPEECH_VERB.test(clause) || w.slice(0, 5).some((x) => PRONOUNS.has(x) || who.has(x));
    };
    const re = /"([^"]+)"/g;
    let m;
    while ((m = re.exec(src))) {
        if (!q || !tokens(m[1]).join(' ').includes(q)) continue;
        const after = src.slice(m.index + m[0].length, m.index + m[0].length + 60).split(/[.!?"]/)[0];
        const before = src.slice(Math.max(0, m.index - 40), m.index).split(/[.!?"]/).pop();
        if ((flat(after) && speaker(after)) || (flat(before) && speaker(before))) return true;
    }
    return false;
}

const REPORTED_TRADE = new Set(['trade', 'pay']);
/** HAN-05: a commitment told in the past tense ("i hired", "i paid", "i took") with none of the act's own present verbs. */
function reported(type, evidence) {
    const e = flat(evidence);
    return new RegExp(`\\bi (?:have |had |'ve )?(?:${pastRe(type) || '$^'}|\\w+[^e\\W]ed)\\b`).test(e) && !new RegExp(`\\b(?:${lemmaRe(type) || '$^'})\\b`).test(e);
}

/** HAN-05: the quote lies in quoted words of the message (his own: someone else's are otherSpeech, checked apart). */
function ownSpeech(message, quote) {
    const src = normText(String(message ?? ''));
    const q = tokens(quote).join(' ');
    const re = /"([^"]+)"/g;
    let m;
    while ((m = re.exec(src))) if (q && tokens(m[1]).join(' ').includes(q)) return true;
    return false;
}

function negated(text, type) {
    const lemmas = lemmaRe(type);
    if (!lemmas) return false;
    return new RegExp(`\\b${NEGATOR}\\s+(?:(?:going|about) to\\s+|gonna\\s+|be\\s+|really\\s+|even\\s+)?(?:${lemmas})\\b`).test(text);
}

// a clause ends at punctuation inside a sentence or at a conjunction; a clause whose first words carry a subject starts
// a new action, one without continues the action before it ("I'll walk to Ashbridge and then go to the market")
const CLAUSE_BREAK = /\s*(?:[,;:]|\b(?:and then|and|then|but|so|while|before|after|because)\b)\s*/;
const SUBJECTS = new Set([...FIRST_PERSON, 'he', 'she', 'they', 'you', 'it', 'lets', "let's"]);

/**
 * The actions of the evidence: per sentence, its clauses grouped by subject. Subjectless clauses before the first
 * subject ("Tomorrow, I'll …", "next time I …") belong to the action they open; later ones to the action before them.
 */
function actionSpans(parts) {
    const spans = [];
    for (const p of parts) {
        let lead = '';
        let cur = null;
        for (const clause of p.text.split(CLAUSE_BREAK).filter(Boolean)) {
            const subject = clause.split(' ').slice(0, 3).some((w) => SUBJECTS.has(w));
            if (subject) { cur = { text: lead ? `${lead} ${clause}` : clause }; lead = ''; spans.push(cur); }
            else if (cur) cur.text += ` ${clause}`;
            else lead = lead ? `${lead} ${clause}` : clause;
        }
        if (lead) spans.push({ text: lead });
    }
    return spans;
}

/**
 * The command is planned for later only when EVERY action of the evidence that names it is: its own clause span has
 * a future anchor and a future modal governing the verb.
 * 4.3.0-c.6.6: c.6.3 bound the modal to the LAST verb of the whole evidence. That kept "Tomorrow I'll walk to
 * Ashbridge and then go to the market" (the last verb has no modal of its own) and dropped "I travel back to Ashwater
 * now, and next time I will return with friends" (the last verb is the later one). The decision belongs to the clause
 * span of each act, not to a verb's position in the quote.
 */
function planned(parts, type) {
    const lemmas = lemmaRe(type);
    if (!lemmas) return false;
    const act = new RegExp(`\\b(?:${lemmas})\\b`);
    const future = new RegExp(`\\b${FUTURE_MODAL}\\s+(?:[a-z']+\\s+){0,2}?(?:${lemmas})\\b`);
    const acts = actionSpans(parts).filter((s) => act.test(s.text));
    return acts.length > 0 && acts.every((s) => FUTURE_ANCHOR.test(s.text) && future.test(s.text));
}

// A typed HUD selection/preview has no planner quote. Unbound planner
// commitments always pass the anchored-quote check in guardCommands first.
// At a handover, look for a separate, present decision in the player's own
// sentences. A planner may omit give, or quote the gift twice even when the
// player explicitly requests payment in a second sentence.
export function settlementRequested({text,commands},step,quest) {
    if (step.quote == null) return true;
    const transfer = commands.some(c=>c.type==='give') || /(?:^|\s)(?:hand|handing|give|giving|deliver|delivering|übergebe|überreiche)\b/u.test(flat(text));
    // Keep ordinary reports and partial claims on their existing agency path.
    if (!transfer && !quest?.fieldJob) return true;
    const words = value => flat(value).normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    // A regenerated board can retain the original slug under a new title.
    const titles = [quest?.title,quest?.id?.replace(/^quest\./,'')].map(words).filter(Boolean);
    return sentences(text).some(part=>{
        if (isQuestion(part) || FUTURE_ANCHOR.test(part.text) || HEDGE.test(part.text) ||
            /\b(?:will|shall|going to|plan to|intend to|morgen|später|werde)\b|'ll\b/u.test(part.text)) return false;
        const action=titles.reduce((s,t)=>(' '+s+' ').replaceAll(' '+t+' ',' contract ').trim(),words(part.text));
        if (/\b(?:no|not|never|don t|won t|without|nicht|kein\w*|ohne)\b/u.test(action)) return false;
        return expressesSettlement(action);
    });
}

function expressesSettlement(action) {
    return /\b(?:turn in|hand in|submit|settle|claim|close|complete|finish|cash in) (?:the |my |this )?(?:quest|contract|job|slip|assignment|hunt)\b/u.test(action)
        || /\b(?:contract|quest|job|assignment) and (?:then )?turn it in\b/u.test(action)
        || /\bturn (?:the |my |this )?(?:quest|contract|job|slip|assignment|hunt) in\b/u.test(action)
        || /\b(?:claim|collect|request|take|ask for|receive|get|give me) (?:the |my |our )?(?:(?:quest|contract) )?(?:reward|pay|payment|payout|bounty|gold)\b|\bpay me\b/u.test(action)
        || /\b(?:auftrag|quest|vertrag|contract) (?:jetzt |auch )?(?:ab|ein|abgeben|abschließen|abrechnen)\b/u.test(action)
        || /\b(?:belohnung|lohn|auszahlung) (?:ab|aus|ein|holen|abholen|auszahlen)\b|\b(?:verlange|fordere|beanspruche) (?:die |meine )?(?:belohnung|auszahlung)\b/u.test(action);
}

const idOf = (ref) => (typeof ref === 'string' ? ref : null);

/**
 * Check the interpreter's commands against their evidence and the state.
 * @param {string} message the player's message
 * @param {object[]} commands the interpreter's commands ({seq, type, …args, quote})
 * @param {object} context what the engine knows now:
 *   inGuildHall: boolean · guildHalls: Set<placeId> (places that are or lie in a Guild hall) ·
 *   present: [{id, names: string[]}] · objects: Map<id, {held: boolean, name?: string}> · useInPlace (N6 A) ·
 *   registrationPending: boolean · registrationOffer: string|null (offer id of the open registration) ·
 *   member: boolean (Alaric is a Guild member already)
 * @returns {{kept: object[], dropped: {command: object, rule: string, why: string}[]}}
 */
export function guardCommands(message, commands, context = {}, { language = true, state = true } = {}) {
    const kept = [];
    const dropped = [];
    const list = [...(Array.isArray(commands) ? commands : [])].filter((c) => c && typeof c === 'object').sort((a, b) => (a.seq ?? 0) - (b.seq ?? 0));
    const drop = (command, rule, why) => dropped.push({ command, rule, why });
    const objects = context.objects instanceof Map ? context.objects : new Map(Object.entries(context.objects || {}));
    const halls = context.guildHalls instanceof Set ? context.guildHalls : new Set(context.guildHalls || []);
    for (const c of list) {
        const type = String(c.type || '');
        const commit = COMMITMENTS.has(type);
        const found = touched(message, c.quote);
        if (!found) {
            if (commit) { drop(c, 'no_evidence', `the quote "${String(c.quote ?? '').slice(0, 60)}" is not in the message`); continue; }
            kept.push(c);
            continue;
        }
        const { parts, evidence } = found;
        const text = parts.map((p) => p.text).join(' ');
        if (!language) { if (!stateCheck(c)) kept.push(c); continue; }
        // a request to buy may be phrased as a question ("Can I get a room?"); it books nothing without a price. A polite
        // imperative with a question mark is a request too ("Register me, please?")
        // … and so is asking the listener to do it for him ("Can you register me?", "could you sign me up for the dog?")
        const request = (p) => new RegExp(`^(?:(?:can|could|would|will) you (?:please )?)?(?:${lemmaRe(type) || '$^'})\\b.*(?:\\bme\\b|\\bplease\\b)`).test(p.text);
        // Nutzertest D1 (ENT-428): a question about registering at the Guild ("how do I register?") is his asking for it:
        // guild.register only names the fee and books nothing without his payment (commands.js), so it is kept
        // Handel Stufe 3: a trade asked as a question is kept; consentOf (consent.js Z4) gives it the price tag, never a booking
        const asked = type !== 'trade' && type !== 'guild.register' && parts.every((p) => isQuestion(p) && !request(p) && !(type === 'go' && questionBeside(p.text, evidence)));
        if (asked) { drop(c, 'question', 'the evidence is a question'); continue; }
        // "I walk back the way I came from" is a current GO; only drop an actual
        // retrospective travel claim, not a subordinate route description.
        if (type === 'go' && CAME_FROM.test(evidence) && !/\b(?:walk|walking|head|heading|go|going|travel|travelling|traveling|return|returning|leave|leaving|ride|riding|set off)\b/.test(evidence.replace(/\bcame (?:here |over |in |down |up )?from\b/g, ''))) {
            drop(c, 'retrospective', 'the evidence only says where he came from'); continue;
        }
        if (RETRO_ANCHOR.test(text) && pastRe(type) && new RegExp(`\\b(?:${pastRe(type)})\\b`).test(text)) { drop(c, 'retrospective', 'the evidence recalls an earlier deed'); continue; }
        // Mechanik-Naturtest HAN-05 (M3-M-32051 #78: '"I came to study that light, not make it. I hired Dowe to pole me out to
        // it …"', his answer to the crofter, accepted Dowe's open study trip for twelve gold once the false clarification of
        // the selection was gone): in his own quoted words, a trade or payment told in the past tense ("I hired", "I paid"),
        // with none of the act's own present verbs, reports one that is done; his coin moves only for one he makes now. A
        // deed he narrates in the past tense outside his speech still counts (the planner's rule); a turn-in is his report
        // of the deed by its nature ("I killed six gnolls at the cut", b17-mage#209) and is not read here
        if (REPORTED_TRADE.has(type) && reported(type, evidence) && ownSpeech(message, evidence)) { drop(c, 'retrospective', 'his own quoted words report a trade that is done'); continue; }
        if (planned(parts, type)) { drop(c, 'plan', 'the evidence plans it for later'); continue; }
        if (negated(text, type)) { drop(c, 'negation', 'the evidence negates it'); continue; }
        if (type==='secure') {
            // A real verb and its object must share the player's evidence. A
            // command to a companion cannot spend Alaric's main action.
            const rope=/\b(?:rope|cord|line|tarp|(?:wagen|sicherungs)?seil|plane)\b/;
            const deed=new RegExp('\\b(?:'+lemmaRe(type)+')\\b');
            const holdsBack=/\b(?:nicht|nie|niemals|vielleicht|wenn|später|bitte|überlege|consider|imagine|might|maybe|wonder|if|ask|tell|order|please|could you|can you|would you)\b/;
            if (!rope.test(evidence) || !deed.test(evidence) || holdsBack.test(text) ||
                ownSpeech(message.replace(/[„«»]/g,'"'),evidence)) {
                drop(c,'no_evidence','no direct act on the wagon rope'); continue;
            }
        }
        if (type === 'development.accept' && parts.every((p) => /\b(?:i'd|i would|i want|i wish|i hope)\s+(?:really\s+)?(?:(?:like|love)\s+)?to\s+(?:choose|select|pick|accept|take|embrace)\b/.test(p.text))) { drop(c, 'wish', 'the evidence only wishes to choose a development'); continue; }
        if (type === 'activity' && LEARNING_KINDS.has(c.kind) && WISH.test(evidence)) { drop(c, 'wish', 'the evidence wishes or asks to learn; no lesson happens now'); continue; }
        // Patch 9C-2b: wanting to use a Skill Stone is no activation
        if (type === 'use' && objects.get(idOf(c.object))?.source === 'stone' && WISH.test(evidence)) { drop(c, 'wish', 'the evidence wishes to use the Skill Stone; it is not activated now'); continue; }
        // Naturtest KR2-11 (P1-E-31008 #16 "I sheathe my sword": unequip, the weapon slot emptied before the next fight): the
        // command's own definition – sheathing or slinging the weapon he keeps is no unequip; taking it off or stowing it in
        // the same words still is
        if (type === 'unequip' && /\b(?:sheath(?:e|es|ed|ing)?|sling|slings|slinging|slung|holster(?:s|ed|ing)?)\b/i.test(evidence)
            && !new RegExp(`\\b(?:${lemmaRe(type)})\\b`, 'i').test(evidence)) { drop(c, 'keeps_weapon', 'sheathing or slinging a weapon he keeps is no unequip'); continue; }
        if (otherSpeech(message, evidence, context)) { drop(c, 'npc_speech', "the evidence is someone else's quoted words"); continue; }
        // In a tactical request “Name, guard me”, the vocative identifies the addressee.
        // The party handler validates the addressee and action; attributed NPC dialogue was excluded above.
        const vocative = (type === 'party' || type==='go') && /^([^,!?".]{1,50}),/.exec(c.quote || '');
        const namedPartner = vocative && context.present?.find(person => (type==='go' || person.id === c.who) &&
            person.names.some(name => normText(name) === normText(vocative[1].trim())));
        const address = vocative && (c.act === 'coordinate' || (namedPartner && (['leave','wait','follow','invite'].includes(c.act) || type==='go' && /,\s*(?:let['’]s|let us|we)\b/i.test(c.quote))));
        // Nutzertest N5 ADDR-01 (N4-R-42008 #30 "garvin. the seal for my forty whenever youve a moment": his turn-in at the
        // clerk's counter dropped as the clerk's own act): a present person's name opening the quote as an address ("Garvin,
        // …", "Garvin. …", "Garvin! …") is whom he speaks to, not who acts; the rest of the quote decides
        const called = /^([^,!?".]{1,50})[,.!]\s+(\S.*)$/.exec(evidence);
        const addressed = !!called && !!context.present?.some((p) => p.names.some((n) => normText(n) === normText(called[1].trim())));
        if (otherActor(addressed ? called[2] : evidence, context) && !address) { drop(c, 'npc_actor', 'the evidence is what someone else does'); continue; }
        // Build .138 (batch 20 T50: "I'll take that fifty copper now" became pay 50 cp to Tam, booked with enough coin):
        // a payment moves his own coin out, so its evidence must show his will to pay it (pay, give, hand, put, tip,
        // "here are", "take these coins"). Asking for, collecting or taking money owed to him pays nobody.
        // Build .142 (finance consolidation §5): the guard only removes a clear misreading – the act asks for Alaric's own
        // money ("I'll take that fifty copper now"). Whether a pay is a proven outgoing payment, a known obligation or
        // needs a concrete clarification is the pay handler's (commands.pay with finance_evidence.payArgument); no
        // payment is made or invented here.
        if (type === 'pay' && payArgument(message, c, { present: context.present || [] }).act === 'claim') { drop(c, 'not_paying', 'the evidence asks for money owed to him; asking for or taking his own money pays nobody'); continue; }
        const goesToHall = kept.some((k) => k.type === 'go' && (halls.has(idOf(k.to)) || /guild/i.test(String(k.to?.new ?? '')) || context.guildJourney?.(k)));
        const hereNow = DESK_TYPES.has(type) && !!context.deskHall && HERE_TO.test(text) && !PURPOSE.test(text.replace(HERE_TO, ' '));
        if (GUILD_ACTS.has(type) && PURPOSE.test(text) && !hereNow && !context.inGuildHall && !goesToHall) { drop(c, 'purpose', 'the evidence names the purpose of a later visit to a Guild hall, not an act here'); continue; }
        // QAB-01 (M3-M-32045 #46): his only active contract given up for "Strike that one from my name …", his answer to the
        // clerk's question about a listing the narrator had told; the slip was taken back, no way to undo it
        // (read in the sentences that carry the quote itself: the sentences it merely shares a few words with, here "… his word on
        // the chisel.", name nothing it gives up)
        const contract = type === 'quest.abandon' ? context.quests?.get?.(idOf(c.quest)) : null;
        const own = contract && (parts.filter((p) => p.text.includes(evidence) || evidence.includes(p.text.replace(/[.!?]+$/, ''))).map((p) => p.text).join(' ') || evidence);
        if (contract && !GIVE_UP.test(own) && !namesContract(own, contract.title || '')) { drop(c, 'unnamed', 'the evidence neither gives the contract up nor names it or its slip'); continue; }
        if (stateCheck(c, text)) continue;
        kept.push(c);
    }
    return { kept, dropped };

    /** The state checks; true when the command was dropped. */
    function stateCheck(c, evidence = c.quote || '') {
        if (!state) return false;
        const type = String(c.type || '');
        if (HELD_ACTS.has(type)) {
            const id = idOf(c.object);
            const name = id ? objects.get(id)?.name : c.object?.new;
            // taken earlier in the same message ("i get the corpse … then leave it with him"): his by then
            const takenNow = (id && kept.some((k) => k.type === 'take' && idOf(k.object) === id))
                // Patch 3: a thing he takes in this very message under new words ("cut some meat out ... and eat it")
                || (!id && typeof c.object?.new === 'string' && kept.some((k) => k.type === 'take' && typeof k.object?.new === 'string' && sameWant(c.object.new, k.object.new)));
            // The consumer checks the actual bought objects after the preceding purchase resolves.
            const purchaseFirst = type === 'use' && !id && !WISH.test(evidence)
                && kept.some(k => k.type === 'trade' && k.side === 'buy');
            if (!MONEY.test(String(name ?? '')) && !MONEY.test(String(c.quote ?? '')) && !takenNow && !purchaseFirst) {
                // N6 A (Mechanikrunde, ENT-422): a use of a thing shown here is his use of it where it is
                // (commands.js useInPlace)
                if (id && objects.has(id) && !objects.get(id).held && !(type === 'use' && context.useInPlace)) { drop(c, 'not_held', `Alaric does not hold ${objects.get(id).name || id}`); return true; }
                if (!id && c.object && typeof c.object === 'object' && type !== 'equip') { drop(c, 'not_held', `Alaric holds nothing like "${String(c.object.new ?? '').slice(0, 40)}"`); return true; }
            }
        }
        if (type === 'quest.turn_in' && idOf(c.quest) && kept.some((k) => k.type === 'quest.accept' && k.quest === c.quest)) { drop(c, 'same_message', 'the contract is taken in this very message; handing it in is part of taking it'); return true; }
        // a member registers no second time: signing the card or the register after he paid is part of the story
        if (type === 'guild.register' && context.member) { drop(c, 'redundant', 'Alaric is a Guild member already'); return true; }
        if (type === 'guild.register' && context.registrationPending) {
            const paysFee = list.some((k) => k !== c && ((k.type === 'trade' && String(k.line || '').startsWith(`${context.registrationOffer || 'offer.registration'}/`)) || k.type === 'pay'));
            if (paysFee) { drop(c, 'redundant', 'the registration is already under way; paying its fee completes it'); return true; }
        }
        return false;
    }
}
