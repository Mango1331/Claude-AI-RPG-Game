import { activeMessage } from './v4/revisions.js';
import { actionInputHash, actionInputOf } from './action_input.js';
import { outfitSummary } from './ui/model/outfit.js';
// Host adapter: maps the engine onto a chat transcript — an array of messages {mes, is_user, is_system, extra,
// swipes, swipe_id, swipe_info} as SillyTavern stores them. It mutates only the message objects it is given, so the
// same code runs in the browser (index.js) and in the Node tests (swipe / regenerate / delete / edit scenarios).
//
// Storage: every message carries its own events in message.extra.avereth. SillyTavern keeps `extra` per swipe, so
// each alternative reply owns its own facts. ST copies `extra` into a NEW swipe before it is generated, so an
// assistant record is only applied while its text_hash matches the message text (stale copies are ignored).
import { paidCardFacts, payCommandId } from './v4/native_pay.js';
import { entityLabel } from './knowledge.js';
import { applyEvent, emptyState } from './state.js';
import { startCampaign, turnContext } from './engine.js';
import { endHistoryMark } from './v4/turn_end.js';
import { AFTER_TRAVEL_TYPES } from './v4/commands.js';
import { placeName } from './v4/domain.js';
import { hash32, clone, hasTrackerBlocks, stripTrackerBlocks, ENGINE_VERSION } from './util.js';

import { combatChronicle } from './v4/combat_truth.js';
import { untoldRounds, combatSinceBlock, combatNarration } from './v4/combat_director.js';
import { toldReply } from './v4/turn_kind.js';
import { untoldTrade } from './v4/counter.js';
import { skillOf } from './content.js';
import { restCutFacts } from './v4/pulse.js';
// Arch-Paket 4 (§13.7.5): the correction block of the next narrator context keeps only P corrections
import { pCorrections } from './v4/reply_hints.js';

export const KEY = 'avereth';
export const RECORD_VERSION = 2;

export function rec(msg) {
    return msg && msg.extra && msg.extra[KEY];
}

export function setRec(msg, record) {
    if (!msg.extra || typeof msg.extra !== 'object') msg.extra = {};
    record.build = ENGINE_VERSION; // which build wrote this record (display only; the fold never reads it)
    msg.extra[KEY] = record;
    syncSwipe(msg);
}

/** Keep the active swipe in step with the message (ST reads swipes/swipe_info on swipe changes). */
export function syncSwipe(msg) {
    if (!Array.isArray(msg.swipes) || typeof msg.swipe_id !== 'number') return;
    msg.swipes[msg.swipe_id] = msg.mes;
    if (Array.isArray(msg.swipe_info) && msg.swipe_info[msg.swipe_id] && typeof msg.swipe_info[msg.swipe_id] === 'object') {
        msg.swipe_info[msg.swipe_id].extra = clone(msg.extra);
    }
}

/** Events a message contributes to the campaign (empty for stale swipe copies and foreign messages). */
export function messageEvents(msg) {
    const r = rec(msg);
    if (!activeMessage(msg) || msg.avereth_unplayed || !r || !Array.isArray(r.events)) return [];
    if (!msg.is_user && r.text_hash && r.text_hash !== hash32(msg.mes)) return [];
    return r.events;
}

// Patch 8.2: how often the chat was folded and how long it took (telemetry: runtime.js turnPerf, the status line)
const FOLDS = { calls: 0, ms: 0 };
const clock = () => (typeof performance !== 'undefined' && typeof performance.now === 'function' ? performance.now() : Date.now());
export const foldStats = () => ({ ...FOLDS });

// .145: a stored card/confirmation is authority only while its actual player input still matches.
// Keep the original record on edits: restoring the text restores it, without reinterpreting old money.
function paymentInputError(msg, record, index) {
    // (Mechanikrunde N9 B: a purchase card is the player message's own as a free payment card is; a sale or receipt card
    // is its reply's, made again with that reply's reading)
    const cards = (record?.events || []).filter(e => e.t === 'decision.opened' && ['free', 'offer'].includes(e.d.decision?.route));
    const paid = (record?.events || []).filter(e => e.t === 'decision.closed' && e.d.expect);
    if (!cards.length && !paid.length) return null;
    const type = paid.length ? 'decision.closed' : 'decision.opened';
    const invalid = error => ({ type, error });
    const hash = hash32(msg.mes);
    // ST marks handled user commands is_system=true after aborting narration; they are still user inputs.
    if (!msg.is_user || record.input_hash !== hash)
        return invalid('payment input changed; restore its original text or discard the history from this message');
    for (const e of cards) {
        const source = e.d.decision.source;
        if (source?.message !== index || source.input_hash !== hash)
            return invalid('payment card source no longer matches its player message');
    }
    if (paid.length && (paid.length !== 1 || payCommandId(msg.mes) !== paid[0].d.id))
        return invalid('payment confirmation is no longer the standalone #pay that was recorded');
    return null;
}

// One decision for folding stored records and for native edit feedback.
export function inputRecordError(msg, index) {
    const record = rec(msg);
    const changed = record?.action_input_hash != null && record.events?.length
        && (record.input_hash !== hash32(msg.mes) || record.action_input_hash !== actionInputHash(actionInputOf(msg)));
    if (msg?.is_user && record?.events?.some(e=>e.t==='combat.negotiation' || e.t.startsWith('party.')) && record.input_hash!==hash32(msg.mes))
        return {type:'action.input_changed',error:'Decision input changed. Restore it or replay from this decision.'};
    return changed ? {type:'action.input_changed',error:'Booked HUD input changed; restore its original text and selection before continuing'}
        : paymentInputError(msg, record, index);
}

/**
 * .281 T6 (ENT-367; Fachplan F supplement "F0/F4a – gezielter Integritätsschutz"): a booking of coin or XP stores the
 * absolute purse or XP beside its change, and the reducer sets the absolute value. When an earlier booking is gone from
 * the history (a message deleted in mid-chat has no revision link; a record that no longer applies), the later absolute
 * value silently restored or spent what the deleted one had done, and the next turn booked on top of it. The fold checks
 * the recorded value against the value before plus the change and reports a mismatch as an event that no longer applies
 * (foldBlock): the value is never replaced by the change and no later action is reinterpreted. Records without both
 * numbers (older forms) are read as before.
 */
export function absoluteMismatch(state, e) {
    const d = e?.d;
    // .281 F4a (Fachplan F Beleg 07 §4 M6, found by the revision metamorphoses of tests/v4/r281_mutations.test.js on
    // User22): the full replacement of a running fight belongs to that fight; without it (its start deleted) the fold
    // took a fight in story mode
    if (e?.t === 'encounter.updated' && d?.encounter?.id && state.encounter?.id !== d.encounter.id)
        return `fight ${d.encounter.id} is not running${state.encounter ? ` (${state.encounter.id} is)` : ''}: an earlier booking is missing`;
    // .282 K1 (GPT-281-E1-03, E7-04/05, Etappe 1 T6-Grenze): the remaining prior states a booking depends on, read only
    // from the state before it, never a new judgement of what the player did. Each holds for every whole history (its
    // producer checked the same state when it booked); records without the field (older forms) are read as before.
    // the end of a fight belongs to the fight that runs
    if (e?.t === 'encounter.ended' && typeof d?.id === 'string' && state.encounter?.id !== d.id)
        return `fight ${d.id} is not running${state.encounter ? ` (${state.encounter.id} is)` : ''}: an earlier booking is missing`;
    // a contract's step starts from the status it had when it was booked (a repetition of the same status stays harmless)
    if (e?.t === 'quest.status' && typeof d?.from === 'string') {
        const q = state.quests?.[d.id];
        if (q && q.status !== d.from && q.status !== d.to)
            return `${d.id} is ${q.status}, not ${d.from}: an earlier booking is missing`;
    }
    // a promotion from the rank he holds, on the contracts that earned it (need: recorded since .282)
    if (e?.t === 'guild.promoted') {
        const m = state.guild?.membership;
        if (!m) return 'promotion without a Guild membership: an earlier booking is missing';
        if (typeof d?.from === 'string' && m.rank !== d.from) return `promotion from ${d.from}, but he is ${m.rank}: an earlier booking is missing`;
        if (Number.isInteger(d?.need)) {
            const done = Object.values(state.quests || {}).filter((q) => q.kind === 'guild_contract' && q.status === 'completed' && (q.result ?? 'full') === 'full' && q.rank === m.rank).length;
            if (done < d.need) return `promotion on ${done}/${d.need} ${m.rank} contracts: an earlier booking is missing`;
        }
    }
    // a learning goal bound to a manual, or granted from one, needs that manual in his hands at that moment (growth.js
    // grantSource checked it); a manual an earlier edit took from him leaves the grant without its source
    if (e?.t === 'growth.bound' && d?.source?.kind === 'material' && !heldByPc(state, d.source.object))
        return `${d.goal} bound to ${d.source.name || d.source.object}, which he does not hold: an earlier booking is missing`;
    if (e?.t === 'skill.learned' && typeof d?.goal === 'string') {
        const g = state.growth?.goals?.[d.goal];
        if (!g) return `${d.skill} learned from goal ${d.goal}, which is not open: an earlier booking is missing`;
        if (['material', 'stone'].includes(g.source?.kind) && !heldByPc(state, g.source.object))
            return `${d.skill} learned from ${g.source.name || g.source.object}, which he does not hold: an earlier booking is missing`;
    }
    const sheet = d && typeof d.id === 'string' ? state.entities?.[d.id]?.sheet : null;
    if (!sheet) return null;
    // his free Stat Points are never spent while a fight runs or is about to begin (#assign refuses it, ENT-357)
    if (e.t === 'stat.assigned' && d.id === 'pc' && (state.encounter || state.pending_combat?.length))
        return 'Stat Points assigned during a fight: an earlier booking is missing';
    // a level-up follows the level before it and its threshold (need: recorded since .282)
    if (e.t === 'level.up' && Number.isInteger(d.need) && Number.isInteger(sheet.level) && d.level !== sheet.level + 1)
        return `level ${d.level} after level ${sheet.level}: an earlier booking is missing`;
    if (e.t === 'level.up' && Number.isInteger(d.need) && Number.isInteger(sheet.xp) && (sheet.xp < d.need || sheet.xp - d.need !== d.xp_after))
        return `level ${d.level} needs ${d.need} XP, he has ${sheet.xp}: an earlier booking is missing`;
    // .281 F4a (M6, as above): an assignment spends points the sheet has (its level-up deleted, the points went negative)
    if (e.t === 'stat.assigned' && Number.isInteger(d.amount) && Number.isInteger(sheet.free_points) && d.amount > sheet.free_points)
        return `${d.amount} points assigned of ${sheet.free_points} free: an earlier booking is missing`;
    if (e.t === 'coin.changed' && Number.isInteger(d.delta) && Number.isInteger(d.value) && Number.isInteger(sheet.gold)
        && sheet.gold + d.delta !== d.value)
        return `purse ${sheet.gold} gold ${d.delta < 0 ? '-' : '+'} ${Math.abs(d.delta)} gold is not the recorded ${d.value} gold: an earlier booking is missing`;
    if (e.t === 'xp.changed' && Number.isInteger(d.amount) && Number.isInteger(d.xp) && Number.isInteger(sheet.xp)
        && sheet.xp + d.amount !== d.xp)
        return `XP ${sheet.xp} + ${d.amount} is not the recorded ${d.xp}: an earlier booking is missing`;
    return null;
}
const heldByPc = (state, id) => { const o = state.objects?.[id]; return !!o && o.holder?.entity === 'pc' && (o.qty ?? 1) >= 1; };
function applyFolded(state, e) {
    const mismatch = absoluteMismatch(state, e);
    if (mismatch) throw new Error(mismatch);
    applyEvent(state, e);
}

/**
 * Fold messages [0, end) into the campaign state. Events that no longer apply (e.g. after deletions) are skipped, so a
 * display can still show something; `failures` names each one (message index, event type). Architecture patch A
 * (.127): such a state is partial and never the basis of a new authoritative step (foldBlock below).
 */
export function foldChat(chat, end = chat.length, start = null) {
    const t0 = clock();
    // UI masterplan §5.4 / GPR4: an optional start {state, index} continues the very same loop from a prefix the caller
    // has proven valid (src/ui/projection.js: unchanged messages, a fold without failures). Without it the fold is
    // exactly the one it always was; the authoritative turn path never passes one.
    let state = start ? clone(start.state) : emptyState();
    const errors = [];
    const failures = [];
    for (let i = start ? start.index : 0; i < Math.min(end, chat.length); i++) {
        if (!activeMessage(chat[i])) continue;
        const invalid = inputRecordError(chat[i], i);
        if (invalid) {
            errors.push(`message ${i}: ${invalid.type}: ${invalid.error}`);
            failures.push({ index: i, ...invalid });
            break;
        }
        const events = messageEvents(chat[i]);
        // A failed card close must not leave its debit (or any later record) in the folded state.
        // Only native payment records need this small transaction checkpoint; normal folds are unchanged.
        if (events.some(e => e.t.startsWith('party.') || e.t === 'combat.negotiation' || e.t === 'decision.closed' && e.d.expect)) {
            const staged = clone(state);
            let failed = false;
            for (const e of events) {
                try { applyFolded(staged, e); }
                catch (err) {
                    const error = String(err.message).slice(0, 200);
                    errors.push(`message ${i}: ${e.t}: ${error}`);
                    failures.push({ index: i, type: e.t, error });
                    failed = true;
                    break;
                }
            }
            if (failed) break;
            state = staged;
            continue;
        }
        for (const e of events) {
            try {
                applyFolded(state, e);
            } catch (err) {
                errors.push(`message ${i}: ${e.t}: ${err.message}`);
                failures.push({ index: i, type: e.t, error: String(err.message).slice(0, 200) });
            }
        }
    }
    FOLDS.calls += 1;
    FOLDS.ms += clock() - t0;
    return { state, errors, failures };
}

/**
 * Architecture patch A (.127): the one shared verdict on a fold that is not whole. null when every event applied;
 * otherwise the first failing message and event type, and the notice the host shows. Nothing is booked, saved or asked
 * of a model on such a state; the player loads a valid saved state or deliberately discards the history from there.
 */
export function foldBlock(fold) {
    const first = fold?.failures?.[0];
    if (!first) return null;
    return {
        index: first.index, type: first.type, error: first.error, count: fold.failures.length,
        notice: `BLOCKED — the campaign record could not be rebuilt: message ${first.index} (${first.type}) no longer applies`
            + ` (${first.error})${fold.failures.length > 1 ? `, ${fold.failures.length} failing events in all` : ''}. Nothing was booked,`
            + ` saved or sent to a model. Load a valid saved state, or deliberately delete the messages from ${first.index} onward, then continue.`,
    };
}

export function hasCampaign(chat) {
    return chat.some((m) => messageEvents(m).some((e) => e.t === 'campaign.started'));
}

/**
 * B1 review (.131): does a message still store a campaign.started record, whether or not its text still matches it? A
 * greeting changed without the engine's edit handling hides its record from the fold (messageEvents); the record is
 * still the campaign's and must never be replaced by a new start.
 */
export function hasStoredCampaign(chat) {
    return chat.some((m) => (rec(m)?.events || []).some((e) => e?.t === 'campaign.started'));
}

export function lastUserIndex(chat, before = chat.length) {
    for (let i = Math.min(before, chat.length) - 1; i >= 0; i--) if (activeMessage(chat[i]) && chat[i].is_user && !chat[i].is_system) return i;
    return -1;
}

/** The latest player message, including a command line the host hid from the prompt (it still carries our record). */
export function lastPlayerIndex(chat) {
    for (let i = chat.length - 1; i >= 0; i--) if (activeMessage(chat[i]) && chat[i].is_user && (!chat[i].is_system || rec(chat[i])?.command)) return i;
    return -1;
}

export function lastReplyIndex(chat, before) {
    for (let i = before - 1; i >= 0; i--) if (activeMessage(chat[i]) && !chat[i].is_user && !chat[i].is_system) return i;
    return -1;
}

/**
 * Start the campaign on the greeting (message 0) if none exists. A chat that already ran without the engine is left
 * alone ('legacy') unless force is set: its history cannot be reconstructed into mechanical state. A chat whose stored
 * start record is hidden by a changed greeting text is left alone too ('hidden', B1 review): no second start over it.
 * @returns {'exists'|'created'|'legacy'|'hidden'|'none'}
 */
export function ensureCampaign(chat, content, { seed, force = false, xpMultiplier } = {}) {
    if (hasCampaign(chat)) return 'exists';
    if (hasStoredCampaign(chat)) return 'hidden';
    const first = chat[0];
    if (!first || first.is_user) return 'none';
    const played = chat.filter((m) => m.is_user && !m.is_system).length;
    if (played > 1 && !force) return 'legacy';
    const events = startCampaign(content, { seed, firstMessage: first.mes, ...(xpMultiplier !== undefined ? { xpMultiplier } : {}) });
    setRec(first, { v: RECORD_VERSION, events, text_hash: hash32(first.mes) });
    return 'created';
}

/** Kampfregie: the last reply before u that told the story, past System answers and empty replies (they told nothing). */
export function lastToldIndex(chat, u) {
    let q = lastReplyIndex(chat, u);
    while (q >= 0 && rec(chat[q]) && !toldReply(rec(chat[q]))) q = lastReplyIndex(chat, q);
    return q;
}

/** A local walk (local_travel.js) between reply p and input u. */
const walkedSince = (chat, p, u) => chat.slice(Math.max(p, -1) + 1, u).some((m) => m?.is_user && activeMessage(m) && !m.avereth_unplayed && rec(m)?.travel_local);
/** The turn end (§4.9) of the last story reply at or before reply index p, past System answers; null without one. */
function lastStoryEnd(chat, p, u) {
    let q = p;
    while (q >= 0 && rec(chat[q])?.system_answer) q = lastReplyIndex(chat, q);
    return q >= 0 && !walkedSince(chat,q,u) ? rec(chat[q])?.end || null : null;
}

/** The engine block for player message u: the state after that message, the reply before it, the host's settings. */
function outfitChange(chat, u, p, state, content) {
    if (state.encounter || rec(chat[u])?.command) return [];
    while (p >= 0 && rec(chat[p])?.system_answer) p=lastReplyIndex(chat,p);
    const changes=new Set();
    for (let i=p+1;i<u;i++) {
        const m=chat[i];
        if (!m.is_user || !rec(m)?.command) continue;
        for (const {t,d} of messageEvents(m)) if (t==='item.equipped' && d.id==='pc') changes.add(d.slot);
    }
    if (!changes.size) return [];
    for (const {t,d} of messageEvents(chat[u])) if (t==='item.equipped' && d.id==='pc') changes.delete(d.slot);
    const before=foldChat(chat,p+1).state.entities?.pc?.sheet?.equipment;
    if (!before) return [];
    const now=state.entities.pc.sheet.equipment;
    const label=x=>String(typeof x==='string' ? content.items.get(x)?.name || x : x?.name || 'empty').slice(0,66);
    const lines=[...changes].filter(k=>label(before[k])!==label(now[k])).map(k=>k+' → '+label(now[k]));
    return lines.length ? ['OUTFIT CHANGE since last scene (already equipped, mention only if relevant): '+lines.join(', ')] : [];
}

// AP-04 (.300, Linn L61/L68: a HUD sale the next reply did not know, the clerk bid again for what was sold): the steps of
// his own the engine booked between the last story reply and this input (HUD and System steps, #field, #rest, #assign,
// #party …), which no reply has told, in one bounded line from the engine's own receipts: the outcome line of each
// resolved step, else the booked events of a native step. A paid #pay card keeps its own line (paidCardFacts), a change
// of outfit its own (outfitChange); a refused or waiting step booked nothing and is not named.
const RECEIPT_DIRECTION = /\s*\([^()]*\b(?:tell|narrate|display\w*|mention)\b[^()]*\)/gi;
const RECEIPT_CHARS = 200;
// online run 19.12.2026 (BERICHT.md 5.7, calls 0007, 0027, 0055): the registration's receipt was cut at 200 characters
// inside its last clause ("he receives his …"), so the Guild plate he got was never named. A long first sentence first
// loses its asides in parentheses, the steps' explanations; one still too long ends at its last whole clause (a word
// boundary where it has none), never between a verb and its object.
function receiptLine(line) {
    const text = String(line).split('\n')[0].replace(/^\d+\.\s*/, '').replace(RECEIPT_DIRECTION, '').replace(/\s+—\s+[A-Z ]+:$/, '.').trim();
    let first = /^.*?[.!](?=\s|$)/.exec(text)?.[0] || text;
    if (first.length > RECEIPT_CHARS) first = first.replace(/\s*\([^()]*\)/g, '');
    if (first.length <= RECEIPT_CHARS) return first;
    const cut = first.slice(0, RECEIPT_CHARS);
    const clause = cut.replace(/[;,][^;,]*$/, '');
    return `${clause !== cut && clause.length > RECEIPT_CHARS / 2 ? clause : cut.replace(/\s+\S*$/, '')} …`;
}
function nativeReceipt(s, events) {
    const out = [];
    const stats = events.filter((e) => e.t === 'stat.assigned' && e.d?.id === 'pc');
    if (stats.length) out.push(`ASSIGNS attribute points — ${stats.map((e) => `${e.d.stat} +${e.d.amount}`).join(', ')}.`);
    for (const e of events.filter((x) => x.t === 'check.recorded' && x.d?.feature)) {
        const f = events.findLast((x) => x.t === 'feature.set' && x.d?.feature?.id === e.d.feature)?.d.feature;
        const ready = events.some((x) => x.t === 'object.marked' && /^READY\b/.test(String(x.d?.mark || '')));
        out.push(`FIELD WORK — ${e.d.what}: ${e.d.success ? `success${f ? `; ${f.name} is now ${f.status}` : ''}` : `failed${f ? `; ${f.name} stays as it was` : ''}`}${ready ? '; the contract slip shows READY' : ''}.`);
    }
    for (const e of events.filter((x) => x.t === 'party.member' && x.d?.mode && !x.d.previous)) out.push(`${entityLabel(s, e.d.who)} joins his party.`);
    return out;
}
export function bookedSince(chat, p, u, state) {
    const lines = [];
    for (let i = Math.max(p, -1) + 1; i < u; i++) {
        const m = chat[i];
        if (!m?.is_user || !activeMessage(m) || m.avereth_unplayed) continue;
        const events = messageEvents(m);
        // a #pay card paid by its command has its own line (paidCardFacts, the same messages and events)
        if (!events.length || events.some((e) => String(e.t).startsWith('creation.')) || (rec(m)?.command && events.some((e) => e.t === 'decision.closed' && e.d?.expect))) continue;
        // Handel Stufe 1.7: a local trade with its receipt has its own block (tradeSinceBlock, from the last told reply)
        if (rec(m)?.trade_local) continue;
        // local travel (local_travel.js, only with travelNarration 'visited'): the walk has no reply that told it
        if (rec(m)?.travel_local) {
            const t = rec(m).travel_local;
            lines.push(`He walked to ${placeName(state, t.to)} (${t.minutes} min on the way).`);
            continue;
        }
        if (rec(m)?.command && events.some(e => e.t === 'scene.position')) continue;
        for (const e of events) {
            if (e.t === 'entity.updated' && e.d.set?.custody === 'pc')
                lines.push('Caught alive: ' + entityLabel(state,e.d.id) + '. It travels with him until handover.');
        }
        const outcome = events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const resolved = new Set(events.filter((e) => e.t === 'cmd.resolved' && e.d?.status === 'resolved').map((e) => String(e.d.seq)));
        const steps = (outcome?.actions || []).filter((l) => resolved.has(/^(\d+)\./.exec(String(l))?.[1]));
        lines.push(...(steps.length ? steps.map(receiptLine) : nativeReceipt(state, events)));
    }
    if (!lines.length) return [];
    const shown = lines.slice(-4);
    return [`BOOKED SINCE THE LAST REPLY (completed before this input and already shown. Start after these events. Do not retell them or add intervening actions)${lines.length > shown.length ? ` (${lines.length - shown.length} earlier not shown)` : ''}: ${shown.join(' · ')}`];
}

/**
 * Handel Stufe 1.7 (Fachplan Handel 11 §5.1, Vertrag V3): the trades booked with a local receipt between the last told
 * reply p (lastToldIndex: a System answer or an empty reply told none of them) and input u, as the registered block
 * trade_since beside combat_since: only booked steps, one line each (their resolved step), the last ones within the cap.
 */
export const TRADE_SINCE_CAP = 6;
export function tradeSinceBlock(chat, p, u) {
    const lines = [];
    for (const i of untoldTrade(chat, p, u, rec).inputs) {
        const events = messageEvents(chat[i]);
        const outcome = events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const resolved = new Set(events.filter((e) => e.t === 'cmd.resolved' && e.d?.status === 'resolved').map((e) => String(e.d.seq)));
        lines.push(...(outcome?.actions || []).filter((l) => resolved.has(/^(\d+)\./.exec(String(l))?.[1])).map(receiptLine));
    }
    if (!lines.length) return '';
    const shown = lines.slice(-TRADE_SINCE_CAP);
    return `LOCAL TRADE SINCE THE LAST REPLY (Alaric's clicks at the counter, booked by the engine with a receipt and no reply; they stand as done: the goods and the coin changed hands; nobody offers, asks for, pays or hands them over again)${lines.length > shown.length ? `, the last ${shown.length} of ${lines.length}` : ''}:\n${shown.map((l) => `- ${l}`).join('\n')}`;
}

// Expire prompt advice only. The original correction and the ledger are immutable.
// A local hunt can supersede an unread search, but only with real contact at the
// same site. Authorization, another quarry or an unrelated receipt prove nothing.
const OPEN_STEPS = /^(?:The world reading of the last reply failed: its|Your last reply left open what happened to:) action (\d+)/;
function staleStepAdvice(chat, p, u, line) {
    const match = OPEN_STEPS.exec(line);
    if (!match) return false;
    const played = m => m?.is_user && activeMessage(m) && !m.avereth_unplayed;
    const later = chat.slice(p + 1, u).filter(m => played(m) && messageEvents(m).some(e => e.t === 'turn.begun'));
    // Same horizon as BOOKED SINCE. Never claim these old steps succeeded.
    if (later.length > 4) return true;
    if (!later.length || /\baction \d/.test(line.slice(match[0].length))) return false;
    const seq = Number(match[1]);
    const search = events => {
        const cmd = events.findLast(e => e.t === 'cmd.interpreted')?.d.commands?.find(c => c.seq === seq);
        const check = events.find(e => e.t === 'check.recorded' && e.d.seq === seq && e.d.hunt && e.d.search)?.d;
        return cmd?.type === 'activity' && cmd.kind === 'search' && cmd.what && cmd.what === check?.what && check.at ? check : null;
    };
    const input = chat.slice(0, p).findLast(played);
    const old = input && search(messageEvents(input));
    return !!old && later.some(m => {
        const events = messageEvents(m), next = search(events);
        return rec(input)?.action_input?.selection?.quest === rec(m)?.action_input?.selection?.quest &&
            next?.at === old.at && next.what === old.what && next.result?.kind === 'contact' &&
            next.result.ids?.some(id => events.some(e => e.t === 'scene.entered' && e.d.id === id)) &&
            events.some(e => e.t === 'time.advanced' && e.d.why === 'activity' && e.d.minutes > 0);
    });
}

export function turnBlock(chat, u, content, settings = {}) {
    const r = rec(chat[u]);
    const { state, errors, failures } = foldChat(chat, u + 1);
    const p = lastReplyIndex(chat, u);
    const prev = p >= 0 ? rec(chat[p]) : null;
    const previousInput = chat.slice(0,u).findLast(m => activeMessage(m) && !m.avereth_unplayed && m.is_user);
    const notExecuted = rec(previousInput)?.continuation?.kind === 'planner_not_executed'
        ? [`PREVIOUS INPUT NOT EXECUTED: ${String(previousInput.mes).slice(0,180)}. It caused no action, travel, payment or combat round. Resolve only the current input now.`] : [];
    // Build .144 (S1): a payment card paid by "#pay" between the last reply and this input ran no story turn; the reply
    // tells the handover as done (one line from the stored record, no extra model call)
    const paidCards = paidCardFacts(state, chat.slice(Math.max(p, 0) + 1, u).filter((m) => m.is_user && rec(m)?.command).flatMap((m) => messageEvents(m)));
    // PULSE package C (plan §6 C 5): a pause the last story turn's window cut short, once, from that turn's own events
    const restCut = p >= 0 ? restCutFacts(chat.slice(lastReplyIndex(chat, p) + 1, p).filter((m) => m.is_user && rec(m) && !rec(m).command).flatMap((m) => messageEvents(m))) : [];
    // AP-04: what the engine booked of his since the last reply, for the context plan
    const booked = bookedSince(chat, p, u, state);
    // Kampfregie (.303): rounds the engine resolved without a reply since the last one,
    // and why this round is told (a beat), as one registered block (combat_director.js)
    // (from the last reply that told the story: a System answer or an empty reply told none of them)
    // (a told fight moment of a Kampfregie mode also carries the narrator's length guide: combat_director.js TOLD_WORDS)
    const brief = combatNarration(settings) !== 'narrated' && state.last?.outcome?.kind === 'combat';
    const combatSince = combatSinceBlock(untoldRounds(chat, lastToldIndex(chat, u), u, rec, messageEvents), { beats: r?.combat_cue?.beats || [], skillName: (id) => skillOf(content, id, state)?.name || id, brief });
    const context = turnContext(state, content, {
        input: r?.own_phase_refused ? '' : chat[u].mes,
        hudSpeech: !!r?.action_input,
        corrections: [...(r?.action_input ? [`INPUT MODE: ${r.action_input.mode === 'hud_roleplay' ? 'HUD + ROLEPLAY. The booked HUD action is his complete mechanical choice; accompanying PLAYER MESSAGE is speech/roleplay, never a second action or an order granting allies extra turns.' : 'HUD + FREE ACTIONS. Use only the engine-resolved combined plan; honor every not-taken action.'}${hudSelectionLine(r.action_input)}`] : []), ...notExecuted, ...outfitChange(chat,u,p,state,content), ...paidCards, ...booked, ...restCut, ...(prev && !prev.system_answer ? pCorrections(prev).filter((c) => !staleStepAdvice(chat, p, u, c)) : [])],
        // Fachplan Reise/Ort/Szene §4.9 (E1, AK3): the turn end of the last story reply, for WHERE and its bridge
        // (src/v4/turn_end.js); a System answer asked in between (about that very line) does not take it away
        // (a local walk since then moved him on: that reply's end no longer says where he is, nor what he missed)
        lastEnd: lastStoryEnd(chat, p, u),
        lastReply: p >= 0 ? chat[p].mes : '',
        chronicle: (state.encounter || state.last?.outcome?.kind === 'combat') ? combatChronicle(chat.slice(0, u + 1), messageEvents) : null,
        combatSince,
        // Handel Stufe 1.7 (V3): the trades booked with a local receipt since the last told reply
        tradeSince: tradeSinceBlock(chat, lastToldIndex(chat, u), u),
        // .281 Etappe 8 (F5a): the context plan's flexible budget (settings.contextBudget; context_sources.js default)
        flexBudget: settings.contextBudget,
        rulesBudget: settings.rulesBudget,
        recentTurns: settings.recentTurns,
        systemQuery: r?.command?.llm ? r.command.llm.question || 'help' : null,
        lore: settings.engineLore !== false,
        // .281 Etappe 10 (Fachplan B 2F): the hint slot's switch; off, no optional hint line in the block
        hintSlot: settings.hintSlot !== false,
    });
    return { state, errors, failures, context };
}

export const laterTurns = (chat, id) => chat.slice(id + 1).some((m) => messageEvents(m).length);

/**
 * The greeting of a new chat (SillyTavern sends MESSAGE_RECEIVED for it) starts the campaign (ensureCampaign); every
 * other reply of a campaign is read by src/v4/runtime.js processReplyAny.
 * @returns {{changed: boolean}}
 */
export function startOnGreeting(chat, id, content, { seed, xpMultiplier } = {}) {
    const msg = chat[id];
    if (!msg || msg.is_user || msg.is_system || hasCampaign(chat)) return { changed: false };
    return { changed: ensureCampaign(chat, content, { seed, xpMultiplier }) === 'created' };
}

const displayEsc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const isOutfit = (msg) => msg?.is_user && /^\s*#outfit\b[^#]*$/i.test(msg.mes);

// UI projection only. Neither commands nor IDs are rewritten in mes or events.
const commandLabels = new Map(Object.entries({
    party:'Manage party', skills:'Review skills', class:'Review class', workshop:'Visit workshop',
    rest:'Rest', wait:'Wait', equip:'Equip item', unequip:'Remove equipment', quiver:'Manage arrows',
    passives:'Manage passives', practice:'Practice', take:'Pick up item', give:'Hand over item',
    drop:'Put down item', use:'Use item', field:'Inspect the field', go:'Travel', quest:'Review contract',
    quests:'Review contracts', npc:'Inspect person', stats:'Review attributes', trade:'Trade',
    inventory:'Inspect inventory', bag:'Inspect inventory', status:'Check status', item:'Inspect item',
    assign:'Assign attributes', skill:'Inspect skill', feats:'Review feats', domain:'Inspect domain',
    equipment:'Check equipment', effects:'Check effects', effect:'Inspect effect', combat:'Review combat',
    log:'Read log', journal:'Read journal', audit:'Review event log', system:'Ask about the rules',
    abandon:'Abandon contract', goal:'Review goal', goals:'Review goals', pay:'Confirm payment', map:'Open map', help:'Show help', board:'Read Guild board'
}));
const actions = new Map(Object.entries({
    'party help':'Ask for help', 'party invite':'Invite a companion',
    'party dismiss':'Dismiss companion', 'skills link':'Link skills',
    'skills accept':'Choose skill', 'skills decline':'Decline skill', 'class choose':'Choose class',
    'class later':'Postpone class choice', 'class renew':'Renew class choices',
    'passives accept':'Choose passive', 'passives decline':'Decline passive',
    'quiver fill':'Fill quiver', 'quiver use':'Select ammunition', 'quiver load':'Load arrows',
    'quiver unload':'Unload arrows', 'quiver recover':'Recover arrows', 'workshop order':'Commission equipment',
    'workshop collect':'Collect paid order', 'workshop recover':'Recover workshop deposit'
}));
export function isPlayerCommand(m) {
    const cmd=m?.is_user && /^\s*#([a-z]+)\b/i.exec(m.mes)?.[1]?.toLowerCase();
    return !!cmd && (cmd==='outfit' || commandLabels.has(cmd) || !!rec(m)?.command);
}
export function showPlayerCommand(msg,content) {
    if(isOutfit(msg))return showOutfit(msg,content);
    if(!isPlayerCommand(msg))return false;
    const r=rec(msg), valid=activeMessage(msg) && !msg.avereth_unplayed && r?.input_hash===hash32(msg.mes);
    const events=valid?messageEvents(msg):[];
    const data=type=>events.find(e=>e.t===type)?.d;
    const parts=msg.mes.trim().split('#').slice(1);
    const label=parts.map(part=>{
        const [cmd,arg,option]=part.trim().toLowerCase().split(/\s+/);
        const key=cmd+' '+arg;
        if(cmd==='rest'||cmd==='wait')return commandLabels.get(cmd)+(/^\d+$/.test(arg)?' · '+arg+' min':arg==='until' && /^(morning|dawn|evening|night|noon)$/.test(option)?' until '+option:'');
        if(key==='party help' && (/->\s*\S/.test(part) || (parts.length===1 &&
            (data('rescue.agreed') || data('helper.agreement')?.escapeTo))))return 'Offer to cover an escape';
        if(key==='skills link' && option==='off')return 'Disable skill link';
        const title=actions.get(key)||commandLabels.get(cmd)||'Game command';
        if(parts.length!==1)return title;
        let detail;
        if(cmd==='class')detail=data('class.evolved')?.profile?.name;
        if(cmd==='skills')detail=data('skill.evolved')?.name || data('skill.defined')?.skill?.name;
        if(key==='skills link'){
            const names=data('growth.linked')?.choice?.key?.split('+').map(k=>content?.skills?.get(k.split('@')[0])?.name);
            if(names?.length===2 && names.every(Boolean))detail=names.join(' + ');
        }
        if(cmd==='workshop')detail=data('order.accepted')?.order?.profile?.title || data('object.created')?.object?.name;
        return title+(detail?' · '+detail:'');
    }).join(' · ');
    const text=(!activeMessage(msg)?'[AVERETH · Inactive revision]\n\n':'')+displayEsc(label)+(msg.avereth_unplayed?' · pending':'');
    if(msg.extra?.display_text===text)return false;
    (msg.extra??={}).display_text=text;
    return true;
}

/** Project the host's visible line without decoding the request or changing the input hash.
 * The host may first render the request before the interceptor has booked anything. */
export function showOutfit(msg, content) {
    if (!isOutfit(msg)) return false;
    const r = rec(msg);
    let text = 'Change equipment';
    if (!activeMessage(msg)) text = '[AVERETH · Inactive revision]\n\n' + text;
    else if (msg.avereth_unplayed) text += ' · pending';
    else if (r?.command && r.input_hash === hash32(msg.mes))
        text = displayEsc(outfitSummary(messageEvents(msg), content));
    if (msg.extra?.display_text === text) return false;
    (msg.extra ??= {}).display_text = text;
    return true;
}

/**
 * Patch 10A: the full panel stays in the message record; the player sees useful mechanics
 * and actionable failures, not ordinary internal bookkeeping rejections.
 */
/**
 * User29 P27 (Fachplan §6 P27, GPT-FP09): the HUD choice as the engine recorded it (its label, word for word, with the
 * machine context it carried, e.g. a bid's "The goods stay mine until I accept."), in the HUD mode line where the message
 * sent is his natural sentence (input.generated, action_composer.js reserve) and not the label; never as his speech. A
 * message he wrote himself and older messages (the label as message) as before.
 */
export function hudSelectionLine(input) {
    const label = typeof input?.label === 'string' ? input.label.replace(/[`<>]/g, '').trim() : '';
    if (!input?.generated || !label || input.text === input.label) return '';
    return ` HUD SELECTION (the engine's record of his choice, not his words): "${label.slice(0, 300)}"`;
}

export function playerFacingLines(panel) {
    const clean = (line) => line.startsWith('\x60') && line.endsWith('\x60') ? line.slice(1, -1) : line;
    const out = [];
    for (const raw of String(panel || '').split('\n').filter(Boolean)) {
        const line = clean(raw);
        // A rejected non-canonical fact does not change the state and needs no player action.
        if (/^(?:ENGINE REFUSED\b|ENGINE BLOCKED\b|NOT A DECISION\b|NOT APPLIED\b|NON[- ]CANON(?:ICAL)? FACT\b)/i.test(line)) continue;
        if (/^UNDERSTOOD — /i.test(line)) {
            // A refused/ambiguous PLAYER action is important, ordinary command parsing is not.
            const match = /^UNDERSTOOD — (.+) \((refused|unclear|open)(?:: (.+))?\)$/i.exec(line);
            if (!match) continue;
            const [, action, status, why] = match;
            if (status.toLowerCase() === 'open') continue; // pending world/player response
            // GPR1 (second review of .275): a step after the stop of a hidden trap's failed roll reads as the same step with
            // the roll passed: a later walk or a conditional step shows nothing, a step at the destination waits for the
            // arrival. "walk stopped" would tell the trap before the reply has him reach it
            if (status.toLowerCase() === 'refused' && /^walk stopped$/i.test(why || '')) {
                const type = action.split('→ ').at(-1).trim();
                if (AFTER_TRAVEL_TYPES.includes(type) || type === 'party') out.push('\x60ACTION NOT POSSIBLE — ' + action + ': arrival pending\x60');
                continue;
            }
            const label = status.toLowerCase() === 'refused' ? 'ACTION NOT POSSIBLE' : 'ACTION NEEDS CLARIFICATION';
            out.push('\x60' + label + ' — ' + action + (why ? ': ' + why : '') + '\x60');
            continue;
        }
        // Time is visible in the world HUD; search checks, rewards and combat remain visible.
        if (/^TIME — /i.test(line)) continue;
        out.push(raw);
    }
    return out;
}

/** Render engine-owned display lines as a visually distinct System card without changing the stored panel text. */
function displaySystemPanel(panel, { tactical = false, playerFacing = false, boardLines = 0 } = {}) {
    let raw = playerFacing ? playerFacingLines(panel) : String(panel || '').split('\n').filter((x) => x.length);
    if (!raw.length) return '';
    const clean = (line) => line.startsWith('`') && line.endsWith('`') ? line.slice(1, -1) : line;
    // The structured official board owns this snapshot; keep raw panel intact for audit/plaintext fallback.
    const boardStart = boardLines ? raw.findIndex(line => clean(line).startsWith('SYSTEM — GUILD BOARD ·')) : -1;
    if (boardStart >= 0) raw = raw.filter((_, i) => i < boardStart || i >= boardStart + boardLines);
    // During ACTIVE combat the tactical HUD below the narration owns the current snapshot. Keep the System card as the
    // action/log/refusal record instead of repeating the target table, HP, Range, resources and "Next" a second time.
    if (tactical) raw = raw.filter((line) => !/^(?:COMBAT TARGETS|HP:|Range:|Alaric: MP |Next:)/.test(clean(line)));
    const klass = (line) => {
        if (/not possible|NEEDS CLARIFICATION|NOT TAKEN|REFUSED|FAILED|NOT RECORDED|NOT APPLIED|NO STORY TEXT/i.test(line)) return 'avereth-system-line avereth-system-warning';
        if (/^(?:COMBAT(?: START| END| —)|— (?:Round|Opening)|Next:|SYSTEM — )/.test(line)) return 'avereth-system-line avereth-system-heading';
        if (/^(?:COMBAT TARGETS|HP:|Range:|Alaric: MP|ACTIVE SCENE)/.test(line)) return 'avereth-system-line avereth-system-state';
        if (/^(?:Initiative:|Alaric's attacks vs )/.test(line)) return 'avereth-system-line avereth-system-info';
        return 'avereth-system-line';
    };
    if (!raw.length) return '';
    const combat = raw.some((line) => /COMBAT|Round|Range:|COMBAT TARGETS/.test(clean(line)));
    const shop = raw.filter(line => clean(line).startsWith('SHOP — '));
    const history = shop.length ? '<details class="avereth-offer-history"><summary>Goods offered (' + shop.length + ')</summary>'
        + shop.map(line => '<div>' + displayEsc(clean(line)) + '</div>').join('') + '</details>' : '';
    return `<div class="avereth-system-panel${combat ? ' avereth-system-combat' : ''}">${raw.filter(line=>!shop.includes(line)).map((line) => {
        const text = clean(line);
        return `<div class="${klass(text)}">${displayEsc(text)}</div>`;
    }).join('')}${history}</div>`;
}

/**
 * Show the engine's System block (combat log, checks) above the reply and the player HUD below it: SillyTavern
 * renders extra.display_text instead of mes, while prompts keep using mes. Only what the engine wrote is replaced or
 * removed.
 */
export function showPanel(msg, panel, hud = '', { playerFacing = false } = {}) {
    if (!msg.extra || typeof msg.extra !== 'object') msg.extra = {};
    const r = rec(msg);
    if (panel || hud) {
        const tactical = String(hud || '').includes('avereth-combat-hud');
        msg.extra.display_text = [panel ? displaySystemPanel(panel, { tactical, playerFacing, boardLines: Number(/class="avereth-board" data-board-lines="(\d+)"/.exec(hud)?.[1] || 0) }) : '', msg.mes, hud].filter(Boolean).join('\n\n');
    }
    else if ((r?.panel || r?.hud) && typeof msg.extra.display_text === 'string') delete msg.extra.display_text;
}

/**
 * Prompt-only projection of the chat history (Runtime V3), applied by the generate interceptor to SillyTavern's prompt
 * copy of the chat (coreChat: shallow copies of the messages, so the saved chat, its swipes and what the player sees
 * are never touched):
 *  - the presentation layer's retired tracker blocks (<Blocks>, <World_State>, <Character_Sheet>, <New_NPC>,
 *    <NPC_Update>) are removed from every earlier reply, so old saves stop feeding them back to the narrator;
 *  - only the last `keepTurns` player messages stay, each with its reply; the current message counts (4 keeps it and
 *    the three exchanges before it). Older turns reach the narrator through the engine block (NPC cards, retrieved
 *    memories, facts, quests, threads). keepTurns 0 keeps the whole history.
 * @returns {{removed: number, stripped: number}}
 */
export function projectPromptHistory(messages, { keepTurns = 4, currentInput = null } = {}) {
    let stripped = 0;
    let marked = 0;
    let removed = 0;
    const refused = new Set();
    for (let i=0;i<messages.length;i++) {
        const r=rec(messages[i]);
        if (messages[i]?.is_user && (r?.interp?.failed || r?.action_error) && !r.events?.length) refused.add(i);
    }
    for (let i=messages.length-1;i>=0;i--) {
        const m = messages[i];
        if (m?.is_user && rec(m)?.own_phase_refused) {
            messages[i] = {...m, mes:'[The declared player phase was not executed. Only the booked encounter events occurred.]'};
        }
        // ST snapshots top-level fields before our interceptor books a regenerated edited
        // input. Its shallow copy shares extra with that player row; use the booked revision.
        const unplayed = m?.avereth_unplayed && !(currentInput?.extra && m.extra === currentInput.extra && !currentInput.avereth_unplayed);
        // A host snapshot can predate the system flag. The net gear change already travels via outfitChange.
        if (!activeMessage(m) || unplayed || isOutfit(m) || refused.has(i) || m?.is_system && m.extra?.avereth_notice_for!=null && (refused.has(i-1) || refused.has(m.extra.avereth_notice_for))) {
            messages.splice(i,1); removed++;
        }
    }
    for (let i = 0; i < messages.length; i++) {
        const m = messages[i];
        if (!m || m.is_user || typeof m.mes !== 'string') continue;
        // .190 (stage 4E, N4): a reply whose arrival the engine refused carries one line of what was not booked, in
        // this prompt copy only (the saved chat, swipes and the player's view stay as they are)
        const mark = historyMark(rec(m));
        if (hasTrackerBlocks(m.mes)) { messages[i] = { ...m, mes: stripTrackerBlocks(m.mes) }; stripped += 1; }
        if (mark) { messages[i] = { ...messages[i], mes: `${messages[i].mes}\n\n${mark}` }; marked += 1; }
    }
    if (keepTurns > 0) {
        const users = messages.map((m, i) => (m?.is_user ? i : -1)).filter((i) => i >= 0);
        if (users.length > keepTurns) {
            removed += messages.splice(0,users[users.length - keepTurns]).length;
        }
    }
    return { removed, stripped, marked };
}

/**
 * .190 (N4): the engine line a reply carries in the prompt history when a way of it did not arrive, from its turn end
 * (Fachplan Reise/Ort/Szene §4.9, E1); null otherwise. Arch-P5 (Rückbau §13.8): the line from refused arrive reports
 * is gone with them (since Arch-Paket 3 his ways arrive by default).
 */
export function historyMark(r) {
    return r?.end ? endHistoryMark(r.end) : null;
}
