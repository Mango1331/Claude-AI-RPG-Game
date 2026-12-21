// World Truth vs Character Knowledge vs Belief vs Memory.
//  * facts:     what IS true, with a validity window (since/until). Changes end the old fact (kept as history)
//               and assert a new one — the Graphiti/Zep "invalidate, don't delete" pattern.
//  * claims:    propositions a character can hold that may be FALSE (rumours, lies, mistakes).
//  * knowledge: per character, which fact/claim it knows or believes, from which source (witnessed / told:X /
//               rumor / inferred / public), with the predecessor stance kept (Talk of the Town belief facets).
//  * memories:  episodic records with participants and witnesses; a character only "remembers" what it witnessed
//               (Generative Agents: per-agent memory stream, perception-scoped).
// NPCs never read world truth directly: the context builder only shows them their own knowledge rows.
import { normText, hash32, formatClock } from './util.js';
import { sceneHandle } from './v4/scene_handles.js';
import { SPEECH_TAG, findQuote } from './v4/finance_evidence.js';
import { narratedEvent } from './v4/narration_evidence.js';

// Predicates are normalised so that "state"/"condition" and "status" are the same slot. FUNCTIONAL predicates hold
// one current value per subject (a new value ends the old one); all other predicates may hold several values.
const PRED_SYNONYMS = {
    state: 'status', condition: 'status', located_in: 'location', located_at: 'location', lives_in: 'residence',
    lives_at: 'residence', resides_in: 'residence', ruled_by: 'ruler', led_by: 'leader', owned_by: 'owner',
    called: 'name', named: 'name', has_name: 'name', name_is: 'name', full_name: 'name', gave_name_as: 'name', knows_name: 'name', knows_name_of: 'name', goal: 'agenda', current_goal: 'agenda', objective: 'agenda', wants: 'agenda',
    looks: 'appearance', look: 'appearance', speech: 'voice', speaks: 'voice', manner_of_speech: 'voice', role: 'occupation',
    job: 'occupation', profession: 'occupation', guild_standing: 'guild_rank', guild_rank_of: 'guild_rank',
};
// NPC E3 (R10): a person's lasting manner and interest. Applied by World to a person's reported traits only (src/v4/
// world.js), never to every predicate: a wolf's "demeanor" in a fight stays that fight's moment
const ANCHOR_SYNONYMS = {
    temperament: 'manner', demeanor: 'manner', demeanour: 'manner', personality: 'manner', disposition: 'manner',
    interests: 'interest', hobby: 'interest', cares_about: 'interest', passion: 'interest',
};
/**
 * .281 Etappe 11 (C-1, Fachplan C §4.4; ENT-89, ENT-136): the turn this present person's social encounter span with Alaric
 * began (state.js socialMet: a meeting again after a real separation, or a later shared stretch of one who stays with
 * him long), or null for someone not here. A room or a place he walks on to with them begins nothing; a state folded
 * before this index (a test's state, the V3 path) has their presence's turn, as before.
 */
export function socialSince(state, id) {
    const presence = state.scene?.since?.[id];
    return presence == null ? null : state.social?.since?.[id] ?? presence;
}
const shares = (m, x) => (m.who || []).includes(x) || (m.witnesses || []).includes(x);
export const sharedMoment = (m, id) => shares(m, id) && shares(m, 'pc');
/**
 * NPC E3 (R10): has this person shared a moment with Alaric before their current encounter began? Only then is what they
 * show now a later encounter, the one a lasting trait is kept from (src/v4/world.js anchorRefusal).
 * Build .183 (E3-V-1): the same test marks them for the extractor (src/v4/catalog.js extractorCatalog); it grants
 * nothing by itself. Presence is checked by the caller.
 * .281 Etappe 11 (C-1): the encounter is the social span (socialSince), no longer each new presence (a room change with
 * a companion was a "later encounter" until .280).
 */
export function sharedBefore(state, id) {
    const since = socialSince(state, id);
    return since != null && (state.memories || []).some((m) => (m.turn ?? Infinity) < since && sharedMoment(m, id));
}
/**
 * .282 K4 (S10, GPT-282-03; ENT-136, ENT-383): a meaningful later experience shared with this person in their current
 * social span, after something they shared before it – a fight both fought on his side to its end, or a contract
 * settled that they worked on: the candidates of Patchplan .282 §5.2. It opens a later occasion for a lasting trait
 * (world.js anchorRefusal, there only with the habit shown), never a trait by itself and never a new encounter of trade
 * (the social span and with it a trader's encounter stay as they are). null when there is none. {turn, kind}.
 */
export function sharedDevelopment(state, id) {
    const since = socialSince(state, id);
    if (since == null) return null;
    // If the latest qualifying experience has no earlier shared moment,
    // none of the older candidates can have one. One pass, including ties.
    let first = Infinity, latest = null;
    const consider = (turn, kind) => {
        if (turn >= since && (!latest || turn > latest.turn)) latest = { turn, kind };
    };
    for (const m of state.memories || []) {
        if (sharedMoment(m, id)) first = Math.min(first, m.turn ?? Infinity);
        const fight = m.fight;
        if (m.kind !== 'combat' || !fight?.allies?.includes(id)) continue;
        // The recorded end of the PC's participation is his death or exit.
        if (fight.pc_dead || fight.when?.pc?.[1] != null || ['fled', 'surrendered'].includes(fight.fates?.[id])) continue;
        consider(m.turn, 'fight');
    }
    for (const q of Object.values(state.quests || {})) {
        if (q.status !== 'completed' || !Object.values(q.party_work || {}).some(team => team?.includes(id))) continue;
        const done = (q.history || []).findLast(h => h.status === 'completed');
        if (done) consider(done.turn, 'contract');
    }
    return latest && first < latest.turn ? latest : null;
}
/** NPC E3: the anchor predicate (voice, manner, interest) a person's reported predicate names, or null. */
export function anchorPredicate(p) {
    const k = normPredicate(p);
    return ['voice', 'manner', 'interest'].includes(k) ? k : ANCHOR_SYNONYMS[k] || null;
}
// An NPC's minimal persistent record (Runtime V3, docs/REVIEW_V3.md 4.2) is built from ordinary facts: occupation (role),
// appearance and voice (stable cues for a returning NPC) and agenda (what the NPC is working toward while it lasts;
// o "none" ends it). All four hold one current value, so a new report replaces the old one.
// guild_rank (Novice..Legend, only for registered members) and weather (of a location) are shown in the player HUD.
// .280 (Fable F11): doing, what a person is busy with now, is one at a time
export const FUNCTIONAL = new Set(['status', 'location', 'residence', 'ruler', 'leader', 'owner', 'allegiance', 'occupation', 'name', 'title', 'price', 'danger', 'appearance', 'voice', 'manner', 'interest', 'agenda', 'guild_rank', 'weather', 'doing']);
// A memory is meaningful (it enters an NPC's record and is recalled later) from this importance on; routine moments
// ("Kest nodded", a first sighting, the player's own words) stay in the log but never become NPC canon.
export const MEANINGFUL_IMPORTANCE = 6;
export const isMeaningful = (m) => (m.importance ?? 5) >= MEANINGFUL_IMPORTANCE;
// Terminal states are HARD facts automatically: a destroyed city or a dead person only changes with a stated cause.
const TERMINAL_STATUS = /^(?:dead|destroyed|ruined|razed|burned|burnt|burned down|collapsed|sunk|annihilated|wiped out|obliterated)$/;

// Ids of the two PC identity facts created at campaign start (who has SEEN Alaric / who knows his NAME).
export const PC_FULL_NAME_FACT = 'f.pc.given_full_name';
export const PC_NAME_FACT = 'f.pc.name';
export const PC_LOOK_FACT = 'f.pc.appearance';
// .277 (User21 R2-02): his surname alone ("Red, was it?") is a name of his of its own; a person who knows only it knows
// neither "Alaric" nor "Alaric Red". Created (secret) when someone first learns it.
export const PC_SURNAME_FACT = 'f.pc.surname';

export function normPredicate(p) {
    const k = normText(p).replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40);
    return PRED_SYNONYMS[k] || k;
}

export function isTerminalStatus(p, o) {
    return p === 'status' && TERMINAL_STATUS.test(normText(o));
}

/**
 * Is a fact live in this state (Gen 3.5 selective persistence, docs/ARCHITECTURE_GEN35.md §2.4)? A fact with a scope
 * lives only as long as what it describes: the story's words about a combatant during a fight (its wounds, how it
 * moves) describe state the fight owns, and end with that fight. Read-time, no event: the log keeps every fact.
 */
export function factLive(state, f) {
    if (f.until) return false;
    if (f.scope?.fight) return state.encounter?.id === f.scope.fight;
    // Patch 3: a wound of Alaric's (src/v4/world.js) lives while he is below the maximum HP he had then; healing to
    // that maximum ends it for good (src/state.js resource.changed): it never comes back with a later hurt
    if (f.scope?.hurt) return (state.entities?.pc?.sheet?.hp ?? 0) < f.scope.hurt;
    // .280 (Fable F11): what someone is doing now lives with the scene it was told in: at that place, that half day
    if (f.scope?.doing) return state.scene?.at === f.scope.doing.at && (state.clock?.minute ?? 0) - (f.scope.doing.minute ?? 0) <= 720;
    return true;
}

export function currentFacts(state, filter = () => true) {
    return Object.values(state.facts).filter((f) => factLive(state, f) && filter(f));
}

/** Current value(s) of a predicate for a subject (world truth). */
export function currentGuildRank(state) {
    return state.guild?.membership?.rank ?? truth(state, 'pc', 'guild_rank')[0]?.o ?? null;
}

export function truth(state, s, p) {
    return currentFacts(state, (f) => f.s === s && f.p === p);
}

/** Current status of an entity or location: the status fact if one exists, else the entity field, else 'exists'. */
export function statusOf(state, id) {
    const f = truth(state, id, 'status')[0];
    if (f) return f.o;
    return state.entities[id]?.status || 'exists';
}

/**
 * Events that record a fact. Functional predicates end the old current value (kept as history) before the new one
 * is asserted; non-functional predicates simply add a value. Re-asserting an existing value is a no-op.
 */
export function setFactEvents(state, { s, p, o, visibility = 'public', importance = 0.5, hard = false, source, id, scope = null }) {
    const events = [];
    const at = { turn: state.turn, minute: state.clock.minute };
    const current = truth(state, s, p);
    if (current.some((f) => normText(f.o) === normText(o))) return [];
    if (FUNCTIONAL.has(p)) {
        for (const old of current) events.push({ t: 'fact.ended', d: { id: old.id, until: at, reason: `superseded by ${s} ${p} ${o}` } });
    }
    const fact = {
        id: id || nextFactId(state, s, p), s, p, o, since: at, until: null, visibility,
        importance, hard: !!hard || isTerminalStatus(p, o), source, ...(scope ? { scope } : {}),
    };
    events.push({ t: 'fact.asserted', d: { fact } });
    return events;
}

function slugPart(x) {
    return normText(x).replace(/[^a-z0-9]+/g, '_').slice(0, 24);
}

// Full identity distinguishes similarly named subjects/predicates; the suffix also preserves A-B-A history.
// Check occupied IDs even after their facts ended, including a possible hash collision. Old events keep their IDs.
function nextFactId(state, s, p) {
    const base = `f.${slugPart(s)}.${slugPart(p)}.${hash32(JSON.stringify([s, p]))}.t${state.turn}`;
    let id = base;
    for (let n = 2; Object.hasOwn(state.facts, id); n++) id = `${base}.${n}`;
    return id;
}

/** What a character knows/believes (optionally only about given subjects). Returns resolved rows. */
export function knowledgeOf(state, who, subjects = null) {
    const rows = [];
    for (const [about, k] of Object.entries(state.knowledge[who] || {})) {
        const f = state.facts[about];
        const c = state.claims[about];
        const prop = f || c;
        if (!prop) continue;
        if (subjects && !subjects.includes(prop.s) && !subjects.includes(prop.o)) continue;
        rows.push({
            about, s: prop.s, p: prop.p, o: prop.o, stance: k.stance, source: k.source, turn: k.turn,
            minute: k.minute, is_fact: !!f, true: f ? true : c.truth === 'true' ? true : c.truth === 'false' ? false : null /* null = unknown */, outdated: !!(f && !factLive(state, f)),
            visibility: prop.visibility || 'public',
        });
    }
    return rows;
}

export function knows(state, who, about) {
    return !!(state.knowledge[who] && state.knowledge[who][about]);
}

/** .277: Alaric's names: his given name, his surname (his full name minus the given name), his full name ('' if none). */
export function pcNameParts(state) {
    const given = state.entities.pc?.name || '';
    const full = state.entities.pc?.full_name || state.facts[PC_FULL_NAME_FACT]?.o || given;
    const surname = given && normText(full).startsWith(`${normText(given)} `) ? full.slice(given.length).trim() : '';
    return { given, surname, full: surname ? full : '' };
}

/**
 * .277: which of Alaric's names a value is: 'full' (also "Red, Alaric" as a ledger writes it), 'given', 'surname', or
 * null for anything that is not one of his names.
 */
export function pcNamePart(state, value) {
    const { given, surname, full } = pcNameParts(state);
    // "Alaric, no family name" is "Alaric" (as the extractor's name comparison has always read it)
    const v = normText(String(value || '')).replace(/[^\p{L}\p{N}' -]+/gu, ' ')
        .replace(/\b(?:with )?(?:no|without) (?:family name|family|surname|last name)\b/g, ' ').replace(/\s+/g, ' ').trim();
    if (!v) return null;
    const words = (t) => normText(t).split(' ').filter(Boolean).sort().join(' ');
    if (full && (v === normText(full) || words(v) === words(full))) return 'full';
    if (given && v === normText(given)) return 'given';
    if (surname && v === normText(surname)) return 'surname';
    // a campaign that never recorded his full name: "Alaric" with a family name added is still his given name
    if (!full && given && v.startsWith(`${normText(given)} `)) return 'given';
    return null;
}

/** .277: the names of Alaric this person knows (the full name holds both parts; both parts make the full name). */
export function pcNamesKnown(state, who) {
    if (who === 'pc') return { given: true, surname: true, full: true };
    const full = knows(state, who, PC_FULL_NAME_FACT);
    const given = full || knows(state, who, PC_NAME_FACT);
    const surname = full || knows(state, who, PC_SURNAME_FACT);
    return { given, surname, full: full || (given && surname && !!pcNameParts(state).surname) };
}

// .280 (Fable F9, W4): the predicates that carry a name, one list: the name itself, and the name he was registered or
// signed under (a ledger line, a signature). Any other fact whose value happens to be a name part ("scarf_colour red")
// says nothing of his name; a name is written as a name (capitals: "Red", never the colour "red")
export const NAME_PREDICATE = /^(?:name|named|known[ _]?name|true[ _]?name|full[ _]?name|given[ _]?(?:full[ _]?)?name|surname|family[ _]?name|last[ _]?name)$/i;
export const NAMED_AS = /^(?:registered(?:[ _](?:as|name|under))?|registration[ _]?name|signed(?:[ _](?:as|name|with))?|signature|written[ _]?name|name[ _](?:on|in)[ _]\w+|ledger[ _]?(?:name|entry))$/i;
export const writtenAsName = (value) => String(value || '').split(/[\s,]+/).filter((w) => /\p{L}/u.test(w)).every((w) => /^\p{Lu}/u.test(w));

/**
 * .280 (Fable F8, ENT-314): does his own message say this name of his aloud, as his own? An introduction ("my name is
 * …", "I'm …", "call me …", "they call me …"; for a surname only "my name is", "call me") in his spoken words, or after
 * "I tell/say/whisper/reply/answer [someone] [that]". A thought between * marks, a third-person line ("Alaric waits by
 * the counter"), a refusal ("I refuse to tell you my name is Alaric") or a quotation of someone else says nothing. One
 * reading for the engine's own self-introduction (engine.js) and the reply's learn path (pcNameSourceCheck); who
 * receives it is pcNameRecipients.
 * .281 (GPT-280-03): also how he says it – written (his own hand) or whispered to the one he names (quiet) – and the
 * listeners of the people here this turn (present: the learn path's people of this report, else the scene's).
 * @returns {{spoken: boolean, written: boolean, quiet: boolean, told: [string, string[]]|null, listeners: string[], names: Map<string, string[]>}}
 */
export function pcSaysName(s, input, nameValue, { naming = false, present = null } = {}) {
    const text = String(input || '').replace(/’/g, "'");
    const escape = (name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const hidden = s.scene?.concealed?.includes('pc') ? new Set(companionsHere(s)) : null;
    // the learn path's people include those this very report brings in (no record yet: a person here all the same)
    const here = present ? present.filter((id) => id !== 'pc' && s.entities[id]?.status !== 'dead') : perceivers(s);
    const listeners = here.filter((id) => (s.entities[id]?.kind ?? 'npc') === 'npc' && s.scene.awareness[id] !== 'unaware' && (!hidden || hidden.has(id)));
    const names = new Map();
    for (const e of Object.values(s.entities)) {
        if (e.kind !== 'npc') continue;
        const label = e.known_name ?? e.name;
        if (!label) continue;
        for (const part of new Set([label, label.split(/\s+/)[0]].map(normText))) names.set(part, [...(names.get(part) || []), e.id]);
    }
    const none = { spoken: false, written: false, quiet: false, told: null, listeners, names };
    if (!nameValue) return none;
    // his own hand: he writes or signs this name where someone can read it ("*I write "Alaric Red" on the form*",
    // "I sign the ledger as Alaric") – a disclosure as much as saying it; never a thought, never someone else writing it.
    // .281 (GPT-280-03): what his own clause denies between the writing and the name ("I sign the ledger, but not as
    // Alaric") is no writing of it (the one polarity reading of this module, negated)
    const written = new RegExp("(?:^|[.!?;*\\n]\\s*)i (?:write|writes|wrote|sign|signs|signed|print|prints|scrawl|scrawls|fill in|put down)\\b([^.!?;*\\n]*?)(?<![\\p{L}\\p{N}])" + escape(nameValue) + "(?![\\p{L}\\p{N}'-])", 'giu');
    if ([...text.matchAll(written)].some((m) => !negated(m[1]))) return { spoken: true, written: true, quiet: false, told: null, listeners, names };
    // User29 P20 (User28 M149 "First of its Alaric." to Harsk): a short spoken introduction with a slip or a clipped
    // formula ("it's / its / it is / the name's / names Alaric") is one too, at the start of his spoken clause or after a
    // short opener ("first off", "well", a greeting, the listener's name) – never after any other words, never negated;
    // who hears it is the same check as for every introduction (pcNameRecipients). Not for the surname (naming)
    const loose = naming ? '' : "|(it'?s|it is|the name'?s|names)";
    const intro = new RegExp("\\b(?:(?:my )?name(?:'s| is)|" + (naming ? '' : "i am|i'?m|") + "call me|they call me" + loose + ")\\s+" + escape(nameValue) + "(?![\\p{L}\\p{N}'-])", 'iu');
    if (!intro.test(text)) return none;
    let told = null, quiet = false;
    // "I tell/say/whisper/reply/answer [someone] [that] …" before his introduction, or the same after his quoted words
    // ("My name is Alaric," I whisper to Maren); a whisper to the one he names is for that one alone (.281, GPT-280-03)
    const speechTo = (words, tail) => {
        const speech = (tail ? /^i (tell|say|whisper|reply|answer)(?: (?:to )?(.+?))?$/ : /^i (tell|say|whisper|reply|answer)(?: (?:to )?(.+?))?(?: that)?$/).exec(words);
        if (!speech) return false;
        const recipient = speech[2];
        // .282 K5 (E4-01): a whisper keeps its bound when he names the one by a pronoun ("I whisper to her that …"):
        // for the one his words are for, never for everyone here
        if (!recipient || /^(?:him|her|them|you)$/.test(recipient)) { quiet = speech[1] === 'whisper'; return true; }
        const role = recipient.replace(/^the /, '');
        const ids = names.get(recipient) || listeners.filter((id) => (s.entities[id]?.descriptors || []).some((d) => normText(d) === role));
        if (!ids.length) return false;
        told = [recipient, ids];
        quiet = speech[1] === 'whisper';
        return true;
    };
    const spokenNow = text.split('*').some((part, index) => part.split(/[.!?;\n]/).some((clause) => {
        const match = intro.exec(clause);
        if (!match) return false;
        const lead = normText(clause.slice(0, match.index)).replace(/^["'\s]+|["',:\s]+$/g, '');
        if (speechTo(lead, false)) return true;
        // User30 .289 (B5, C30-11): a short word of his own before a plain introduction ("Just call me Alaric", "You can
        // call me Alaric", "Please, call me Alaric") is his introduction as well – never negated, never a thought, never
        // a third person's line (any other lead stays none)
        const spoken = index % 2 === 0 && (match[1]
            ? lead.split(/,\s*/).every((w) => !w || names.has(w) || LOOSE_LEAD.test(w)) && !negated(clause)
            : lead.split(/,\s*/).every((w) => !w || names.has(w) || /^(?:hello|hi|hey)$/.test(w))
                || (lead.split(/,\s*/).every((w) => !w || names.has(w) || INTRO_LEAD.test(w)) && !negated(clause)));
        if (spoken) speechTo(normText(clause.slice(match.index + match[0].length)).replace(/^["',:\s]+|["',:\s]+$/g, ''), true);
        return spoken;
    }));
    return spokenNow ? { spoken: true, written: false, quiet, told, listeners, names } : none;
}

// P20: the openers before a clipped introduction ("First off, it's Alaric", "well, its Alaric"): a few words of address,
// greeting or opening, nothing that makes it someone else's line ("he says it's Alaric", "don't tell him it's Alaric")
const LOOSE_OPENER = "(?:first(?: of| off)?|well|so|right|alright|aye|yes|yeah|sure|fine|look|listen|oh|ah|ok|okay|and|hello|hi|hey|greetings|good (?:morning|day|evening))";
const LOOSE_LEAD = new RegExp(`^(?:${LOOSE_OPENER}(?:[,\\s]+${LOOSE_OPENER}){0,2})?$`);
// User30 .289 (B5): the short words before a plain introduction ("just", "simply", "please", "you can/may"), with the
// openers above; at most three of them
const INTRO_OPENER = `(?:just|simply|please|you can|you may|you could|then|now|${LOOSE_OPENER.slice(3, -1)})`;
const INTRO_LEAD = new RegExp(`^(?:${INTRO_OPENER}(?:[,\\s]+${INTRO_OPENER}){0,2})?$`);

// a call to the whole company ("everyone", "all of you", "to them"; engine.js until .280)
const GROUP_RE = /\b(?:everyone|everybody|all of you|you all|the (?:group|room|crowd|table|company)|(?:to|at|toward|towards) them)\b/i;
/**
 * .281 (GPT-280-03, ENT-314): who receives a name of his from his own message this turn – one decision for the engine
 * (engine.js discloseName: whom his words are for) and the learn path (pcNameSourceCheck: whom the report may name).
 * - recipients: whom his words are for – the one he tells or calls by name (a shared call name selects nobody by
 *   chance), else the people his message names, else everyone on a call to the group or the only listener. The engine
 *   books these at turn end.
 * - hearers: who can have it from him – a legitimate listener (here, aware, not shut out by his hiding). Spoken in the
 *   open, everyone of them may overhear it (no exclusivity of an address); whispered to the one he names, only that
 *   one; written, its reader: the recipients, or with the reply (prose, the learn path) one it shows reading it
 *   (readsDocument: told as happening, not denied, the reader the actor) – writing is not public.
 * @returns {{spoken: boolean, written: boolean, quiet: boolean, recipients: string[], hearers: string[], listeners: string[]}}
 */
export function pcNameRecipients(s, input, nameValue, { naming = false, present = null, prose = null } = {}) {
    const text = String(input || '').replace(/’/g, "'");
    const said = pcSaysName(s, text, nameValue, { naming, present });
    const { spoken, written, quiet, told, listeners, names } = said;
    if (!spoken) return { spoken, written, quiet, recipients: [], hearers: [], listeners };
    // a direct address takes precedence over a third person mentioned elsewhere; absent and unaware listeners still
    // cannot hear
    const vocatives = new Map(told ? [told] : []);
    for (const [part, ids] of names) {
        const word = escapeRe(part);
        const direct = new RegExp('(?:^|[.!?:"“])\\s*' + word + '\\s*,|,\\s*' + word + '\\s*(?=[,.!?;"”]|$)', 'iu');
        if (direct.test(text)) vocatives.set(part, ids);
    }
    const direct = [...vocatives.values()].filter((ids) => ids.length === 1).flat();
    const addressed = vocatives.size ? listeners.filter((id) => direct.includes(id)) : listeners.filter((id) => !!s.entities[id] &&
        [s.entities[id].known_name ?? s.entities[id].name, ...(s.entities[id].descriptors || [])].filter(Boolean)
            .some((label) => new RegExp('\\b' + escapeRe(label) + '\\b', 'i').test(text)));
    const toAll = !vocatives.size && (GROUP_RE.test(text) || listeners.length === 1);
    const recipients = addressed.length ? addressed : toAll ? listeners : [];
    const people = (present || s.scene.present).filter((id) => id !== 'pc' && s.entities[id]);
    // .282 K5 (E4-02): a reader of what he wrote reads that very writing: where his message names the thing he wrote on
    // (the slip, the ledger: his own words), the reply's reading names it; a reading of anything else (a menu, a notice)
    // is none. Where it names none ("I write down Alaric Red - 18"), the reading the reply shows, as until .281
    const surfaces = written && prose ? writtenOn(text, nameValue) : [];
    const readers = written && prose ? listeners.filter((id) => !recipients.includes(id) && (surfaces.length
        ? surfaces.some((w) => readsDocument(s, id, { name: w }, prose, people)) : readsDocument(s, id, null, prose, people))) : [];
    return { spoken, written, quiet, recipients, hearers: written ? [...recipients, ...readers] : quiet ? recipients : listeners, listeners };
}

/** .282 K5 (E4-02): the words of the thing his own clause writes the name on or into ("on a slip of paper": slip, paper;
 * "I sign the ledger": ledger), from his message only. */
function writtenOn(text, nameValue) {
    const out = new Set();
    const clauses = String(text || '').split(/[.!?;*\n]/).filter((c) => /\bi (?:write|writes|wrote|sign|signs|signed|print|prints|scrawl|scrawls|fill in|put down)\b/i.test(c) && normText(c).includes(normText(nameValue)));
    const SKIP = new Set(['the', 'a', 'an', 'his', 'my', 'her', 'their', 'this', 'that', 'of', 'name', 'it', 'him', 'them', 'big', 'bold', 'small', 'neat', 'large', 'letters', 'hand', 'ink']);
    for (const c of clauses) {
        // .282 Gegenreview (area 2, no. 6): every phrase of a surface ("in big bold letters on the form": form), not the
        // first one only; a sign's object ("sign the ledger")
        const t = normText(c.replace(QUOTES, ' ')).replace(normText(nameValue), ' ');
        const phrases = [...t.matchAll(/\b(?:on|in|onto|into|across|upon)\s+([a-z' -]+?)(?=\s(?:on|in|onto|into|across|upon|and|then|to|for|with|before|after|as|so|but|while|where)\b|$)/g)].map((m) => m[1])
            .concat([...t.matchAll(/\b(?:sign|signs|signed|fill in)\s+(?:the|a|an|his|my|her|their|this|that)\s+([a-z' -]+?)(?=\s(?:as|and|then|with|for|in|on)\b|$)/g)].map((m) => m[1]));
        for (const ph of phrases) for (const w of ph.split(/\s+/).filter((x) => x.length > 2 && !STOP.has(x) && !SKIP.has(x))) out.add(w);
    }
    return [...out].slice(0, 6);
}

const NAME_FACT_OF = { full: PC_FULL_NAME_FACT, given: PC_NAME_FACT, surname: PC_SURNAME_FACT };
const NAME_PREDICATE_OF = { full: 'given_full_name', given: 'name', surname: 'surname' };
const escapeRe = (t) => String(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const spoken = (text, name) => !!name && new RegExp(`(?:^|[^\\p{L}\\p{N}])${escapeRe(name)}(?![\\p{L}\\p{N}])`, 'iu').test(String(text || ''));

const sig = (t) => normText(String(t || '')).replace(/[^\p{L}\p{N} ]+/gu, ' ').split(' ').filter((w) => w.length > 3);
/** .277: a document Alaric holds that this reference names (its id, or words of its name: "guild plate"), or null. */
export function heldDocument(state, ref) {
    if (!ref) return null;
    const held = Object.values(state.objects || {}).filter((o) => o.holder?.entity === 'pc' && o.kind === 'document');
    const byId = held.find((o) => o.id === ref);
    if (byId) return byId;
    const words = new Set(sig(String(ref).replace(/^obj\./, '').replace(/_/g, ' ')));
    return held.find((o) => { const w = sig(String(o.name || '').split(':')[0]); return w.length > 0 && w.every((x) => words.has(x)); }) || null;
}

// .279 (User22 R2, K1.1): one model of where a person can have a name of Alaric's from in this turn, read off the reply
// itself: his own words (the player's message), a person here who knows it and says it in their own direct speech
// (heard by everyone here), a document of his that a person here reads or is shown in this reply. A person merely
// present who knows it and says nothing, a document only mentioned or carried, and someone naming him in their own
// speech (they must have had it from somewhere: no self-confirming leak) are no source.
const paragraphs = (prose) => String(prose || '').split(/\n\s*\n|\n/).map((p) => p.trim()).filter(Boolean);
const QUOTES = /["“”«»]([^"“”«»]+)["“”«»]/g;
const READING = /\b(?:read|reads|reading|glances?|glanced|looks?|looked|peers?|peered|squints?|squinted|stares?|stared|stud(?:y|ies|ied)|examines?|examined|inspects?|inspected|checks?|checked|scans?|scanned|takes?|took|turns?|turned|holds? up|held up|shows?|showed|shown|hands?|handed)\b|\beyes? (?:went|go|goes|fell|falls|dropped|drops|moved|moves|flicked|flicks|settled|settles|ran|runs)\b/i;
const PRONOUN = /^\W*(?:she|he|they|her|his|their)\b/i;
// .280: a reading the sentence itself denies ("without reading it", "does not look at it", "never glances at it")
const READING_DENIED = /\b(?:without|not|never|nor|n't)\s+(?:\w+\s+)?(?:read(?:s|ing)?|look(?:s|ing)?|glanc(?:e|es|ing)|check(?:s|ing)?|examin(?:e|es|ing)|stud(?:y|ies|ying)|inspect(?:s|ing)?)\b/i;
const STOP = new Set(['with', 'from', 'that', 'this', 'into', 'over', 'their', 'there', 'about', 'behind', 'before', 'after', 'under', 'between', 'beside', 'through', 'person', 'people', 'someone', 'young', 'older', 'little', 'large', 'small', 'guild', 'alaric']);
/** The words this reply could name a person by: their name, the name Alaric knows, their role and their look. */
function personWords(state, id) {
    const e = state.entities?.[id];
    if (!e) return [];
    const role = truth(state, id, 'occupation')[0]?.o;
    const text = [e.name, e.known_name, role, ...(e.descriptors || []).slice(0, 2)].filter(Boolean).join(' ');
    return [...new Set(normText(text).replace(/[^\p{L}\p{N} ]+/gu, ' ').split(' ').filter((w) => w.length > 3 && !STOP.has(w)))];
}
/** Where in this text the given people are named (by their own words; a document's words never name a person). */
function mentionsIn(state, ids, text, skip = new Set()) {
    const out = [];
    for (const id of ids) for (const w of personWords(state, id)) {
        if (skip.has(w)) continue;
        for (const m of String(text).matchAll(new RegExp(`(?<![\\p{L}\\p{N}])${escapeRe(w)}(?![\\p{L}\\p{N}])`, 'giu'))) out.push({ id, at: m.index });
    }
    return out.sort((a, b) => a.at - b.at);
}
const namedIn = (text, parts, part) => (part === 'full' ? spoken(text, parts.full) || (spoken(text, parts.given) && spoken(text, parts.surname)) : spoken(text, parts[part]));
// .279 (GPT-279-02..04): one reading of the reply's evidence, for who says a name, who reads a document and who leaves
// after saying what: the quotes of a paragraph with their speaker by the tag at the quote (the shared speech verbs and
// passages of finance_evidence.js), a reading sentence as a narrated event (narration_evidence.js: not negated, planned,
// remembered or hearsay), a document by what its own record carries.
const lastSentence = (text) => String(text).split(/(?<=[.!?…])\s+/).at(-1) || '';
// .280 (GPT probes after .279): a tag names its speaker by a verb of speech (the shared SPEECH_TAG and the voices of a
// quote: whispered, murmured, muttered, shouted, told, reads out); a beat after a quote ("Dole looked startled") is no tag
const SPOKEN = `(?:${SPEECH_TAG}|whisper(?:s|ed)?|murmur(?:s|ed)?|mutter(?:s|ed)?|shout(?:s|ed)?|tells?|told|reads? (?:it )?(?:out|aloud))`;
const SPOKEN_AFTER = new RegExp(`^\\s*(?:\\S+\\s+){0,2}${SPOKEN}\\b`, 'i');
const SPOKEN_VERB = new RegExp(`\\b${SPOKEN}\\b`, 'gi');
/**
 * The quotes of one paragraph and who speaks each: a tag before it (the sentence names its speaker and leads into the
 * quote with a comma or colon: Maren whispered, "…"); a tag after a quote left open ("…," Dole said; "…!" Dole
 * whispered; "…," she said); else the same speaker going on when nobody else is named since their quote, or the one
 * person named in the sentence right before it (Dole grinned. "…"). A name in the sentence after a closed quote is no
 * tag ("Alaric." Dole looked startled.).
 */
function quotesIn(state, people, para) {
    const plain = para.replace(QUOTES, (m) => ' '.repeat(m.length));
    const out = [];
    let prev = null;
    for (const q of para.matchAll(QUOTES)) {
        const at = q.index, end = at + q[0].length, text = q[1].trim();
        const clause = lastSentence(plain.slice(0, at));
        const lastNamed = (upto) => mentionsIn(state, people, plain.slice(0, upto)).at(-1)?.id || null;
        let by = null;
        if (/[,:]\s*$/.test(clause)) {
            // the speaker of the tag's verb: "Maren whispered," / "Dole turned to Maren and said," (the clause's first
            // person); a relative clause "…, who whispered," is the person it hangs on (Dole looked at Maren, who whispered)
            const v = [...clause.matchAll(SPOKEN_VERB)].at(-1);
            const relative = !!v && /\bwho\s+(?:\w+ly\s+)?$/i.test(clause.slice(0, v.index));
            const ms = mentionsIn(state, people, clause);
            const m = relative ? ms.filter((x) => x.at < v.index).at(-1) : ms[0];
            by = m ? m.id : PRONOUN.test(clause) ? lastNamed(at - clause.length) : null;
        }
        if (!by && /[,?!—–…-]$/.test(text)) {
            const tag = /^\s*([^.!?;:]*)/.exec(plain.slice(end))[1];
            if (SPOKEN_AFTER.test(tag)) {
                const m = mentionsIn(state, people, tag)[0];
                if (m && tag.slice(0, m.at).trim().split(/\s+/).filter(Boolean).length <= 1) by = m.id;
                else if (!m && PRONOUN.test(tag)) by = lastNamed(at);
            }
        }
        if (!by) {
            const since = plain.slice(prev ? prev.end : 0, at);
            const named = new Set(mentionsIn(state, people, since).map((m) => m.id));
            if (prev?.by && !named.size) by = prev.by;
            else {
                const beat = new Set(mentionsIn(state, people, clause.trim() ? clause : lastSentence(since.trim())).map((m) => m.id));
                if (beat.size === 1) by = [...beat][0];
            }
        }
        out.push({ at, end, text, by });
        prev = out.at(-1);
    }
    return out;
}
/**
 * Does this person say the name in their own direct speech in this reply? With a reported speaker (explicit), a quote
 * no tag attributes to anyone, in a paragraph that names nobody, continues the speaker named in the paragraph just before
 * it ("Alaric. Two of you." after the keeper took his plate).
 */
function speaksName(state, id, part, prose, people, { explicit = false } = {}) {
    const parts = pcNameParts(state);
    const paras = paragraphs(prose);
    return paras.some((para, i) => quotesIn(state, people, para).some((q) => {
        if (!namedIn(q.text, parts, part)) return false;
        if (q.by) return q.by === id;
        if (!explicit || mentionsIn(state, people, para.replace(QUOTES, ' ')).length) return false;
        return mentionsIn(state, people, paras[i - 1] || '').at(-1)?.id === id;
    }));
}
/**
 * .279 (GPT-279-02): does this document of his carry this value? The Guild plate is his registration and carries his
 * names; any other document carries only what its own record names (its name, its marks). No other store of documents.
 */
export function documentCarries(state, doc, value) {
    const flat = (t) => normText(String(t || '')).replace(/[^\p{L}\p{N} ]+/gu, ' ').replace(/\s+/g, ' ').trim();
    const v = flat(value);
    if (!doc || !v) return false;
    if (doc.id === 'obj.guild_plate' && Object.values(pcNameParts(state)).some((n) => n && flat(n) === v)) return true;
    return ` ${flat([doc.name, ...(doc.marks || []).map((m) => m.text), doc.desc, doc.text].filter(Boolean).join(' '))} `.includes(` ${v} `);
}
/**
 * Does the reply show this person reading (or being shown) this document of his, as the actor of that sentence?
 * .281 (GPT-280-03): doc null is what he wrote this turn (a page of no record of its own): read by the one the reply
 * shows reading, taking or being shown something, by the same reading as a document's (pcNameRecipients).
 */
function readsDocument(state, id, doc, prose, people) {
    const label = doc ? normText(String(doc.name || '').split(':')[0]).replace(/[^\p{L}\p{N} ]+/gu, ' ').replace(/\s+/g, ' ').trim() : null;
    if (doc && !label) return false;
    const skip = new Set(label ? label.split(' ') : []);
    // where in a sentence (normText) the reading meets the document: its name, else the reading itself
    const where = (text) => (label ? normText(text).indexOf(label.split(' ')[0]) : (READING.exec(normText(text))?.index ?? -1));
    return paragraphs(prose).some((para) => {
        const sentences = para.split(/(?<=[.!?…])\s+|\s+[—–]\s+/);
        let seen = '';
        return sentences.some((sentence) => {
            const before = seen;
            seen += ` ${sentence}`;
            const t = ` ${normText(sentence).replace(/[^\p{L}\p{N} ]+/gu, ' ').replace(/\s+/g, ' ')} `;
            if ((label && !t.includes(` ${label} `)) || !READING.test(sentence)) return false;
            // a reading the reply tells as happening: the reader's own clause up to the document (not "did not read", not
            // planned or remembered); the document's own words (a letter, a message) are what is read, no hearsay
            const head = sentence.slice(0, Math.max(0, where(sentence))).replace(QUOTES, ' ').trim();
            if (!narratedEvent(prose, head.split(/\s+/).length >= 2 ? head : sentence, { minWords: 2 }).ok) return false;
            // .280 (GPT probe after .279): a reading the sentence denies ("takes the Guild plate without reading it",
            // "does not look at it") is none
            const plainSentence = sentence.replace(QUOTES, ' ');
            if (READING_DENIED.test(plainSentence.replace(/n't\b/g, " n't"))) return false;
            // the reader is the one of the clause that has the document (Maren looks at Dole | as he reads the Guild
            // plate: Dole reads it): named in it before the document (The clerk glances at …), else its pronoun for the
            // last person named before that clause (She took Alaric's Guild plate …; Her eyes went …)
            const at = where(plainSentence);
            const cut = Math.max(-1, ...[...normText(plainSentence).slice(0, Math.max(at, 0)).matchAll(/[,;]|\s(?:as|while|when|whereas|who|which|whom|and|but|then)\s/g)].map((m) => m.index + m[0].length - 1));
            const clauseStart = cut + 1;
            const own = mentionsIn(state, people, plainSentence, skip);
            const inClause = own.filter((m) => m.at >= clauseStart && m.at <= Math.max(at, 0));
            const clauseText = normText(plainSentence).slice(clauseStart, Math.max(at, 0));
            const pronoun = PRONOUN.test(clauseText);
            const actor = inClause[0]
                || (pronoun ? (own.filter((m) => m.at < clauseStart).at(-1) || mentionsIn(state, people, before, skip).at(-1)) : null)
                || (clauseStart === 0 && own[0]?.id === id && own.length === 1 ? own[0] : null);
            return actor?.id === id;
        });
    });
}

const flatWords = (t) => normText(String(t || '')).replace(/[^\p{L}\p{N} ]+/gu, ' ').replace(/\s+/g, ' ').trim();
const NEGATIVE = /\s(?:not|never|no|nobody|nothing|cannot|wont|refuses?|refused|declines?|declined)\s/i;
/** The one polarity reading of this module: does this text deny or refuse ("I will not join", "won't")? */
const negated = (t) => NEGATIVE.test(` ${normText(t).replace(/n't\b/g, ' not')} `);
const stanceDenied = (t) => /\s(?:not|never|cannot|wont|refuses?|refused|declines?|declined)\s/i.test(` ${normText(t).replace(/n't\b/g, ' not')} `
    .replace(/\s(?:not|never|refuses? to|refused to)\s+(?:\w+\s+)?(?:let|allow|permit)\s/g, ' '));
/** .282 K4: the module's one polarity reading, for the readers of other modules (a denial or refusal in these words). */
export const deniesOrRefuses = (t) => negated(t);
// .279 (User22 M54, K5.2): the sentence of a person's leaving ("The door swung shut behind him", "she walked out")
const DEPARTURE = /\b(?:left|leaves|walked out|walks out|went out|goes out|stepped out|steps out|headed out|heads out|slipped out|was gone|is gone|disappeared|vanished)\b|\bdoor (?:swung|swings|closed|closes|shut|shuts|banged|bangs|clicked|clicks)(?: shut)? behind (?:him|her|them)\b/i;
/**
 * Did this person say the reported statement in their own direct speech before the reply tells them leaving? A speaker
 * who goes in the same reply keeps what they said before going (User22 M54: Dole's offer at the door, the report listing
 * his leave first). .279 (GPT-279-04): the statement the report gives (a thread's text) is matched to their own quote by
 * its words; another remark before the leaving is no licence, and nothing said after it counts. Being here at the start
 * licenses nothing. Without a sentence of leaving, their saying it is enough.
 */
export function spokeBeforeLeaving(state, id, prose, present = state.scene?.present || [], statement = null, ownWords = null) {
    const people = [...new Set([...present, id])].filter((x) => x !== 'pc' && state.entities?.[x]);
    const stem = (w) => (w.length > 4 ? w.replace(/(?:ing|ed|es|s)$/, '') : w);
    const words = (t) => new Set(sig(t).map(stem));
    const told = statement ? words(statement) : null;
    // .280 (GPT probe after .279, FV5): the report's own copy of the words (thread.said) names the quote; else its
    // words must match and say the same thing, not its opposite ("I will not join tomorrow" is no promise to join)
    // .281 (GPT-280-04): the copy binds speaker and moment, never the content: the quote's sentence that holds it must
    // say the statement, not its opposite (a paraphrase of the same sense stays: "Count me in" for agreeing to come)
    const verbatim = typeof ownWords === 'string' && ownWords.trim().length >= 3 ? flatWords(ownWords) : null;
    const holds = (text) => ` ${flatWords(text)} `.includes(` ${verbatim} `);
    const samePolarity = (text) => !statement || negated(text) === negated(statement);
    // .282 K4 (GPT-281-E4-03): the copy binds speaker and moment; the quote's sentence must still name the statement's
    // numbers: words of level 1 are none for level 2
    const numbers = (t) => new Set(String(t || '').match(/\d+/g) || []);
    // (a paraphrase of the same sense stays, GPT-280-04: only the numbers are read, no word list and no classifier)
    const matter = (text) => [...numbers(statement)].every((n) => numbers(text).has(n));
    const means = (text) => (verbatim
        ? holds(text) && (() => { const sentence = String(text).split(/(?<=[.!?;])\s+/).find(holds) || text; return samePolarity(sentence) && matter(sentence); })()
        : !told || ([...words(text)].filter((w) => told.has(w)).length >= 2 && samePolarity(text)));
    let offset = 0, said = null, left = null;
    for (const para of paragraphs(prose)) {
        const at = String(prose).indexOf(para, offset);
        offset = at + para.length;
        for (const q of quotesIn(state, people, para)) if (said === null && q.by === id && means(q.text)) said = at + q.at;
        if (left === null && mentionsIn(state, people, para).some((m) => m.id === id)) {
            const outside = para.replace(QUOTES, (m) => ' '.repeat(m.length));
            const d = DEPARTURE.exec(outside);
            if (d) left = at + d.index;
        }
    }
    return said !== null && (left === null || said < left);
}

// .281 Etappe 11 (C-1, Fachplan C §4.1, §4.3; ENT-309, ENT-314): who of the people of a text is named where – the NPCs by
// their own words (mentionsIn), Alaric by his names (his own are never one of theirs: personWords leaves "alaric" out)
function namedIn281(state, people, text) {
    const n = pcNameParts(state);
    const names = [...new Set([n.full, n.given, n.surname, 'Alaric'].filter((x) => x && x.length > 2))];
    const pc = names.length ? [...String(text).matchAll(new RegExp(`(?<![\\p{L}\\p{N}])(?:${names.map(escapeRe).join('|')})(?![\\p{L}\\p{N}])`, 'giu'))].map((m) => ({ id: 'pc', at: m.index })) : [];
    return [...mentionsIn(state, people, text), ...pc].sort((a, b) => a.at - b.at);
}
/**
 * A pronoun (he, they) right after a sentence that names Alaric may be his: then the words are nobody's for sure. "she"
 * and "her" are never his (the narration speaks of him as he). A tag that names someone is read by its name instead.
 */
function pcRightBefore(state, people, before, pronounText) {
    if (/^\W*(?:she|her)\b/i.test(pronounText)) return false;
    const sentence = lastSentence(String(before).trimEnd()) || '';
    return namedIn281(state, people, sentence).some((x) => x.id === 'pc');
}
/**
 * .281 Etappe 11 (C-1, Fachplan C §4.1, §4.3; ENT-309, ENT-314): does this reply show this person themself in the quoted
 * words – in their own direct speech (the shared speaker reading of quotesIn, and Alaric is never taken for them: a
 * quote his name leads into or tags is his) or in a narrated clause they act in (narratedEvent: not spoken, negated,
 * planned, remembered or hearsay; the quote names them before anyone else, or opens with a pronoun for the person named
 * last before it)? At least three of the reply's own words. Identity and source only, never what the words mean: that
 * is the report's own typed field.
 * @returns {{ok: true, how: 'said'|'did'} | {ok: false, why: string}}
 */
export function shownBy(state, id, prose, quote, present = state.scene?.present || []) {
    const words = flatWords(quote);
    if (typeof quote !== 'string' || words.split(' ').filter(Boolean).length < 3) return { ok: false, why: 'it copies no words of the reply' };
    if (!` ${flatWords(prose)} `.includes(` ${words} `)) return { ok: false, why: 'its words are not in the reply' };
    const people = [...new Set([...present, id])].filter((x) => x !== 'pc' && state.entities?.[x]);
    let offset = 0;
    for (const para of paragraphs(prose)) {
        const start = String(prose).indexOf(para, offset);
        offset = start + para.length;
        const plain = para.replace(QUOTES, (m) => ' '.repeat(m.length));
        for (const q of quotesIn(state, people, para)) {
            if (!` ${flatWords(q.text)} `.includes(` ${words} `)) continue;
            // the tag of this quote (the clause leading into it, the words after it) or, without one, the person named last
            // before it: Alaric there is the speaker, whatever the reading of the NPCs alone says
            const lead = /[,:]\s*$/.test(lastSentence(plain.slice(0, q.at))) ? lastSentence(plain.slice(0, q.at)) : '';
            const tag = /^\s*([^.!?;:]*)/.exec(plain.slice(q.end))[1];
            const tagged = namedIn281(state, people, `${lead} ${tag}`);
            if (tagged[0]?.id === 'pc') return { ok: false, why: 'Alaric says it, not they' };
            if (!tagged.length && pcRightBefore(state, people, String(prose).slice(0, start).replace(QUOTES, (m) => ' '.repeat(m.length)) + plain.slice(0, q.at), tag))
                return { ok: false, why: 'whose words they are is not told: Alaric is named right before them' };
            return q.by === id ? { ok: true, how: 'said' } : { ok: false, why: q.by ? `${entityLabel(state, q.by)} says it, not ${entityLabel(state, id)}` : `nobody the reply names says it` };
        }
    }
    const ev = narratedEvent(prose, quote);
    if (!ev.ok) return ev;
    const at = findQuote(prose, quote);
    const where = at.state === 'found' ? at : at.hits?.[0];
    if (!where) return { ok: false, why: 'its words are not in the reply' };
    const own = namedIn281(state, people, String(prose).slice(where.start, where.end));
    const quoted = String(prose).slice(where.start, where.end);
    const prefix = String(prose).slice(0, where.start).replace(QUOTES, (m) => ' '.repeat(m.length));
    if (!own.length && PRONOUN.test(quoted) && pcRightBefore(state, people, prefix, quoted)) return { ok: false, why: 'who acts is not told: Alaric is named right before it' };
    const actor = own[0]?.id ?? (PRONOUN.test(quoted) ? namedIn281(state, people, prefix).filter((x) => x.id !== 'pc' || !/^\W*(?:she|her)\b/i.test(quoted)).at(-1)?.id : null);
    return actor === id ? { ok: true, how: 'did' } : { ok: false, why: actor ? `it shows ${actor === 'pc' ? 'Alaric' : entityLabel(state, actor)} acting, not ${entityLabel(state, id)}` : `it does not name ${entityLabel(state, id)} acting` };
}

/**
 * .282 K4 (S11, GPT-281-E11-01/C.2, P1): what a fight stance's evidence must show beyond whose conduct it is (shownBy):
 * hostile – a deed of theirs as the one who acts (not one done to them: "Maren was struck by Alaric"), aimed at Alaric or
 * one of his side (named, or him/his; "Maren folded her arms" aims at nobody), and not denied; ally / stand_down – a
 * pledge or deed of theirs that is not denied ("I will not fight for you" is none). Read from the reported words alone,
 * by the module's actor, name and polarity readings; unclear stays social (the caller keeps it attitude_social).
 * @returns {{ok: true} | {ok: false, why: string}}
 */
export function stanceShown(state, id, prose, quote, kind, side = []) {
    const shown = shownBy(state, id, prose, quote);
    if (!shown.ok) return shown;
    const text = String(quote);
    // a standing down may say what they no longer do ("no quarrel left"); a pledge or a deed against him may not be denied
    // .282 Gegenreview (area 2, no. 3): denied by a negation of their own deed or pledge ("I will not fight for you"),
    // never by a quantifier of its words ("nobody touches him", "with no warning") or a pledge to prevent ("I won't let
    // them take you", "refuses to let the bandits pass")
    if (kind !== 'stand_down' && stanceDenied(text)) return { ok: false, why: 'the words deny or refuse it' };
    if (kind !== 'hostile') return { ok: true, how: shown.how };
    if (shown.how !== 'did') return { ok: false, why: 'words alone (a threat, a vow of revenge) are no enmity that may open violence; only what the reply shows them do' };
    const people = [...new Set([...(state.scene?.present || []), id, ...side])].filter((x) => x !== 'pc' && state.entities?.[x]);
    const named = namedIn281(state, people, text);
    const own = named.find((x) => x.id === id);
    // done to them: "<name> was / is / got <deed> by" – the person is the one it befalls
    if (own && /^\W*(?:\w+\s+){0,1}(?:was|were|is|are|got|gets|has been|had been|is being|was being)\s+(?:\w+ly\s+)?\w+(?:ed|en|wn|ck|uck|t)\b[^.!?]*\bby\b/i.test(text.slice(own.at + entityName(state, id, text, own.at))))
        return { ok: false, why: 'it tells something done to them, not their own deed' };
    // .282 Gegenreview (area 2, no. 2): "him", or "his" where the deed goes at it ("slashes at his arm"); the actor's own
    // "his" ("folded his arms", "drew his knife") aims at no one
    // the aim may stand in the reply's own sentence of the deed or the sentences beside it ("… drew his knife, glaring at
    // Alaric"; "Bren came over the bar with his cudgel raised. Bren attacks Alaric.")
    const all = String(prose || '');
    const at = all.indexOf(text);
    const parts = all.split(/(?<=[.!?])\s+/);
    let pos = 0, k = -1;
    for (let i = 0; i < parts.length; i++) { if (at >= pos && at < pos + parts[i].length + 1) { k = i; break; } pos += parts[i].length + 1; }
    const sentence = at < 0 || k < 0 ? '' : parts.slice(Math.max(0, k - 1), k + 2).join(' ');
    const toHim = (t) => /\bhim\b/i.test(t) || /\b(?:at|against|toward|towards|into|upon|on)\s+his\b/i.test(t);
    const aimed = named.some((x) => x.id === 'pc' || (side.includes(x.id) && x.id !== id)) || toHim(text)
        || (!!sentence && (namedIn281(state, ['pc', ...side.filter((x) => x !== id)].filter((x) => state.entities?.[x]), sentence).length > 0 || toHim(sentence.replace(text, ' '))));
    if (!aimed) return { ok: false, why: 'it shows no deed aimed at Alaric or his side' };
    return { ok: true, how: 'did' };
}
// the length of the name of this person as the text has it at this position (for the words after it)
function entityName(state, id, text, at) {
    const m = /^[\p{L}'-]+(?:\s+[\p{Lu}][\p{L}'-]+)?/u.exec(String(text).slice(at));
    return m ? m[0].length : 0;
}

/**
 * .279 (K1.1): where this person has this name of Alaric's from in this turn: { source } (told:pc, told:<id>,
 * read:<document>, known) or { why } when the reply shows no such source. from is what the report named: 'pc', a person,
 * a document of his (id or name), or null (then the reply's own evidence is looked for).
 */
export function pcNameSourceCheck(state, who, part, { from = null, input = '', present = [], prose = '' } = {}) {
    const parts = pcNameParts(state);
    if (!parts[part]) return { why: 'no such name of his' };
    if (pcNamesKnown(state, who)[part]) return { source: 'known' };
    if (from && from === who) return { why: 'a person is not their own source: they must have had the name from someone or something else' };
    const here = new Set(present);
    // the people this reply can name as speaker or reader: everyone here and the learner
    const people = [...new Set([...present, who])].filter((id) => id !== 'pc' && state.entities[id]);
    // .280 (Fable F8): his own words are an introduction he speaks, heard by this person (a legitimate listener: here,
    // aware, not shut out by his hiding)
    // .281 (GPT-280-03, ENT-314): the engine's own decision of who receives it (pcNameRecipients): an open introduction
    // reaches every legitimate listener, a whisper to the one he names only that one, his writing only its reader
    const says = (value, naming) => pcNameRecipients(state, input, value, { naming, present: [...here], prose }).hearers.includes(who);
    const said = part === 'full' ? says(parts.full, false) || (says(parts.given, false) && says(parts.surname, true)) : says(parts[part], part === 'surname');
    if (from === 'pc') return said ? { source: 'told:pc' } : { why: 'his own message does not introduce him by this name to this person (a whisper is for the one he names, his writing for its reader)' };
    const knower = (id) => id !== who && id !== 'pc' && here.has(id) && state.entities[id]?.kind === 'npc' && state.entities[id].status !== 'dead' && pcNamesKnown(state, id)[part];
    if (from && state.entities[from]?.kind === 'npc') {
        if (!knower(from)) return { why: `${from} is not here or does not know this name` };
        return speaksName(state, from, part, prose, people, { explicit: true }) ? { source: `told:${from}` } : { why: `the reply does not have ${from} say the name in their own words` };
    }
    const doc = from ? heldDocument(state, from) : null;
    if (from && !doc) return { why: `"${String(from).slice(0, 40)}" is no person here and no document of his he holds` };
    if (doc && !documentCarries(state, doc, parts[part])) return { why: `his ${doc.name} does not carry this name` };
    if (doc) return readsDocument(state, who, doc, prose, people) ? { source: `read:${doc.id}` } : { why: `the reply does not show ${who} reading or being shown his ${doc.name}` };
    // no source reported: what the reply itself shows (his own words; a knower saying it; a document of his read)
    if (said) return { source: 'told:pc' };
    const teller = [...here].find((id) => knower(id) && speaksName(state, id, part, prose, people));
    if (teller) return { source: `told:${teller}` };
    const read = Object.values(state.objects || {}).find((o) => o.holder?.entity === 'pc' && o.kind === 'document' && documentCarries(state, o, parts[part]) && readsDocument(state, who, o, prose, people));
    if (read) return { source: `read:${read.id}` };
    return { why: 'not said by him this turn, not said by someone here who knows it, not read on a document of his' };
}
/** .279 (GPT-279-02): a reading as a source of any other fact: the document carries the value, the reply shows it read. */
export function documentReading(state, who, doc, value, prose, present = state.scene?.present || []) {
    const people = [...new Set([...present, who])].filter((id) => id !== 'pc' && state.entities?.[id]);
    return documentCarries(state, doc, value) && readsDocument(state, who, doc, prose, people);
}
/** The source string of pcNameSourceCheck, or null. */
export function pcNameSource(state, who, part, opts = {}) {
    return pcNameSourceCheck(state, who, part, opts).source || null;
}

/** .277: the events by which a person comes to know this name of Alaric's (its fact first, the first time anyone does). */
export function pcNameEvents(state, who, part, source, at, pending = []) {
    const out = [];
    // the full name holds his given name: whoever learns "Alaric Red" also knows "Alaric" (the record every reader checks)
    for (const p of part === 'full' ? ['full', 'given'] : [part]) {
        const id = NAME_FACT_OF[p], o = pcNameParts(state)[p];
        if (!id || !o) continue;
        if (!state.facts[id] && !pending.some((e) => e.t === 'fact.asserted' && e.d.fact.id === id)) {
            out.push(...setFactEvents(state, { id, s: 'pc', p: NAME_PREDICATE_OF[p], o, visibility: 'secret', source: { kind: 'name_learned' } }));
        }
        if (!knows(state, who, id) && !pending.some((e) => e.t === 'knowledge.gained' && e.d.who === who && e.d.about === id)) {
            out.push({ t: 'knowledge.gained', d: { who, about: id, stance: 'knows', source, ...at } });
        }
    }
    return out;
}

/** How a character can identify Alaric: by name (partial: only his surname), by sight (name unknown), or not at all. */
export function pcIdentityFor(state, who) {
    if (who === 'pc') return { level: 'self', label: state.entities.pc.name };
    const known = pcNamesKnown(state, who), parts = pcNameParts(state);
    if (knows(state, who, PC_FULL_NAME_FACT)) return { level: 'name', label: state.facts[PC_FULL_NAME_FACT].o };
    if (known.full) return { level: 'name', label: parts.full };
    if (known.given) return { level: 'name', label: state.entities.pc.name };
    if (known.surname) return { level: 'name', label: parts.surname, partial: 'surname' };
    if (knows(state, who, PC_LOOK_FACT)) return { level: 'seen', label: 'the stranger' };
    return { level: 'unknown', label: 'someone unseen' };
}

/** Memories an entity can recall (it was a participant or witness). */
export function memoriesOf(state, who) {
    return state.memories.filter(m => shares(m, who));
}

/**
 * .277 (User21 R2-07): what Alaric and this person lived through together, as Alaric remembers it, in the order of time:
 * the memories they share, and each contract he turned in where this person saw it (their own witnessed knowledge of his
 * completed contract, the engine's record of the turn-in: no invented memory, nothing they only heard of). A turn-in a
 * shared memory already tells is not told twice. Deleting the turn-in's message takes it away (event sourced).
 */
export function momentsWith(state, id) {
    const mems = state.memories.filter(m => sharedMoment(m, id))
        .map((m) => ({ minute: m.minute ?? 0, turn: m.turn ?? 0, text: memoryText(state, m, 'pc') }));
    const turnIns = Object.entries(state.knowledge?.[id] || {})
        .filter(([fid, k]) => fid.startsWith('f.pc.completed.') && k.stance === 'knows' && k.source === 'witnessed'
            && state.facts[fid]?.p === 'completed_contract' && !state.facts[fid].until)
        .map(([fid, k]) => ({ minute: k.minute ?? state.facts[fid].since?.minute ?? 0, turn: k.turn ?? state.facts[fid].since?.turn ?? 0,
            text: `Contract turned in: ${state.facts[fid].o}`, title: String(state.facts[fid].o) }))
        .filter((x) => !mems.some((m) => m.turn === x.turn && m.text.includes(x.title)))
        .map(({ title, ...x }) => x);
    return [...mems, ...turnIns].sort((a, b) => a.minute - b.minute || a.turn - b.turn);
}

// ------------------------------------------------------------------------------------------------ .278 C-0 history
// the day of a moment of the history ("D3"): a span of days reads by its days; the hour adds nothing to it
const dayOf = (minute) => formatClock(minute ?? 0).split(' (')[0].split(',')[0].replace('Day ', 'D');
const firstPart = (place) => String(place || '').split(' › ')[0].split(',')[0].trim();
/** A narrated moment of this person and Alaric of their own (the person acts in it, not only one of a crowd named). */
export function personalMoment(m, id) {
    const who = m.who || [];
    return (m.kind || 'narrated') === 'narrated' && isMeaningful(m) && who.includes(id) && sharedMoment(m, id) && who.filter((x) => x !== 'pc').length <= 2;
}
/** The person's party spans as the fold keeps them (party.js reduceParty), or the one span of an older record. */
const spansOf = (member) => (member ? (member.spans?.length ? member.spans : member.mode !== 'left' ? [{ from: null }] : []) : []);

/**
 * .278 C-0 (Fachplan C §4.2; C4-B, C10-B, C-F3-B, GPT-C-01): what Alaric and this person lived through together, as
 * the engine booked it, from one side: viewer = the person (the narrator's card: their own experience), 'pc' (Alaric's:
 * #npc and the person card). A projection only (no store): the first meeting; the time in his party (the fold's spans);
 * the fights in which both actually fought on his side (memory.fight: side and participation, not the XP shares; the
 * fallen and the fled stay in it, a foe is never an ally, a mere witness never a comrade), a boss only from its profile,
 * who of their side fell or fled, a near-death only as the engine booked its HP; the contracts the person worked on or
 * saw him turn in, the person's own share; their own booked wounds; turning points (a moment of importance 8 and up)
 * one by one; the latest personal moment; the open agreements between them. Nothing the person did not live through.
 */
export function sharedHistory(state, id, { viewer = id } = {}) {
    const mems = (state.memories || []).filter((m) => sharedMoment(m, id));
    const meeting = mems.find((m) => m.kind === 'meeting' && (m.who || []).includes(id));
    const member = state.party?.members?.[id];
    const fights = mems.filter((m) => m.kind === 'combat' && m.fight && (m.fight.allies || []).includes(id));
    // .279 (GPT-278-03): of each fight the viewer knows what fell inside their own part of it (fight.when: joined a
    // fight under way, left it early or died; fight.fate_at: when each fate fell). A record from before .279 has no
    // such spans: as before, the whole fight
    const saw = (m, other) => {
        const r = m.fight.fate_at?.[other];
        if (r == null) return true;
        const [from, to] = m.fight.when?.[viewer] || [null, null];
        return (from == null || r >= from) && (to == null || r <= to);
    };
    const fell = new Set(), fled = new Set();
    for (const m of fights) for (const [who, fate] of Object.entries(m.fight.fates || {})) {
        if (who === id || who === 'pc' || !(m.fight.allies || []).includes(who) || !saw(m, who)) continue;
        if (fate === 'died') fell.add(who);
        else if (fate === 'fled') fled.add(who);
    }
    const ownFates = fights.map((m) => m.fight.fates?.[id]).filter(Boolean);
    const contracts = [];
    for (const q of Object.values(state.quests || {})) {
        if (q.kind !== 'guild_contract') continue;
        const worked = Object.values(q.party_work || {}).flat().includes(id) || (q.standard_workers || []).includes(id);
        const saw = state.knowledge?.[id]?.[`f.pc.completed.${q.id}`]?.source === 'witnessed';
        if (!worked && !saw) continue;
        // the share is the person's own (a payment to someone else only when that person saw the settlement: not here)
        const paid = Object.values(state.party?.claims || {}).filter((c) => c.who === id && (c.source === q.id || c.quest === q.id)).reduce((n, c) => n + (c.paid || 0), 0);
        contracts.push({ quest: q.id, title: q.title, worked, sawTurnIn: saw, ownShare: paid || null });
    }
    const wounds = currentFacts(state, (f) => f.s === id && ['injury', 'wound'].includes(f.p) && f.visibility !== 'secret').map((f) => String(f.o));
    const turningPoints = mems.filter((m) => (m.importance ?? 5) >= 8 && (m.who || []).includes(id) && m.kind !== 'combat');
    const personal = mems.filter((m) => personalMoment(m, id));
    // .281 Etappe 8 (F5a Teil B, Fable .279 W14): the fields nobody read are gone: viewer (the parameter stays), the
    // last fight's minute and the open agreements (a search through every thread on each call; the card and the person
    // view read agreementsWith). ownFled stays: the person's own knowledge of their flight (GPT-278-03), asserted by
    // tests/v4/k279_gpt278.test.js
    return {
        met: meeting ? { minute: meeting.minute, place: firstPart(meeting.place) } : null,
        party: member ? { now: member.mode !== 'left' ? member.mode : null, spans: spansOf(member) } : null,
        fights: fights.length ? { count: fights.length, places: [...new Set(fights.map((m) => firstPart(m.place)).filter(Boolean))], boss: fights.some((m) => (m.fight.bosses || []).some((b) => saw(m, b))),
            fell: [...fell], fled: [...fled], ownFled: ownFates.includes('fled'), nearDeath: fights.some((m) => (m.fight.near_death || []).includes(id)) } : null,
        contracts, wounds, turningPoints, lastPersonal: personal.at(-1) || null,
    };
}

/**
 * The history as one line: 'card' (the narrator's card, ≤ 200 characters: the person's side), 'short' (≤ 80: the
 * companion block, the arrival card, KNOWN PEOPLE), 'player' (Alaric's side for #npc and the person card, ≤ 400). Names: the
 * names the viewer knows (memoryText for Alaric; the others' names as the record has them for the narrator, as Alaric
 * knows them for the player).
 */
export function historyText(state, id, h = sharedHistory(state, id), { form = 'card', name = null } = {}) {
    const label = name || ((x) => state.entities[x]?.known_name || state.entities[x]?.name || entityLabel(state, x));
    const parts = [];
    const short = form === 'short';
    // the first meeting: on the narrator's card only when no time in his party says more (it began there mostly)
    if (h.met && !short && (form === 'player' || !h.party)) parts.push(`met ${dayOf(h.met.minute)}${h.met.place ? ` at ${h.met.place}` : ''}`);
    if (h.party) {
        const first = h.party.spans[0]?.from, last = h.party.spans.at(-1);
        const since = first?.minute != null ? ` since ${dayOf(first.minute)}` : '';
        if (h.party.now) parts.push(short ? null : `in his party${since}${h.party.spans.length > 1 ? ` (${h.party.spans.length} times)` : ''}`);
        else parts.push(`travelled in his party${first?.minute != null ? ` ${dayOf(first.minute)}${last?.to?.minute != null && dayOf(last.to.minute) !== dayOf(first.minute) ? `–${dayOf(last.to.minute)}` : ''}` : ''}`);
    }
    if (h.fights) {
        const f = h.fights;
        let t = `${f.count} fight${f.count > 1 ? 's' : ''} at his side`;
        if (!short && f.places.length) t += ` (${f.places.slice(0, 2).join(', ')})`;
        if (f.boss) t += ', the boss among them';
        if (f.fell.length) t += `; ${f.fell.map(label).join(', ')} fell`;
        if (!short && f.fled.length) t += `; ${f.fled.map(label).join(', ')} fled`;
        if (!short && f.nearDeath) t += '; came near death once';
        parts.push(t);
    }
    const contracts = short ? h.contracts.slice(-1) : h.contracts.slice(-2);
    for (const c of contracts) parts.push(`${c.title}: ${c.worked ? 'worked' : 'saw his turn-in'}${c.worked && c.sawTurnIn && !short ? ', saw his turn-in' : ''}${!short && c.ownShare ? `, own share ${c.ownShare} gold` : ''}`);
    // a person's wounds are on the narrator's card (their own); the player sees what Alaric knows of them elsewhere
    if (!short && form !== 'player' && h.wounds.length) parts.push(`own wounds: ${h.wounds.slice(-2).join('; ')}`);
    const line = parts.filter(Boolean).join('; ');
    // the player's view (#npc, the person card) has no prompt to fit: it is cut only where a page would run over
    const max = short ? 80 : form === 'player' ? 400 : 200;
    return line.length > max ? `${line.slice(0, max - 1)}…` : line;
}

// ------------------------------------------------------------------------------------------------ .281 C-1 regard
/** .281 Etappe 11 (C-1, Fachplan C §4.3; ENT-88): the closed facets of a regard note – a technical sorting, never a value. */
export const REGARD_FACETS = Object.freeze(['trust', 'distrust', 'respect', 'contempt', 'gratitude', 'resentment', 'warmth', 'coolness', 'attraction', 'rivalry', 'fear', 'obligation']);
const OPPOSITE_FACET = { trust: 'distrust', distrust: 'trust', respect: 'contempt', contempt: 'respect', gratitude: 'resentment', resentment: 'gratitude', warmth: 'coolness', coolness: 'warmth' };
/**
 * .281 Etappe 11 (C-1, Fachplan C §4.3; ENT-88, ENT-95, ENT-145, ENT-147): how this person regards Alaric, from the
 * notes on the memories of the moments that showed it (memory.regard: theirs alone, never another's), newest first: at
 * most two of different facets as they stand now (ambivalence stays: respect beside resentment); a newer note of the
 * opposite facet makes the older one history (earlier); an older note of the same facet is what the newer one says
 * again. Time alone changes nothing. Never a sum, a score or a number. A projection: a revision that takes the memory
 * away takes its note with it.
 * @returns {{now: Array<{facet: string, note: string, minute: number, memory: object}>, earlier: object|null}}
 */
/**
 * .282 K4 (S9, GPT-281-E11-07/C.3): does a newer note of the opposite facet overcome an older one? Only in the same matter:
 * a newer general note (no matter of its own beyond the facet: "distrusts him", "trusts him now") overcomes any older
 * opposite; otherwise the two must share a word of their matter ("doubts his honesty" / "trusts his honesty"). Doubts
 * about his payment and trust in his knowledge of herbs stand side by side. The facet's own words are no matter.
 */
const FACET_STEMS = ['trust', 'distrust', 'respect', 'contempt', 'grat', 'resent', 'warm', 'cool', 'attract', 'rival', 'fear', 'oblig', 'doubt'];
const matterOf = (note) => new Set(sig(note).filter((w) => !STOP.has(w) && !FACET_STEMS.some((f) => w.startsWith(f))).map((w) => (w.length > 4 ? w.replace(/(?:ing|ed|es|s)$/, '') : w)));
export function overcomes(newer, older) {
    if (OPPOSITE_FACET[newer?.facet] !== older?.facet) return false;
    const a = matterOf(newer.note), b = matterOf(older.note);
    return !a.size || [...a].some((w) => b.has(w));
}
export function regardOf(state, holder) {
    const notes = (state.memories || []).filter((m) => m.regard?.holder === holder && (m.regard.toward ?? 'pc') === 'pc')
        .map((m, i) => ({ facet: m.regard.facet, note: m.regard.note, minute: m.minute ?? 0, turn: m.turn ?? 0, i, memory: m }))
        .sort((a, b) => b.minute - a.minute || b.turn - a.turn || b.i - a.i);
    const now = [];
    let earlier = null;
    for (const n of notes) {
        if (now.some((x) => x.facet === n.facet) || (earlier && earlier.facet === n.facet)) continue;
        if (now.some((x) => overcomes(x, n))) { earlier ||= n; continue; }
        if (now.length < 2) now.push(n);
    }
    return { now, earlier };
}
/**
 * The regard notes one by one, from the holder's side (his name only as they know it): the current ones, then the overcome
 * one as earlier. .281 Etappe 11 (C-3): the invitation's regard reads them as they are (party_actions.js).
 */
export function regardLines(state, holder, r = regardOf(state, holder)) {
    const one = (n) => `${n.facet} – ${memoryText(state, { text: n.note, seen: n.memory.seen }, holder)} (${dayOf(n.minute)})`;
    return [...r.now.map(one), ...(r.earlier ? [`earlier: ${one(r.earlier)}`] : [])];
}
/** The regard notes as the card's one line, from the holder's side (his name only as they know it), or ''. */
export function regardText(state, holder, r = regardOf(state, holder)) {
    return regardLines(state, holder, r).join('; ');
}
// ------------------------------------------------------------------------------------------------ .281 C-3 companions
/**
 * .281 Etappe 11 (C-3, Fachplan C §4.9 step 3.2; ENT-146, GPT-C-05): this person's latest shown change of mind about
 * Alaric – the memory id of the newest note whose facet overcame the opposite facet that stood (resentment, then
 * gratitude: regardOf keeps the older one as earlier), or null. A note of a new facet (ambivalence adds) or of the same
 * one (it says it again) is no change of mind; time alone is none either. Read by the invitation's situation key only.
 */
export function regardTurn(state, holder) {
    const notes = (state.memories || []).map((m, i) => ({ m, i })).filter(({ m }) => m.regard?.holder === holder && (m.regard.toward ?? 'pc') === 'pc')
        .sort((a, b) => (a.m.minute ?? 0) - (b.m.minute ?? 0) || (a.m.turn ?? 0) - (b.m.turn ?? 0) || a.i - b.i);
    const stands = [];
    let turn = null;
    for (const { m } of notes) {
        // .282 K4 (S9): only an opposite note of the same matter is a change of mind (overcomes above)
        const over = stands.filter((x) => overcomes(m.regard, x));
        if (over.length) { for (const x of over) stands.splice(stands.indexOf(x), 1); turn = m.id ?? `${m.turn ?? 0}:${m.minute ?? 0}`; }
        stands.push(m.regard);
    }
    return turn;
}
/**
 * .281 Etappe 11 (C-3, Fachplan C §4.8; ENT-97, ENT-147): a person's own concern – their current agenda fact as the story
 * established it, never a secret one and never one that ended (o "none"), or null. A goal of theirs: never a task, private
 * quest, reward, errand or authority to trade, spend or learn for Alaric (nothing mechanical reads it). Read by the card
 * line "own concern", the companion block, the hint slot's agenda source and the invitation.
 */
export function ownConcern(state, id) {
    return truth(state, id, 'agenda').filter((f) => f.visibility !== 'secret' && String(f.o ?? '').trim() && normText(f.o) !== 'none').at(-1) || null;
}

// ------------------------------------------------------------------------------------------------ .281 C-2 plans
const PLAN_RANK = { concrete: 0, habit: 1, possibility: 2 };
/**
 * .281 Etappe 11 (C-2, Fachplan C §4.6, §8.1; ENT-91, ENT-139): the open plans (thread kind plan) for this place at this
 * minute – a plan for the place or for a place it lies in (the Two Stools' plan is there for its back room; a town's for
 * every place of it) whose window holds the minute, or that has none (a habit, a possibility without a time); a plan whose
 * time is over is history and none of them. Each with its people who are alive (the order its report gave them). What
 * it gives is a preference for who may be met there, never presence, movement or a schedule: the story shows them, or it
 * does not. Firmest first (concrete, habit, possibility), then the newest, then the id.
 * @returns {Array<{id: string, thread: object, who: string[], mode: string, window: object|null}>}
 */
export function plansAt(state, place, minute = state.clock?.minute ?? 0) {
    if (!place || !state.places?.[place]) return [];
    const up = new Set();
    for (let cur = place, i = 0; cur && state.places[cur] && i < 12; i += 1) { up.add(cur); cur = state.places[cur].parent; }
    return Object.values(state.threads || {}).filter((t) => t.kind === 'plan' && t.status === 'open' && up.has(t.recall_at)
        && (!t.window || (t.window.from <= minute && minute < t.window.to)))
        .map((t) => ({ id: t.id, thread: t, who: (t.who || []).filter((x) => x !== 'pc' && state.entities?.[x]?.kind === 'npc' && statusOf(state, x) !== 'dead'), mode: t.mode || 'possibility', window: t.window || null }))
        .filter((p) => p.who.length)
        .sort((a, b) => (PLAN_RANK[a.mode] ?? 3) - (PLAN_RANK[b.mode] ?? 3) || (b.thread.updated?.turn ?? 0) - (a.thread.updated?.turn ?? 0) || String(a.id).localeCompare(String(b.id)));
}
/** .281 Etappe 11 (C-2): when a plan holds, in a card's words ("Day 2, evening"; "habit"; "possibility"). */
export const planWhen = (t) => (t.window ? `Day ${t.window.day}, ${t.window.part}${t.mode === 'concrete' ? '' : `; ${t.mode || 'possibility'}`}` : t.mode === 'habit' ? 'habit, no set time' : 'possibility, no set time');

/**
 * .278 C-0 (Fachplan C §4.5, C7-A): how much this person matters for picking context, a level and nothing else (no
 * score, nothing shown, never a reason for a hint): 4 a companion now, 3 important (once in his party, a turning point,
 * an open agreement), 2 known (his name for them, an anchor, a personal moment), 1 met, 0 background.
 * .281 Etappe 11 (C-1, §4.5 level 3): a regard note of theirs makes them important as well.
 */
export function salience(state, id, index = null) {
    const member = state.party?.members?.[id];
    if (member && member.mode !== 'left' && statusOf(state, id) !== 'dead') return 4;
    // .281 Etappe 8 (F5a Teil B, Fable V6): the person selection reads the same features from one pass for everyone
    // (personIndex); alone, they are read for this person as before
    const f = index ? index.of(id) : salienceFeatures(state, id);
    if (member || f.turning || f.agreement || f.regard) return 3;
    const e = state.entities[id];
    if ((e?.known_name ?? e?.name) || ['voice', 'manner', 'interest'].some((p) => truth(state, id, p).length) || f.personal) return 2;
    return f.met ? 1 : 0;
}
/** The memory and thread features of salience for one person (their shared memories with Alaric, an open agreement). */
function salienceFeatures(state, id) {
    const mems = (state.memories || []).filter((m) => sharedMoment(m, id));
    return {
        met: mems.length > 0,
        turning: mems.some((m) => (m.importance ?? 5) >= 8 && (m.who || []).includes(id) && m.kind !== 'combat'),
        personal: mems.some((m) => personalMoment(m, id)),
        agreement: Object.values(state.threads || {}).some((t) => ['promise', 'debt'].includes(t.kind) && t.status === 'open' && (t.who || []).includes('pc') && (t.who || []).includes(id)),
        regard: (state.memories || []).some((m) => m.regard?.holder === id),
    };
}

/**
 * .281 Etappe 8 (F5a Teil B; Fachplan F §3.3.4 "erst bewerten, dann Text bauen", Fable .279 V6): the cheap features of
 * every person from ONE pass over the memories and one over the threads: their history as Alaric witnessed it (what
 * KNOWN PEOPLE reads: the memories he witnessed that name them) and the features of salience. Nothing is rendered.
 */
export function personIndex(state, { includeHistory = true } = {}) {
    const history = new Map(), feats = new Map();
    const feat = (id) => feats.get(id) || feats.set(id, { met: false, turning: false, personal: false, agreement: false, regard: false }).get(id);
    for (const m of state.memories || []) {
        if (m.regard?.holder) feat(m.regard.holder).regard = true;
        if (includeHistory && (m.witnesses || m.seen || m.who || []).includes('pc')) {
            for (const id of new Set([...(m.who || []), ...(m.about || []), ...(m.witnesses || [])])) (history.get(id) || history.set(id, []).get(id)).push(m);
        }
        if (!shares(m, 'pc')) continue;
        const meaningful = isMeaningful(m);
        for (const id of new Set([...(m.who || []), ...(m.witnesses || [])])) {
            const f = feat(id);
            f.met = true;
            f.lastMet = m.minute;
            if (meaningful) f.lastShared = m;
            if ((m.importance ?? 5) >= 8 && (m.who || []).includes(id) && m.kind !== 'combat') f.turning = true;
            if (personalMoment(m, id)) f.personal = true;
        }
    }
    for (const t of Object.values(state.threads || {})) {
        if (!['promise', 'debt'].includes(t.kind) || t.status !== 'open' || !(t.who || []).includes('pc')) continue;
        for (const id of t.who) {
            const f = feat(id), old = f.latestAgreement;
            f.agreement = true;
            const newer = (t.updated?.turn ?? 0) - (old?.updated?.turn ?? 0);
            if (!old || newer > 0 || (!newer && String(t.id).localeCompare(String(old.id)) < 0)) f.latestAgreement = t;
        }
    }
    const none = Object.freeze({ met: false, turning: false, personal: false, agreement: false, regard: false });
    return { history: (id) => history.get(id) || [], of: (id) => feats.get(id) || none };
}

/**
 * Memory text as a given viewer remembers it. Memory texts refer to the PC as "{pc}"; a viewer who never learned
 * Alaric's name or never saw him remembers "the stranger" / "someone unseen" instead (no knowledge leaks).
 * viewer = null renders the narrator's (objective) version.
 */
export function memoryText(state, m, viewer = null) {
    const name = state.entities.pc?.name || 'Alaric';
    if (!String(m.text).includes('{pc}')) return m.text;
    let label = name;
    if (viewer && viewer !== 'pc') {
        // only a viewer who SAW Alaric in this moment can attribute it to him (by name if it knows the name)
        const saw = m.seen ? m.seen.includes(viewer) : true;
        // .277 (User21): the name this viewer actually knows him by: his given name, else only his surname
        const known = pcNamesKnown(state, viewer);
        label = !saw ? 'someone unseen' : known.given ? name : known.surname ? pcNameParts(state).surname : 'the stranger';
    }
    // .280 (Fable F10): a text stored before .280 may hold "{pc} Red" (his full name with only the given name replaced):
    // that is {pc} too, so the surname reaches nobody who does not know it
    const { surname } = pcNameParts(state);
    const text = surname ? m.text.replace(new RegExp(`\\{pc\\} ${escapeRe(surname)}\\b`, 'g'), '{pc}') : m.text;
    return text.split('{pc}').join(label);
}

/**
 * .277 (User21 R2-03): his own party here: members who have not left, present and alive. They go and hide with him: no
 * Stealth check is made against them, and his concealment is from the others, never from them.
 */
export function companionsHere(state) {
    return Object.values(state.party?.members || {}).filter((m) => m.mode !== 'left' && state.scene.present.includes(m.who)
        && state.entities[m.who] && state.entities[m.who].status !== 'dead').map((m) => m.who);
}

/** .277: who sees Alaric in a moment: the witnesses, or while he is hidden only he and his own party here. */
export function seenBy(state, witnesses, concealed = state.scene.concealed.includes('pc')) {
    if (!concealed) return witnesses.slice();
    const own = new Set(companionsHere(state));
    return ['pc', ...witnesses.filter((id) => id !== 'pc' && own.has(id))];
}

/**
 * Present, living entities (physical presence only; the dead and the absent are excluded). Present is not perceiving:
 * callers that grant knowledge or memories also drop NPCs that are unaware of the scene.
 */
export function perceivers(state) {
    return state.scene.present.filter((id) => state.entities[id] && state.entities[id].status !== 'dead');
}

export function entityLabel(state, id) {
    const e = state.entities[id];
    if (!e) return id;
    return e.name || (e.descriptors && e.descriptors[0] ? `the ${lookLabel(e)}` : id);
}

// the stored cut of a descriptor (delta.js, world.js: 40 characters)
const DESCRIPTOR_CUT = 40;
const TRAILING_SMALL_WORD = /\s+(?:the|a|an|and|or|of|with|at|in|on|to|by|for|from|its|his|her|their)$/i;
/**
 * The look of one without a name, for "the <look>". Online run 19.12.2026 (BERICHT.md 5.7; run1 calls 15–43, run2 calls
 * 59–78): a descriptor is stored cut at 40 characters and may bring its own article, so the facts the narrator read were
 * "the the biggest of them, heavy-shouldered, i status dead" and "the rat-shaped, two hand-spans long, wide ea". No second
 * article; a cut descriptor ends at a word boundary (its last word is whole where the traits, the whole description,
 * go on with a space or a mark), and at its last whole clause where the cut fell inside one.
 */
export function lookLabel(e, d = e?.descriptors?.[0]) {
    const raw = String(d ?? '').trim();
    let text = raw;
    // cut where the stored descriptor was (lookOf passes a look whose ref letter it dropped: a cut "…and a g" comes in
    // as 38 characters); a descriptor the whole description ends with is whole however long it is
    const cut = raw.length >= DESCRIPTOR_CUT || (!!raw && (e?.descriptors || []).some((x) => String(x).length >= DESCRIPTOR_CUT && lookText(x) === raw));
    const whole = String(e?.traits || '').toLowerCase();
    const told = !!raw && whole.startsWith(raw.toLowerCase());
    if (cut && !(told && whole.length === raw.length)) {
        const next = told ? whole.charAt(raw.length) : '';
        // shorter than the cut: lookText already dropped the cut word's one letter, its last word is whole
        const wordWhole = raw.length < DESCRIPTOR_CUT || (!!next && /[^\p{L}\p{N}'-]/u.test(next));
        if (!wordWhole) text = text.replace(/\s*[^\s,;:]*$/, '');
        const clauseWhole = /[,;:]$/.test(text) || (!!next && wordWhole && /[,;:.]/.test(next));
        text = text.replace(/[\s,;:]+$/, '');
        if (!clauseWhole && /[,;:]/.test(text)) text = text.replace(/[,;:][^,;:]*$/, '');
        while (TRAILING_SMALL_WORD.test(text)) text = text.replace(TRAILING_SMALL_WORD, '');
    }
    const bare = (x) => x.replace(/^(?:the|a|an)\s+/i, '').replace(/[\s,;:]+$/, '');
    return bare(text) || bare(raw);
}

/**
 * The look an entity is known by without its name: its first descriptor that is more than the name ("gate sergeant"
 * for Sergeant Hobb; never the ref "hobb" or "sergeant_hobb" that spells it), or null.
 */
export function lookOf(e) {
    const own = new Set(normText(e.name || '').split(' ').filter(Boolean));
    return (e.descriptors || []).map(lookText).find((d) => d && !normText(d).split(' ').every((w) => own.has(w))) || null;
}
// a descriptor as a look: a ref's index is no look ("rat_a", "rat_2" are a rat)
const lookText = (d) => String(d).replace(/[_.]+/g, ' ').replace(/\s*\d+$/, '').replace(/\s+[a-z]$/i, '').trim();

/**
 * How the player can name an entity: its name as far as the story has said it (known_name: the part said so far, ''
 * none yet; absent = all of it), else its look (Test 5 run: "Sergeant Hobb" and "Wick" came in a report a reply
 * before the story named them; see delta.js). Player views only: the narrator's own block keeps the name.
 */
export function playerLabel(state, id) {
    const e = state.entities[id];
    if (!e || e.known_name === undefined || e.known_name === null) return entityLabel(state, id);
    if (e.known_name) return e.known_name;
    const look = lookOf(e);
    return look ? `the ${lookLabel(e, look)}` : e.kind === 'creature' ? 'a creature' : 'a stranger';
}

/** Label for an entity id OR a content location/faction id (used when rendering facts). */
export function anyLabel(state, content, id) {
    const e = state.entities[id];
    // Patch 3 (live 18.10.2026: four wolves of one pack were each "the lean grey-brown wolves at the ivy-hung q" in the
    // facts the narrator and the extractor read): an unnamed creature that shares its look with another one is shown
    // with its scene handle ("Wolf B"). A view at read time; no record keeps it. The look compared is the one shown
    // (lookLabel ends a cut descriptor at its last whole clause: two wolves cut differently can read the same)
    if (e && !e.name && e.kind === 'creature' && e.descriptors?.[0]) {
        const look = normText(lookLabel(e));
        if (Object.values(state.entities).some((x) => x.id !== id && x.kind === 'creature' && !x.name && x.descriptors?.[0] && normText(lookLabel(x)) === look)) {
            return `${entityLabel(state, id)} (${sceneHandle(state, content, id)})`;
        }
    }
    if (e) return entityLabel(state, id);
    if (content) {
        const l = content.locations.get(id) || content.factions.get(id);
        if (l) return l.name;
    }
    return id;
}

/**
 * .282 K5 (E8-05): the label of the player's perspective in a line the narrator reads as established: a person whose
 * name the story has not said (or said only in part) by what Alaric knows (playerLabel), everyone else as anyLabel.
 * The narrator may hold hidden world knowledge, never as a name Alaric knows.
 */
export function perspectiveLabel(state, content, id) {
    const e = state.entities?.[id];
    if (e && e.kind === 'npc' && e.known_name != null && e.known_name !== e.name) return playerLabel(state, id);
    return anyLabel(state, content, id);
}

/** Human-readable proposition "s p o" with entity names. */
export function propText(state, prop, content = null, label = id => anyLabel(state, content, id)) {
    const s = label(prop.s);
    const o = String(prop.o).toLowerCase() === 'true' ? '' : label(prop.o);
    return `${s} ${String(prop.p).replace(/_/g, ' ')} ${o}`.trim();
}

// ------------------------------------------------------------------------------------------------ .281 person selection
/** A name or word of one as a whole word of a normalised text (the context builder's NOT HERE/AWAY/NAMED match). */
export function mentioned(label, text) {
    const l = normText(label);
    return l.length > 2 && new RegExp(`(^|[^a-z0-9])${l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`).test(text);
}
/** His own words for his party ("the others", "my group"): an absent companion of it is spoken of. */
export const PARTY_WORDS = /\b(?:party|companions?|comrades?|friends|the others|my (?:group|team|crew|people))\b/i;
/** The name Alaric knows a person by (Fachplan F §3.5: the narrator gets player knowledge for names): '' none yet. */
export const knownLabel = (e) => e?.known_name ?? e?.name ?? '';
const continuityWords = (text) => new Set(normText(text || '').split(/[^a-z0-9]+/).filter((w) => w.length >= 4));
const nameWordsOf = (text) => normText(text).match(/[\p{L}\p{N}]+/gu) || [];
const properWordsOf = (text) => new Set((String(text || '').match(/[\p{L}\p{N}]+/gu) || []).filter((w) => /^\p{Lu}/u.test(w)).map(normText));

/**
 * .281 Etappe 8 (F5a Teil B; Fachplan F §3.3.4, Fable .279 V6): who of the people Alaric knows by name and who are not
 * here is a continuity candidate, and how strongly: named in full (3), by a call name only one of them has and he heard
 * used (2), a history at this place (1). Scored from the person index alone; no history, card or text is built here.
 * @returns {Array<{id, score, salience}>} the candidates in rank order (score, then salience; ties in entity order)
 */
export function continuityCandidates(state, scan = '', index = personIndex(state)) {
    const places = new Set();
    for (let id = state.scene.at, seen = new Set(); id && !seen.has(id); id = state.places?.[id]?.parent) {
        seen.add(id);
        const p = state.places?.[id];
        if (p && !['realm', 'region', 'settlement'].includes(p.kind)) for (const w of continuityWords(p.name)) places.add(w);
    }
    // Compare complete words, including before punctuation and possessives. A partial personal name
    // is useful for recall only when a single known identity owns it. Recall never grants presence.
    const query = ` ${nameWordsOf(scan).join(' ')} `;
    const called = properWordsOf(scan);
    const people = Object.values(state.entities).filter((e) => e.kind === 'npc' && e.name);
    const frequency = new Map();
    for (const e of [...people, state.entities.pc].filter(Boolean)) {
        for (const word of new Set(nameWordsOf(knownLabel(e)))) frequency.set(word, (frequency.get(word) || 0) + 1);
    }
    const localOf = new Map(); // a memory's place is read once, however many people it names
    const local = (m) => (localOf.has(m) ? localOf.get(m) : localOf.set(m, [...continuityWords(m.place)].some((w) => places.has(w))).get(m));
    const out = [];
    for (const e of people) {
        if (e.known_name === '' || state.scene.present.includes(e.id)) continue;
        const label = knownLabel(e);
        const name = nameWordsOf(label);
        const history = index.history(e.id);
        const full = name.length && query.includes(` ${name.join(' ')} `);
        // A word of a name could be a title (Mother, Captain) or a surname shared by a family.
        // Prefer a call name the PC has already heard used independently of the full name.
        const short = !full && name.length > 1 && name.some((w) => w.length >= 3 && frequency.get(w) === 1 && called.has(w)
            && history.some((m) => properWordsOf(String(m.text || '').split(label).join(' ')).has(w)));
        const score = full ? 3 : short ? 2 : history.some(local) ? 1 : 0;
        if (score) out.push({ id: e.id, score, salience: salience(state, e.id, index) });
    }
    return out.sort((a, b) => b.score - a.score || b.salience - a.salience);
}

/**
 * The KNOWN PEOPLE line of one person (narrator continuity, Alaric's names; the memory as this person remembers it):
 * where Alaric last witnessed them, their status, bindings, plans and residence, their short history with him and
 * their latest personal moment. Built only for a selected person.
 */
export function continuityLine(state, id, index = personIndex(state)) {
    const w = witnessed(state, id, index);
    // .278 C-0 (Fachplan C §4.2, C10-B): their own short history with him and their latest personal moment, in place
    // of the last report of a fight (the history counts the fights)
    const h = sharedHistory(state, id);
    const together = historyText(state, id, h, { form: 'short' });
    const moment = h.lastPersonal || w.history.filter((m) => isMeaningful(m) && (m.kind !== 'combat' || !together)).at(-1);
    return `${knownLabel(state.entities[id])} [${id}] — NOT PRESENT; ${w.place}. ${w.facts}${together ? `; shared with Alaric: ${together}` : ''}${moment ? `; remembers: ${memoryText(state, moment, id)}` : ''}`;
}
/**
 * Where Alaric last witnessed a person (the latest memory of their history as he witnessed it) and their current status,
 * bindings, plans and residence (never a secret one): the part of the KNOWN PEOPLE line a NAMED card carries in v2.
 */
export function witnessed(state, id, index = personIndex(state)) {
    const history = index.history(id);
    const last = history.at(-1) || null;
    const facts = currentFacts(state, (f) => f.s === id && f.visibility !== 'secret' && ['status', 'bindings', 'plans', 'residence'].includes(f.p)).slice(-4);
    // .282 K5 (E8-05): a public fact is what the story showed; a private one he has no knowledge of stays the world's,
    // marked as such (the narrator may hold it, never as something Alaric knows)
    const hidden = (f) => (f.visibility || 'public') !== 'public' && !state.knowledge?.pc?.[f.id];
    return { history, last, place: `last witnessed at ${last?.place || 'unknown place'}${last ? ` (minute ${last.minute}, historical)` : ''}`,
        facts: facts.map((f) => `${f.p}: ${f.o}${hidden(f) ? ' (world, not known to Alaric)' : ''}`).join('; ') };
}

/**
 * Bounded narrator/extractor recall, not NPC knowledge or an assertion of current presence (KNOWN PEOPLE, the
 * extractor's KNOWN PERSON CONTINUITY). .281 Etappe 8 (F5a Teil B, Fable .279 V6): first rank every person by the cheap
 * features (continuityCandidates), then build the line for the few kept; until .280 the history, shared history and
 * text of every named absent person were built and all but three thrown away. The same people and lines as before.
 * opts: limit (3), exclude (ids that have a representation of their own in the selection)
 */
export function npcContinuity(state, scan = '', { limit = 3, exclude = null, index = personIndex(state) } = {}) {
    return continuityCandidates(state, scan, index).filter((x) => !exclude?.has(x.id)).slice(0, limit)
        .map((x) => ({ ...x, text: continuityLine(state, x.id, index) }));
}

/**
 * .281 Etappe 8 (F5a Teil B; Fachplan F §3.3.4, §3.5, §3.8; Fable .279 V6, W14; ENT-324, ENT-331, ENT-352): the ONE
 * person selection of the narrator's block ("Kontextplan v2") in place of the six channels for people who are not here
 * (NOT HERE, NAMED NOT PRESENT, KNOWN PEOPLE, AWAY, arrival cards, KNOWN AT) and of the scene order of the present.
 *
 * First the perspective (§3.5, before any ranking): of the people not here only those Alaric knows by a name
 * (known_name not ''), matched by that name; never one he has not met by name, never a name he does not know. Then
 * the cheap features of everyone at once (personIndex: one pass over memories and threads): addressed or acting here
 * (focus: the interlocutor score of context.js), companion, arrival (known_at of an authorized GO), named in his words
 * or the last reply, a history at this place, salience. Only then the few texts (continuity lines) are built.
 *
 * Each person has ONE level of representation:
 *   compact  the card of an addressed or acting person here (npc_compact)
 *   card     the full card of another person here (present; HERE NOW names them too) or of one named while elsewhere
 *            (named)
 *   short    a companion's line (companions: here, or AWAY when his words or the last reply speak of them), a known
 *            person's continuity line (npc_continuity, KNOWN PEOPLE) or an arrival's PEOPLE OF line (resolved; Arch-Paket 2)
 *   name     the NOT HERE line (where, mandatory): a person he speaks of by a word of their name who is elsewhere
 * NOT HERE is the mandatory guard of location (class P): a person named while elsewhere keeps it beside their card;
 * a companion has the AWAY line instead and an arrival their card (both never displaced).
 * @param {object} state
 * @param {{input?: string, lastReply?: string, focus?: string[], arrival?: string[], members?: string[], scored?: Array<{id}>, limit?: number}} turn
 * @returns {{people: Array<{id, level, source, why: string[], notHere?: true}>, order: string[], away: string[], named: string[], known: Array<{id, score, salience, text}>, notHere: string[]}}
 */
export function selectPeople(state, { input = '', lastReply = '', focus = [], arrival = [], members = [], scored = [], limit = 3 } = {}) {
    const index = personIndex(state);
    const scan = `${input} ${lastReply}`;
    const words = normText(scan);
    const people = [];
    const put = (id, level, source, why) => people.push({ id, level, source, why });
    // here: the addressed and acting first, then by the interlocutor score's order (salience, latest moment), the rest in
    // scene order (a packer that keeps the first cards of a long scene keeps the most relevant ones)
    const here = state.scene.present.filter((id) => id !== 'pc' && state.entities[id]);
    const rank = new Map(scored.map((x, i) => [x.id, i]));
    const order = [...here].sort((a, b) => (focus.includes(b) - focus.includes(a)) || ((rank.get(a) ?? Infinity) - (rank.get(b) ?? Infinity)) || here.indexOf(a) - here.indexOf(b));
    for (const id of order) {
        if (focus.includes(id)) put(id, 'compact', 'npc_compact', ['addressed or acting']);
        else if (members.includes(id)) put(id, 'short', 'companions', ['companion here']);
        else put(id, 'card', 'present', rank.has(id) ? ['present', 'interlocutor score'] : ['present']);
    }
    const taken = new Set(here);
    // Arch-Paket 2 (§13.5): an arrival is a PEOPLE OF line of his GO (PLAYER ACTIONS: resolved), no card; the one he
    // names in his message (whom he goes to see) has their full card besides (NAMED, below; §12.4.2)
    const sought = new Set(arrival.filter((id) => state.entities[id] && knownLabel(state.entities[id]) && mentioned(knownLabel(state.entities[id]), normText(input))).slice(0, 2));
    for (const id of arrival) { if (!sought.has(id)) put(id, 'short', 'resolved', ['PEOPLE OF the place of his GO']); taken.add(id); }
    // his party elsewhere: one AWAY line when his words or the last reply speak of them or of his party (as until .280),
    // or his message names them by a word of their name (the NOT HERE rule, which they no longer get besides)
    const party = PARTY_WORDS.test(scan);
    const inInput = ` ${normText(input || '').replace(/[^a-z0-9' ]+/g, ' ')} `;
    // .282 K11 (E8-06): a word of four letters, or the whole known name from three ("Tam")
    const wordIn = (label) => normText(label).split(' ').filter((w) => w.length >= 4).some((w) => inInput.includes(` ${w} `))
        || (normText(label).length >= 3 && inInput.includes(` ${normText(label)} `));
    const away = [];
    for (const m of Object.values(state.party?.members || {})) {
        if (m.mode === 'left' || taken.has(m.who) || !state.entities[m.who]) continue;
        taken.add(m.who); // an active companion has no other representation (C-0, ENT-140)
        if (statusOf(state, m.who) === 'dead') continue;
        const label = knownLabel(state.entities[m.who]);
        const calls = [label, label.split(' ')[0]].some((n) => mentioned(n, words));
        if (!party && !calls && !(label && wordIn(label))) continue;
        away.push(m.who);
        put(m.who, 'short', 'companions', [party && !calls ? 'his party spoken of' : 'named while away']);
    }
    // perspective first: the people he knows by a name, matched by that name
    const known = Object.values(state.entities).filter((e) => e.kind === 'npc' && e.name && e.known_name !== '' && !taken.has(e.id));
    const named = [...sought, ...known.filter((e) => mentioned(knownLabel(e), words)).map((e) => e.id)].slice(0, 3);
    for (const id of named) { put(id, 'card', 'named', [sought.has(id) ? 'named; of the place of his GO (PEOPLE OF)' : 'named while elsewhere']); taken.add(id); }
    const continuity = npcContinuity(state, scan, { limit, exclude: taken, index });
    for (const x of continuity) { put(x.id, 'short', 'npc_continuity', [['', 'history here', 'call name', 'named in full'][x.score]]); taken.add(x.id); }
    // NOT HERE (mandatory): a person he speaks of by a word of the name he knows who is elsewhere and alive
    const notHere = known.filter((e) => e.status !== 'dead' && !arrival.includes(e.id) && wordIn(knownLabel(e))).slice(0, 3).map((e) => e.id);
    for (const id of notHere) {
        const p = people.find((x) => x.id === id);
        if (p) p.notHere = true;
        else put(id, 'name', 'where', ['spoken of while elsewhere']);
    }
    return { people, order, away, named, known: continuity, notHere, index };
}
