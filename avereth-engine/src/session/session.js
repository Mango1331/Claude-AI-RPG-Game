// GameSession: the Avereth turn loop without SillyTavern.
//
// The runtime (src/v4/runtime.js) was already host-agnostic: it reads and writes a transcript of SillyTavern-shaped
// messages and takes the model calls as an injected function. What tied the game to SillyTavern was the host side:
// the generate interceptor, the narrator prompt assembled by ST from a card, a preset and a lorebook, ST's chat saves
// (with read-back verification because ST swallows save errors), stream ownership heuristics and a fetch monkey-patch.
// This module is that host side written once, as an explicit state machine that any surface can drive: the
// standalone client (client/), the Node tests, a future native app. index.js remains the SillyTavern binding.
//
//   idle ──submit──▶ resolving ──panels──────────────▶ idle            (a receipt; no model call)
//                        │──rejected / blocked ───────▶ idle            (a notice)
//                        └──context──▶ narrating ──▶ reading ──▶ idle  (prose streamed; the world job reads it)
//
// Every operation that changes the transcript (submit, narrate again, swipe, rewind, apply again, start, load) runs on
// ONE queue, strictly in order; start, load and rewind first cancel what is running (epoch). Differences to the ST host
// that are deliberate improvements:
//  - type-ahead: submit() never refuses because the world is still being read; inputs queue and run in order once
//    the previous reply's world job has committed (the barrier the runtime needs stays, the UI block goes away)
//  - one atomic snapshot per settled step through an injected store (no triple GET/POST/GET verification), carrying a
//    revision number and a fingerprint of the folded state (load warns when the rules fold the log differently)
//  - the host's own notices (offline, dropped action, failed narration) are transient events, never transcript rows: the
//    transcript stays exactly what SillyTavern would hold, so a campaign moves between the hosts unchanged
//  - history changes are branch operations: rewind(i) cuts at a turn boundary and hands back the discarded branch
//  - telemetry per turn: model calls by role (world reading and commentary included), time to the engine result, to the
//    first story words, narration and world time, prompt size and prefix reuse
import { foldChat, foldBlock, hasCampaign, lastPlayerIndex, lastReplyIndex, showPanel, messageEvents } from '../host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction, applyExtraction, reopenExtraction, rereadableReply, pendingExtraction, campaignSupport, commentRound, onSwipedV4, refreshRevisionDisplay } from '../v4/runtime.js';
import { createWorldJobs } from '../v4/world_jobs.js';
import { commentedPanel } from '../v4/combat_director.js';
import { generationSource } from '../v4/revisions.js';
import { clarifyDrafts, hudMode } from '../hud.js';
import { migrateSettings, SETTINGS_REV, COMBAT_DEFAULT } from '../settings.js';
import { hash32, ENGINE_VERSION } from '../util.js';
import { newSeed } from '../rng.js';
import { readTurn } from '../ir.js';
import { actionPrefix, validateActionSelection } from '../action_input.js';
import { createProjection } from '../ui/projection.js';
import { composeNarratorRequest, sharedPrefix } from './narrator_prompt.js';
import { roleOf } from './gateway.js';

export const SESSION_FORMAT = 'avereth-session';
export const SESSION_VERSION = 1;

/** The engine settings of index.js (DEFAULTS), the single source for every host. */
export const ENGINE_DEFAULTS = Object.freeze({
    enabled: true, compactHistory: true, turnCards: true, legacyHud: false, compactOutput: false, contextBudget: 2400,
    rulesBudget: 800, catalogCaps: true, hintSlot: true, recentTurns: 4, depth: 0, loreSource: 'auto', hud: 'closed',
    historyTurns: 4, stripTrackers: true, recoverReports: true, combatNarration: COMBAT_DEFAULT.mode, xpMultiplier: 1,
    settingsRev: SETTINGS_REV,
    // the standalone host's own: a plain walk back to a place he has been to is told by the engine (v4/local_travel.js);
    // SillyTavern leaves it unset, so every walk there stays narrated
    travelNarration: 'visited',
});

export const START_TOWNS = Object.freeze(['Alderwatch', 'Glassmere', 'Ashbridge']);

/**
 * The content as the standalone host plays it: the pack unchanged, plus the host's own world rules. Only
 * rules.guild.staff_desk so far: a Guild hall he arrives at has a clerk at its desk when nobody keeps it
 * (v4/shop_staff.js deskClerk; registration, contracts and turn-ins need one). SillyTavern's content never has it.
 * A copy: the pack the page loaded stays as it is.
 */
export function standaloneContent(content, { staffDesk = true } = {}) {
    if (!staffDesk || content?.rules?.guild?.staff_desk === true) return content;
    return { ...content, rules: { ...content.rules, guild: { ...(content.rules?.guild || {}), staff_desk: true } } };
}

/** The campaign greeting the narrator card's first message produces for a start town. */
export function greetingFor(content, town) {
    const loc = [...content.locations.values()].find((l) => l.name === town && l.type !== 'realm')
        || [...content.locations.values()].find((l) => l.name === town);
    const realm = loc?.realm ? content.factions.get(loc.realm)?.name || content.locations.get(loc.realm)?.name : null;
    return `SYSTEM INITIALIZATION COMPLETE\n\`Location: Public roadside verge outside ${town}${realm ? `, ${realm}` : ''}\``;
}

/** The fingerprint of a folded state (what a load must reproduce). Key order is canonical. */
export function stateFingerprint(state) {
    const canonical = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x));
    return hash32(canonical(state)).toString(36);
}

/** The composer's in-flight reservation and the like never belong in a save or an export. */
const TRANSIENT_META = ['pending_action_input', 'avereth_save_revision'];
export function cleanMetadata(md = {}) {
    const out = { ...md };
    for (const k of TRANSIENT_META) delete out[k];
    return out;
}

const now = () => (globalThis.performance?.now ? globalThis.performance.now() : Date.now());

/**
 * @param {object} o
 * @param {object} o.content the content pack (src/content.js loadContentPack)
 * @param {object} o.gateway src/session/gateway.js (call + narrate)
 * @param {{preset: object, contract: string, lorebook?: object}} o.narrator the narrator assets
 * @param {object} [o.settings] engine settings overrides (ENGINE_DEFAULTS)
 * @param {{save: Function}} [o.store] persistence: save(snapshot) after every settled step
 * @param {string} [o.persona] the player's name for {{user}}
 * @param {() => boolean} [o.stageActive] whether a surface shows local combat rounds (Kampfregie): true keeps HUD fight
 *   rounds local (receipts) as the stage does; false narrates every round
 * @param {() => string} [o.clock] ISO time stamps (tests pass a fixed clock)
 * @param {boolean} [o.staffDesk] the host's Guild desk rule (standaloneContent); false plays SillyTavern's world exactly
 */
export function createSession({ content: pack, gateway, narrator, settings = {}, store = null, persona = 'Player', stageActive = () => true, clock = () => new Date().toISOString(), staffDesk = true }) {
    const content = standaloneContent(pack, { staffDesk });
    let chat = [];
    let meta = { id: null, title: 'Avereth', created: null, updated: null, rev: 0, chat_metadata: {}, engine: ENGINE_VERSION };
    let epoch = 0;                 // bumps on start/load/rewind: late answers of an older transcript never write
    let status = 'idle';           // idle | resolving | narrating | reading
    let queue = Promise.resolve();  // every transcript operation runs strictly in order
    let queued = 0;
    let narration = null;          // {controller} of a running narration (stop)
    let lastRequest = null;        // the previous narrator request (prefix telemetry)
    let notices = [];              // the host's transient notices ({id, text, kind, at}), never in the transcript
    let noticeSeq = 0;
    const listeners = new Map();
    const telemetry = [];
    const byReply = new Map();     // reply index -> its turn's telemetry (the world reading counts into it)
    const projection = createProjection();
    const opts = migrateSettings({ ...settings }, { ...ENGINE_DEFAULTS });

    const emit = (type, detail = {}) => { for (const fn of listeners.get(type) || []) try { fn(detail); } catch (e) { console.error('[Avereth session]', e); } };
    const setStatus = (s) => { status = s; emit('status', { status, queued }); };
    const engineSettings = () => {
        const recentTurns = opts.historyTurns > 0 ? Math.min(opts.recentTurns, opts.historyTurns) : opts.recentTurns;
        return { ...opts, recentTurns, engineLore: !narrator?.lorebook, combatStage: !!stageActive() };
    };
    const current = (e) => () => e === epoch;
    /** Every model call, counted by role into the turn it belongs to (the offline author is the engine: no model call). */
    const counted = (t) => (req) => {
        if (t && !gateway.offline) { const r = roleOf(req.purpose); t.calls_by_role[r] = (t.calls_by_role[r] || 0) + 1; }
        return gateway.call(req);
    };
    const newTurn = (input) => ({ t0: now(), input: String(input).slice(0, 80), calls: 0, calls_by_role: {} });

    async function persist(reason) {
        meta.updated = clock();
        meta.rev = (meta.rev || 0) + 1;
        try { meta.fingerprint = stateFingerprint(fold().state); } catch { meta.fingerprint = null; }
        emit('change', { reason });
        if (store) {
            try { await store.save(snapshot()); }
            catch (error) { emit('error', { message: `Saving failed: ${error.message}`, error, save: true }); }
        }
    }

    function snapshot() {
        return { format: SESSION_FORMAT, version: SESSION_VERSION, meta: { ...structuredClone(meta), chat_metadata: cleanMetadata(structuredClone(meta.chat_metadata || {})) }, chat: structuredClone(chat) };
    }

    function notice(text, { kind = 'notice', index = null } = {}) {
        const n = { id: ++noticeSeq, text, kind, index, at: chat.length };
        notices.push(n);
        if (notices.length > 20) notices = notices.slice(-20);
        emit('notice', n);
        return n;
    }

    // ------------------------------------------------------------------------------------- world reading (extractor)
    const worldJobs = createWorldJobs({
        active: () => ({ chat, chatId: meta.id }),
        run: (c, id, { isCurrent, signal }) => {
            const t = byReply.get(id) || null;
            const t0 = now();
            // world: the transcript position, for an author that reads the engine instead of the prose (offline.js)
            return runExtraction(c, id, content, (req) => counted(t)({ ...req, signal, world: { chat: c, id, content } }), {
                hud: hudMode(opts), compactOutput: opts.compactOutput === true, catalogCaps: opts.catalogCaps !== false,
                readGuildOnArrival: !!stageActive(), isCurrent,
            }).finally(() => { if (t) t.world_ms = Math.round(now() - t0); });
        },
        failed: async ({ chat: c, id, hash }, error) => applyExtraction(c, id, content, null, { hash, error: String(error?.message || error), errorKind: 'engine', hud: hudMode(opts) }),
        applied: async ({ id }) => { emit('message', { index: id, kind: 'world' }); await persist('world'); },
        onError: (err) => emit('error', { message: `World reading failed: ${err?.message || err}`, error: err }),
    });

    // ----------------------------------------------------------------------------------------------- messages
    function playerMessage(text, actionInput) {
        return {
            name: persona, is_user: true, is_system: false, send_date: clock(), mes: text,
            extra: actionInput ? { avereth_action_input: structuredClone(actionInput) } : {},
        };
    }
    function narratorMessage(text = '') {
        return { name: 'Avereth', is_user: false, is_system: false, send_date: clock(), mes: text, extra: {}, swipe_id: 0, swipes: [text], swipe_info: [{ send_date: clock(), extra: {} }] };
    }
    /** A System panel as index.js postPanel writes it (the transcript is SillyTavern's, byte for byte in shape). */
    function panelMessage(text, hud = null, prose = null) {
        const message = {
            name: 'Avereth System', is_user: false, is_system: true, send_date: clock(),
            mes: (prose ? `*${String(prose).replace(/\*/g, '')}*\n\n` : '') + '```\n' + (prose ? commentedPanel(text) : text) + '\n```',
            extra: { type: 'comment', isSmallSys: false, avereth_panel: true, ...(prose ? { avereth_comment: true } : {}) },
        };
        const drafts = clarifyDrafts(text);
        if (hud || drafts) showPanel(message, '', [drafts, hud].filter(Boolean).join('\n\n'), { playerFacing: true });
        return message;
    }

    // ----------------------------------------------------------------------------------------------- the queue
    /** Run `fn` after everything before it; `cancelFirst` (start/load/rewind) cancels what is running right away. */
    function enqueue(fn, { cancelFirst = false } = {}) {
        if (cancelFirst) { epoch++; narration?.controller.abort(); worldJobs.invalidate(); }
        const e = epoch;
        queued++;
        emit('status', { status, queued });
        const run = queue.then(() => fn(e));
        queue = run.catch(() => {}).finally(() => { queued--; emit('status', { status, queued }); });
        return run;
    }

    // ----------------------------------------------------------------------------------------------- lifecycle
    function start({ town = START_TOWNS[0], greeting = null, seed = newSeed(), title = null, xpMultiplier = 1, id = null } = {}) {
        return enqueue(async () => {
            const text = greeting || greetingFor(content, town);
            chat = [narratorMessage(text)];
            meta = { id: id || `av-${Date.now().toString(36)}-${(seed >>> 0).toString(36)}`, title: title || `Avereth · ${town}`, created: clock(), updated: null, rev: 0, chat_metadata: {}, engine: ENGINE_VERSION };
            notices = []; telemetry.length = 0; byReply.clear(); lastRequest = null;
            const r = processReplyAny(chat, 0, content, { seed, hud: hudMode(opts), stripTrackers: opts.stripTrackers, xpMultiplier });
            if (!r.changed || !hasCampaign(chat)) throw new Error('The campaign could not be started from the greeting.');
            setStatus('idle');
            await persist('start');
            return snapshot();
        }, { cancelFirst: true });
    }

    /**
     * Continue a saved session (this format; transcript.js reads SillyTavern chat exports into it). Resolves with
     * {snapshot, warnings}: a save written by a newer format is refused; a save whose folded state no longer matches
     * its fingerprint (the rules changed since) loads with a warning.
     */
    function load(saved) {
        if (!saved || saved.format !== SESSION_FORMAT || !Array.isArray(saved.chat)) return Promise.reject(new Error('Not an Avereth session save.'));
        if ((saved.version || 0) > SESSION_VERSION) return Promise.reject(new Error(`This save was written by a newer Avereth (format ${saved.version}).`));
        const block = campaignSupport(saved.chat);
        if (block) return Promise.reject(new Error(block.notice));
        return enqueue(async () => {
            const next = structuredClone(saved.chat);
            refreshRevisionDisplay(next);
            const f = foldChat(next);
            const blocked = foldBlock(f);
            if (blocked) throw new Error(blocked.notice);
            chat = next;
            meta = { rev: 0, ...structuredClone(saved.meta || {}), chat_metadata: cleanMetadata(saved.meta?.chat_metadata || {}) };
            notices = []; telemetry.length = 0; byReply.clear(); lastRequest = null;
            const warnings = [];
            if (saved.meta?.fingerprint && stateFingerprint(f.state) !== saved.meta.fingerprint)
                warnings.push(`The rules of this build (${ENGINE_VERSION}) fold this campaign differently than the build that saved it (${saved.meta.engine || 'unknown'}). It plays on; check the character sheet.`);
            for (const w of warnings) notice(w, { kind: 'warning' });
            setStatus('idle');
            emit('change', { reason: 'load' });
            resumeWorld();
            return { snapshot: snapshot(), warnings };
        }, { cancelFirst: true });
    }

    /** A reply whose world reading was cut off (reload, crash) is read again. */
    function resumeWorld() {
        const id = pendingExtraction(chat);
        if (id >= 0 && lastPlayerIndex(chat) < id) startWorld(id);
    }

    function startWorld(id) {
        const job = worldJobs.start(id);
        if (job) { setStatus('reading'); job.finally(() => { if (status === 'reading') setStatus('idle'); }); }
        return job;
    }

    async function barrier(e) {
        // the runtime's next-turn barrier: never plan on a world the previous reply has not committed yet
        const id = pendingExtraction(chat);
        if (id >= 0 && lastPlayerIndex(chat) < id && !worldJobs.currentJob()) startWorld(id);
        const job = worldJobs.currentJob();
        if (!job) return e === epoch ? 0 : null;
        const t0 = now();
        const done = await job;
        if (e !== epoch) return null;
        if (done?.foldBlocked) throw new Error(done.foldBlocked.notice);
        return Math.round(now() - t0);
    }

    // ----------------------------------------------------------------------------------------------- turns
    /**
     * A player turn: free text, a '#' command, a creation answer, or a GUI selection (actionInput, the composer's
     * avereth_action_input object). Returns a promise of the turn's outcome; turns submitted while another runs
     * queue behind it (type-ahead).
     */
    function submit(text, { actionInput = null } = {}) {
        return enqueue((e) => (e === epoch ? turn(text, { actionInput, e }) : { action: 'cancelled' }));
    }

    /** Offline guard: what the engine can resolve without a planner (GUI selections, '#' commands, creation). */
    function needsPlanner(text, actionInput) {
        if (actionInput?.mode === 'hud_roleplay') return false;
        const ir = readTurn(text, fold().state, content);
        return !(ir.reason === 'creation' || ir.reason === 'dead' || ir.intent?.kind === 'command');
    }

    async function turn(text, { actionInput, e, type = 'normal' }) {
        const t = newTurn(text);
        let waited;
        try { waited = await barrier(e); }
        catch (error) { notice(`WORLD LOCKED — ${error.message}`, { kind: 'blocked' }); return { action: 'fold_blocked' }; }
        if (waited === null) return { action: 'cancelled' };
        if (gateway.offline && needsPlanner(text, actionInput)) {
            notice('OFFLINE — free text needs a language model to be understood. Choose an action from the panel or the action search (Ctrl+K), or use a # command (e.g. #rest 60, #status). Nothing was booked.', { kind: 'offline' });
            return { action: 'offline_refused' };
        }
        if (actionInput && actionInput.base_revision !== actionPrefix(chat)) {
            // type-ahead of a GUI action: it was chosen on the world before the last reply was read. Outside a fight the
            // world reading can change what it refers to, so it is checked again on the world as it is now; a choice
            // still valid is played (re-stamped), anything else is dropped before anything is booked. In a fight the
            // positions move between rounds, so a stale choice is always chosen again (runtime.js stays the authority).
            const s = fold().state;
            const check = actionInput.encounter || s.encounter ? { ok: false, reason: 'the fight moved on' } : validateActionSelection(actionInput.selection, s, content);
            if (!check.ok) {
                notice(`ACTION DROPPED — the world changed while “${String(actionInput.label || text).slice(0, 60)}” waited: ${check.reason}. Nothing was booked; choose again.`, { kind: 'stale' });
                return { action: 'stale_refused', reason: check.reason };
            }
            actionInput = { ...actionInput, base_revision: actionPrefix(chat) };
        }
        setStatus('resolving');
        const u = chat.push(playerMessage(text, actionInput)) - 1;
        emit('message', { index: u, kind: 'input' });
        const llm = counted(t);
        const planning = (req) => { t.calls++; return llm(req); };
        let r;
        try {
            r = await prepareGenerationAsync(chat, content, { type, settings: engineSettings(), llm: planning, waited, isCurrent: current(e) });
        } catch (error) {
            if (e !== epoch) return { action: 'cancelled' };
            setStatus('idle');
            notice(`ENGINE ERROR — ${error.message}. Nothing further was booked for this input.`, { kind: 'error', index: u });
            await persist('error');
            return { action: 'error', error };
        }
        if (e !== epoch) return { action: 'cancelled' };
        t.resolved = Math.round(now() - t.t0);
        const done = async (action, extra = {}) => {
            // a told reply's world reading is already running: the turn is settled for the player, the world not yet
            setStatus(worldJobs.currentJob() ? 'reading' : 'idle');
            telemetry.push(Object.assign(t, { action, total: Math.round(now() - t.t0), ...extra }));
            emit('turn', t);
            await persist(action);
            return { action, index: u, ...extra };
        };
        switch (r.action) {
            case 'panels': {
                chat[u].is_system = true;
                const panel = panelMessage(r.panels.join('\n\n'), r.hud);
                chat.push(panel);
                const index = chat.length - 1;
                emit('message', { index, kind: 'receipt' });
                if (r.comment) colour(u, index, panel, e, t);
                return done('receipt', { receipt: index });
            }
            case 'not_executed': {
                // as index.js: the not-executed notice is a System panel of the transcript (the input stays, unbooked)
                if (!chat.some((m) => m.extra?.avereth_notice_for === u)) {
                    const m = panelMessage(r.notice);
                    m.extra.avereth_notice_for = u;
                    chat.push(m);
                    emit('message', { index: chat.length - 1, kind: 'receipt' });
                }
                return done('not_executed');
            }
            case 'fold_blocked':
            case 'abort':
                if (r.notice || r.block?.notice) notice(r.notice || r.block.notice, { kind: 'blocked', index: u });
                return done(r.action);
            case 'none':
            case 'clear':
                return done(r.action);
            case 'context':
                return narrate(u, r, { e, t, done });
            default:
                return done(r.action || 'unknown');
        }
    }

    /** Kampfregie voice B: a short commentary decorates a local round's receipt after it is saved (fail-soft). */
    function colour(u, index, panel, e, t) {
        const original = panel.mes;
        // decoration only while nothing came after it: the panel is part of the revision a next choice is stamped on, so a
        // comment landing after the player already chose (queued or booked) would make that choice stale for nothing
        const still = () => e === epoch && chat[index] === panel && panel.mes === original && !panel.extra.avereth_comment
            && queued === 0 && chat.length === index + 1;
        commentRound(chat, u, content, counted(t), { isCurrent: still }).then(async (said) => {
            if (!said?.text || !still()) return;
            panel.mes = '*' + said.text.replace(/\*/g, '') + '*\n\n' + commentedPanel(original);
            panel.extra.avereth_comment = true;
            emit('message', { index, kind: 'comment' });
            await persist('comment');
        }).catch(() => {});
    }

    async function narrate(u, r, { e, t, done, swipeOf = null }) {
        setStatus('narrating');
        const req = composeNarratorRequest({
            chat, u, engineBlock: r.context.text, loreKeys: r.loreKeys || [], preset: narrator.preset,
            contract: narrator.contract, lorebook: narrator.lorebook, historyTurns: Number(opts.historyTurns) || 0, user: persona,
        });
        const prefix = lastRequest ? sharedPrefix(lastRequest, req) : null;
        lastRequest = req;
        const source = generationSource(chat, u);
        let msg, id;
        if (swipeOf != null) {
            msg = chat[swipeOf];
            msg.swipes.push('');
            msg.swipe_info.push({ send_date: clock(), extra: {} });
            msg.swipe_id = msg.swipes.length - 1;
            msg.mes = '';
            msg.extra = {};
            id = swipeOf;
        } else {
            msg = narratorMessage('');
            id = chat.push(msg) - 1;
        }
        emit('message', { index: id, kind: 'narration' });
        const controller = new AbortController();
        narration = { controller, id };
        const t0 = now();
        let first = null, answer;
        if (!gateway.offline) t.calls_by_role.narrator = (t.calls_by_role.narrator || 0) + 1;
        try {
            answer = await gateway.narrate({
                messages: req.messages, sampling: req.sampling, signal: controller.signal,
                // what a deterministic narrator (offline chronicle, src/session/chronicle.js) may tell; providers ignore it
                context: { engineBlock: r.context.text, input: chat[u]?.mes || '', name: fold().state?.entities?.pc?.name || persona, chat, u, content },
                onDelta: (_d, acc) => {
                    if (e !== epoch) return;
                    if (first === null) first = Math.round(now() - t.t0);
                    msg.mes = acc;
                    emit('stream', { index: id, text: acc });
                },
            });
        } catch (error) {
            narration = null;
            if (e !== epoch) return { action: 'cancelled' };
            // nothing of the reply is kept: the engine's booked results stand on the player's message
            if (swipeOf != null) { msg.swipes.pop(); msg.swipe_info.pop(); msg.swipe_id = msg.swipes.length - 1; msg.mes = msg.swipes[msg.swipe_id]; msg.extra = structuredClone(msg.swipe_info[msg.swipe_id].extra || {}); }
            else {
                chat.splice(id, 1);
                // online run 19.12.2026 (NF-9): no telling of this input is kept, so what it booked was never shown; the next
                // told turn hears it as booked and not yet told (host.js bookedSince), not as shown. SillyTavern keeps a
                // stopped reply and never sets it
                if (chat[u]?.is_user) chat[u].extra = { ...(chat[u].extra || {}), avereth_untold: true };
            }
            emit('message', { index: id, kind: 'removed' });
            const stopped = error?.code === 'LLM_CANCELLED';
            notice(stopped ? 'NARRATION STOPPED — the engine results of this turn stand as booked. Use “Narrate again” for the story.'
                : `NO STORY TEXT — the narrator failed (${String(error.message).slice(0, 160)}). The engine results of this turn stand as booked. Use “Narrate again”.`, { kind: stopped ? 'stopped' : 'narration_failed', index: u });
            return done('narration_failed', { error: String(error.message) });
        }
        narration = null;
        if (e !== epoch) return { action: 'cancelled' };
        if (chat[u]?.extra?.avereth_untold) delete chat[u].extra.avereth_untold;
        msg.mes = answer.content || '';
        if (gateway.chronicle) msg.extra.avereth_chronicle = true;
        const p = processReplyAny(chat, id, content, {
            hud: hudMode(opts), stripTrackers: opts.stripTrackers, narrationMs: Math.round(now() - t0),
            narratorContext: r.context.diagnostics, generatedFrom: source,
        });
        emit('message', { index: id, kind: 'narrated' });
        if (p.foldBlocked) notice(p.foldBlocked.notice, { kind: 'blocked' });
        if (answer.finish_reason === 'length') notice('The story text was cut off at the length limit. “Narrate again” tells it anew; the engine results stand.', { kind: 'cut' });
        byReply.set(id, t);
        const extra = { reply: id, first_text_ms: first, narration_ms: Math.round(now() - t0), prompt_chars: req.diagnostics.total_chars,
            prefix_reused: prefix ? Math.round(prefix.share * 1000) / 1000 : null, usage: answer.usage || null };
        // the world reading starts before the turn is reported done: no moment shows 'idle' over an unread reply
        if (p.extract && e === epoch) startWorld(id);
        return done('narrated', extra);
    }

    /** “Narrate again”: a new narration of the latest told turn as another swipe; the engine results stay. */
    function renarrate() {
        return enqueue(async (e) => {
            if (e !== epoch) return { action: 'cancelled' };
            const u = lastPlayerIndex(chat);
            const reply = lastReplyIndex(chat, chat.length);
            if (u < 0) return { action: 'none' };
            worldJobs.invalidate();
            notices = notices.filter((n) => n.at < chat.length);
            const t = newTurn('(narrate again)');
            setStatus('resolving');
            const swipe = reply > u;
            const r = await prepareGenerationAsync(chat.slice(0, swipe ? reply : chat.length), content, { type: swipe ? 'swipe' : 'regenerate', settings: engineSettings(), llm: counted(t), isCurrent: current(e) });
            if (e !== epoch) return { action: 'cancelled' };
            const done = async (action, extra = {}) => { setStatus(worldJobs.currentJob() ? 'reading' : 'idle'); telemetry.push(Object.assign(t, { action, total: Math.round(now() - t.t0), ...extra })); emit('turn', t); await persist(action); return { action, ...extra }; };
            if (r.action !== 'context') return done('not_narratable');
            return narrate(u, r, { e, t, done, swipeOf: swipe ? reply : null });
        });
    }

    /** Show another swipe of the latest reply (its own record comes with it). Waits for the running turn. */
    function selectSwipe(id, k) {
        return enqueue(async (e) => {
            const msg = chat[id];
            if (e !== epoch || !msg?.swipes || k < 0 || k >= msg.swipes.length || id !== lastReplyIndex(chat, chat.length) || lastPlayerIndex(chat) > id) return false;
            worldJobs.invalidate();
            msg.swipe_id = k;
            msg.mes = msg.swipes[k];
            msg.extra = structuredClone(msg.swipe_info?.[k]?.extra || {});
            onSwipedV4(chat, id);
            emit('message', { index: id, kind: 'swipe' });
            resumeWorld();
            await persist('swipe');
            return true;
        });
    }

    /**
     * Branch operation: go back to before player turn `index` (a player message), keeping [0, index). Folding a prefix of
     * the log can never fail. Resolves with the discarded branch as a save of its own (the client keeps it, so a rewind
     * can be undone), or null when `index` is not the start of a turn.
     */
    function rewind(index) {
        if (!Number.isInteger(index) || index < 1 || index >= chat.length || !chat[index]?.is_user) return Promise.resolve(null);
        const target = chat[index];
        return enqueue(async () => {
            const at = chat.indexOf(target);
            if (at < 1) return null;
            const branch = snapshot();
            // a narration the rewind cancelled leaves its reply without a record: not part of the kept branch
            while (branch.chat.length && !branch.chat.at(-1).is_user && !branch.chat.at(-1).is_system && !branch.chat.at(-1).extra?.avereth) branch.chat.pop();
            try { branch.meta.fingerprint = stateFingerprint(foldChat(branch.chat).state); } catch { branch.meta.fingerprint = null; }
            // (a save id the server accepts: letters, digits, '.', '_' and '-')
            branch.meta.id = `${meta.id}-b${Date.now().toString(36)}`;
            branch.meta.title = `${meta.title} (before rewind)`;
            branch.meta.branch_of = meta.id;
            chat.length = at;
            refreshRevisionDisplay(chat);
            notices = []; lastRequest = null;
            setStatus('idle');
            emit('change', { reason: 'rewind' });
            resumeWorld();
            await persist('rewind');
            return branch;
        }, { cancelFirst: true });
    }

    function stop() { narration?.controller.abort(); }

    /**
     * 'Apply again' for a reply whose world reading failed or stayed partial (the runtime's reopenExtraction). Only the
     * latest told reply, before anything was booked after it, can be read again (rereadableReply); `index` names the reply
     * the player meant: another one is refused with a notice instead of re-reading a different reply.
     */
    function rereadWorld(index = null) {
        return enqueue(async (e) => {
            if (e !== epoch) return false;
            const id = rereadableReply(chat);
            if (id < 0 || (index != null && index !== id)) {
                notice('NOT READ AGAIN — only the latest story can be read into the world again, and only before the next turn is booked. This story stays as it was read; the engine results of its turn stand.', { kind: 'reread_refused' });
                return false;
            }
            reopenExtraction(chat, id, content, { hud: hudMode(opts) });
            startWorld(id);
            return true;
        });
    }

    /** The one cached fold of the transcript (src/ui/projection.js), shared with every surface. */
    function fold() { return projection.current(chat); }

    return {
        start, load, submit, renarrate, selectSwipe, rewind, stop, rereadWorld, snapshot,
        get chat() { return chat; },
        get meta() { return meta; },
        get status() { return status; },
        get queued() { return queued; },
        /** Operations waiting behind the one being resolved or told (queued counts that one too). While the world is
         *  read nothing runs, so a submitted turn waiting on the reading counts as waiting. */
        get waiting() { return Math.max(0, queued - (status === 'resolving' || status === 'narrating' ? 1 : 0)); },
        /** The reply 'Apply again' can read again, or -1. */
        rereadable: () => rereadableReply(chat),
        get settings() { return opts; },
        /** the content this session plays (the pack plus the host rules, standaloneContent) */
        get content() { return content; },
        get telemetry() { return telemetry; },
        get gateway() { return gateway; },
        projection,
        state: () => fold().state,
        fold,
        events: () => chat.flatMap((m) => messageEvents(m)),
        worldPending: () => !!worldJobs.currentJob(),
        /** The host's notices still current (created since the transcript last grew). */
        notices: () => notices.filter((n) => n.at >= chat.length),
        dismissNotice(id) { notices = notices.filter((n) => n.id !== id); emit('notice', { id, dismissed: true }); },
        needsPlanner,
        on(type, fn) { if (!listeners.has(type)) listeners.set(type, new Set()); listeners.get(type).add(fn); return () => listeners.get(type).delete(fn); },
        /** Wait until every queued operation and the world reading have settled (tests, autosave on exit). */
        async idle() { await queue; while (worldJobs.currentJob()) await worldJobs.currentJob(); await queue; },
    };
}
