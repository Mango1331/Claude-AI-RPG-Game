// UI masterplan §5.4 (E2) with GPT clarification GPR4: the one shared projection of the folded chat for every surface
// (composer, status bar, panes, turn cards, background, map). A cache of foldChat, never a second state store: the
// authoritative turn path (prepareGenerationAsync) folds by itself and checks every choice again.
//
// Validity is never judged by the chat length and the last message alone. Every read compares a cheap stamp of EVERY
// message (its text, swipe, flags and the identity and shape of its record and of its event list) with the stamps the
// cached fold was made from, so a record or revision change anywhere in a long chat is seen: the product writes a record
// only as a new object (host.js setRec), SillyTavern swaps the record object with a swipe. (A change of one event object
// in place, under the same record and list, would not be seen; nothing writes so, and verify mode checks for it.) A fold is continued (foldChat's start point)
// only from a checkpoint whose whole prefix is unchanged and folded without a single failure; anything else, or any
// doubt, folds the chat again from its first message. States handed out are copies (structuredClone), so no surface
// can change a cached state or a record through them.
import { foldChat } from '../host.js';
import { actionPrefix } from '../action_input.js';

const noRecord = Object.freeze({});
/** The stamp of one message: what a change of it, of its active swipe or of its record changes. */
export function stampOf(m) {
    const r = m?.extra?.avereth || noRecord;
    const x = r.extraction;
    return [m?.is_user ? 1 : 0, m?.is_system ? 1 : 0, m?.avereth_inactive ? 1 : 0, m?.avereth_unplayed ? 1 : 0, m?.swipe_id ?? 0,
        String(m?.mes ?? '').length, m?.mes, r, r.events ?? null, r.events?.length ?? -1, r.events?.at?.(-1) ?? null, x?.status ?? null, x ? x.events?.length ?? null : null,
        r.text_hash ?? null, r.input_hash ?? null, r.action_input_hash ?? null, m?.extra?.avereth_action_input ?? null];
}
export const sameStamp = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

/**
 * @param {{fold?: Function, verify?: boolean}} opts fold: the fold to use (foldChat); verify: compare every result with
 *   a full fold and record each difference (tests and smokes run with it)
 */
export function createProjection({ fold = foldChat, verify = false } = {}) {
    let chatRef = null;          // the chat array the cache belongs to
    let stamps = [];             // the stamps of the messages the cached head was folded from
    let head = null;             // {state, errors, failures, end}
    let checkpoints = [];        // [{index, state}] of failure-free prefixes, ascending
    let prefix = null;           // the revision stamp (actionPrefix) of the cached head
    let dirtyFrom = null;        // invalidate(): fold again from here on the next read (review of .275)
    const stats = { reads: 0, folds: 0, full: 0, resumed: 0, mismatches: [], invalidations: 0 };

    function reset() { chatRef = null; stamps = []; head = null; checkpoints = []; prefix = null; dirtyFrom = null; turnMemo?.clear(); }

    /** The first message index whose stamp differs from the cached one (the length of the chat when none does). */
    function firstChange(chat) {
        const n = Math.min(chat.length, stamps.length);
        for (let i = 0; i < n; i++) if (!sameStamp(stampOf(chat[i]), stamps[i])) return i;
        return n;
    }

    function rebuild(chat, from) {
        // continue only from a failure-free checkpoint at or before the first changed message
        const usable = checkpoints.filter((c) => c.index <= from);
        const start = usable.at(-1) || null;
        stats.folds++;
        if (start) stats.resumed++; else stats.full++;
        const from0 = start ? { state: start.state, index: start.index } : null;
        // keep the checkpoints still proven by the unchanged prefix; add the one before the last player message
        checkpoints = usable;
        const last = chat.findLastIndex((m) => m?.is_user && !m.avereth_inactive);
        let result;
        if (last > 0 && (!start || start.index < last) && !checkpoints.some((c) => c.index === last)) {
            // one pass: up to the last player message, then on from there to the end. Only a prefix that folded without
            // a single failure is continued (and becomes the next turn's checkpoint); a failing one may have stopped the
            // fold there, so the whole chat is folded again as a plain fold would (GPR4)
            const pre = fold(chat, last, from0);
            if (!pre.failures.length && !pre.errors.length) {
                checkpoints = [...checkpoints.filter((c) => c.index < last), { index: last, state: structuredClone(pre.state) }];
                result = fold(chat, chat.length, { state: pre.state, index: last });
            } else {
                stats.folds++; stats.full++;
                result = fold(chat, chat.length, null);
            }
        } else result = fold(chat, chat.length, from0);
        const failed = result.failures.length > 0 || result.errors.length > 0;
        if (!failed) checkpoints = [...checkpoints.filter((c) => c.index < chat.length), { index: chat.length, state: structuredClone(result.state) }];
        // §5.4: the head and the state before the last player turn, no more (review of .275: every checkpoint was kept). The
        // one before the last player message, not merely the last two: a reply adds a head after the head of its player
        // message, and the turn card of that turn folds from the state before it
        const beforeTurn = checkpoints.filter((c) => c.index <= last).at(-1), headGold = checkpoints.at(-1);
        checkpoints = [beforeTurn, headGold].filter((c, i, all) => c && all.indexOf(c) === i);
        // one private copy per change for every reader (the fold shares a few arrays with the records)
        head = { state: structuredClone(result.state), errors: result.errors, failures: result.failures, end: chat.length };
        chatRef = chat;
        stamps = chat.map(stampOf);
        prefix = null;
        dirtyFrom = null;
        if (verify) {
            const full = foldChat(chat);
            if (JSON.stringify(full.state) !== JSON.stringify(head.state) || full.failures.length !== head.failures.length)
                stats.mismatches.push({ at: chat.length, from, resumed: !!start });
        }
    }

    /**
     * The folded head of this chat: its state, errors and failures (cached; every message checked on every read). The
     * state is the projection's own copy for reading: no surface changes it (verify() and the tests check that).
     */
    function current(chat) {
        stats.reads++;
        if (chat !== chatRef) { reset(); rebuild(chat, 0); }
        else {
            // a deletion at the end leaves the remaining stamps equal and invalidate() cut the stamps to the new length:
            // its mark, not the stamps, says that the head was folded with messages that are gone (review of .275)
            const from = Math.min(firstChange(chat), dirtyFrom ?? Infinity);
            if (dirtyFrom !== null || from < chat.length || chat.length !== stamps.length) rebuild(chat, Math.min(from, chat.length));
        }
        return head;
    }

    /** The state as it was before message `index` (a fold of the prefix; cached checkpoints where they prove it). */
    function before(chat, index) {
        current(chat);
        const gold = checkpoints.filter((c) => c.index <= index).at(-1) || null;
        const r = fold(chat, index, gold ? { state: gold.state, index: gold.index } : null);
        return { state: r.state, errors: r.errors, failures: r.failures };
    }

    /** The revision stamp of the head (actionPrefix, unchanged in its definition), computed once per state. */
    function revision(chat) {
        current(chat);
        if (prefix === null) prefix = actionPrefix(chat);
        return prefix;
    }

    /** Drop what a change from message `from` on (or everything) may have changed. */
    function invalidate(from = 'all') {
        stats.invalidations++;
        if (from === 'all' || !Number.isInteger(from) || from <= 0) { reset(); return; }
        checkpoints = checkpoints.filter((c) => c.index <= from);
        stamps = stamps.slice(0, from);
        head = head && { ...head, end: Math.min(head.end, from) };
        prefix = null;
        dirtyFrom = Math.min(dirtyFrom ?? from, from);
    }

    /**
     * E4: the change models of these turns ([u, r]: player message, answer) built by `build(before, after, u, r)`, each
     * kept while the messages up to its answer stay as they were; the missing ones in one ascending pass of continued
     * folds (from a proven checkpoint). A turn whose prefix does not fold without failures gets no model (null).
     */
    const turnMemo = new Map();
    function turns(chat, pairs, build) {
        current(chat);
        const result = new Map(), todo = [];
        for (const [u, r] of pairs) {
            const m = turnMemo.get(r);
            if (m && m.u === u && m.stamps.length === r + 1 && m.stamps.every((st, i) => sameStamp(st, stamps[i]))) result.set(r, m.model);
            else todo.push([u, r]);
        }
        todo.sort((x, y) => x[0] - y[0]);
        let at = null;
        for (const [u, r] of todo) {
            const gold = checkpoints.filter((c) => c.index <= u).at(-1) || null;
            const startAt = at && at.index <= u && (!gold || gold.index <= at.index) ? at : gold ? { state: gold.state, index: gold.index } : null;
            const pre = fold(chat, u, startAt);
            const post = fold(chat, r + 1, { state: pre.state, index: u });
            const ok = !pre.failures.length && !post.failures.length && !pre.errors.length && !post.errors.length;
            const model = ok ? build(pre.state, post.state, u, r) : null;
            turnMemo.set(r, { u, stamps: stamps.slice(0, r + 1), model });
            result.set(r, model);
            at = ok ? { state: post.state, index: r + 1 } : null;
            stats.folds += 2;
        }
        // only the turns asked for now are kept (the cards of the last answers; review of .275: every turn was kept)
        for (const r of [...turnMemo.keys()]) if (!result.has(r)) turnMemo.delete(r);
        return result;
    }

    /** Test mode: the cached head against a full fold of the same chat. */
    function check(chat) {
        const p = current(chat), full = foldChat(chat);
        return { same: JSON.stringify(p.state) === JSON.stringify(full.state) && p.failures.length === full.failures.length, cached: p, full };
    }

    return { current, before, revision, turns, invalidate, verify: check, stats: () => ({ ...stats, checkpoints: checkpoints.map((c) => c.index), memo: turnMemo.size }) };
}
