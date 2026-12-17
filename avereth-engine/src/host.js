import { activeMessage } from './v4/revisions.js';
import { actionInputHash, actionInputOf } from './action_input.js';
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
import { scanChat } from './validate.js';
import { startCampaign, playerTurn, narratorReply, turnContext } from './engine.js';
import { loreKeys, reportKeys } from './context.js';
import { extractReport, tolerantJson } from './delta.js';
import { turnPanel } from './display.js';
import { endHistoryMark, endBridge } from './v4/turn_end.js';
import { AFTER_TRAVEL_TYPES } from './v4/commands.js';
import { renderHud } from './hud.js';
import { hash32, clone, normText, swapWords, hasTrackerBlocks, stripTrackerBlocks, ENGINE_VERSION } from './util.js';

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
export function ensureCampaign(chat, content, { seed, force = false, runtime = 'v3', planner, ruleset, xpMultiplier } = {}) {
    if (hasCampaign(chat)) return 'exists';
    if (hasStoredCampaign(chat)) return 'hidden';
    const first = chat[0];
    if (!first || first.is_user) return 'none';
    const played = chat.filter((m) => m.is_user && !m.is_system).length;
    if (played > 1 && !force) return 'legacy';
    const events = startCampaign(content, { seed, firstMessage: first.mes, runtime, planner, ...(ruleset ? { ruleset } : {}), ...(xpMultiplier !== undefined ? { xpMultiplier } : {}) });
    setRec(first, { v: RECORD_VERSION, events, text_hash: hash32(first.mes) });
    return 'created';
}

/**
 * Called right before a generation. Resolves the latest player message once (stored on that message, so swipes and
 * regenerations reuse the same dice) and returns what the host must do.
 * settings.engineLore = false leaves the descriptive world lore to the host's lorebook (the engine block keeps
 * mechanics and state only); loreKeys names the current realm and location for that lorebook's retrieval.
 * settings.engineEnvelope = false leaves the World Envelope out of the block (Gen 3.5; for a comparison only).
 * @returns {{action: 'none'|'clear'|'abort'|'panels'|'context', dirty: boolean, panels?: string[], context?: object, loreKeys?: string[], index?: number, errors?: string[]}}
 */
export function prepareGeneration(chat, content, { type = 'normal', settings = {} } = {}) {
    if (type === 'quiet' || type === 'impersonate') return { action: 'clear', dirty: false };
    if (!hasCampaign(chat)) return { action: 'none', dirty: false };
    const u = lastPlayerIndex(chat);
    if (u < 0) return { action: 'none', dirty: false };
    const msg = chat[u];
    let dirty = false;
    let r = rec(msg);
    if (type !== 'continue' && (!r || r.input_hash !== hash32(msg.mes))) {
        const before = foldChat(chat, u);
        const t = playerTurn(before.state, content, msg.mes, { msg: u, auditLog: () => scanChat(chat, { eventsOf: messageEvents, recordOf: rec }, u) });
        r = { v: RECORD_VERSION, input_hash: hash32(msg.mes), events: t.events, command: t.command ? { panels: t.command.panels, llm: t.command.llm } : null };
        setRec(msg, r);
        dirty = true;
    }
    if (r?.command && !r.command.llm) {
        if (r.command.posted) return { action: 'abort', dirty }; // regenerate/continue on a command: nothing to narrate
        r.command.posted = true;
        setRec(msg, r);
        return { action: 'panels', panels: r.command.panels, index: u, dirty: true };
    }
    const { state, errors, context } = turnBlock(chat, u, content, settings);
    return { action: 'context', context, loreKeys: loreKeys(state, content), dirty, errors };
}

/** Kampfregie: the last reply before u that told the story, past System answers and empty replies (they told nothing). */
export function lastToldIndex(chat, u) {
    let q = lastReplyIndex(chat, u);
    while (q >= 0 && rec(chat[q]) && !toldReply(rec(chat[q]))) q = lastReplyIndex(chat, q);
    return q;
}

/** The turn end (§4.9) of the last story reply at or before reply index p, past System answers; null without one. */
function lastStoryEnd(chat, p) {
    let q = p;
    while (q >= 0 && rec(chat[q])?.system_answer) q = lastReplyIndex(chat, q);
    return q >= 0 ? rec(chat[q])?.end || null : null;
}

/** The engine block for player message u: the state after that message, the reply before it, the host's settings. */
function outfitChange(chat, u, p, state, content) {
    if (state.encounter || rec(chat[u])?.command || state.meta?.runtime !== 'v4') return [];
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
function receiptLine(line) {
    const text = String(line).split('\n')[0].replace(/^\d+\.\s*/, '').replace(RECEIPT_DIRECTION, '').replace(/\s+—\s+[A-Z ]+:$/, '.').trim();
    const first = /^.*?[.!](?=\s|$)/.exec(text)?.[0] || text;
    return first.length > 200 ? `${first.slice(0, 200).replace(/\s+\S*$/, '')} …` : first;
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
        const outcome = events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const resolved = new Set(events.filter((e) => e.t === 'cmd.resolved' && e.d?.status === 'resolved').map((e) => String(e.d.seq)));
        const steps = (outcome?.actions || []).filter((l) => resolved.has(/^(\d+)\./.exec(String(l))?.[1]));
        lines.push(...(steps.length ? steps.map(receiptLine) : nativeReceipt(state, events)));
    }
    if (!lines.length) return [];
    const shown = lines.slice(-4);
    return [`BOOKED SINCE THE LAST REPLY (his own steps the engine has already booked before this input; no reply has told them yet: they stand as done and in effect; nobody offers, asks for, pays or books them again)${lines.length > shown.length ? ` (${lines.length - shown.length} earlier not shown)` : ''}: ${shown.join(' · ')}`];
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
    // AP-04: what the engine booked of his since the last reply, for the context plan of a V4 campaign; the old packing
    // (settings.contextPlan false, and every V3 campaign) stays byte for byte as it was (context.js buildContext)
    const booked = settings.contextPlan !== false && state.meta?.runtime === 'v4' ? bookedSince(chat, p, u, state) : [];
    // Kampfregie (experiment/hybrid-combat-architecture): rounds the engine resolved without a reply since the last one,
    // and why this round is told (a beat), as one registered block (combat_director.js)
    // (from the last reply that told the story: a System answer or an empty reply told none of them)
    // (a told fight moment of a Kampfregie mode also carries the narrator's length guide: combat_director.js TOLD_WORDS)
    const brief = combatNarration(settings) !== 'narrated' && state.last?.outcome?.kind === 'combat';
    const combatSince = state.meta?.runtime === 'v4' ? combatSinceBlock(untoldRounds(chat, lastToldIndex(chat, u), u, rec, messageEvents), { beats: r?.combat_cue?.beats || [], skillName: (id) => skillOf(content, id, state)?.name || id, brief }) : '';
    const context = turnContext(state, content, {
        input: r?.own_phase_refused ? '' : chat[u].mes,
        hudSpeech: !!r?.action_input,
        corrections: [...(r?.action_input ? [`INPUT MODE: ${r.action_input.mode === 'hud_roleplay' ? 'HUD + ROLEPLAY. The booked HUD action is his complete mechanical choice; accompanying PLAYER MESSAGE is speech/roleplay, never a second action or an order granting allies extra turns.' : 'HUD + FREE ACTIONS. Use only the engine-resolved combined plan; honor every not-taken action.'}${hudSelectionLine(r.action_input)}`] : []), ...notExecuted, ...outfitChange(chat,u,p,state,content), ...paidCards, ...booked, ...restCut, ...(prev && !prev.system_answer ? (state.meta?.runtime === 'v4' ? pCorrections(prev) : prev.corrections || []) : [])],
        // Fachplan Reise/Ort/Szene §4.9 (E1, AK3): the turn end of the last story reply, for WHERE and its bridge
        // (src/v4/turn_end.js); a System answer asked in between (about that very line) does not take it away
        lastEnd: lastStoryEnd(chat, p),
        lastReply: p >= 0 ? chat[p].mes : '',
        chronicle: state.meta?.runtime === 'v4' && (state.encounter || state.last?.outcome?.kind === 'combat') ? combatChronicle(chat.slice(0, u + 1), messageEvents) : null,
        combatSince,
        // Handel Stufe 1.7 (V3): the trades booked with a local receipt since the last told reply
        tradeSince: state.meta?.runtime === 'v4' ? tradeSinceBlock(chat, lastToldIndex(chat, u), u) : '',
        // .281 Etappe 8 (F5a): "Kontextplan v2" (settings.contextPlan, on unless false) packs with its own flexible budget
        // (settings.contextBudget, F-P4 A+ candidate 2.400; without it the given budget); off, the old packing keeps
        // settings.budget (1.400) byte for byte. .281 Gegenreview 1: both budgets go on and buildContext takes the one of
        // the packing it uses, so a V3 campaign (always the old packing) keeps settings.budget also with the plan on
        // (until then it packed with contextBudget)
        contextPlan: settings.contextPlan !== false,
        budget: settings.budget,
        flexBudget: settings.contextPlan === false ? undefined : settings.contextBudget ?? settings.budget,
        rulesBudget: settings.rulesBudget,
        recentTurns: settings.recentTurns,
        systemQuery: r?.command?.llm ? r.command.llm.question || 'help' : null,
        lore: settings.engineLore !== false,
        envelope: settings.engineEnvelope !== false,
        // .281 Etappe 10 (Fachplan B 2F): the hint slot's switch; off, no optional hint line in the block
        hintSlot: settings.hintSlot !== false,
    });
    return { state, errors, failures, context };
}

export const laterTurns = (chat, id) => chat.slice(id + 1).some((m) => messageEvents(m).length);

// ------------------------------------------------------------------------------------------ report request
// Test 5, runs 1 and 2: with Reasoning low, GLM ended only 5 of 15 replies with the fact report. The prompt's wording
// (the engine block's last line, the Megumin checklist addendum) made no difference; the reasoning mostly never planned
// the report, and once dropped it after planning it. A reply without a valid report therefore gets one separate,
// report-only request while the player reads it. The answer is applied as if the narrator had written it.
export const REPORT_REQUEST_HEAD = "[AVERETH ENGINE — FACT REPORT REQUEST] The narrator's reply below came without its fact report. Here you are the engine's bookkeeper, not the narrator: write no story. Read the player's message and the reply, and write the fact report the reply owed, measured against the game state that follows: only what the reply itself newly established, with the keys and rules under FACT REPORT; {} if it established nothing new.";

// Live run 25.09. 01:31: a reply showed several rats and reported them as one free text in "combat" ("rat pack — first
// rat …, two more …"). Attackers the engine cannot take as individual combatants (delta.js) are asked for the same way:
// only the attackers the reply has established, one "new" entry each, their refs in "combat"; no story.
export const ATTACKERS_REQUEST_HEAD = "[AVERETH ENGINE — COMBAT ATTACKERS REQUEST] The narrator's reply below established attackers, but its fact report did not identify them as individual combatants. Here you are the engine's bookkeeper, not the narrator: write no story and do not continue it. Return only one <avereth> report with two keys: \"new\", one entry for each distinct attacker the reply has already established that the game state below does not list yet (kind \"creature\" with its species, or \"npc\"; a pack or swarm is its individual animals, as many as the reply shows; band = its distance to Alaric), and \"combat\" {\"by\": [...]} naming every attacker by its ref, or by its name or label if the game state already lists it.";

// Live run 27.09. 02:30: the player walked from the roadside verge outside Redmarch into the city and the Guild; the
// reply passed the gate guard and found Marta at the Guild's desk, and its report named the city ("location") and no
// spot. Where the reply ends and who is there is asked for the same way: only "place" and who of the people it introduced
// is there ("present"); no story. Live run 27.09. 04:11: asked who was NOT there ("leave"), the answer named everyone in
// the reply, the two clerks at the desk included, and the next reply brought two new clerks.
export const PLACE_REQUEST_HEAD = "[AVERETH ENGINE — PLACE REQUEST] The narrator's reply below took Alaric from where the game began, outside the city, into the city, and its fact report named the city but not the spot where he is when the reply ends. Here you are the engine's bookkeeper, not the narrator: write no story and do not continue it. Return only one <avereth> report with two keys: \"place\", the spot where Alaric is when the reply ends (a short name, e.g. \"Adventurers' Guild hall\"), and \"present\", the refs of the people listed below who are with him at that spot when the reply ends ([] if none of them is).";

const listOf = (x) => (x === undefined || x === null ? [] : Array.isArray(x) ? x : [x]);
const commitmentsOf = (x) => listOf(x).flatMap((cb) => (typeof cb === 'string' ? [{ by: cb }] : cb && Array.isArray(cb.by) ? cb.by.map((by) => ({ ...cb, by })) : cb ? [cb] : []));

/** The reply's own report with the attackers the request named: the unidentified entries out, the answer's "new" and "combat" in. */
function withAttackers(report, attackers, answer) {
    const out = new Set(attackers.map((a) => normText(a.by)));
    const drop = new Set(attackers.map((a) => a.ref && normText(a.ref)).filter(Boolean)); // a pack the report introduced
    const held = attackers.map((a) => a.group).filter(Boolean); // a group held as one creature: its animals take its place
    return {
        ...report,
        new: [...listOf(report.new).filter((n) => !drop.has(normText(n?.ref))), ...listOf(answer.new)],
        combat: [...commitmentsOf(report.combat).filter((cb) => !out.has(normText(cb?.by))), ...commitmentsOf(answer.combat)],
        ...(held.length ? { leave: [...listOf(report.leave), ...held] } : {}),
    };
}

/** The reply's own report with the spot the request named: its place; whom the reply introduced and the answer does not
 * name as present stays where the reply met them. No "present" list: nobody is sent away. */
function withPlace(report, answer) {
    const here = new Set(listOf(answer.present).map((x) => normText(x)));
    const gone = Array.isArray(answer.present) ? listOf(report.new).filter((n) => n && n.ref && !here.has(normText(n.ref)) && !(n.name && here.has(normText(n.name)))).map((n) => n.ref) : [];
    return { ...report, place: answer.place, leave: [...listOf(report.leave), ...gone] };
}

/**
 * The separate request for the missing report of reply `id`: the engine block the narrator had for this turn (without
 * lore), the player's message and the reply as the player sees it. Null when there is nothing to ask: the reply has a
 * report, is a System answer, belongs to character creation (no report keys), changed since, or a later turn was
 * already resolved without it.
 * @returns {null|{systemPrompt: string, prompt: string, hash: string}}
 */
export function reportRequest(chat, id, content, { settings = {} } = {}) {
    const msg = chat[id];
    const r = rec(msg);
    if (!msg || msg.is_user || msg.is_system || !r || r.system_answer || !(r.report_error || r.attackers?.length || r.unplaced) || r.text_hash !== hash32(msg.mes)) return null;
    const u = lastUserIndex(chat, id);
    if (u < 0 || laterTurns(chat, id)) return null;
    const { state, context } = turnBlock(chat, u, content, { ...settings, engineLore: false });
    if (!r.report_error && r.attackers?.length) {
        return {
            systemPrompt: `${ATTACKERS_REQUEST_HEAD}\n\n${context.text}`,
            prompt: `PLAYER'S MESSAGE:\n${chat[u].mes}\n\nNARRATOR'S REPLY:\n${msg.mes}\n\nIts "combat" named: ${r.attackers.map((a) => `"${a.by}"${a.group ? ' (a group the game state lists as one creature: its animals are the attackers, each a "new" entry)' : ''}`).join(', ')}. Write the attackers now: exactly one <avereth>{"new":[…],"combat":{"by":[…]}}</avereth>, nothing else. Do not continue the story.`,
            hash: r.text_hash,
        };
    }
    if (!r.report_error) {
        const met = listOf(r.unplaced_report?.new).filter((n) => n && n.ref).map((n) => `"${n.ref}" (${[n.name, ...listOf(n.desc)].filter(Boolean).map(String).join(', ').slice(0, 80)})`);
        return {
            systemPrompt: `${PLACE_REQUEST_HEAD}\n\n${context.text}`,
            prompt: `PLAYER'S MESSAGE:\n${chat[u].mes}\n\nNARRATOR'S REPLY:\n${msg.mes}\n\nIts report named the city reached ("${r.unplaced.city}") but no spot in it. ${met.length ? `The people its report introduced: ${met.join(', ')}.` : 'Its report introduced nobody.'} Write the place now: exactly one <avereth>{"place":"…","present":[…]}</avereth>, nothing else. Do not continue the story.`,
            hash: r.text_hash,
        };
    }
    if (!reportKeys(state, content, { outcome: state.last.outcome }).length) return null;
    return {
        systemPrompt: `${REPORT_REQUEST_HEAD}\n\n${context.text}`,
        prompt: `PLAYER'S MESSAGE:\n${chat[u].mes}\n\nNARRATOR'S REPLY:\n${msg.mes}\n\nWrite the fact report for this reply now: exactly one <avereth>{…}</avereth>, nothing else.`,
        hash: r.text_hash,
    };
}

/** The report in the answer to a report request: tagged like the narrator's, or a bare JSON object. */
export function reportFromAnswer(text) {
    const s = String(text ?? '');
    const tagged = extractReport(s);
    if (tagged.report) return { report: tagged.report };
    const a = s.indexOf('{');
    const b = s.lastIndexOf('}');
    if (!/<avereth>/i.test(s) && a >= 0 && b > a) {
        const bare = tolerantJson(s.slice(a, b + 1));
        if (bare.value) return { report: bare.value };
    }
    return { report: null, error: /<avereth>/i.test(s) ? tagged.error : 'no report in the answer' };
}

/**
 * Apply the answer to reportRequest. The reply is validated again, now with the recovered report, against the state
 * before it: the same rules and dice as if the narrator had written it; its events and display are replaced, the
 * visible text stays. Refused when the reply changed meanwhile (swipe, edit, continue) or a later turn was resolved
 * without it. An answer without a usable report (or none: answer null) leaves the facts as they were and says so.
 * @returns {{changed: boolean, applied?: boolean, error?: string, result?: object}}
 */
export function applyReportAnswer(chat, id, content, answer, { hash, ms = null, hud = 'closed', stripTrackers = true } = {}) {
    const msg = chat[id];
    const r = rec(msg);
    const attackers = !r?.report_error && r?.attackers?.length ? r.attackers : null; // the reply's report stands, its attackers were asked for
    const unplaced = !r?.report_error && !attackers && r?.unplaced ? r.unplaced : null; // the reply's report stands, its spot was asked for
    if (!msg || !r || !(r.report_error || attackers || unplaced) || r.text_hash !== hash || hash32(msg.mes) !== hash) return { changed: false, error: 'the reply changed' };
    // too late (the next turn was resolved without it): the facts stay as they were, the notice above the reply says so
    const late = laterTurns(chat, id);
    const got = late ? { report: null, error: 'too late: a later turn was resolved without it' } : answer == null ? { report: null, error: 'no answer' } : reportFromAnswer(answer);
    const { state } = foldChat(chat, id);
    // the request records what the reply established; an open story thread is the narrator's to set (live run 24.09.
    // 23:23: the request made the clerk's pending questions a deadline thread "registration … fee due" that nobody
    // closed, and seven turns after the registration the clerk asked for the paid fee again)
    // for attackers, the reply's own report stays and only its unidentified attackers are replaced by the answer's; for
    // the spot, the reply's own report stays and gets the answer's place and who is not there (leave)
    const spot = unplaced && typeof got.report?.place === 'string' && got.report.place.trim() ? got.report : null;
    const report = attackers ? (got.report ? withAttackers(r.attackers_report || {}, attackers, got.report) : r.attackers_report || null)
        : unplaced ? (spot ? withPlace(r.unplaced_report || {}, spot) : r.unplaced_report || null)
        : got.report ? { ...got.report, threads: undefined } : null;
    let result = narratorReply(state, content, report ? `${msg.mes}\n<avereth>${JSON.stringify(report)}</avereth>` : msg.mes, { msg: id, stripTrackers });
    // an answer that still names attackers the game cannot tell apart (a pack again) is not used at all: the reply keeps
    // its own report, and no pack of the answer's stays behind as one creature
    const unusable = !!(attackers && got.report && result.attackers);
    if (unusable) result = narratorReply(state, content, r.attackers_report ? `${msg.mes}\n<avereth>${JSON.stringify(r.attackers_report)}</avereth>` : msg.mes, { msg: id, stripTrackers });
    // the visible text is already clean: the note about tracker blocks the reply had written comes from its first pass
    const trackerNote = (r.corrections || []).find((c) => c.startsWith('Your last reply wrote tracker blocks'));
    if (trackerNote && !result.corrections.includes(trackerNote)) result.corrections.unshift(trackerNote);
    const from = r.report_error || (attackers ? 'attackers' : 'place');
    // an answer that still names no individual attackers, or no spot, brought nothing either
    const failed = !got.report ? got.error : unusable ? 'the answer named no attackers the game can tell apart' : unplaced && !spot ? 'the answer named no place' : null;
    const recovery = !failed ? { from, ms } : { from, failed, ...(late ? { late: true } : {}), ms };
    const events = late ? r.events : [...result.events, { t: 'report.requested', d: { ok: !failed, error: from, ...(failed ? { failed } : {}), ms } }];
    const panel = turnPanel(state, content, result.state.last?.check, { ...result, recovery });
    const view = renderHud(result.state, content, hud);
    showPanel(msg, panel, view);
    setRec(msg, {
        v: RECORD_VERSION, events, text_hash: hash32(msg.mes), corrections: late ? r.corrections : result.corrections, accepted: late ? r.accepted : result.accepted,
        rejected: late ? r.rejected : result.rejected, report_error: result.report_error, attackers: (late ? r.attackers : result.attackers) || undefined,
        unplaced: (late ? r.unplaced : result.unplaced) || undefined, recovery, panel: panel || undefined, hud: view || undefined,
    });
    return { changed: true, applied: !failed, error: failed || undefined, result };
}

/**
 * Called when a reply was received (or a greeting created). Validates the fact report into events on this swipe and
 * strips the report from the visible text. The System block (what was resolved) goes above the reply and the player
 * HUD (Character + World, rendered from the state after this reply) below it: display only, never in a prompt.
 * hud: 'closed' | 'open' | 'off'. recover: a missing report will be asked for separately (reportRequest); the reply's
 * record says so (recovery 'pending') until the answer is applied.
 * @returns {{changed: boolean, result?: object, recover?: boolean}}
 */
export function processReply(chat, id, content, { seed, swaps = [], hud = 'closed', stripTrackers = true, recover = false, runtime = 'v3', planner, xpMultiplier } = {}) {
    const msg = chat[id];
    if (!msg || msg.is_user || msg.is_system) return { changed: false };
    // the greeting of a new chat (SillyTavern sends MESSAGE_RECEIVED for it) starts the campaign, in the runtime set
    // for new campaigns
    if (!hasCampaign(chat)) {
        return { changed: ensureCampaign(chat, content, { seed, runtime, planner, xpMultiplier }) === 'created' };
    }
    const r = rec(msg);
    if (r && r.text_hash === hash32(msg.mes)) return { changed: false }; // already processed (this exact text)
    const u = lastUserIndex(chat, id);
    if (u < 0) return { changed: false };
    const userRec = rec(chat[u]);
    if (userRec?.command?.llm) {
        msg.mes = swapWords(extractReport(msg.mes).clean, swaps);
        setRec(msg, { v: RECORD_VERSION, events: [], system_answer: true, text_hash: hash32(msg.mes) });
        return { changed: true };
    }
    const { state } = foldChat(chat, id);
    const result = narratorReply(state, content, msg.mes, { msg: id, stripTrackers });
    msg.mes = swapWords(result.clean, swaps);
    // a missing report, attackers the report did not identify, or the city reached from the start without a spot in it
    // (delta.js): asked for separately while the player reads
    const pending = recover && (!!result.report_error || !!result.attackers || !!result.unplaced) && !laterTurns(chat, id)
        && (!!result.attackers || !!result.unplaced || reportKeys(state, content, { outcome: state.last.outcome }).length > 0);
    const panel = turnPanel(state, content, result.state.last?.check, { ...result, recovery: pending ? 'pending' : null });
    const view = renderHud(result.state, content, hud);
    showPanel(msg, panel, view);
    setRec(msg, {
        v: RECORD_VERSION, events: result.events, text_hash: hash32(msg.mes), corrections: result.corrections,
        accepted: result.accepted, rejected: result.rejected, report_error: result.report_error, recovery: pending ? 'pending' : undefined,
        attackers: result.attackers || undefined, attackers_report: result.attackers ? result.report : undefined,
        unplaced: result.unplaced || undefined, unplaced_report: result.unplaced ? result.report : undefined,
        panel: panel || undefined, hud: view || undefined,
    });
    return { changed: true, result, recover: pending };
}

const displayEsc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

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
    const history = shop.length ? '<details class="avereth-offer-history"><summary>Warenangebot (' + shop.length + ')</summary>'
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
 * An edited reply keeps the facts it established (typo fixes, rewording): its record is re-stamped so it keeps
 * applying. To retcon, the player edits in a new report block (`<avereth>{...}</avereth>`, `{}` = no facts): the
 * reply is then re-validated against the state before it and its events are replaced. Only the latest reply can be
 * retconned: later turns were resolved against its facts (rolls, XP, knowledge) and are not replayed, so an older
 * reply keeps its facts and the host is told to delete the later messages first.
 * @returns {{changed: boolean, text?: boolean, refused?: string}} text = the visible message text changed (host
 *   re-renders it); refused = a retcon that was not applied (host shows it)
 */
export function onEdited(chat, id, content) {
    const msg = chat[id];
    const r = rec(msg);
    if (!msg || msg.is_user || !r) return { changed: false };
    if (content && !r.system_answer && extractReport(msg.mes).report !== null && hasCampaign(chat) && !r.events?.some((e) => e.t === 'campaign.started')) {
        if (chat.slice(id + 1).some((m) => messageEvents(m).length)) {
            r.text_hash = hash32(msg.mes);
            setRec(msg, r);
            return { changed: true, refused: 'Retcon works only on the latest reply: delete the later messages first, then save this edit again. The reply keeps its facts for now.' };
        }
        const { state } = foldChat(chat, id);
        const result = narratorReply(state, content, msg.mes, { msg: id });
        msg.mes = result.clean;
        const panel = turnPanel(state, content, result.state.last?.check, result);
        const view = r.hud ? renderHud(result.state, content, /<details class="avereth-hud" open>/.test(r.hud) ? 'open' : 'closed') : '';
        showPanel(msg, panel, view);
        setRec(msg, {
            v: RECORD_VERSION, events: result.events, text_hash: hash32(msg.mes), corrections: result.corrections,
            accepted: result.accepted, rejected: result.rejected, report_error: result.report_error, retcon: true, panel: panel || undefined, hud: view || undefined,
        });
        return { changed: true, text: true };
    }
    r.text_hash = hash32(msg.mes);
    if (r.panel || r.hud) showPanel(msg, r.panel, r.hud); // the edited narration between the same System block and HUD
    setRec(msg, r);
    return r.panel || r.hud ? { changed: true, text: true } : { changed: true };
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
        if (!activeMessage(m) || unplayed || refused.has(i) || m?.is_system && m.extra?.avereth_notice_for!=null && (refused.has(i-1) || refused.has(m.extra.avereth_notice_for))) {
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
