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
// Differences to the ST host that are deliberate improvements:
//  - type-ahead: submit() never refuses because the world is still being read; inputs queue and run in order once
//    the previous reply's world job has committed (the barrier the runtime needs stays, the UI block goes away)
//  - one atomic snapshot per settled turn through an injected store (no triple GET/POST/GET verification)
//  - history changes are branch operations: rewind(i) truncates the transcript, so a mid-chat delete can never leave
//    a fold gap that locks the campaign
//  - telemetry per turn: time to first receipt, narration time, world time, model calls, prompt prefix reuse
import { ensureCampaign, foldChat, foldBlock, rec, setRec, hasCampaign, lastPlayerIndex, lastReplyIndex, showPanel, messageEvents } from '../host.js';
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
import { composeNarratorRequest, sharedPrefix } from './narrator_prompt.js';

export const SESSION_FORMAT = 'avereth-session';
export const SESSION_VERSION = 1;

/** The engine settings of index.js (DEFAULTS), the single source for every host. */
export const ENGINE_DEFAULTS = Object.freeze({
    enabled: true, compactHistory: true, turnCards: true, legacyHud: false, compactOutput: false, contextBudget: 2400,
    rulesBudget: 800, catalogCaps: true, hintSlot: true, recentTurns: 4, depth: 0, loreSource: 'auto', hud: 'closed',
    historyTurns: 4, stripTrackers: true, recoverReports: true, combatNarration: COMBAT_DEFAULT.mode, xpMultiplier: 1,
    settingsRev: SETTINGS_REV,
});

export const START_TOWNS = Object.freeze(['Alderwatch', 'Glassmere', 'Ashbridge']);

/** The campaign greeting the narrator card's first message produces for a start town. */
export function greetingFor(content, town) {
    const loc = [...content.locations.values()].find((l) => l.name === town && l.type !== 'realm')
        || [...content.locations.values()].find((l) => l.name === town);
    const realm = loc?.realm ? content.factions.get(loc.realm)?.name || content.locations.get(loc.realm)?.name : null;
    return `SYSTEM INITIALIZATION COMPLETE\n\`Location: Public roadside verge outside ${town}${realm ? `, ${realm}` : ''}\``;
}

const now = () => (globalThis.performance?.now ? globalThis.performance.now() : Date.now());
const stamp = () => new Date().toISOString();

/**
 * @param {object} o
 * @param {object} o.content the content pack (src/content.js loadContentPack)
 * @param {object} o.gateway src/session/gateway.js (call + narrate)
 * @param {{preset: object, contract: string, lorebook?: object}} o.narrator the narrator assets
 * @param {object} [o.settings] engine settings overrides (ENGINE_DEFAULTS)
 * @param {{save: Function}} [o.store] persistence: save(snapshot) after every settled step
 * @param {string} [o.persona] the player's name for {{user}}
 * @param {() => boolean} [o.stageActive] whether a stage shows local combat rounds (Kampfregie)
 */
export function createSession({ content, gateway, narrator, settings = {}, store = null, persona = 'Player', stageActive = () => true }) {
    let chat = [];
    let meta = { id: null, title: 'Avereth', created: null, updated: null, chat_metadata: {}, engine: ENGINE_VERSION };
    let epoch = 0;                 // bumps on load/rewind: late answers of an older transcript never write
    let status = 'idle';           // idle | resolving | narrating | reading
    let queue = Promise.resolve();  // inputs run strictly in order (type-ahead)
    let queued = 0;
    let narration = null;          // {controller} of a running narration (stop)
    let lastRequest = null;        // the previous narrator request (prefix telemetry)
    const listeners = new Map();
    const telemetry = [];
    const opts = migrateSettings({ ...settings }, { ...ENGINE_DEFAULTS });

    const emit = (type, detail = {}) => { for (const fn of listeners.get(type) || []) try { fn(detail); } catch (e) { console.error('[Avereth session]', e); } };
    const setStatus = (s) => { status = s; emit('status', { status, queued }); };
    const engineSettings = () => {
        const recentTurns = opts.historyTurns > 0 ? Math.min(opts.recentTurns, opts.historyTurns) : opts.recentTurns;
        return { ...opts, recentTurns, engineLore: !narrator?.lorebook, combatStage: !!stageActive() };
    };
    const llm = (req) => gateway.call(req);
    const current = (e) => () => e === epoch;

    async function persist(reason) {
        meta.updated = stamp();
        emit('change', { reason });
        if (store) {
            try { await store.save(snapshot()); }
            catch (error) { emit('error', { message: `Saving failed: ${error.message}`, error }); }
        }
    }

    function snapshot() {
        return { format: SESSION_FORMAT, version: SESSION_VERSION, meta: structuredClone(meta), chat: structuredClone(chat) };
    }

    // ------------------------------------------------------------------------------------- world reading (extractor)
    const worldJobs = createWorldJobs({
        active: () => ({ chat, chatId: meta.id }),
        run: (c, id, { isCurrent, signal }) => runExtraction(c, id, content, (req) => gateway.call({ ...req, signal }), {
            hud: hudMode(opts), compactOutput: opts.compactOutput === true, catalogCaps: opts.catalogCaps !== false,
            readGuildOnArrival: !!stageActive(), isCurrent,
        }),
        failed: async ({ chat: c, id, hash }, error) => applyExtraction(c, id, content, null, { hash, error: String(error?.message || error), errorKind: 'engine', hud: hudMode(opts) }),
        applied: async ({ id }) => { emit('message', { index: id, kind: 'world' }); await persist('world'); },
        onError: (err) => emit('error', { message: `World reading failed: ${err?.message || err}`, error: err }),
    });

    // ----------------------------------------------------------------------------------------------- messages
    function playerMessage(text, actionInput) {
        return {
            name: persona, is_user: true, is_system: false, send_date: stamp(), mes: text,
            extra: actionInput ? { avereth_action_input: structuredClone(actionInput) } : {},
        };
    }
    function narratorMessage(text = '') {
        return { name: 'Avereth', is_user: false, is_system: false, send_date: stamp(), mes: text, extra: {}, swipe_id: 0, swipes: [text], swipe_info: [{ send_date: stamp(), extra: {} }] };
    }
    function panelMessage(text, hud = null, prose = null) {
        const message = {
            name: 'Avereth System', is_user: false, is_system: true, send_date: stamp(),
            mes: (prose ? `*${String(prose).replace(/\*/g, '')}*\n\n` : '') + '```\n' + (prose ? commentedPanel(text) : text) + '\n```',
            extra: { type: 'comment', isSmallSys: false, avereth_panel: true, ...(prose ? { avereth_comment: true } : {}) },
        };
        const drafts = clarifyDrafts(text);
        if (hud || drafts) showPanel(message, '', [drafts, hud].filter(Boolean).join('\n\n'), { playerFacing: true });
        return message;
    }
    function notice(text, { index = null, kind = 'notice' } = {}) {
        const m = panelMessage(text);
        if (index != null) m.extra.avereth_notice_for = index;
        m.extra.avereth_session_notice = kind;
        chat.push(m);
        emit('message', { index: chat.length - 1, kind });
        return m;
    }

    // ----------------------------------------------------------------------------------------------- lifecycle
    async function start({ town = START_TOWNS[0], greeting = null, seed = newSeed(), title = null, xpMultiplier = 1 } = {}) {
        epoch++;
        const text = greeting || greetingFor(content, town);
        chat = [narratorMessage(text)];
        meta = { id: `av-${Date.now().toString(36)}-${(seed >>> 0).toString(36)}`, title: title || `Avereth · ${town}`, created: stamp(), updated: null, chat_metadata: {}, engine: ENGINE_VERSION };
        const r = processReplyAny(chat, 0, content, { seed, hud: hudMode(opts), stripTrackers: opts.stripTrackers, xpMultiplier });
        if (!r.changed || !hasCampaign(chat)) throw new Error('The campaign could not be started from the greeting.');
        telemetry.length = 0;
        await persist('start');
        return snapshot();
    }

    /** Continue a saved session (this format) or a SillyTavern chat export (see transcript.js). */
    async function load(saved) {
        if (!saved || saved.format !== SESSION_FORMAT || !Array.isArray(saved.chat)) throw new Error('Not an Avereth session save.');
        const block = campaignSupport(saved.chat);
        if (block) throw new Error(block.notice);
        epoch++;
        worldJobs.invalidate();
        chat = structuredClone(saved.chat);
        meta = { ...structuredClone(saved.meta || {}), chat_metadata: saved.meta?.chat_metadata || {} };
        refreshRevisionDisplay(chat);
        const fold = foldChat(chat);
        const blocked = foldBlock(fold);
        if (blocked) throw new Error(blocked.notice);
        emit('change', { reason: 'load' });
        resumeWorld();
        return snapshot();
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
        if (!job) return 0;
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
        const e = epoch;
        queued++;
        emit('status', { status, queued });
        const run = queue.then(() => (e === epoch ? turn(text, { actionInput, e }) : { action: 'cancelled' }));
        queue = run.catch(() => {}).finally(() => { queued--; emit('status', { status, queued }); });
        return run;
    }

    /** Offline guard: what the engine can resolve without a planner (GUI selections, '#' commands, creation). */
    function needsPlanner(text, actionInput) {
        if (actionInput?.mode === 'hud_roleplay') return false;
        const state = foldChat(chat).state;
        const ir = readTurn(text, state, content);
        return !(ir.reason === 'creation' || ir.reason === 'dead' || ir.intent?.kind === 'command');
    }

    async function turn(text, { actionInput, e, type = 'normal' }) {
        const t = { t0: now(), input: String(text).slice(0, 80), calls: 0 };
        const waited = await barrier(e);
        if (waited === null) return { action: 'cancelled' };
        if (gateway.offline && needsPlanner(text, actionInput)) {
            const m = notice('OFFLINE — free text needs a language model to be understood. Choose an action from the bar or the action search, or use a # command (e.g. #rest 60, #status). Nothing was booked.');
            m.extra.avereth_offline = true;
            await persist('notice');
            return { action: 'offline_refused' };
        }
        if (actionInput && actionInput.base_revision !== actionPrefix(chat)) {
            // type-ahead of a GUI action: it was chosen on the world before the last reply was read. The world reading may
            // have changed what it refers to, so it is checked again against the world as it is now; only a choice that
            // is still valid is played (re-stamped), anything else is dropped with its reason before anything is booked.
            const check = validateActionSelection(actionInput.selection, foldChat(chat).state, content);
            if (!check.ok) {
                notice(`ACTION DROPPED — the world changed while “${String(actionInput.label || text).slice(0, 60)}” waited: ${check.reason}. Nothing was booked; choose again.`, { kind: 'stale' });
                await persist('notice');
                return { action: 'stale_refused', reason: check.reason };
            }
            actionInput = { ...actionInput, base_revision: actionPrefix(chat) };
        }
        setStatus('resolving');
        const u = chat.push(playerMessage(text, actionInput)) - 1;
        emit('message', { index: u, kind: 'input' });
        const counting = (req) => { t.calls++; return llm(req); };
        let r;
        try {
            r = await prepareGenerationAsync(chat, content, { type, settings: engineSettings(), llm: counting, waited, isCurrent: current(e) });
        } catch (error) {
            setStatus('idle');
            notice(`ENGINE ERROR — ${error.message}. Nothing further was booked for this input.`, { index: u, kind: 'error' });
            await persist('error');
            return { action: 'error', error };
        }
        if (e !== epoch) return { action: 'cancelled' };
        t.resolved = Math.round(now() - t.t0);
        const done = async (action, extra = {}) => {
            setStatus('idle');
            telemetry.push({ ...t, action, total: Math.round(now() - t.t0), ...extra });
            emit('turn', telemetry.at(-1));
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
                if (r.comment) colour(u, index, panel, e);
                return done('receipt', { receipt: index });
            }
            case 'not_executed':
                if (!chat.some((m) => m.extra?.avereth_notice_for === u)) notice(r.notice, { index: u, kind: 'not_executed' });
                return done('not_executed');
            case 'fold_blocked':
            case 'abort':
                if (r.notice || r.block?.notice) notice(r.notice || r.block.notice, { index: u, kind: 'blocked' });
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
    function colour(u, index, panel, e) {
        const original = panel.mes;
        const still = () => e === epoch && chat[index] === panel && panel.mes === original && !panel.extra.avereth_comment;
        commentRound(chat, u, content, llm, { isCurrent: still }).then(async (said) => {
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
            msg.swipe_info.push({ send_date: stamp(), extra: {} });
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
        try {
            answer = await gateway.narrate({
                messages: req.messages, sampling: req.sampling, signal: controller.signal,
                // what a deterministic narrator (offline chronicle, src/session/chronicle.js) may tell; providers ignore it
                context: { engineBlock: r.context.text, input: chat[u]?.mes || '', name: foldChat(chat, u + 1).state?.entities?.pc?.name || persona },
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
            // nothing of the reply exists: the engine's booked results stand on the player's message
            if (swipeOf != null) { msg.swipes.pop(); msg.swipe_info.pop(); msg.swipe_id = msg.swipes.length - 1; msg.mes = msg.swipes[msg.swipe_id]; msg.extra = structuredClone(msg.swipe_info[msg.swipe_id].extra || {}); }
            else chat.splice(id, 1);
            const stopped = error?.code === 'LLM_CANCELLED';
            notice(stopped ? 'NARRATION STOPPED — the engine results of this turn stand as booked. Use “Narrate again” for the story.'
                : `NO STORY TEXT — the narrator failed (${String(error.message).slice(0, 160)}). The engine results of this turn stand as booked. Use “Narrate again”.`, { index: u, kind: 'narration_failed' });
            return done('narration_failed', { error: String(error.message) });
        }
        narration = null;
        if (e !== epoch) return { action: 'cancelled' };
        msg.mes = answer.content || '';
        if (gateway.chronicle) msg.extra.avereth_chronicle = true;
        const p = processReplyAny(chat, id, content, {
            seed: newSeed(), hud: hudMode(opts), stripTrackers: opts.stripTrackers, narrationMs: Math.round(now() - t0),
            narratorContext: r.context.diagnostics, generatedFrom: source,
        });
        emit('message', { index: id, kind: 'narrated' });
        if (p.foldBlocked) notice(p.foldBlocked.notice, { kind: 'blocked' });
        const extra = { reply: id, first_text_ms: first, narration_ms: Math.round(now() - t0), prompt_chars: req.diagnostics.total_chars,
            prefix_reused: prefix ? Math.round(prefix.share * 1000) / 1000 : null, usage: answer.usage || null };
        const result = await done('narrated', extra);
        if (p.extract) startWorld(id);
        return result;
    }

    /** “Narrate again”: a new narration of the latest told turn as another swipe; the engine results stay. */
    function renarrate() {
        const e = epoch;
        const run = queue.then(async () => {
            if (e !== epoch) return { action: 'cancelled' };
            const u = lastPlayerIndex(chat);
            const reply = lastReplyIndex(chat, chat.length);
            if (u < 0) return { action: 'none' };
            worldJobs.invalidate();
            // drop notices after the input (a failed narration left one)
            while (chat.length - 1 > Math.max(u, reply) && chat.at(-1)?.extra?.avereth_session_notice) chat.pop();
            const t = { t0: now(), input: '(narrate again)', calls: 0 };
            setStatus('resolving');
            const r = await prepareGenerationAsync(chat.slice(0, reply > u ? reply : chat.length), content, { type: 'swipe', settings: engineSettings(), llm, isCurrent: current(e) });
            const done = async (action, extra = {}) => { setStatus('idle'); telemetry.push({ ...t, action, total: Math.round(now() - t.t0), ...extra }); emit('turn', telemetry.at(-1)); await persist(action); return { action, ...extra }; };
            if (r.action !== 'context') return done('not_narratable');
            return narrate(u, r, { e, t, done, swipeOf: reply > u ? reply : null });
        });
        queue = run.catch(() => {});
        return run;
    }

    /** Show another swipe of a reply (its own record comes with it). */
    async function selectSwipe(id, k) {
        const msg = chat[id];
        if (!msg?.swipes || k < 0 || k >= msg.swipes.length || id !== lastReplyIndex(chat, chat.length)) return false;
        worldJobs.invalidate();
        msg.swipe_id = k;
        msg.mes = msg.swipes[k];
        msg.extra = structuredClone(msg.swipe_info?.[k]?.extra || {});
        onSwipedV4(chat, id);
        emit('message', { index: id, kind: 'swipe' });
        resumeWorld();
        await persist('swipe');
        return true;
    }

    /**
     * Branch operation: keep messages [0, index) and discard the rest (an undo to before message `index`). The greeting
     * stays. Folding a prefix of the log can never fail, so this is always safe; the save before it stays in the store.
     */
    async function rewind(index) {
        if (!Number.isInteger(index) || index < 1 || index > chat.length) return false;
        epoch++;
        narration?.controller.abort();
        worldJobs.invalidate();
        chat.length = index;
        refreshRevisionDisplay(chat);
        setStatus('idle');
        emit('change', { reason: 'rewind' });
        resumeWorld();
        await persist('rewind');
        return true;
    }

    function stop() { narration?.controller.abort(); }

    /** 'Apply again' for a reply whose world reading failed (the runtime's reopenExtraction). */
    async function rereadWorld() {
        const id = rereadableReply(chat);
        if (id < 0) return false;
        reopenExtraction(chat, id, content, { hud: hudMode(opts) });
        startWorld(id);
        return true;
    }

    let foldCache = { key: null, fold: null };
    function fold() {
        const key = `${epoch}:${chat.length}:${hash32(JSON.stringify(chat.map((m) => [m.mes?.length, rec(m)?.events?.length, m.is_system, m.swipe_id, m.avereth_inactive])))}`;
        if (foldCache.key !== key) foldCache = { key, fold: foldChat(chat) };
        return foldCache.fold;
    }

    return {
        start, load, submit, renarrate, selectSwipe, rewind, stop, rereadWorld, snapshot,
        get chat() { return chat; },
        get meta() { return meta; },
        get status() { return status; },
        get queued() { return queued; },
        get settings() { return opts; },
        get telemetry() { return telemetry; },
        get gateway() { return gateway; },
        state: () => fold().state,
        fold,
        events: () => chat.flatMap((m) => messageEvents(m)),
        worldPending: () => !!worldJobs.currentJob(),
        needsPlanner,
        on(type, fn) { if (!listeners.has(type)) listeners.set(type, new Set()); listeners.get(type).add(fn); return () => listeners.get(type).delete(fn); },
        /** Wait until every queued input and the world reading have settled (tests, autosave on exit). */
        async idle() { await queue; while (worldJobs.currentJob()) await worldJobs.currentJob(); await queue; },
        setRecord: setRec,
    };
}
