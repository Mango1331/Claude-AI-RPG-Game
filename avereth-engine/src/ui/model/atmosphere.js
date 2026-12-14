// Fachplan IMM §4 (Build .283; O1-B, O4-B, GPT-IMM-01/02 = ENT-385/388/389/390): the one situation of the confirmed
// active state that the picture, the music and the ambient sound read. Pure and read only: nothing is written, nothing
// hidden is read (no unmet Dungeon slot, no hidden feature), no model is asked, nothing reaches a prompt. It classifies by
// the engine's own readings (sceneFrame, townExposure, placeTrade, headNoun, dayPart, lineage, settlementOf, Dungeon roots,
// visible features, live facts) and the existing content word lists; the catalog adds only the narrow cosmetic names of
// GPT-IMM-02 (bookshop, graveyard, moor) and the O4-B records (a visible campfire, a current rain fact).
//
// createSceneHistory: the confirmed arrivals of the active history (§4.7) without any new state – a message whose booked
// events move the scene (scene.moved with reset_present or a place) is one opportunity, the last stay of the message
// counts; its place is classified on the state at the end of that message. Kept per projection head (no fold on a HUD
// refresh), continued on appended messages, rebuilt from the first changed message after a revision.
import { lineage, settlementOf, lodgedAt } from '../../v4/domain.js';
import { trueDungeonOf, dungeonOf } from '../../v4/dungeon.js';
import { settlementSize, dayPart, placeTrade, headNoun } from '../../v4/settlement.js';
import { sceneFrame, insideDungeon } from '../../v4/pulse.js';
import { featuresAt } from '../../v4/features.js';
import { factLive, truth } from '../../knowledge.js';
import { visibleToPc } from '../../party_line.js';
import { visibleFact } from './visibility.js';
import { foldChat, messageEvents } from '../../host.js';
import { stampOf, sameStamp } from '../projection.js';
import { normText } from '../../util.js';
import { MEDIA_CATALOG as C } from './media_catalog.js';

const TRADE_FNS = ['smith', 'inn', 'market', 'apothecary', 'arcane', 'general'];
const words = (text) => normText(String(text || '')).split(/[^\p{L}\p{N}-]+/u).filter(Boolean);
const singular = (w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
/** The word a name is about (settlement.js headNoun); a number after it ("Room 3") names the room, not the place. */
function headWord(name) {
    let h = headNoun(name);
    if (/^\d+$/.test(h)) { const ws = words(name); const i = ws.lastIndexOf(h); h = i > 0 ? ws[i - 1] : ''; }
    return h;
}
const isWord = (list, w) => !!w && (list.includes(w) || list.includes(singular(w)));

function lodgingHere(s, at) {
    return lodgedAt(s, at);
}
// pulse.js roofed (not exported): the same content lists and the same plural rule (rules.pulse.pause)
function roofedName(content, name) {
    const R = content?.rules?.pulse?.pause || {};
    const w0 = headNoun(name), w = w0.length > 3 && w0.endsWith('s') ? w0.slice(0, -1) : w0;
    return !!w && ((R.roofed_words || []).includes(w) || (R.roofed_suffixes || []).some((x) => w.length > x.length && w.endsWith(x)));
}

/** GPT-IMM-02: a bookshop, graveyard or moor by the place's own name only (never a parent's name, never the story). */
export function ownNameCategory(name) {
    const h = singular(headWord(name));
    const N = C.name_categories;
    if (isWord(N.graveyard, h)) return 'graveyard';
    if (isWord(N.moor, h)) return 'moor';
    if (isWord(N.bookshop, h)) return 'bookshop';
    // "the Old Book Shop", "Book Store of Lanna": "book" right before the shop word at the head
    if (h === 'shop' || h === 'store') { const ws = words(name), i = ws.lastIndexOf(headNoun(name)); if (i > 0 && /^books?$/.test(ws[i - 1])) return 'bookshop'; }
    return null;
}

/**
 * Rest patch K3 (IMM report §8.1): an inn by a confirmed innkeeper at this very place – a living person whose occupation
 * (a live fact) or first descriptor is the word innkeeper (catalog innkeeper_words, whole words), and who is there: in the
 * scene at this place, or kept at it (entity.at) while not with him. Cosmetic only: placeTrade, the shop search and the
 * content word lists are not touched.
 */
export function innkeeperHere(s, at) {
    const W = C.innkeeper_words;
    const present = s.scene?.present || [];
    return Object.values(s.entities || {}).some((e) => {
        if (e?.kind !== 'npc' || !visibleToPc(s, e.id) || e.status === 'dead') return false;
        const where = present.includes(e.id) ? s.scene?.at : e.at;
        if (where !== at) return false;
        const work = [...Object.values(s.facts || {}).filter((f) => f.s === e.id && f.p === 'occupation' && visibleFact(s, f) && factLive(s, f)).map((f) => f.o), e.descriptors?.[0]];
        return work.some((t) => words(t).some((w) => W.includes(w)));
    });
}
const isInn = (s, content, id) => placeTrade(s, content, id) === 'inn' || innkeeperHere(s, id);

/** §4.5: the terrain motif of the place by the head noun of its line (never the realm), rules.pulse.place_motifs. */
export function placeMotifStatic(s, content, at) {
    const M = content?.rules?.pulse?.place_motifs || [];
    for (const id of lineage(s, at).filter((x) => s.places[x]?.kind !== 'realm')) {
        const h = headNoun(s.places[id]?.name);
        const m = h && M.find((x) => x.words?.some((w) => h === w || h === `${w}s`));
        if (m) return m.key;
    }
    return null;
}

/**
 * The time-independent class of a place where he stands (§4.2–§4.5): frame, settlement, fixed and stable identities,
 * function, terrain motif, Dungeon. The scene's own label ("On the way to …") belongs to the state it is read from.
 */
export function placeClass(s, content, at = s?.scene?.at) {
    const p = at ? s?.places?.[at] : null;
    if (!p) return null;
    // Trade inference for artwork and music must not classify a place from a hidden person's work.
    s = { ...s, entities: Object.fromEntries(Object.entries(s.entities || {}).filter(([id]) => visibleToPc(s, id))),
        facts: Object.fromEntries(Object.entries(s.facts || {}).filter(([, f]) => f.p !== 'occupation' || (visibleFact(s, f) && factLive(s, f)))) };
    const town = settlementOf(s, at);
    const root = trueDungeonOf(s, at);
    const own = ownNameCategory(p.name);
    let frame;
    if (root && root === at) frame = 'gate';
    else if (insideDungeon(s, at)) frame = 'dungeon';
    else if (town) frame = own === 'graveyard' || own === 'moor' ? 'street' : sceneFrame(s, content, at) === 'street' ? 'street' : 'inside';
    else if (p.kind === 'interior' || lodgingHere(s, at) || roofedName(content, p.name) || (dungeonOf(s, at) && !root)) frame = 'inside';
    else if (p.kind === 'realm' || /^on the way to /i.test(s.scene?.at === at ? s.scene?.place || '' : '')) frame = 'road';
    else frame = 'wild';
    // §4.4: the function of an inside place (all rows) or of a street place (the market only); GPT-IMM-02 own names
    let fn = null;
    if (frame === 'inside') {
        const h = headWord(p.name);
        const trade = town ? placeTrade(s, content, at) : null;
        if (lineage(s, at).some((x) => (s.places[x]?.tags || []).includes('guild_hall'))) fn = 'guild_hall';
        else if (isWord(C.building_categories.guest_room, h) || lodgingHere(s, at)) fn = 'guest_room';
        else if (own === 'bookshop' && (!trade || trade === 'general')) fn = 'bookshop';
        else if (TRADE_FNS.includes(trade)) fn = trade;
        else if (isWord(C.building_categories.temple, h)) fn = 'temple';
        else if (isWord(C.building_categories.library, h)) fn = 'library';
        else if (isWord(C.building_categories.cottage, h)) fn = 'cottage';
        // K3: an otherwise unmarked inside place with its innkeeper there (a confirmed other function above wins)
        else if (innkeeperHere(s, at)) fn = 'inn';
    } else if (frame === 'street' && town && placeTrade(s, content, at) === 'market') fn = 'market';
    const motif = placeMotifStatic(s, content, at);
    return {
        place: at, kind: p.kind, frame, town, size: town ? settlementSize(s, content, at) : null,
        story: !!town && s.places[town]?.by !== 'content', fixed: town && C.fixed_places[town] ? town : null,
        stable: town && C.stable_places[town] ? town : null, fn, own: own === 'graveyard' || own === 'moor' ? own : null, motif,
        dungeon: root ? { root, fixed: !!C.fixed_dungeons[root] } : null,
    };
}

const isOut = (c) => !!(c?.current?.defeated || c?.current?.escaped || c?.current?.surrendered);
const bossIn = (s, enc, { live = true } = {}) => Object.values(enc?.combatants || {}).some((c) =>
    visibleToPc(s, c?.id) && c?.side === 'hostile' && c.fixed?.type === 'boss' && (!live || !isOut(c)));

/** The events of the last turn: from the last active player message to the end (an unapplied reply carries none). */
export function lastTurn(chat) {
    const list = Array.isArray(chat) ? chat : [];
    const last = list.findLastIndex((m) => m?.is_user && !m.avereth_inactive);
    if (last < 0) return { start: list.length, events: [] };
    return { start: last, events: list.slice(last).flatMap((m) => messageEvents(m)) };
}

/**
 * §4.6: the fight of the confirmed state, or the fight of this turn (begun or ended in the last turn: often in one message)
 * so its music lasts while the fight is told. A boss only by evidence: a hostile combatant of type boss still fighting
 * (a guard is elite, never a boss). Unmet slots and hidden data are never read.
 */
export function combatSituation(s, chat = null, turn = lastTurn(chat)) {
    const enc = s?.encounter;
    if (enc) return { kind: bossIn(s, enc) ? 'boss' : 'fight', fightKey: enc.id };
    const pending = s?.pending_combat || [];
    if (pending.length) {
        const seen = (id) => (s.scene?.present || []).includes(id) && !(s.scene?.concealed || []).includes(id);
        const boss = pending.some((x) => { const e = s.entities?.[x.by]; return e?.kind === 'creature' && e.profile?.type === 'boss' && seen(x.by); });
        return { kind: boss ? 'boss' : 'fight', fightKey: `pending:${pending.filter(x => seen(x.by)).map(x => x.by).join(',')}` };
    }
    const ev = turn?.events || [];
    const started = ev.find((e) => e.t === 'encounter.started')?.d?.encounter;
    const ended = ev.find((e) => e.t === 'encounter.ended')?.d;
    if (!started && !ended) return null;
    if (started) return { kind: bossIn(s, started, { live: false }) ? 'boss' : 'fight', fightKey: started.id, thisTurn: true };
    // ended in this turn, begun before: its participants as they stood when this turn began
    let snap = null;
    for (let i = (turn.start ?? 0) - 1; i >= 0 && !snap; i--) {
        const evs = messageEvents(chat?.[i]);
        for (let k = evs.length - 1; k >= 0; k--) {
            const e = evs[k];
            if ((e.t === 'encounter.started' || e.t === 'encounter.updated') && e.d?.encounter?.id === ended.id) { snap = e.d.encounter; break; }
        }
    }
    return { kind: snap && bossIn(s, snap) ? 'boss' : 'fight', fightKey: ended.id, thisTurn: true };
}

/** O4-B: a visible, burning campfire of the scene's place (out of settlements only). */
export function campfireHere(s, at = s?.scene?.at) {
    if (!at || settlementOf(s, at)) return false;
    return featuresAt(s, at).some((f) => {
        if (f.hidden || ['disabled', 'destroyed', 'gone'].includes(f.status)) return false;
        const h = singular(headWord(f.name));
        if (!C.camp_feature_nouns.includes(h)) return false;
        return !words(f.name).some((w) => C.camp_out_words.includes(w));
    });
}

/** O4-B: a current, live weather fact of the scene's place that plainly says rain (not negated, not past, not old). */
export function rainHere(s, at = s?.scene?.at) {
    if (!at) return false;
    const now = s.clock?.minute ?? 0;
    const facts = truth(s, at, 'weather').filter((f) => visibleFact(s, f) && now - (f.since?.minute ?? -Infinity) <= C.weather_max_age_min);
    const latest = facts.sort((a, b) => (b.since?.minute ?? 0) - (a.since?.minute ?? 0))[0];
    if (!latest) return false;
    const ws = words(latest.o);
    return ws.some((w) => C.rain_weather_words.includes(w)) && !ws.some((w) => C.rain_not_words.includes(w));
}

/** §4.2: the situation of the confirmed active state. */
export function atmosphereSituation(s, content, { chat = null, turn = null } = {}) {
    const at = s?.scene?.at;
    const cls = at ? placeClass(s, content, at) : null;
    if (!cls) return null;
    const inn = cls.fn === 'guest_room' && lineage(s, at).slice(1).some((x) => s.places[x] && isInn(s, content, x));
    return {
        ...cls, part: dayPart(s), innRoom: inn,
        combat: combatSituation(s, chat, turn || lastTurn(chat)),
        camp: campfireHere(s, at), rain: rainHere(s, at),
    };
}

/** A move of the scene booked by these events: its position (the last one), or -1. */
export function arrivalIndex(events) {
    for (let k = (events || []).length - 1; k >= 0; k--) {
        const e = events[k];
        if (e?.t === 'scene.moved' && (e.d?.reset_present === true || e.d?.at !== undefined)) return k;
    }
    return -1;
}

/**
 * §4.7: the confirmed arrivals of the active history, per projection head. update(chat, head, content, {before, budgetMs})
 * returns {arrivals: [{index, key, cls}], at} (at: the arrival of the current scene, the last one), the last good result
 * while the fold has failures (§5.9: no choice from a broken state), or {pending: true} when a reconstruction (a reload, a
 * chat change, an early edit of a long chat) took longer than budgetMs: the next call with the same head goes on where it
 * stopped, so a long history never blocks the page. before(chat, i): the state before message i (projection.before).
 */
export function createSceneHistory({ fold = foldChat } = {}) {
    let chatRef = null, headRef = null, stamps = [], arrivals = [], tail = null, result = null, work = null;
    const stats = { updates: 0, cached: 0, folds: 0, rebuilt: 0, appended: 0, sliced: 0, ms: 0, last: null };
    const clock = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
    function reset() { chatRef = null; headRef = null; stamps = []; arrivals = []; tail = null; result = null; work = null; }
    function update(chat, head, content, { before = null, budgetMs = Infinity } = {}) {
        if (chat === chatRef && head === headRef && result) { stats.cached++; return result; }
        if (!head || head.failures?.length || head.errors?.length) return result;
        const t0 = clock();
        stats.updates++;
        const n = chat.length;
        let first, cur, list, i;
        if (work && work.chat === chat && work.head === head) ({ first, cur, list, i } = work);
        else {
            work = null;
            // the committed arrivals of the messages that did not change (another chat: none)
            const old = chat === chatRef ? stamps : [];
            first = 0;
            const m = Math.min(n, old.length);
            while (first < m && sameStamp(stampOf(chat[first]), old[first])) first++;
            list = (chat === chatRef ? arrivals : []).filter((a) => a.index < first);
            if (chat === chatRef && tail && tail.index === first) { cur = tail; stats.appended++; }
            else if (first === 0) cur = null;
            else if (first === n) cur = { state: head.state, index: n }; // messages taken away at the end only
            else {
                stats.rebuilt++;
                const b = before ? before(chat, first) : fold(chat, first);
                if (b.failures?.length || b.errors?.length) return result;
                cur = { state: b.state, index: first };
            }
            i = first;
        }
        for (; i < n; i++) {
            const k = arrivalIndex(messageEvents(chat[i]));
            if (k < 0) continue;
            if (clock() - t0 > budgetMs) { work = { chat, head, first, cur, list, i }; stats.sliced++; return { pending: true }; }
            const r = fold(chat, i + 1, cur);
            stats.folds++;
            if (r.failures.length || r.errors.length) { work = null; return result; }
            cur = { state: r.state, index: i + 1 };
            const cls = placeClass(r.state, content, r.state.scene?.at);
            if (cls) list.push({ index: i, key: `${i}:${k}`, cls });
        }
        work = null;
        // the projection's head is the state after every message (its copy: never changed here, a fold clones its start)
        arrivals = list; tail = { index: n, state: head.state };
        chatRef = chat; headRef = head; stamps = chat.map(stampOf);
        result = { arrivals: arrivals.slice(), at: arrivals.at(-1) || null };
        stats.ms = clock() - t0;
        stats.last = { from: first, length: n, arrivals: arrivals.length };
        return result;
    }
    return { update, reset, stats: () => ({ ...stats }) };
}
