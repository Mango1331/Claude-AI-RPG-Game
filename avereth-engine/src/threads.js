// Story threads (Patch 2, live run of 18.10.2026: ten open threads, none ever closed). A thread has an id the engine
// gives it, never one derived from its words: the extractor and the V3 narrator update or resolve a thread by that id,
// and a new wording of a matter the record already holds is that matter, not a new thread. What a thread is about
// decides how long it stays current: a sign or a local threat (a sound, fresh tracks, a pack on the ridge) belongs to
// the place and the hours it was seen in, and fades from the scene when Alaric is elsewhere and time has passed;
// mysteries, promises, debts, rumours and deadlines stay until the story settles them. Fading is a view, never an
// event: nothing is closed by it, the journal keeps it, and it is current again when he comes back. Only a reply that
// shows the matter settled resolves a thread.
import { narratedEvent } from './v4/narration_evidence.js';
import { hallOf } from './v4/domain.js';
import { normText, tokenize } from './util.js';

/** Kinds that belong to their place and hours (fade); every other kind lasts until resolved. */
export const LOCAL_KINDS = new Set(['sign', 'threat']);
const FADE_AWAY_MIN = 6 * 60; // a local thread elsewhere and older than this has faded
const FADE_ANY_MIN = 3 * 24 * 60; // a local thread older than this has faded anywhere

/** A fresh engine id: thread.t<turn>.<n>. */
export function newThreadId(state) {
    let n = 1;
    while (state.threads[`thread.t${state.turn}.${n}`]) n += 1;
    return `thread.t${state.turn}.${n}`;
}

const words = (text) => new Set(tokenize(text).filter((w) => w.length > 2));

/** Share of the smaller set's words found in the other (0..1). */
function overlap(a, b) {
    const A = words(a);
    const B = words(b);
    if (!A.size || !B.size) return 0;
    let hit = 0;
    for (const w of A) if (B.has(w)) hit += 1;
    return hit / Math.min(A.size, B.size);
}

/**
 * The open thread a report without an id means: the same words, or a rewording that shares most of its words, and in
 * either case its kind (or one of the two kinds unknown). Null when none is clearly that matter.
 * .173 (GPT review of .172, P2): the parties must fit as well, and exactly one thread may fit:
 * - a report with parties fits a thread whose parties include every reported one (all of them, or a part when World
 *   left Alaric out because nobody of it is here); a thread of other parties never fits because one person is in both
 *   ("Tam and Bess" is no "Alaric and Tam"), so a new party joins a thread only by its id; a thread without parties
 *   (older than E2-B) fits only by its exact words;
 * - a report without parties fits any thread by its exact words, by a rewording only a thread without parties;
 * - two threads fitting by their exact words are ambiguous (`ambiguous`: their ids): none is taken.
 */
export function findThread(state, text, kind = null, who = null) {
    const t = normText(text);
    const parties = Array.isArray(who) && who.some((x) => x !== 'pc') ? [...new Set(who)] : null;
    const open = Object.values(state.threads).filter((x) => x.status === 'open' && (!kind || !x.kind || x.kind === kind));
    const fits = (x) => !parties || !x.who || parties.every((p) => x.who.includes(p));
    const exact = open.filter((x) => normText(x.text) === t && fits(x));
    if (exact.length > 1) return { thread: null, ambiguous: exact.map((x) => x.id) };
    if (exact.length === 1) return { thread: exact[0] };
    const near = open.filter((x) => (parties ? !!x.who : !x.who) && fits(x) && overlap(x.text, text) >= 0.6);
    return { thread: near.length === 1 ? near[0] : null };
}

/** The thread findThread names, or null (also when it is ambiguous). */
export function matchThread(state, text, kind = null, who = null) {
    return findThread(state, text, kind, who).thread;
}

/** The area a place belongs to: its settlement, else its outermost place below the realm (a wild area). */
export function areaOf(state, id) {
    let cur = id;
    let area = id;
    for (let i = 0; i < 12 && cur && state.places?.[cur]; i++) {
        const p = state.places[cur];
        if (p.kind === 'settlement') return cur;
        if (p.kind === 'realm') break;
        area = cur;
        cur = p.parent;
    }
    return area;
}

/** Where Alaric is, for a thread's place: the V4 node, else the V3 location. */
const hereOf = (state) => (state.scene.at ? state.scene.at : state.scene.location);

/** Is this open thread about the place Alaric is in now (same area)? */
export function threadHere(state, t) {
    if (!t.at) return false;
    const here = hereOf(state);
    if (!here) return false;
    if (t.at === here) return true;
    return !!state.places?.[t.at] && areaOf(state, t.at) === areaOf(state, here);
}

// .281 Etappe 11 (C-2, Fachplan C §4.6; ENT-91, ENT-139): a plan's window. The parts of a day are the clock's own words
// (util.js formatClock: early morning and morning are one morning here); night runs on to five in the morning after it
export const PLAN_PARTS = Object.freeze(['morning', 'midday', 'afternoon', 'evening', 'night']);
const PART_MIN = { morning: [5 * 60, 12 * 60], midday: [12 * 60, 14 * 60], afternoon: [14 * 60, 18 * 60], evening: [18 * 60, 21 * 60], night: [21 * 60, 29 * 60] };
/**
 * The window {day, part} a plan's people named, in the record's minutes: {day: the calendar day (Day 1 = the first), part,
 * from, to}, counted from the day of `minute` (the reply's clock), or null when it is no window.
 */
export function planWindow(w, minute) {
    if (!w || typeof w !== 'object' || !Number.isInteger(w.day) || w.day < 0 || !PART_MIN[w.part]) return null;
    const day = Math.floor((minute ?? 0) / 1440) + w.day;
    return { day: day + 1, part: w.part, from: day * 1440 + PART_MIN[w.part][0], to: day * 1440 + PART_MIN[w.part][1] };
}
/** Is this plan's time over (a window that has ended)? A plan without a window (a habit) never runs out by time. */
export const planPast = (state, t) => t.kind === 'plan' && !!t.window && Number.isFinite(t.window.to) && (state.clock?.minute ?? 0) >= t.window.to;

/** An open thread that still matters now: every lasting one; a local one here, or recent. */
export function threadCurrent(state, t) {
    if (t.status !== 'open') return false;
    // .281 Etappe 11 (C-2, ENT-91): a plan whose time is over is history; nothing follows from it (no event: a view)
    if (planPast(state, t)) return false;
    if (!LOCAL_KINDS.has(t.kind)) return true;
    const age = state.clock.minute - (t.updated?.minute ?? t.since?.minute ?? 0);
    if (age >= FADE_ANY_MIN) return false;
    return threadHere(state, t) || age < FADE_AWAY_MIN;
}

/** The open threads that matter now, the ones of this place first, then the latest. */
export function currentThreads(state) {
    const rank = (t) => (threadHere(state, t) ? 1 : 0);
    return Object.values(state.threads).filter((t) => threadCurrent(state, t))
        .sort((a, b) => rank(b) - rank(a) || (b.updated?.minute ?? 0) - (a.updated?.minute ?? 0));
}

/**
 * A thread by the id a reply gives for it: its own ("thread.t10.1") or that without the "thread." prefix ("t10.1"), as
 * the extractor gave it in the live test of 22.10.2026 07:49 (Patch 8.4.2); always the thread that exists, never a new one.
 */
export function threadById(state, id) {
    const key = String(id);
    return state.threads[key] || state.threads[`thread.${key}`] || (key.startsWith('thread.') ? state.threads[key.slice(7)] : null) || null;
}

const AGREEMENTS = new Set(['promise', 'debt']);
// .278 C-0: the kinds whose words an update keeps; .281 Etappe 11 (C-2): a plan joins them. What changes them is the
// report's typed changed (Fable .279 F12, ENT-309): until .280 a list of words in the update decided it ("has not moved
// from the Guild hall" replaced the meeting point, "wants to meet at the mill at midnight" did not)
const KEEPS = new Set(['request', 'plan']);
/**
 * Does the text name this person? Their name or known name does; their role word (first descriptor) only when it is
 * theirs alone: no other living person of the record has it, and the text names no other person by name (.178, GPT
 * review §3.1: "the clerk" of two clerks, or "the other clerk Bess", is not the absent clerk).
 */
function namedIn(state, id, text) {
    const e = state.entities?.[id];
    const words = ` ${normText(text)} `;
    const said = (x) => typeof x === 'string' && !!x.trim() && words.includes(` ${normText(x)} `);
    if ([e?.name, e?.known_name].some(said)) return true;
    const role = e?.descriptors?.[0];
    if (!said(role)) return false;
    const r = ` ${normText(role)} `;
    const others = Object.values(state.entities || {}).filter((x) => x.id !== id && x.kind === 'npc' && x.status !== 'dead');
    const sameRole = (x) => [x.descriptors?.[0], x.role].some((d) => typeof d === 'string' && !!d.trim() && (` ${normText(d)} `.includes(r) || r.includes(` ${normText(d)} `)));
    return !others.some((x) => sameRole(x) || [x.name, x.known_name].some(said));
}

/**
 * The events for one reported thread {id?, text, kind, status, resolution?}, or a reason it cannot apply.
 * @returns {{events: object[], accepted?: string, reject?: string}}
 */
function deliveredReport(state, agreement, resolution, prose) {
    if (agreement.kind !== 'promise' || !resolution || !prose) return false;
    // A promised notification is fulfilled at its recipient. A separate rescue, debt or
    // reward never follows from it. Require a distinct topic, present recipient and delivery.
    const recipient = /\b(?:tell|inform|notify)\s+(?:the\s+)?([\w'-]+)|\b(?:the\s+)?([\w'-]+)(?: in (?:the )?\w+)?\s+(?:be|must be|should be)\s+(?:told|notified|informed)\b/i.exec(agreement.text);
    if (!recipient) return false;
    const target = normText(recipient[1] || recipient[2]);
    const intent = normText(state.last?.input);
    if (!tokenize(intent).includes(target) || !/\b(?:tell|notify|inform|report|let .{1,40} know)\b/.test(intent)) return false;
    const topics = (agreement.text.match(/\b[A-Z][a-z'-]{2,}\b/g) || []).filter(w => !['The','Tell','Inform','Notify','Alaric'].includes(w) && normText(w) !== target);
    const informed = Object.values(state.facts || {}).filter(f => !f.until && f.since?.turn === state.turn && /^(?:informed|notified)$/.test(f.p) && state.scene.present.includes(f.s));
    return informed.some(f => {
        const entity = state.entities[f.s];
        const role = normText(entity?.descriptors?.[0] || '');
        const localRecipient = target === 'guild' ? hallOf(state, state.scene.at) && /\b(?:clerk|registrar|receptionist)\b/.test(role)
            : [entity?.name, entity?.known_name, role].filter(Boolean).some(n => normText(n) === target);
        if (!localRecipient || !namedIn(state, f.s, resolution.replace(/[^\w' -]+/g, ' ')) || !normText(resolution).includes(target)) return false;
        return prose.split(/[.!?\n]/).some(sentence => {
            const act = /\b(?:he|alaric)\s+(?:told|informed|notified|reported to)\s+(?:her|him|them|the \w+)\b/i.exec(sentence);
            return act && narratedEvent(prose, act[0]).ok && topics.some(w => [sentence, resolution, f.o].every(x => words(x).has(tokenize(w)[0])));
        });
    });
}

export function threadEvents(state, th, { at, src, place = null, prose = '' }) {
    if (!th || !th.text) return { events: [], reject: 'thread needs text' };
    let cur = null;
    if (th.id) {
        cur = threadById(state, th.id);
        if (!cur) return { events: [], reject: `unknown thread ${th.id}` };
    } else {
        const found = findThread(state, th.text, th.kind || null, th.who || null);
        // .173: several threads of these words fit: none is updated or settled by chance
        if (found.ambiguous) return { events: [], reject: `ambiguous thread: ${found.ambiguous.length} open threads fit these words (${found.ambiguous.join(', ')}); give its id` };
        cur = found.thread;
    }
    // Hearsay can update the situation without settling the underlying matter.
    const reported = !!th.reporter || (th.kind === 'rumor' && cur && cur.kind !== 'rumor');
    const status = th.status === 'resolved' && !reported ? 'resolved' : 'open';
    if (!cur && status === 'resolved') return { events: [], reject: 'cannot resolve an unknown thread' };
    // K5 / D1 (pilot 01 B3/B4, .177): an agreement keeps what it was agreed as. Its id reports it, never another matter:
    // a report naming someone else as its party is none of it (T58: Muller's debt to Hesse under the id of his promised
    // copper; T61: a second carter id); its settlement needs one of its own people here or named in the report (its id
    // and a copy of its parties are no proof). What cannot be told apart deterministically (another matter of the same
    // people) stays the extractor's.
    const agreement = cur && AGREEMENTS.has(cur.kind);
    // .282 K4 (GPT-281-E11-02): a plan keeps its people as an agreement does: an update, its settlement or a new intention
    // under its id comes from the same people (or the one who passed it on, reported); a settled plan stays history – a new
    // intention is a plan of its own (id null)
    if (cur?.kind === 'plan' && th.id && cur.status === 'resolved' && status === 'open' && !reported)
        return { events: [], reject: `thread identity: ${cur.id} is a settled plan; a new intention is a plan of its own (id null)` };
    if ((agreement || cur?.kind === 'plan') && th.id && !reported) {
        const stored = (cur.who || []).filter((x) => x !== 'pc');
        const reported = (Array.isArray(th.who) ? th.who : []).filter((x) => x !== 'pc');
        const others = reported.filter((x) => !stored.includes(x));
        if (stored.length && others.length) return { events: [], reject: `thread identity: ${cur.id} is the agreement of ${stored.join(', ')}; a report naming ${others.join(', ')} is another matter (a new thread, id null)` };
        if (status === 'resolved' && stored.length && !stored.some((x) => (state.scene?.present || []).includes(x) || namedIn(state, x, `${th.text || ''} ${th.resolution || ''}`)) && !deliveredReport(state, cur, th.resolution, prose)) {
            return { events: [], reject: `thread identity: ${cur.id} is settled only with one of its parties (${stored.join(', ')}) here or named` };
        }
    }
    if (cur && cur.status === 'resolved' && status === 'resolved') return { events: [] };
    // .281 Etappe 11 (C-2; Fable .279 F12, ENT-309): a change of a request's or a plan's place, time or terms is the report's
    // typed changed, which the world applier has checked (a party of the matter, or its reporter, says it in this reply:
    // src/v4/world.js), never a reading of the update's words. A changed plan is settled as changed and its new place and
    // time are a plan of their own (Fachplan C §4.6, P-06); a request changes where it stands
    const changed = !!cur && KEEPS.has(cur.kind) && cur.status === 'open' && th.changed === true && th.status !== 'resolved';
    if (changed && cur.kind === 'plan') return planChanged(state, cur, th, { at, src, place });
    const id = cur?.id || newThreadId(state);
    // a resolution keeps the matter's words and adds how it ended; an update may say it better, an agreement's never
    // (D1: its words are what was agreed; a later report's wording is not taken over)
    // .278 C-0 (Fachplan C §4.6, C5-B, ENT-139): a request keeps what was asked, as an agreement keeps what was agreed: its
    // words (the place, the time and the conditions in them) and its place to recall; a later wording without a change
    // the story shows is kept beside it as the latest update (.281: so does a plan). Only a typed change replaces the words
    // and, when it names them, the place and the time
    const kept = !!cur && KEEPS.has(cur.kind) && status === 'open' && !reported && !changed && normText(String(th.text)) !== normText(cur.text);
    const update = kept ? { text: String(th.text), by: th.reporter || null, at, source: src, kind: 'update' } : null;
    const report = changed && reported ? { text: String(th.text), by: th.reporter, at, source: src, kind: 'change' }
        : update || (reported && (cur || th.reporter) ? {text:String(th.resolution || th.text), by:th.reporter || null, at, source:src} : cur?.report);
    if (cur?.status==='resolved' && reported) return {events:[]};
    const text = !changed && (status === 'resolved' || agreement || reported || kept) && cur ? cur.text : String(th.text);
    // NPC E2-B (R7): the parties of an agreement stay with it: an update adds parties, never drops one; a resolution
    // keeps them; a thread without parties gets them by its id or its exact words only (matchThread)
    const parties = !(reported && cur) && Array.isArray(th.who) && th.who.length ? th.who : null;
    const who = cur?.who ? [...new Set([...cur.who, ...(parties || [])])].slice(0, 3) : parties ? [...new Set(parties)].slice(0, 3) : null;
    const thread = {
        id, text, kind: cur?.kind || th.kind || 'mystery', status, since: cur?.since || at, updated: at, source: cur?.source || src,
        at: cur?.at ?? place ?? null,
        ...(cur?.recall_at || th.recall_at ? { recall_at: changed && th.recall_at ? th.recall_at : cur?.recall_at || th.recall_at } : {}),
        // .281 Etappe 11 (C-2): the time a request or plan names (in minutes: planWindow), how firm a plan is and its people's
        // words stay with it as its place does
        ...(cur?.window || th.window ? { window: changed && th.window ? th.window : cur?.window || th.window } : {}),
        ...((cur?.kind || th.kind) === 'plan' ? { mode: cur?.mode || th.mode || 'possibility', ...(cur?.quote || th.quote ? { quote: cur?.quote || th.quote } : {}) } : {}),
        ...(cur?.unlocated || th.unlocated ? { unlocated: cur?.unlocated || th.unlocated } : {}),
        ...(cur?.player_words || th.player_words ? { player_words: cur?.player_words || th.player_words } : {}),
        ...(status === 'resolved' ? { resolution: String(th.resolution || th.text) } : {}),
        ...(who ? { who } : {}),
        ...(report ? { report } : {}),
    };
    return { events: [{ t: 'thread.set', d: { thread } }], accepted: `thread ${status}: ${text}` };
}

/**
 * .281 Etappe 11 (C-2, Fachplan C §4.6, P-06): a plan its people (or the one passing it on) change: the plan as it was is
 * settled as changed (its history stays), and what they now intend is a plan of its own, of the same people, with the place
 * and the time the change names (what it does not name stays as it was) and the reporter it came through. Neither is
 * presence or movement of anyone.
 */
function planChanged(state, cur, th, { at, src, place }) {
    const by = th.reporter || null;
    const old = { ...cur, status: 'resolved', updated: at, resolution: `changed: ${String(th.text)}`, report: { text: String(th.text), by, at, source: src, kind: 'change' } };
    const id = newThreadId({ ...state, threads: { ...state.threads, [cur.id]: old } });
    // .282 K4 (GPT-281-E11-03): a change to a habit inherits no date of the old plan; a firm plan without a time is a possibility
    const habit = (th.mode || cur.mode) === 'habit';
    const window = habit ? null : th.window || cur.window || null;
    const told = th.mode || cur.mode || 'possibility';
    const next = {
        id, text: String(th.text), kind: 'plan', status: 'open', since: at, updated: at, source: src, at: place ?? null,
        recall_at: th.recall_at || cur.recall_at, ...(window ? { window } : {}), mode: told === 'concrete' && !window ? 'possibility' : told,
        ...(th.quote ? { quote: th.quote } : {}), ...(cur.who ? { who: cur.who } : {}), changed_from: cur.id,
        ...(by ? { report: { text: String(th.text), by, at, source: src } } : {}),
    };
    return { events: [{ t: 'thread.set', d: { thread: old } }, { t: 'thread.set', d: { thread: next } }], accepted: `thread changed: ${cur.text} → ${next.text}` };
}
