#!/usr/bin/env node
// Revision probe: a FREE acceptance probe (no network, no provider call, no API key) of save/reload/fold integrity and of
// Edit / Swipe / Regenerate on naturally played, saved chats, driven through the REAL host code (index.js + src/) of an
// engine checkout on a minimal fake SillyTavern context (as tests/v4/host_lib.js), with SillyTavern's own choreography
// re-enacted step by step from SillyTavern 1.19.1 public/script.js:
//   load       getChat(): chat.splice(0, n, ...file) → CHAT_CHANGED (a page load: a fresh index.js instance on the chat)
//   save       the modern host's disk projection (src/v4/persist_view.js persistView) of [header, ...chat], JSON
//   edit       messageEditDone → updateMessage (trim, mes, swipes[swipe_id], extra.bias, tainted) → MESSAGE_EDITED
//   swipe      swipe(): syncMesToSwipe; overswipe → swipe_id = swipes.length, clearMessageData → MESSAGE_SWIPED →
//              Generate('swipe') → saveReply('swipe') (MESSAGE_RECEIVED inside, swipe_info after it); standardSwipe:
//              swipe_id, clearMessageData, syncSwipeToMes (mes and extra from swipe_info) → MESSAGE_SWIPED
//   regenerate Generate('regenerate'): GENERATION_STARTED → last reply removed → MESSAGE_DELETED → interceptor →
//              CHAT_COMPLETION_SETTINGS_READY → narrator request → saveReply (new row, MESSAGE_RECEIVED, swipe 0 after
//              it) → GENERATION_ENDED; the extractor runs in the host's world job
// The narrator and extractor of a Regenerate answer with what the run recorded (chat-completions.jsonl); every other LLM
// call is a finding. Nothing of the engine is changed; the runs are only read.
//
// usage: node revision_probe.mjs --engine <engine-root> --runs <lab>/runs --out <json> [--only RUN,...] [--md <md>]
//        [--logs <lab>/logs] [--every 5] [--include-unfinished] [--verbose] [--played-engines <cache-dir>]
//        --played-engines: also fold and validate each saved chat with the engine commit it was played on (run.json
//        git.commit), exported read-only with `git archive` into <cache-dir>/<commit>; reported as drift (information)
//        node revision_probe.mjs --engine <engine-root> --calibrate-only        (calibration result on stdout)
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';

const SELF = fileURLToPath(import.meta.url);
const RESULT_MARK = '@@REVISION_PROBE_RESULT@@';
const EDIT_TEXT = 'I stay where I am and say nothing for a moment.';
const SWIPE_TEXT = 'Alaric pauses for a breath and looks around; nothing else happens.';
const PROBE_VERSION = 'revision-probe 1.1'; // 1.1: a run that ended during its last reply's world sync is settled first (reload.resume_pending)

function parseArgs(argv) {
    const a = {};
    for (let i = 0; i < argv.length; i++) {
        if (!argv[i].startsWith('--')) continue;
        const name = argv[i].slice(2), next = argv[i + 1];
        if (next === undefined || next.startsWith('--')) a[name] = true; else { a[name] = next; i++; }
    }
    return a;
}

// ------------------------------------------------------------------------------------------------ small helpers
const clone = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
const canonical = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x));
const sameJson = (a, b) => canonical(a) === canonical(b);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Paths where two JSON values differ (at most `max`). */
function diffPaths(a, b, max = 12, at = '$', out = []) {
    if (out.length >= max) return out;
    if (sameJson(a, b)) return out;
    if (a && b && typeof a === 'object' && typeof b === 'object' && Array.isArray(a) === Array.isArray(b)) {
        const keys = Array.isArray(a) ? [...Array(Math.max(a.length, b.length)).keys()] : [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
        for (const k of keys) {
            if (out.length >= max) break;
            diffPaths(a[k], b[k], max, `${at}${Array.isArray(a) ? `[${k}]` : `.${k}`}`, out);
        }
        return out;
    }
    const show = (v) => { const s = JSON.stringify(v); return s === undefined ? 'undefined' : s.length > 160 ? `${s.slice(0, 157)}...` : s; };
    out.push(`${at}: expected ${show(a)}, got ${show(b)}`);
    return out;
}

/** The mechanical summary of a folded state (the P state the checks compare and the report shows). */
function mech(s) {
    const pc = s?.entities?.pc, sh = pc?.sheet || {};
    const cls = typeof sh.class === 'string' ? sh.class : sh.class?.id ?? sh.class?.name ?? (sh.class ? canonical(sh.class) : null);
    return {
        location: s?.scene?.location ?? null, at: s?.scene?.at ?? null, minute: s?.clock?.minute ?? null, turn: s?.turn ?? null, mode: s?.mode ?? null,
        hp: sh.hp ?? null, mp: sh.mp ?? null, sta: sh.sta ?? null, gold: sh.gold ?? null, xp: sh.xp ?? null, level: sh.level ?? null, free_points: sh.free_points ?? null,
        class: cls, pc_status: pc?.status ?? null,
        inventory: Object.entries(sh.inventory || {}).map(([k, v]) => `${k}:${v}`).sort(),
        equipment: Object.entries(sh.equipment || {}).map(([k, v]) => `${k}:${typeof v === 'string' ? v : canonical(v)}`).sort(),
        held_objects: Object.values(s?.objects || {}).filter((o) => o?.holder?.entity === 'pc').map((o) => `${o.id}:${o.qty ?? 1}`).sort(),
        quests: Object.fromEntries(Object.entries(s?.quests || {}).map(([k, q]) => [k, q?.status ?? null]).sort()),
        people: Object.values(s?.entities || {}).filter((e) => e?.kind === 'npc').length,
        creatures: Object.values(s?.entities || {}).filter((e) => e?.kind === 'creature').length,
        party: s?.party?.members ? Object.fromEntries(Object.entries(s.party.members).map(([k, m]) => [k, m?.mode ?? null]).sort()) : null,
        encounter: s?.encounter?.id ?? null,
        guild_rank: s?.guild?.membership?.rank ?? null,
        memories: (s?.memories || []).length,
    };
}

// ================================================================================================ child: the probe
async function createProbe(engine, { verbose = false } = {}) {
    const imp = (rel) => import(pathToFileURL(path.join(engine, rel)).href);
    const host = await imp('src/host.js');
    const { loadContentPack } = await imp('src/content.js');
    const { validateState } = await imp('src/validate.js');
    const { persistView } = await imp('src/v4/persist_view.js');
    const util = await imp('src/util.js');
    const { activeMessage } = await imp('src/v4/revisions.js');
    const { NOTHING_LINE } = await imp('src/v4/extract.js');
    const { pendingExtraction } = await imp('src/v4/runtime.js');
    const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(engine, 'content', name), 'utf8')));
    const { foldChat, messageEvents, rec, inputRecordError, lastUserIndex } = host;

    // ---- captured host output
    const log = { toastErrors: [], toastWarnings: [], consoleErrors: [], consoleWarnings: [], listenerErrors: [], worldDone: 0, otherFetches: [] };
    const original = { info: console.info, warn: console.warn, error: console.error, log: console.log, debug: console.debug };
    const text = (args) => args.map((x) => (x instanceof Error ? `${x.message}` : typeof x === 'string' ? x : (() => { try { return JSON.stringify(x); } catch { return String(x); } })())).join(' ').slice(0, 600);
    console.info = (...a) => { const t = text(a); if (t.startsWith('[Avereth] world completion')) log.worldDone++; if (verbose) original.error('[info]', t); };
    console.warn = (...a) => { log.consoleWarnings.push(text(a)); if (verbose) original.error('[warn]', text(a)); };
    console.error = (...a) => { log.consoleErrors.push(text(a)); if (verbose) original.error('[error]', text(a)); };
    console.log = (...a) => { if (verbose) original.error('[log]', text(a)); };
    console.debug = () => {};

    // ---- the provider: every LLM request goes to the current mode; none leaves this process
    const calls = [];
    let inflight = 0;
    let provider = denyProvider;
    function denyProvider(call) { call.unexpected = true; return { status: 500, json: { error: { message: 'revision probe: no LLM call is expected here' } } }; }
    const completion = (content_, finish = 'stop') => ({ id: 'revision-probe', object: 'chat.completion', model: 'recorded', choices: [{ index: 0, message: { role: 'assistant', content: content_ }, finish_reason: finish }], usage: { prompt_tokens: 0, completion_tokens: 0 } });
    async function llmFetch(options) {
        const body = JSON.parse(options.body);
        const messages = body.messages || [];
        const phase = options.averethPhase || (messages.some((m) => String(m.content).includes('[AVERETH ENGINE')) ? 'narrator' : 'st_other');
        const call = { phase, n: calls.length };
        calls.push(call);
        inflight++;
        try {
            await sleep(5); // a provider answers later than SillyTavern's own bookkeeping after an event (saveReply's tail)
            const out = await provider(call, messages, body);
            return new Response(JSON.stringify(out.json), { status: out.status || 200, headers: { 'Content-Type': 'application/json' } });
        } finally { inflight--; }
    }
    async function fakeFetch(url, options = {}) {
        const u = String(url instanceof URL ? url.href : url);
        if (u.startsWith('file:')) return new Response(fs.readFileSync(fileURLToPath(u), 'utf8'), { status: 200, headers: { 'Content-Type': 'application/json' } });
        if (u.endsWith('/api/backends/chat-completions/generate')) return llmFetch(options);
        log.otherFetches.push(u);
        return new Response(JSON.stringify({ error: 'revision probe: offline' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
    }

    // ---- the fake SillyTavern context (a non-modern host as in tests/v4/host_lib.js; Chat Completion "custom" source)
    const ET = { MESSAGE_RECEIVED: 'received', GENERATION_ENDED: 'ended', GENERATION_STARTED: 'started', CHAT_COMPLETION_SETTINGS_READY: 'ready',
        GENERATION_STOPPED: 'stop', MESSAGE_EDITED: 'edited', CHAT_CHANGED: 'chat', MESSAGE_DELETED: 'deleted', MESSAGE_SWIPED: 'swiped' };
    const handlers = {};
    let chatId = 'revision-probe';
    let saves = 0;
    const prompts = {};
    let initialized;
    const ready = new Promise((r) => { initialized = r; });
    const statusEl = { textContent: '', dataset: {} };
    const c = {
        chat: [], characters: [{ name: 'Avereth V4', avatar: 'avereth-v4.png', description: `SANDBOX NARRATOR CONTRACT ${util.NARRATOR_CONTRACT_REVISION}` }], characterId: 0,
        extensionSettings: {}, getCurrentChatId: () => chatId, getRequestHeaders: () => ({}),
        mainApi: 'openai', chatCompletionSettings: { chat_completion_source: 'custom', custom_url: 'http://recorded.invalid/api/v1', custom_model: 'recorded' },
        eventTypes: ET,
        eventSource: { on(type, fn) { (handlers[type] ||= []).push(fn); if (type === ET.MESSAGE_SWIPED) initialized(); } },
        saveChat: async () => { saves++; }, saveSettingsDebounced() {}, setExtensionPrompt(key, value) { prompts[key] = value; },
        addOneMessage() {}, updateMessageBlock() {},
        generateRaw: async () => { calls.push({ phase: 'generateRaw', unexpected: true }); throw new Error('revision probe: generateRaw is not expected (custom endpoint path)'); },
        substituteParams: (s) => s,
    };
    let loaded = false;
    async function emit(type, ...args) {
        for (const fn of [...(handlers[type] || [])]) {
            try { await fn(...args); } catch (err) { log.listenerErrors.push(`${type}: ${String(err?.stack || err).slice(0, 400)}`); }
        }
    }
    async function settle({ world = false, worldBase = 0, timeoutMs = 10000 } = {}) {
        const t0 = Date.now();
        while (Date.now() - t0 < timeoutMs) {
            await sleep(10);
            if (inflight === 0 && (!world || log.worldDone > worldBase)) {
                for (let i = 0; i < 5; i++) await sleep(0);
                return true;
            }
        }
        return false;
    }
    /** Load a chat: the first one is a page load (a fresh index.js on it), later ones SillyTavern's getChat (CHAT_CHANGED). */
    async function open(messages, id) {
        chatId = id;
        if (!loaded) {
            c.chat = messages;
            globalThis.fetch = fakeFetch;
            globalThis.document = { getElementById: (x) => (x === 'avereth_status' ? statusEl : null), querySelector: () => null, querySelectorAll: () => [] };
            globalThis.SillyTavern = { getContext: () => c };
            globalThis.toastr = { error(t) { log.toastErrors.push(String(t).slice(0, 600)); }, warning(t) { log.toastWarnings.push(String(t).slice(0, 600)); }, info() {}, success() {} };
            await import(`${pathToFileURL(path.join(engine, 'index.js')).href}?revision-probe`);
            await ready;
            loaded = true;
        } else {
            c.chat.splice(0, c.chat.length, ...messages);
            await emit(ET.CHAT_CHANGED, id);
        }
        await settle();
    }
    /** The disk projection of the active chat as the modern host writes it. */
    const disk = () => JSON.stringify([{ chat_metadata: { tainted: true }, user_name: 'unused', character_name: 'unused' }, ...persistView(c.chat)]);
    /** SillyTavern's reloadCurrentChat: the same chat id, its file read again. */
    async function reload(diskText) { await open(JSON.parse(diskText).slice(1), chatId); }
    function mark() {
        const m = { calls: calls.length, saves, toastErrors: log.toastErrors.length, toastWarnings: log.toastWarnings.length, consoleErrors: log.consoleErrors.length,
            consoleWarnings: log.consoleWarnings.length, listenerErrors: log.listenerErrors.length, worldDone: log.worldDone };
        return {
            ...m,
            since: () => ({
                calls: calls.slice(m.calls), saves: saves - m.saves, toastErrors: log.toastErrors.slice(m.toastErrors), toastWarnings: log.toastWarnings.slice(m.toastWarnings),
                consoleErrors: log.consoleErrors.slice(m.consoleErrors).filter((x) => x.startsWith('[Avereth]')), listenerErrors: log.listenerErrors.slice(m.listenerErrors),
                worldDone: log.worldDone - m.worldDone,
            }),
        };
    }

    // ---- SillyTavern 1.19.1 message operations (public/script.js), on the active chat
    const now = () => new Date().toISOString();
    function ensureSwipes(m) {
        if (!m || typeof m !== 'object' || m.is_user || m.extra?.isSmallSys) return false;
        let updated = false;
        if (!Array.isArray(m.swipes)) { m.swipes = [m.mes ?? '']; updated = true; }
        if (typeof m.swipe_id !== 'number') { m.swipe_id = 0; updated = true; }
        const info = () => ({ send_date: m.send_date, gen_started: m.gen_started, gen_finished: m.gen_finished, extra: {} });
        if (!Array.isArray(m.swipe_info)) { m.swipe_info = m.swipes.map(info); updated = true; }
        for (let i = 0; i < m.swipes.length; i++) {
            if (typeof m.swipes[i] !== 'string') { m.swipes[i] = ''; updated = true; }
            if (!m.swipe_info[i] || typeof m.swipe_info[i] !== 'object') { m.swipe_info[i] = info(); updated = true; }
        }
        return updated;
    }
    function syncMesToSwipe(id) {
        const m = c.chat[id];
        if (!m || typeof m.swipe_id !== 'number' || !Array.isArray(m.swipe_info) || !Array.isArray(m.swipes)) return false;
        if (typeof m.swipes[m.swipe_id] !== 'string' || !m.swipe_info[m.swipe_id] || typeof m.swipe_info[m.swipe_id] !== 'object') return false;
        m.swipes[m.swipe_id] = m.mes; // chat_metadata.tainted || chat.length > 1
        Object.assign(m.swipe_info[m.swipe_id], { send_date: m.send_date, gen_started: m.gen_started, gen_finished: m.gen_finished, extra: structuredClone(m.extra) });
        return true;
    }
    function syncSwipeToMes(id, swipeId) {
        const m = c.chat[id];
        m.swipe_id = swipeId;
        if (typeof m.swipes?.[swipeId] !== 'string') return false;
        const info = m.swipe_info?.[swipeId];
        m.mes = m.swipes[swipeId];
        m.send_date = info?.send_date; m.gen_started = info?.gen_started; m.gen_finished = info?.gen_finished;
        m.extra = structuredClone(info?.extra) ?? {};
        return true;
    }
    function clearMessageData(m) {
        if (m.extra && typeof m.extra === 'object') for (const k of ['memory', 'display_text', 'media', 'inline_image', 'files', 'fileLength', 'generationType', 'negative', 'title', 'append_title']) delete m.extra[k];
        delete m.gen_started; delete m.gen_finished;
    }
    /** messageEditDone: updateMessage, then MESSAGE_EDITED (MESSAGE_UPDATED has no handler on a non-modern host). */
    async function stEdit(id, newText) {
        const m = c.chat[id];
        m.extra ??= {};
        const t = newText.trim(); // power_user.trim_spaces
        m.mes = t;
        if (m.swipe_id !== undefined) { ensureSwipes(m); m.swipes[m.swipe_id] = t; }
        m.extra.bias = m.is_system || m.is_user || m.extra?.type === 'narrator' ? '' : null;
        await emit(ET.MESSAGE_EDITED, id);
        await settle();
    }
    /** swipe() with an existing target swipe (arrows on the last reply, or the swipe picker on any reply): standardSwipe. */
    async function stSwipeTo(id, target, { picker = false } = {}) {
        const m = c.chat[id];
        if (!picker && id !== c.chat.length - 1) throw new Error('harness: SillyTavern swipes with the arrows only on the last message');
        if (!picker && ensureSwipes(m)) syncMesToSwipe(id); // isMessageSwipeable
        syncMesToSwipe(id);
        if (target === (m.swipe_id ?? 0)) return;
        m.swipe_id = target;
        clearMessageData(m);
        if (!syncSwipeToMes(id, target)) throw new Error(`harness: swipe ${target} of message ${id} does not exist`);
        await emit(ET.MESSAGE_SWIPED, id);
        await settle();
    }
    /** swipe() to the right past the last swipe (overswipe REGENERATE): the swipe that is about to be generated. */
    async function stOverswipe(id) {
        const m = c.chat[id];
        if (ensureSwipes(m)) syncMesToSwipe(id);
        syncMesToSwipe(id);
        m.swipe_id = m.swipes.length;
        clearMessageData(m);
        await emit(ET.MESSAGE_SWIPED, id);
    }
    function coreChat(type) {
        const core = c.chat.filter((x) => !x.is_system);
        if (type === 'swipe') core.pop();
        return core.map((m, index) => ({ ...m, index }));
    }
    /** Generate(type) for a non-streaming Chat Completion, in SillyTavern's order. A user message is sent first when given. */
    async function stGenerate(type, { userText = null } = {}) {
        const started = now();
        const out = { type, aborted: false, narrated: false, text: null };
        await emit(ET.GENERATION_STARTED, type, {}, false);
        if (userText != null) {
            c.chat.push({ name: 'Alaric', is_user: true, is_system: false, send_date: started, mes: userText, extra: { isSmallSys: false } });
        } else if (type === 'regenerate' && c.chat.length && !c.chat.at(-1).is_user) {
            c.chat.length -= 1;
            await emit(ET.MESSAGE_DELETED, c.chat.length);
        }
        let aborted = false;
        try { await globalThis.averethInterceptor(coreChat(type), 8000, () => { aborted = true; }, type); }
        catch (err) { log.listenerErrors.push(`interceptor: ${String(err?.stack || err).slice(0, 400)}`); }
        if (aborted) { out.aborted = true; return out; }
        const data = { messages: [{ role: 'system', content: prompts.avereth_engine || '' }, ...coreChat(type).map((m) => ({ role: m.is_user ? 'user' : 'assistant', content: m.mes }))],
            model: 'recorded', stream: false, chat_completion_source: 'custom' };
        await emit(ET.CHAT_COMPLETION_SETTINGS_READY, data);
        const res = await globalThis.fetch('/api/backends/chat-completions/generate', { method: 'POST', headers: {}, body: JSON.stringify(data), signal: new AbortController().signal });
        const json = await res.json().catch(() => null);
        if (!res.ok || !json?.choices) { out.error = `narrator request failed (${res.status})`; await emit(ET.GENERATION_ENDED, c.chat.length); return out; }
        let getMessage = json.choices[0]?.message?.content ?? '';
        out.narrated = true;
        // saveReply
        const last = c.chat.at(-1);
        let kind = type;
        if (kind !== 'append' && kind !== 'continue' && c.chat.length && (last.swipe_id === undefined || last.is_user)) kind = 'normal';
        if (c.chat.length && (!last.extra || typeof last.extra !== 'object')) last.extra = {};
        if (c.chat.length && !last.extra.reasoning) last.extra.reasoning = '';
        const finished = now();
        if (kind === 'swipe') {
            last.swipes.length++;
            if (last.swipe_id === last.swipes.length - 1) {
                Object.assign(last, { title: '', mes: getMessage, gen_started: started, gen_finished: finished, send_date: finished });
                Object.assign(last.extra, { api: 'custom', model: 'recorded', reasoning: '', reasoning_duration: null, reasoning_signature: null });
                await emit(ET.MESSAGE_RECEIVED, c.chat.length - 1, kind);
            } else last.mes = getMessage;
        } else {
            getMessage = getMessage.trim();
            const msg = { extra: { api: 'custom', model: 'recorded', reasoning: '', reasoning_duration: null, reasoning_signature: null }, name: 'Avereth V4', is_user: false,
                send_date: finished, mes: getMessage, title: '', gen_started: started, gen_finished: finished };
            c.chat.push(msg);
            await emit(ET.MESSAGE_RECEIVED, c.chat.length - 1, kind);
        }
        const item = c.chat.at(-1);
        if (item.swipe_info === undefined) item.swipe_info = [];
        if (item.swipe_id !== undefined) {
            item.swipes[item.swipe_id] = item.mes;
            item.swipe_info[item.swipe_id] = { send_date: item.send_date, gen_started: item.gen_started, gen_finished: item.gen_finished, extra: structuredClone(item.extra) };
        } else {
            item.swipe_id = 0;
            item.swipes = [item.mes];
            item.swipe_info[0] = { send_date: item.send_date, gen_started: item.gen_started, gen_finished: item.gen_finished, extra: structuredClone(item.extra) };
        }
        out.text = item.mes;
        await emit(ET.GENERATION_ENDED, c.chat.length);
        return out;
    }

    // ---- views of the active chat
    const flags = (chat) => chat.map((m) => `${m.avereth_inactive ? 'I' : '-'}${m.avereth_unplayed ? 'U' : '-'}${m.avereth_protected_edit ? 'P' : '-'}`);
    const events = (chat) => chat.map((m) => util.hash32(JSON.stringify(messageEvents(m))));
    /** The host's own view: its projection against a fresh fold, and its status line (turn, events, integrity). */
    function hostView(chat = c.chat) {
        const verify = globalThis.averethProjection?.verify?.() ?? null;
        const f = foldChat(chat);
        const problems = f.state.meta?.started ? validateState(f.state, content) : [];
        const st = statusEl.textContent || '';
        const turn = Number(/\| turn (\d+) \|/.exec(st)?.[1]);
        const evs = Number(/\| events (\d+) \|/.exec(st)?.[1]);
        const integrity = /integrity: ([^|]+)/.exec(st)?.[1]?.trim() ?? null;
        const want = { turn: f.state.turn, events: chat.reduce((n, m) => n + messageEvents(m).length, 0), integrity: problems.length + f.errors.length ? `${problems.length + f.errors.length} problem(s)` : 'OK' };
        const ok = verify === true && turn === want.turn && evs === want.events && integrity === want.integrity;
        return { ok, verify, status: { turn, events: evs, integrity }, fold: want };
    }

    return { engine, content, host, pendingExtraction, foldChat, messageEvents, rec, inputRecordError, lastUserIndex, activeMessage, validateState, hash32: util.hash32, NOTHING_LINE,
        c: () => c, open, reload, disk, mark, settle, emit, ET, log, calls, prompts, setProvider: (p) => { provider = p || denyProvider; }, completion,
        stEdit, stSwipeTo, stOverswipe, stGenerate, flags, events, hostView, worldDone: () => log.worldDone, saves: () => saves };
}

// ------------------------------------------------------------------------------------------------ check bookkeeping
function makeChecks(run) {
    const list = [];
    return {
        list,
        add(type, target, ok, details = {}, { variant = 'plain', notMeasurable = null, harness = false } = {}) {
            const status = notMeasurable ? 'not_measurable' : ok ? 'pass' : 'fail';
            const entry = { id: `${run}#${type}@${target}`, run, type, target, variant, status, ...(notMeasurable ? { reason: notMeasurable } : {}), details };
            if (status === 'fail') entry.classification = harness ? 'harness-suspected' : 'product-suspected';
            list.push(entry);
            return entry;
        },
    };
}
/** Conditions → {ok, failed: [names]} */
function judge(conds) {
    const failed = Object.entries(conds).filter(([, v]) => !v).map(([k]) => k);
    return { ok: failed.length === 0, failed };
}
const noise = (since) => ({
    llm: since.calls.map((x) => x.phase), toastErrors: since.toastErrors, toastWarnings: since.toastWarnings, hostErrors: since.consoleErrors, listenerErrors: since.listenerErrors, saves: since.saves,
});
const stateCompare = (expected, actual) => ({ mech: diffPaths(mech(expected), mech(actual)), full: diffPaths(expected, actual) });

// ------------------------------------------------------------------------------------------------ the cases
async function stageReload(P, run, checks) {
    const { foldChat, validateState, content } = P;
    const msgs = run.messages;
    const f = foldChat(clone(msgs));
    const problems = f.state.meta?.started ? validateState(f.state, content) : [];
    const summary = { fold_errors: f.errors.length, fold_failures: f.failures.length, fold_error_list: f.errors.slice(0, 5), validate_problems: problems.length, validate_list: problems.slice(0, 5), mech: mech(f.state) };
    checks.add('reload.fold_whole', 'chat', f.errors.length === 0 && f.failures.length === 0, { errors: f.errors.slice(0, 5), failures: f.failures.slice(0, 5) });
    checks.add('reload.validate', 'chat', problems.length === 0, { problems: problems.slice(0, 10) });
    // the selected swipe's stored copy carries the same record (a swipe back restores it from there)
    const unsynced = [];
    msgs.forEach((m, i) => {
        if (m.is_user || !Array.isArray(m.swipe_info)) return;
        const own = m.extra?.avereth, kept = m.swipe_info[m.swipe_id ?? 0]?.extra?.avereth;
        if (!own && !kept) return;
        if (canonical(own?.events) !== canonical(kept?.events) || own?.text_hash !== kept?.text_hash || (m.swipes?.[m.swipe_id ?? 0] ?? m.mes) !== m.mes) unsynced.push(i);
    });
    checks.add('reload.swipe_sync', 'chat', unsynced.length === 0, { unsynced });
    // a page load of the saved chat through the real host
    const mk = P.mark();
    await P.open(clone(msgs), `${run.name}/page`);
    const c = P.c(), since = mk.since();
    const loadedFold = foldChat(c.chat);
    const view = P.hostView();
    const conds = {
        noErrorToast: since.toastErrors.length === 0, noHostError: since.consoleErrors.length === 0 && since.listenerErrors.length === 0, noLlm: since.calls.length === 0,
        sameState: sameJson(loadedFold.state, f.state), sameErrors: loadedFold.errors.length === f.errors.length,
        sameFlags: sameJson(P.flags(c.chat), P.flags(msgs)), sameEvents: sameJson(P.events(c.chat), P.events(msgs)), hostView: view.ok,
    };
    let j = judge(conds);
    checks.add('reload.host_load', 'chat', j.ok, { failed: j.failed, ...noise(since), hostView: view, diff: stateCompare(f.state, loadedFold.state) });
    // saved by the host's disk projection and loaded again
    const mk2 = P.mark();
    await P.reload(P.disk());
    const since2 = mk2.since(), again = foldChat(c.chat), view2 = P.hostView();
    j = judge({ sameState: sameJson(again.state, f.state), sameErrors: again.errors.length === f.errors.length, sameFlags: sameJson(P.flags(c.chat), P.flags(msgs)),
        sameEvents: sameJson(P.events(c.chat), P.events(msgs)), noErrorToast: since2.toastErrors.length === 0, noLlm: since2.calls.length === 0, hostView: view2.ok });
    checks.add('reload.roundtrip', 'chat', j.ok, { failed: j.failed, ...noise(since2), hostView: view2, diff: stateCompare(f.state, again.state) });
    return summary;
}

async function caseEdit(P, run, checks, u) {
    const { foldChat, messageEvents, rec } = P;
    const msgs = run.messages;
    await P.open(clone(msgs), `${run.name}/edit-${u}`);
    const c = P.c();
    const F = foldChat(c.chat), Pre = foldChat(c.chat, u);
    const text0 = c.chat[u].mes;
    const text1 = text0.trim() === EDIT_TEXT ? `${EDIT_TEXT} Really.` : EDIT_TEXT;
    const userRec0 = clone(rec(c.chat[u]));
    // the host's own rule: an input whose stored record depends on its exact text (payment, party, HUD action) is protected
    const variant = P.inputRecordError({ ...c.chat[u], mes: text1 }, u) ? 'protected' : 'plain';
    const restorable = text0 === text0.trim();
    const later = [...Array(msgs.length - u - 1).keys()].map((k) => u + 1 + k);
    // ---- edit
    let mk = P.mark();
    await P.stEdit(u, text1);
    let since = mk.since(), after = foldChat(c.chat), view = P.hostView();
    const errorsOk = variant === 'plain'
        ? after.failures.length === Pre.failures.length && after.errors.length === Pre.errors.length
        : after.failures.length === Pre.failures.length + 1 && after.failures.some((x) => x.index === u);
    let j = judge({
        notDeleted: c.chat.length === msgs.length,
        laterInactive: later.every((i) => c.chat[i].avereth_inactive === true),
        laterRecordsKept: later.every((i) => canonical(rec(c.chat[i])?.events) === canonical(rec(msgs[i])?.events)),
        editedUnplayed: c.chat[u].avereth_unplayed === true && messageEvents(c.chat[u]).length === 0,
        prefixUntouched: sameJson(P.flags(c.chat).slice(0, u), P.flags(msgs).slice(0, u)) && sameJson(P.events(c.chat).slice(0, u), P.events(msgs).slice(0, u)),
        stateIsPrefix: sameJson(after.state, Pre.state),
        foldErrors: errorsOk,
        noLlm: since.calls.length === 0,
        noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0,
        notice: variant === 'plain' ? since.toastWarnings.length === 0 : since.toastWarnings.length > 0 && !!c.chat[u].avereth_protected_edit,
        hostView: view.ok,
    });
    checks.add('edit.apply', u, j.ok, { failed: j.failed, edited_text: text1, ...noise(since), hostView: view, fold_failures: after.failures.slice(0, 3), diff: stateCompare(Pre.state, after.state),
        repro: j.ok ? undefined : { message: u, original: text0.slice(0, 200), expected: 'later rows inactive (kept), the message unplayed, state = fold of messages [0,u)', mech_expected: mech(Pre.state), mech_got: mech(after.state) } }, { variant });
    const afterEdit = { disk: P.disk(), state: after.state, flags: P.flags(c.chat), failures: after.failures.length };
    // ---- exact restoration (in memory)
    if (!restorable) {
        checks.add('edit.restore', u, false, {}, { variant, notMeasurable: 'the original text has leading/trailing spaces; SillyTavern trims an edit, so it cannot be restored exactly through the editor' });
    } else {
        mk = P.mark();
        await P.stEdit(u, text0);
        since = mk.since(); const back = foldChat(c.chat); view = P.hostView();
        j = judge({
            flagsRestored: sameJson(P.flags(c.chat), P.flags(msgs)), eventsRestored: sameJson(P.events(c.chat), P.events(msgs)), stateRestored: sameJson(back.state, F.state),
            sameErrors: back.failures.length === F.failures.length && back.errors.length === F.errors.length, userRecord: sameJson(rec(c.chat[u]), userRec0), notDeleted: c.chat.length === msgs.length,
            noLlm: since.calls.length === 0, noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok,
        });
        checks.add('edit.restore', u, j.ok, { failed: j.failed, ...noise(since), hostView: view, diff: stateCompare(F.state, back.state),
            repro: j.ok ? undefined : { message: u, expected: 'the original text restored: every later row active again, state = the full saved fold', mech_expected: mech(F.state), mech_got: mech(back.state) } }, { variant });
    }
    // ---- the edited chat saved and loaded again; then restored there
    mk = P.mark();
    await P.reload(afterEdit.disk);
    since = mk.since(); let loadedFold = foldChat(c.chat); view = P.hostView();
    j = judge({ state: sameJson(loadedFold.state, afterEdit.state), flags: sameJson(P.flags(c.chat), afterEdit.flags), failures: loadedFold.failures.length === afterEdit.failures,
        noLlm: since.calls.length === 0, noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok });
    checks.add('edit.reload', u, j.ok, { failed: j.failed, ...noise(since), hostView: view, diff: stateCompare(afterEdit.state, loadedFold.state) }, { variant });
    if (restorable) {
        mk = P.mark();
        await P.stEdit(u, text0);
        const restored = foldChat(c.chat);
        const flagsOk = sameJson(P.flags(c.chat), P.flags(msgs));
        const d2 = P.disk();
        await P.reload(d2);
        since = mk.since(); loadedFold = foldChat(c.chat); view = P.hostView();
        j = judge({ stateRestored: sameJson(restored.state, F.state), flagsRestored: flagsOk, eventsRestored: sameJson(P.events(c.chat), P.events(msgs)),
            savedAndLoaded: sameJson(loadedFold.state, F.state) && sameJson(P.flags(c.chat), P.flags(msgs)), sameErrors: loadedFold.failures.length === F.failures.length,
            noLlm: since.calls.length === 0, noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok });
        checks.add('edit.restore_after_reload', u, j.ok, { failed: j.failed, ...noise(since), hostView: view, diff: stateCompare(F.state, loadedFold.state),
            repro: j.ok ? undefined : { message: u, expected: 'edit saved and reloaded, then the original text restored: state = full saved fold', mech_expected: mech(F.state), mech_got: mech(loadedFold.state) } }, { variant });
    }
}

/** A provider that answers the narrator with `narrator` and every extractor call with `extract`; anything else is unexpected. */
function syntheticProvider(P, { narrator, extract }) {
    return (call) => {
        if (call.phase === 'narrator') return { json: P.completion(narrator) };
        if (call.phase === 'extract' || call.phase === 'extract_emergency') return { json: P.completion(extract) };
        call.unexpected = true;
        return { status: 500, json: { error: { message: `revision probe: unexpected ${call.phase} call` } } };
    };
}
const ENGINE_PURPOSES_OK = new Set(['extract', 'extract_emergency']);
const isStoryReply = (P, m) => !!m && !m.is_user && !m.is_system && P.activeMessage(m) && !!P.rec(m)?.extraction && P.rec(m).text_hash === P.hash32(m.mes) && !P.rec(m).system_answer;

/** Swipe right on the last reply (a new swipe generated with synthetic text and a synthetic empty reading). */
async function generatedSwipe(P, L) {
    const { foldChat, rec } = P;
    const c = P.c();
    const F = foldChat(c.chat);
    const u = P.lastUserIndex(c.chat, L);
    const userRec0 = clone(rec(c.chat[u]));
    const res = {};
    // overswipe: the swipe about to be generated (also what is left after a failed or stopped generation)
    let mk = P.mark();
    await P.stOverswipe(L);
    await P.settle();
    let since = mk.since(), f = foldChat(c.chat), view = P.hostView();
    const pendingDisk = P.disk();
    res.pending = { j: judge({ state: sameJson(f.state, F.state), errors: f.failures.length === F.failures.length, noLlm: since.calls.length === 0,
        noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok }), since, view, diff: stateCompare(F.state, f.state) };
    // Generate('swipe')
    mk = P.mark();
    P.setProvider(syntheticProvider(P, { narrator: SWIPE_TEXT, extract: P.NOTHING_LINE }));
    const gen = await P.stGenerate('swipe');
    const settled = await P.settle({ world: true, worldBase: mk.worldDone });
    P.setProvider(null);
    since = mk.since(); f = foldChat(c.chat); view = P.hostView();
    const purposes = since.calls.map((x) => x.phase);
    const m = c.chat[L];
    res.generated = { j: judge({
        notAborted: !gen.aborted && gen.narrated, worldSettled: settled,
        onlyNarratorAndExtractor: purposes.includes('narrator') && purposes.includes('extract') && purposes.every((p) => p === 'narrator' || ENGINE_PURPOSES_OK.has(p)),
        newSwipe: m.swipe_id === 1 && m.swipes.length === 2 && m.mes === SWIPE_TEXT && !m.avereth_inactive,
        read: ['applied', 'failed'].includes(rec(m)?.extraction?.status) && rec(m)?.text_hash === P.hash32(m.mes),
        sameInputRecord: sameJson(rec(c.chat[u]), userRec0),
        noNewFoldErrors: f.failures.length === F.failures.length && f.errors.length === F.errors.length,
        noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok,
    }), since, view, purposes, extraction: rec(m)?.extraction?.status, mech: mech(f.state) };
    res.G = f.state;
    res.F = F;
    res.pendingDisk = pendingDisk;
    return res;
}

async function caseSwipeLast(P, run, checks) {
    const { foldChat, rec } = P;
    const msgs = run.messages;
    const L = msgs.length - 1;
    if (!isStoryReply(P, msgs[L])) {
        for (const t of ['swipe.pending_window', 'swipe.generated', 'swipe.back', 'swipe.forward_existing', 'swipe.reload'])
            checks.add(t, L, false, {}, { notMeasurable: `the last message is not an active story reply with a current record (${msgs[L].is_user ? 'player message' : msgs[L].is_system ? 'system row' : 'no current record'})` });
        return;
    }
    await P.open(clone(msgs), `${run.name}/swipe-last`);
    const c = P.c();
    const g = await generatedSwipe(P, L);
    const F = g.F;
    checks.add('swipe.pending_window', L, g.pending.j.ok, { failed: g.pending.j.failed, ...noise(g.pending.since), hostView: g.pending.view, diff: g.pending.diff,
        note: 'after swipe right on the last swipe, before the new swipe arrives (also what a failed/stopped generation leaves): the old reply still counts' });
    // the pending window saved and loaded (a reload before the answer arrived)
    checks.add('swipe.generated', L, g.generated.j.ok, { failed: g.generated.j.failed, ...noise(g.generated.since), hostView: g.generated.view, purposes: g.generated.purposes, extraction: g.generated.extraction, mech_after: g.generated.mech });
    // back to the original swipe
    let mk = P.mark();
    await P.stSwipeTo(L, 0);
    let since = mk.since(), f = foldChat(c.chat), view = P.hostView();
    let j = judge({ swipe0: c.chat[L].swipe_id === 0 && c.chat[L].mes === msgs[L].mes, state: sameJson(f.state, F.state), flags: sameJson(P.flags(c.chat), P.flags(msgs)),
        events: sameJson(P.events(c.chat), P.events(msgs)), noLlm: since.calls.length === 0, noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok });
    checks.add('swipe.back', L, j.ok, { failed: j.failed, ...noise(since), hostView: view, diff: stateCompare(F.state, f.state),
        repro: j.ok ? undefined : { message: L, expected: 'swipe back to the original reply: state = the saved fold', mech_expected: mech(F.state), mech_got: mech(f.state) } });
    // forward to the generated swipe (an existing swipe: no generation)
    mk = P.mark();
    await P.stSwipeTo(L, 1);
    since = mk.since(); f = foldChat(c.chat); view = P.hostView();
    j = judge({ swipe1: c.chat[L].swipe_id === 1 && c.chat[L].mes === SWIPE_TEXT, state: sameJson(f.state, g.G), noLlm: since.calls.length === 0,
        noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok });
    checks.add('swipe.forward_existing', L, j.ok, { failed: j.failed, ...noise(since), hostView: view, diff: stateCompare(g.G, f.state) });
    // back again, saved and loaded; and the pending window's save loaded
    mk = P.mark();
    await P.stSwipeTo(L, 0);
    await P.reload(P.disk());
    since = mk.since(); f = foldChat(c.chat); view = P.hostView();
    const okBack = sameJson(f.state, F.state) && c.chat[L].swipe_id === 0 && c.chat[L].swipes.length === 2 && sameJson(P.flags(c.chat), P.flags(msgs));
    await P.reload(g.pendingDisk);
    const pend = foldChat(c.chat);
    j = judge({ backSavedAndLoaded: okBack, pendingWindowSavedAndLoaded: sameJson(pend.state, F.state) && pend.failures.length === F.failures.length,
        noLlm: since.calls.length === 0, noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok });
    checks.add('swipe.reload', L, j.ok, { failed: j.failed, ...noise(since), hostView: view, diff: stateCompare(F.state, f.state) });
}

/**
 * An older reply with a second swipe: generated while it was the last reply (the chat cut after it, a swipe generated,
 * swiped back to the original, the original later turns played on), then selected with SillyTavern's swipe picker
 * (SillyTavern's arrows swipe only the last message).
 */
async function caseSwipeMid(P, run, checks, m) {
    const { foldChat } = P;
    const msgs = run.messages;
    const F = foldChat(clone(msgs));
    await P.open(clone(msgs.slice(0, m + 1)), `${run.name}/swipe-${m}`);
    const c = P.c();
    const g = await generatedSwipe(P, m);
    if (!g.generated.j.ok) {
        checks.add('swipe.mid_generated', m, false, { failed: g.generated.j.failed, ...noise(g.generated.since), purposes: g.generated.purposes });
        return;
    }
    checks.add('swipe.mid_generated', m, true, { purposes: g.generated.purposes, extraction: g.generated.extraction });
    const Gm = g.G;
    await P.stSwipeTo(m, 0);
    const back = foldChat(c.chat);
    c.chat.push(...clone(msgs.slice(m + 1)));
    await P.reload(P.disk());
    const rebuilt = foldChat(c.chat);
    if (!sameJson(back.state, foldChat(clone(msgs), m + 1).state) || !sameJson(rebuilt.state, F.state)) {
        checks.add('swipe.mid_select', m, false, { diff: stateCompare(F.state, rebuilt.state) }, { notMeasurable: 'the history rebuilt with the extra swipe does not fold like the saved chat (harness construction)' });
        return;
    }
    const later = [...Array(msgs.length - m - 1).keys()].map((k) => m + 1 + k);
    let mk = P.mark();
    await P.stSwipeTo(m, 1, { picker: true });
    let since = mk.since(), f = foldChat(c.chat), view = P.hostView();
    let j = judge({ notDeleted: c.chat.length === msgs.length, laterInactive: later.every((i) => c.chat[i].avereth_inactive === true), state: sameJson(f.state, Gm),
        noNewFoldErrors: f.failures.length === F.failures.length, noLlm: since.calls.length === 0,
        noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok });
    checks.add('swipe.mid_select', m, j.ok, { failed: j.failed, ...noise(since), hostView: view, diff: stateCompare(Gm, f.state),
        repro: j.ok ? undefined : { message: m, expected: 'the older reply\'s other swipe selected: later rows inactive, state = the fold up to that swipe', mech_expected: mech(Gm), mech_got: mech(f.state) } });
    const selectedDisk = P.disk();
    mk = P.mark();
    await P.stSwipeTo(m, 0, { picker: true });
    since = mk.since(); f = foldChat(c.chat); view = P.hostView();
    j = judge({ flags: sameJson(P.flags(c.chat), P.flags(msgs)), events: sameJson(P.events(c.chat), P.events(msgs)), state: sameJson(f.state, F.state),
        noLlm: since.calls.length === 0, noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok });
    checks.add('swipe.mid_back', m, j.ok, { failed: j.failed, ...noise(since), hostView: view, diff: stateCompare(F.state, f.state),
        repro: j.ok ? undefined : { message: m, expected: 'swipe back to the original: every later row active, state = the saved fold', mech_expected: mech(F.state), mech_got: mech(f.state) } });
    // the selected alternative saved and loaded; swiped back there
    mk = P.mark();
    await P.reload(selectedDisk);
    const sel = foldChat(c.chat);
    const selOk = sameJson(sel.state, Gm) && later.every((i) => c.chat[i].avereth_inactive === true);
    await P.stSwipeTo(m, 0, { picker: true });
    await P.reload(P.disk());
    since = mk.since(); f = foldChat(c.chat); view = P.hostView();
    j = judge({ selectedSavedAndLoaded: selOk, backAfterReload: sameJson(f.state, F.state) && sameJson(P.flags(c.chat), P.flags(msgs)),
        noLlm: since.calls.length === 0, noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok });
    checks.add('swipe.mid_reload', m, j.ok, { failed: j.failed, ...noise(since), hostView: view, diff: stateCompare(F.state, f.state) });
}

// ---- Regenerate with the recorded answers
function loadRecorded(dir) {
    const file = path.join(dir, 'chat-completions.jsonl');
    if (!fs.existsSync(file)) return [];
    return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => {
        const d = JSON.parse(l);
        const msgs = d.request?.messages || [];
        return { n: d.n, role: d.role, repair: !!d.repair, turn: d.turn, key: canonical(msgs.map((m) => [m.role, typeof m.content === 'string' ? m.content : canonical(m.content)])), messages: msgs, response: d.response };
    });
}
function replayProvider(P, recorded, narratorText, replyText) {
    const used = [];
    const provider = (call, messages) => {
        if (call.phase === 'narrator') { call.answer = 'recorded narrator text (the saved reply)'; return { json: P.completion(narratorText) }; }
        if (!ENGINE_PURPOSES_OK.has(call.phase)) { call.unexpected = true; return { status: 500, json: { error: { message: `revision probe: unexpected ${call.phase} call` } } }; }
        const key = canonical(messages.map((m) => [m.role, typeof m.content === 'string' ? m.content : canonical(m.content)]));
        const exact = recorded.filter((r) => r.key === key);
        let pick = null, how = null;
        if (exact.length) {
            pick = exact.at(-1); how = new Set(exact.map((r) => canonical(r.response?.choices?.[0]?.message?.content ?? r.response))).size === 1 ? 'exact' : 'exact_ambiguous';
        } else {
            const cands = recorded.filter((r) => r.role === 'extract' && r.messages.some((m) => m.role === 'user' && typeof m.content === 'string' && m.content.includes(replyText)));
            if (cands.length) { pick = cands.at(-1); how = cands.length === 1 ? 'inexact' : 'inexact_ambiguous'; }
        }
        used.push({ phase: call.phase, how, n: pick?.n ?? null });
        call.answer = how;
        if (!pick) return { status: 500, json: { error: { message: 'revision probe: no recorded extractor answer' } } };
        const r = pick.response || {};
        // a recorded call without an answer (transport lost, remote completion unknown, provider error): the failure itself
        // cannot be reproduced faithfully over HTTP, so there is no recorded answer to replay
        if (r.error || !Array.isArray(r.choices)) {
            used.at(-1).how = 'recorded_without_answer';
            call.answer = 'recorded_without_answer';
            return { status: 502, json: { error: { message: 'revision probe: the recorded call has no answer' } } };
        }
        return { json: r };
    };
    return { provider, used };
}

async function caseRegenerate(P, run, checks, { force = false } = {}) {
    const { foldChat, rec } = P;
    const msgs = run.messages;
    const L = msgs.length - 1;
    const types = ['regen.no_planner', 'regen.same_state', 'regen.same_record', 'regen.reload'];
    const skip = (why) => { for (const t of types) checks.add(t, L, false, {}, { notMeasurable: why }); };
    if (!isStoryReply(P, msgs[L])) return skip(`the last message is not an active story reply with a current record (${msgs[L].is_user ? 'player message' : msgs[L].is_system ? 'system row' : 'no current record'})`);
    const u = P.lastUserIndex(msgs, L);
    const userRec = P.rec(msgs[u]);
    if (!force && (!userRec || userRec.input_hash !== P.hash32(msgs[u].mes))) return skip('the last player message has no current record');
    if (!force && userRec.interp?.failed || userRec.board?.failed) return skip('the last input\'s plan/board had failed: Regenerate asks the planner again by design');
    const recorded = run.recorded;
    if (!recorded.length) return skip('no chat-completions.jsonl with recorded requests');
    await P.open(clone(msgs), `${run.name}/regenerate`);
    const c = P.c();
    const F = foldChat(c.chat);
    const old = clone(rec(c.chat[L]));
    const userRec0 = clone(rec(c.chat[u]));
    const replay = replayProvider(P, recorded, msgs[L].mes, msgs[L].mes);
    const mk = P.mark();
    P.setProvider(replay.provider);
    const gen = await P.stGenerate('regenerate');
    const settled = await P.settle({ world: true, worldBase: mk.worldDone });
    P.setProvider(null);
    const since = mk.since(), f = foldChat(c.chat), view = P.hostView();
    const purposes = since.calls.map((x) => x.phase);
    const now = rec(c.chat[L]);
    const exactAll = replay.used.length > 0 && replay.used.every((x) => x.how === 'exact');
    // the same reading: both records hold a parsed reading and they are equal (two absent readings prove nothing)
    const rawSame = old?.extraction?.raw != null && sameJson(now?.extraction?.raw, old?.extraction?.raw);
    const noAnswer = replay.used.some((x) => x.how === 'recorded_without_answer');
    const matched = replay.used.length > 0 && replay.used.every((x) => x.how) && !noAnswer;
    const measurable = matched && (exactAll || rawSame) && gen.narrated && settled;
    const why = !gen.narrated ? `the regenerate did not reach the narrator (${gen.aborted ? 'aborted by the host' : gen.error || 'no narration'})`
        : !replay.used.length ? 'no extractor call was made, nothing to replay'
            : noAnswer ? 'the recorded extractor call has no answer (transport failure, e.g. remote completion unknown): a failure of that kind cannot be replayed faithfully'
            : !matched ? 'the recorded extractor answer for this request was not found'
                : !(exactAll || rawSame) ? `the extractor request differs from the recorded one (${replay.used.map((x) => x.how).join(',')}) and the reading differs: the recorded answer cannot be matched reliably`
                    : !settled ? 'the world job did not settle' : null;
    const base = { purposes, replay: replay.used, played_on: run.playedOn, engine_commit: run.engineCommit, extraction_old: old?.extraction?.status, extraction_new: now?.extraction?.status };
    // the planner (or board/forge/party) is never asked: purposes narrator + extract only
    const noPlanner = purposes.every((p) => p === 'narrator' || ENGINE_PURPOSES_OK.has(p)) && purposes.includes('narrator');
    checks.add('regen.no_planner', L, noPlanner && !gen.aborted && since.toastErrors.length === 0 && since.listenerErrors.length === 0 && since.consoleErrors.length === 0,
        { ...base, ...noise(since) }, gen.narrated || gen.aborted ? {} : { notMeasurable: why });
    if (!measurable) {
        for (const t of types.slice(1)) checks.add(t, L, false, { ...base, raw_same: rawSame }, { notMeasurable: why });
        return;
    }
    const jState = judge({ mech: sameJson(mech(f.state), mech(F.state)), fullState: sameJson(f.state, F.state), sameInputRecord: sameJson(rec(c.chat[u]), userRec0),
        sameLength: c.chat.length === msgs.length, active: !c.chat[L].avereth_inactive, noNewFoldErrors: f.failures.length === F.failures.length && f.errors.length === F.errors.length,
        noErrorToast: since.toastErrors.length === 0 && since.consoleErrors.length === 0 && since.listenerErrors.length === 0, hostView: view.ok });
    checks.add('regen.same_state', L, jState.ok, { failed: jState.failed, ...base, hostView: view, diff: stateCompare(F.state, f.state),
        repro: jState.ok ? undefined : { message: L, expected: 'Regenerate with the recorded narrator text and extractor answer: the mechanical state unchanged', mech_expected: mech(F.state), mech_got: mech(f.state) } });
    // the events of the reading, without the call latency (d.ms: wall-clock time of the provider call, never a fact)
    const noLatency = (v) => JSON.parse(JSON.stringify(v ?? null, (k, x) => (k === 'ms' ? undefined : x)));
    const evSame = sameJson(noLatency(now?.events), noLatency(old?.events));
    checks.add('regen.same_record', L, evSame && now?.extraction?.status === old?.extraction?.status && now?.text_hash === old?.text_hash,
        { ...base, raw_same: rawSame, latency_only_diff: !sameJson(now?.events, old?.events) && evSame, events_diff: diffPaths(noLatency(old?.events), noLatency(now?.events), 8) });
    const mk2 = P.mark();
    await P.reload(P.disk());
    const since2 = mk2.since(), again = foldChat(c.chat), view2 = P.hostView();
    const j2 = judge({ state: sameJson(again.state, f.state), flags: sameJson(P.flags(c.chat), P.flags(msgs)), noLlm: since2.calls.length === 0, hostView: view2.ok });
    checks.add('regen.reload', L, j2.ok, { failed: j2.failed, ...noise(since2), hostView: view2, diff: stateCompare(f.state, again.state) });
}

function sampleIndices(list, every) {
    const out = new Set(list.filter((_, k) => (k + 1) % every === 0));
    if (list.length) out.add(list.at(-1));
    return [...out].sort((a, b) => a - b);
}

/**
 * A run that ended while its last reply's world sync was still running (the runner closed the page: "Weltabgleich läuft")
 * is saved with that reply's extraction pending. The host resumes it on the next load (runtime.js pendingExtraction,
 * index.js), by design. That resume is checked on its own here (the provider refuses it, so the reply gets the failed
 * extraction's standard results, §13.7.4 (4)); the chat the host keeps after it is the base of every other case, so that a
 * revision case does not count the resume as its own change.
 */
async function settlePending(P, run, checks, id) {
    const msgs = run.messages;
    const before = P.foldChat(clone(msgs));
    const mk = P.mark();
    await P.open(clone(msgs), `${run.name}/settle`);
    const c = P.c(), since = mk.since(), after = P.foldChat(c.chat), view = P.hostView();
    const r = P.rec(c.chat[id]);
    const phases = since.calls.map((x) => x.phase);
    for (const x of since.calls) { x.unexpected = false; x.resume = true; }
    const j = judge({
        resumedOnce: phases.filter((p) => p === 'extract').length === 1 && phases.every((p) => p === 'extract' || p === 'extract_emergency'),
        noLongerPending: !!r?.extraction && r.extraction.status !== 'pending',
        earlierUntouched: sameJson(P.events(c.chat).slice(0, id), P.events(msgs).slice(0, id)) && sameJson(P.flags(c.chat).slice(0, id), P.flags(msgs).slice(0, id)),
        noNewFoldError: after.errors.length === before.errors.length,
        sameLength: c.chat.length === msgs.length,
        noHostError: since.consoleErrors.length === 0 && since.listenerErrors.length === 0,
        hostView: view.ok,
    });
    checks.add('reload.resume_pending', id, j.ok, { failed: j.failed, phases, status: r?.extraction?.status ?? null, error: r?.extraction?.error ?? null, ...noise(since), hostView: view, diff: stateCompare(before.state, after.state) });
    const settled = JSON.parse(P.disk()).slice(1);
    return { at: id, phases, status: r?.extraction?.status ?? null, messages: settled };
}

async function probeRun(P, { name, dir, every, engineCommit, playedEngine = null }) {
    const t0 = Date.now();
    const lines = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
    let playedOn = null;
    try { playedOn = JSON.parse(fs.readFileSync(path.join(dir, 'run.json'), 'utf8')).git?.commit ?? null; } catch { /* none */ }
    const run = { name, dir, header: lines[0], messages: lines.slice(1), recorded: loadRecorded(dir), playedOn, engineCommit };
    const checks = makeChecks(name);
    const errors = [];
    const step = async (label, fn) => {
        try { await fn(); } catch (err) {
            errors.push(`${label}: ${String(err?.stack || err).slice(0, 500)}`);
            checks.add(`harness.${label.split(' ')[0]}`, label, false, { error: String(err?.stack || err).slice(0, 500) }, { harness: true });
        }
    };
    let summary = null, settled = null;
    const pendingAt = P.pendingExtraction(run.messages);
    if (pendingAt >= 0) await step('settle', async () => {
        settled = await settlePending(P, run, checks, pendingAt);
        run.saved = run.messages;
        run.messages = settled.messages;
    });
    await step('reload', async () => { summary = await stageReload(P, run, checks); });
    if (summary && settled) summary.settled = { at: settled.at, phases: settled.phases, status: settled.status };
    // the run's own final integrity at play time (evaluation.json, the evaluator's assessFinalIntegrity on its engine) and,
    // given the played engine, the same chat folded and validated by it: differences are engine drift, not a probe result
    let drift = null;
    try {
        const ev = JSON.parse(fs.readFileSync(path.join(dir, 'evaluation.json'), 'utf8')).integrity;
        if (ev) drift = { play_time: { fold_errors: (ev.foldErrors || []).length, problems: ev.problems || [] } };
    } catch { /* no evaluation */ }
    if (playedEngine) await step('drift', async () => {
        const imp2 = (rel) => import(pathToFileURL(path.join(playedEngine, rel)).href);
        const h2 = await imp2('src/host.js'), v2 = await imp2('src/validate.js'), c2 = await imp2('src/content.js');
        const content2 = await c2.loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(playedEngine, 'content', n), 'utf8')));
        const f2 = h2.foldChat(clone(run.messages)), F = P.foldChat(clone(run.messages));
        const p2 = f2.state.meta?.started ? v2.validateState(f2.state, content2) : [];
        drift = { ...(drift || {}), played_engine: { commit: playedOn, fold_errors: f2.errors.length, problems: p2 },
            mech_same: sameJson(mech(f2.state), mech(F.state)), mech_diff: diffPaths(mech(f2.state), mech(F.state), 8), state_same: sameJson(f2.state, F.state), state_diff: diffPaths(f2.state, F.state, 8) };
    });
    if (summary) summary.drift = drift;
    const players = run.messages.map((m, i) => i).filter((i) => run.messages[i].is_user && !run.messages[i].is_system && P.rec(run.messages[i]));
    const replies = run.messages.map((m, i) => i).filter((i) => isStoryReply(P, run.messages[i]) && i !== run.messages.length - 1);
    // every 5th player turn and the last one, plus every input whose stored record depends on its exact text (the host's
    // protected edit: payment, party, HUD action), so that path is covered wherever the corpus has one
    const protectedInputs = players.filter((i) => P.inputRecordError({ ...run.messages[i], mes: EDIT_TEXT }, i));
    const editTargets = [...new Set([...sampleIndices(players, every), ...protectedInputs])].sort((a, b) => a - b);
    const midTargets = sampleIndices(replies, every).filter((i) => (replies.indexOf(i) + 1) % every === 0);
    for (const u of editTargets) await step(`edit ${u}`, () => caseEdit(P, run, checks, u));
    await step('swipe last', () => caseSwipeLast(P, run, checks));
    for (const m of midTargets) await step(`swipe ${m}`, () => caseSwipeMid(P, run, checks, m));
    await step('regenerate', () => caseRegenerate(P, run, checks));
    const unexpected = P.calls.filter((x) => x.unexpected).map((x) => x.phase);
    return {
        run: name, dir, played_on: playedOn, engine_commit: engineCommit, messages: run.messages.length, player_turns: players.length, story_replies: replies.length + (isStoryReply(P, run.messages.at(-1)) ? 1 : 0),
        samples: { edit: editTargets, edit_protected: protectedInputs, swipe_mid: midTargets, swipe_last: run.messages.length - 1, regenerate: run.messages.length - 1 },
        summary, checks: checks.list, harness_errors: errors, unexpected_llm: unexpected, other_fetches: [...new Set(P.log.otherFetches)], ms: Date.now() - t0,
    };
}

// ------------------------------------------------------------------------------------------------ calibration
/**
 * The emulation on a small campaign built with the product's own test helpers (tests/v4/patch8_lib.js, as
 * tests/v4/continuity211_revisions.test.js `played()`), against what the existing host tests and smokes assert; plus two
 * negative controls (a broken choreography the checks must catch).
 */
async function calibrate(P, engine) {
    const lib = await import(pathToFileURL(path.join(engine, 'tests/v4/patch8_lib.js')).href);
    const { foldChat, rec, messageEvents } = P;
    const content = P.content;
    const g = await lib.campaign(content);
    const original = await lib.walk(g, 'loc.alderwatch', { text: 'I walk to Alderwatch.', prose: 'The blue quill hangs above the Alderwatch gate.' });
    await lib.say(g, 'I listen to the purple bell.');
    await g.reply('The purple bell tolls inside the city.');
    const results = [];
    const expect = (name, ok, details = {}) => results.push({ name, ok: !!ok, details });
    // the calibration chat in SillyTavern's shape (replies with swipe 0), its creation commands hidden as the host does
    const base = clone(g.chat).map((m) => (m.is_user || m.is_system ? m : { ...m, swipe_id: 0, swipes: [m.mes], swipe_info: [{ extra: clone(m.extra) }] }));
    const u = original.id - 1, n = original.id;
    // (1) a normal turn through the fake host (planner, narrator, extractor once each), recorded for the Regenerate below
    await P.open(clone(base), 'calibration/play');
    const c = P.c();
    const recorded = [];
    const planText = 'I rest for one minute.';
    P.setProvider((call, messages) => {
        let answer;
        if (call.phase === 'narrator') answer = 'Alaric rests for a minute by the gate.';
        else if (call.phase.startsWith('plan')) answer = JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'rest', what: null, minutes: 1, until: null, quote: planText }] });
        // the rest step owes its answer line (extract.js EXPECTED_SHAPES.activity); a bare NOTHING_LINE is invalid there
        else if (ENGINE_PURPOSES_OK.has(call.phase)) answer = '{"type":"answer","step":"1","minutes":1,"done":true}';
        else { call.unexpected = true; return { status: 500, json: { error: { message: 'unexpected' } } }; }
        recorded.push({ n: recorded.length + 1, role: call.phase, repair: false, key: canonical(messages.map((m) => [m.role, m.content])), messages, response: P.completion(answer) });
        return { json: P.completion(answer) };
    });
    let mk = P.mark();
    const played = await P.stGenerate('normal', { userText: planText });
    let settled = await P.settle({ world: true, worldBase: mk.worldDone });
    P.setProvider(null);
    let since = mk.since();
    const playedChat = clone(c.chat);
    expect('normal turn: plan, narrator, extract once each; reply read', settled && !played.aborted && canonical(since.calls.map((x) => x.phase)) === canonical(['plan', 'narrator', 'extract'])
        && rec(c.chat.at(-1))?.extraction?.status === 'applied' && since.toastErrors.length === 0, { purposes: since.calls.map((x) => x.phase), status: rec(c.chat.at(-1))?.extraction?.status, errors: since.toastErrors });
    // (2) Regenerate replayed from the recorded answers (campaign_current_smoke: narrator and extract only, same state)
    const L = playedChat.length - 1;
    const before = foldChat(playedChat);
    await P.open(clone(playedChat), 'calibration/regenerate');
    const replay = replayProvider(P, recorded, playedChat[L].mes, playedChat[L].mes);
    mk = P.mark();
    P.setProvider(replay.provider);
    await P.stGenerate('regenerate');
    settled = await P.settle({ world: true, worldBase: mk.worldDone });
    P.setProvider(null);
    since = mk.since();
    const regen = foldChat(c.chat);
    expect('regenerate: [narrator, extract], exact replay, same state and input record, same length', settled && canonical(since.calls.map((x) => x.phase)) === canonical(['narrator', 'extract'])
        && replay.used.every((x) => x.how === 'exact') && sameJson(regen.state, before.state) && sameJson(rec(c.chat[L - 1]), rec(playedChat[L - 1])) && c.chat.length === playedChat.length,
    { purposes: since.calls.map((x) => x.phase), replay: replay.used, diff: diffPaths(before.state, regen.state, 5) });
    // (3) the probe's own run cases on the played calibration chat must all pass
    const run = { name: 'calibration', dir: null, header: {}, messages: playedChat, recorded, playedOn: 'calibration', engineCommit: 'calibration' };
    const checks = makeChecks('calibration');
    await stageReload(P, run, checks);
    await caseEdit(P, run, checks, u);
    await caseEdit(P, run, checks, playedChat.length - 2);
    await caseSwipeLast(P, run, checks);
    await caseSwipeMid(P, run, checks, n);
    await caseRegenerate(P, run, checks);
    const bad = checks.list.filter((x) => x.status !== 'pass');
    expect('all probe cases pass on the calibration chat', bad.length === 0, { not_passing: bad.map((x) => ({ id: x.id, status: x.status, failed: x.details?.failed, reason: x.reason })) });
    // (4) continuity211 "edit an older player input": the state before u, the later records kept but out of the fold
    // (display marked inactive), restoring swaps the complete branch back
    await P.open(clone(base), 'calibration/edit');
    const stBefore = foldChat(c.chat, u).state, stFull = foldChat(c.chat).state;
    const nEvents = clone(rec(c.chat[n]).events);
    await P.stEdit(u, 'I pick up no items and stay here.');
    expect('continuity211: edited older input → state(u), records kept, inactive display', sameJson(foldChat(c.chat).state, stBefore) && sameJson(rec(c.chat[n]).events, nEvents)
        && messageEvents(c.chat[n]).length === 0 && /Inactive revision/.test(c.chat[n].extra?.display_text || ''));
    await P.reload(P.disk());
    await P.stEdit(u, 'I walk to Alderwatch.');
    expect('continuity211: restoring after reload → the full original state', sameJson(foldChat(c.chat).state, stFull));
    // (5) continuity211 "native swipe identity": a second swipe selected on reply n → later rows inactive, one turn less;
    // back after a reload → the baseline
    await P.open(clone(base), 'calibration/identity');
    const baseline = foldChat(c.chat).state;
    const r = c.chat[n];
    r.swipes.push(r.mes); r.swipe_info.push({ extra: clone(r.extra) });
    await P.stSwipeTo(n, 1, { picker: true });
    const identity = foldChat(c.chat).state;
    expect('continuity211: swipe identity → n+1 inactive, turn baseline-1', c.chat[n + 1].avereth_inactive === true && identity.turn === baseline.turn - 1, { turn: identity.turn, baseline: baseline.turn });
    await P.reload(P.disk());
    await P.stSwipeTo(n, 0, { picker: true });
    expect('continuity211: back to swipe 0 after reload → baseline', sameJson(foldChat(c.chat).state, baseline));
    // (6) campaign_current_smoke "Edit of the last player message": the reply after it inactive, the message unplayed,
    // the state as before it, no model call
    await P.open(clone(playedChat), 'calibration/edit-last');
    const lu = playedChat.length - 2;
    mk = P.mark();
    await P.stEdit(lu, 'I thank the gate guard.');
    since = mk.since();
    expect('campaign_current_smoke: edit last input → unplayed, reply inactive, state before it, no call', c.chat[lu].avereth_unplayed === true && c.chat[lu + 1].avereth_inactive === true
        && sameJson(foldChat(c.chat).state, foldChat(playedChat, lu).state) && since.calls.length === 0);
    // (6b) tests/v4/fix145_payment_persistence.test.js: a real edit of a payment's source words is refused (protected): the
    // fold blocks at it, the later rows inactive, no coin debited; the probe's edit case must see the 'protected' variant
    // and pass all of it (restoring the exact words takes the payment back)
    const g2 = await lib.campaign(content, { skills: 'Arcane Bolt + Arcane Ward' });
    g2.contract = false;
    await lib.walk(g2, 'loc.alderwatch', { text: 'I enter the shop.', at: { new: { name: 'Odo shop', kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [{ seq: 1, type: 'person.new', ref: 'odo', name: 'Odo', role: 'shopkeeper', desc: ['shopkeeper'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' }], prose: 'He enters. Odo looks up.' });
    const odo = Object.values(g2.state().entities).find((e) => e.name === 'Odo').id;
    const payText = 'I leave 5 gold on the counter for Odo.';
    await lib.say(g2, payText, { type: 'pay', to: odo, amount_gold: 5, for: null, quote: payText, money: { quote: '5 gold' }, recipient_quote: null });
    const source = g2.chat.findLastIndex((m) => m.is_user), card = g2.state().decisions.find((d) => d.route === 'free');
    await g2.reply('Odo waits.', { expected: {}, deltas: [] });
    await lib.say(g2, `#pay ${card.id}`);
    await g2.reply('Odo takes the coins.', { expected: {}, deltas: [] });
    const payChat = clone(g2.chat).map((m) => (m.is_user || m.is_system ? m : { ...m, swipe_id: 0, swipes: [m.mes], swipe_info: [{ extra: clone(m.extra) }] }));
    const protChecks = makeChecks('calibration-protected');
    await caseEdit(P, { ...run, name: 'calibration-protected', messages: payChat }, protChecks, source);
    expect('fix145: a payment source edit is the protected variant and passes apply/restore/reload', protChecks.list.length === 4 && protChecks.list.every((x) => x.variant === 'protected' && x.status === 'pass'),
        { checks: protChecks.list.map((x) => ({ id: x.id, variant: x.variant, status: x.status, failed: x.details?.failed })) });
    // (7) negative controls: a broken choreography must fail the probe's checks
    const negChecks = makeChecks('negative');
    const brokenEdit = { ...P, stEdit: async (id, text) => { c.chat[id].mes = text; } }; // text changed, MESSAGE_EDITED never sent
    await caseEdit(brokenEdit, run, negChecks, u);
    const apply = negChecks.list.find((x) => x.type === 'edit.apply');
    expect('negative control: an edit without MESSAGE_EDITED fails edit.apply', apply?.status === 'fail', { failed: apply?.details?.failed });
    const brokenSwipe = { ...P, stSwipeTo: async (id, target, o) => { const m = c.chat[id]; m.swipe_id = target; m.mes = m.swipes[target]; await P.emit(P.ET.MESSAGE_SWIPED, id); await P.settle(); } }; // extra not restored from swipe_info
    await caseSwipeLast(brokenSwipe, run, negChecks);
    const back = negChecks.list.find((x) => x.type === 'swipe.back');
    expect('negative control: a swipe back that keeps the new swipe\'s extra fails swipe.back', back?.status === 'fail', { failed: back?.details?.failed });
    // a Regenerate whose player record no longer matches its text asks the planner again: regen.no_planner must catch it
    const stale = clone(playedChat);
    rec(stale[stale.length - 2]).input_hash = 'stale';
    await caseRegenerate(P, { ...run, name: 'negative', messages: stale }, negChecks, { force: true });
    const np = negChecks.list.find((x) => x.type === 'regen.no_planner');
    expect('negative control: a Regenerate that re-plans fails regen.no_planner', np?.status === 'fail', { status: np?.status, purposes: np?.details?.purposes, reason: np?.reason });
    return { ok: results.every((x) => x.ok), results, probe_cases: checks.list.map((x) => ({ id: x.id, status: x.status, failed: x.details?.failed, reason: x.reason })) };
}

async function childMain(args) {
    const engine = path.resolve(args.engine);
    const P = await createProbe(engine, { verbose: !!args.verbose });
    let result;
    try {
        result = args.calibrate ? await calibrate(P, engine)
            : await probeRun(P, { name: args.run, dir: args['run-dir'], every: Number(args.every || 5), engineCommit: args['engine-commit'] || null,
                playedEngine: typeof args['played-engine'] === 'string' ? args['played-engine'] : null });
    } catch (err) {
        result = { fatal: String(err?.stack || err).slice(0, 2000) };
    }
    // 10.12.2026 18:55 UTC: a pipe write is asynchronous; exiting at once cut a large result off (M3-M-32045, ~146 KB:
    // "unreadable child result"). Exit once the result is written
    process.stdout.write(`\n${RESULT_MARK}${JSON.stringify(result)}\n`, () => process.exit(0));
}

// ================================================================================================ parent
function runChild(argv, timeoutMs = 15 * 60 * 1000) {
    return new Promise((resolve) => {
        const p = spawn(process.execPath, [SELF, '--child', ...argv], { stdio: ['ignore', 'pipe', 'pipe'] });
        let out = '', err = '';
        const timer = setTimeout(() => p.kill('SIGKILL'), timeoutMs);
        p.stdout.on('data', (d) => { out += d; });
        p.stderr.on('data', (d) => { err += d; if (err.length > 200000) err = err.slice(-100000); });
        p.on('close', (code) => {
            clearTimeout(timer);
            const at = out.lastIndexOf(RESULT_MARK);
            if (at < 0) return resolve({ fatal: `child exited ${code} without a result`, stderr: err.slice(-3000) });
            try { resolve(JSON.parse(out.slice(at + RESULT_MARK.length).split('\n')[0])); } catch (e) { resolve({ fatal: `unreadable child result: ${e.message}`, stderr: err.slice(-3000) }); }
        });
    });
}

const TYPES_ORDER = ['reload.resume_pending', 'reload.fold_whole', 'reload.validate', 'reload.swipe_sync', 'reload.host_load', 'reload.roundtrip',
    'edit.apply', 'edit.restore', 'edit.reload', 'edit.restore_after_reload',
    'swipe.pending_window', 'swipe.generated', 'swipe.back', 'swipe.forward_existing', 'swipe.reload',
    'swipe.mid_generated', 'swipe.mid_select', 'swipe.mid_back', 'swipe.mid_reload',
    'regen.no_planner', 'regen.same_state', 'regen.same_record', 'regen.reload'];

function tally(checks) {
    const t = {};
    for (const x of checks) {
        const k = x.variant && x.variant !== 'plain' ? `${x.type} (${x.variant})` : x.type;
        t[k] ||= { pass: 0, fail: 0, not_measurable: 0 };
        t[k][x.status]++;
    }
    return t;
}
const typeRank = (k) => { const i = TYPES_ORDER.indexOf(k.replace(/ \(.*\)$/, '')); return (i < 0 ? 999 : i) + (k.includes('(') ? 0.5 : 0); };

const CHECK_DOC = {
    'reload.resume_pending': 'only for a run saved while its last reply\'s world sync was running: the first load resumes that extraction once (extract, the emergency retry), the reply is no longer pending, rows before it untouched, no new fold error, no host error; every other case then starts from the chat the host keeps after it',
    'reload.fold_whole': 'foldChat of the saved chat: no fold error, no fold failure',
    'reload.validate': 'validateState of the folded state (as evaluator.mjs assessFinalIntegrity): no problem',
    'reload.swipe_sync': 'each reply\'s selected swipe_info copy carries the same record (events, text_hash) and text as the message (a swipe back restores from there)',
    'reload.host_load': 'page load of the saved chat through the real host: no error toast/host error, no LLM call, host fold = saved fold, flags and events unchanged, averethProjection.verify() true, status line (turn, events, integrity) = fresh fold',
    'reload.roundtrip': 'saved by the disk projection and reloaded (CHAT_CHANGED): same fold, flags, events; no call, no error',
    'edit.apply': 'native edit of a player message: no row deleted, every later row inactive with its record kept, the message unplayed (no events), rows before untouched, state = fold of the messages before it, no new fold error, no LLM call, no error; protected variant: the refusal notice, avereth_protected_edit, the fold blocked at the message, state = before it',
    'edit.restore': 'the exact original text restored: flags, events, user record and the full fold as saved; no call, no error',
    'edit.reload': 'the edited chat saved and reloaded: same fold, flags, failures',
    'edit.restore_after_reload': 'restored on the reloaded edited chat, then saved and reloaded again: the full saved fold and flags',
    'swipe.pending_window': 'swipe right on the last reply (overswipe, before the new swipe arrives; what a failed/stopped generation leaves): state unchanged, no call',
    'swipe.generated': 'Generate(\'swipe\') answered with a synthetic narrator text and the explicit nothing line: only narrator + extractor calls (no planner/board), swipe 2 of 2 read, the player record unchanged, no new fold error, no error',
    'swipe.back': 'swipe left to the original reply: text, flags, events and the full fold as saved',
    'swipe.forward_existing': 'swipe right to the existing generated swipe: its state again, no generation',
    'swipe.reload': 'back on the original, saved and reloaded: the saved fold; the pending-window save reloaded: the saved fold',
    'swipe.mid_generated': 'an older reply, made the last one, gets a generated second swipe (as swipe.generated)',
    'swipe.mid_select': 'that swipe selected with the swipe picker in the full chat: later rows inactive (kept), state = the fold up to the alternative',
    'swipe.mid_back': 'back to the original swipe: every later row active, the full saved fold',
    'swipe.mid_reload': 'the alternative saved and reloaded (state and inactive rows kept); back to the original after the reload: the saved fold',
    'regen.no_planner': 'Regenerate of the last reply: only narrator and extractor calls (never plan/board/forge/party), not aborted, no error',
    'regen.same_state': 'with the recorded narrator text and the recorded extractor answer: the full state (and the mechanical summary), the player record, the length and the fold errors unchanged; host view consistent',
    'regen.same_record': 'the new reply record: same events (call latency d.ms ignored), extraction status and text hash',
    'regen.reload': 'the regenerated chat saved and reloaded: same fold and flags',
};

function markdown(report) {
    const L = [];
    const count = (list) => list.reduce((a, x) => (a[x.status]++, a), { pass: 0, fail: 0, not_measurable: 0 });
    const frac = (v) => `${v.pass}/${v.pass + v.fail}${v.not_measurable ? ` +${v.not_measurable} n.m.` : ''}`;
    const cal = report.calibration || {};
    L.push('# Revision probe: Save/Reload/Fold, Edit, Swipe, Regenerate on naturally played chats', '');
    L.push(`Generated ${report.generated_at} by \`harness/revision_probe.mjs\` (${report.probe_version}). Engine \`${report.engine}\` at commit \`${String(report.engine_commit).slice(0, 8)}\`. ${report.runs.length} finished runs; no network, no provider call, no API key.`, '');
    L.push(`Calibration: **${cal.ok ? 'passed' : 'FAILED: results below are not trusted'}** (${(cal.results || []).filter((x) => x.ok).length}/${(cal.results || []).length} expectations).`, '');
    // totals
    L.push('## Totals', '', 'pass/measured; n.m. = not measurable (never counted as pass).', '', '| check | pass/measured | fail | n.m. |', '|---|---|---|---|');
    for (const [k, v] of Object.entries(report.totals).sort((a, b) => typeRank(a[0]) - typeRank(b[0]))) L.push(`| ${k} | ${v.pass}/${v.pass + v.fail} | ${v.fail} | ${v.not_measurable} |`);
    const all = Object.values(report.totals).reduce((a, v) => ({ pass: a.pass + v.pass, fail: a.fail + v.fail, not_measurable: a.not_measurable + v.not_measurable }), { pass: 0, fail: 0, not_measurable: 0 });
    L.push(`| **all** | **${all.pass}/${all.pass + all.fail}** | **${all.fail}** | **${all.not_measurable}** |`, '');
    const groups = [['Reload/Fold', 'reload.'], ['Edit + restore', 'edit.'], ['Swipe (last reply)', 'swipe.', (t) => !t.startsWith('swipe.mid')], ['Swipe (older replies)', 'swipe.mid'], ['Regenerate', 'regen.']];
    const allChecks = report.runs.flatMap((r) => r.checks || []);
    L.push('| area | pass/measured | fail | n.m. |', '|---|---|---|---|');
    for (const [label, pre, f] of groups) { const v = count(allChecks.filter((x) => x.type.startsWith(pre) && (!f || f(x.type)))); L.push(`| ${label} | ${v.pass}/${v.pass + v.fail} | ${v.fail} | ${v.not_measurable} |`); }
    L.push('');
    const readings = {};
    for (const x of allChecks.filter((c) => (c.type === 'swipe.generated' || c.type === 'swipe.mid_generated') && c.status !== 'not_measurable')) readings[x.details?.extraction ?? 'none'] = (readings[x.details?.extraction ?? 'none'] || 0) + 1;
    L.push(`Reading of the generated swipes (synthetic prose + nothing line): ${Object.entries(readings).map(([k, v]) => `${k} ${v}`).join(', ') || '-'}. "failed" = the turn owed answer lines, the emergency retry ran and the host kept the turn's standard results (a host path, checked like any other).`, '');
    const unexpected = report.runs.flatMap((r) => (r.unexpected_llm || []).map((p) => `${r.run}:${p}`));
    const other = [...new Set(report.runs.flatMap((r) => r.other_fetches || []))];
    L.push(`Unexpected LLM requests over all runs: ${unexpected.length ? unexpected.join(', ') : 'none'}. Other requests (answered 404, offline): ${other.length ? other.join(', ') : 'none'}.`, '');
    // per run
    L.push('## Per run', '', 'Counts are pass/measured (+ n.m.). Integrity: final saved state at play time (evaluation.json) → with this engine (fold errors + validation problems).', '',
        '| run | played on | msgs | samples (edit / older swipe) | reload | edit | swipe last | swipe older | regenerate | integrity | final state (this engine) |', '|---|---|---|---|---|---|---|---|---|---|---|');
    for (const r of report.runs) {
        if (r.fatal) { L.push(`| ${r.run} | | | | FATAL: ${String(r.fatal).slice(0, 80)} | | | | | | |`); continue; }
        const g = (pre, f) => frac(count(r.checks.filter((x) => x.type.startsWith(pre) && (!f || f(x.type)))));
        const s = r.summary, m = s?.mech, d = s?.drift;
        const now = s ? s.fold_errors + s.validate_problems : null;
        const then = d?.play_time ? d.play_time.fold_errors + d.play_time.problems.length : null;
        const integ = `${then ?? '?'} → ${now ?? '?'}`;
        const st = m ? `${m.at ?? m.location ?? '-'}, min ${m.minute}, turn ${m.turn}, ${m.gold} g, HP ${m.hp}, XP ${m.xp}, L${m.level}, ${m.inventory.length} inv, ${Object.keys(m.quests).length} quests, ${m.people} people` : '-';
        L.push(`| ${r.run} | ${String(r.played_on || '').slice(0, 8)} | ${r.messages} | ${r.samples?.edit?.length ?? 0}${r.samples?.edit_protected?.length ? ` (${r.samples.edit_protected.length} protected)` : ''} / ${r.samples?.swipe_mid?.length ?? 0} | ${g('reload.')} | ${g('edit.')} | ${g('swipe.', (t) => !t.startsWith('swipe.mid'))} | ${g('swipe.mid')} | ${g('regen.')} | ${integ} | ${st} |`);
    }
    L.push('');
    // failures
    const fails = allChecks.filter((x) => x.status === 'fail');
    L.push(`## Failures (${fails.length})`, '');
    if (!fails.length) L.push('None. Every measured check passed.', '');
    for (const f of fails) {
        const d = f.details || {};
        L.push(`- **${f.id}** (${f.variant}): ${f.classification}. Failed conditions: ${(d.failed || []).join(', ') || '-'}.`);
        if (d.repro) L.push(`  - repro: run ${f.run}, message ${d.repro.message}; expected: ${d.repro.expected}`);
        if (d.diff?.mech?.length) L.push(`  - mechanical diff (expected → got): ${d.diff.mech.slice(0, 6).join('; ')}`);
        if (d.diff?.full?.length) L.push(`  - state diff: ${d.diff.full.slice(0, 4).join('; ')}`);
        if (d.events_diff?.length) L.push(`  - record diff: ${d.events_diff.slice(0, 4).join('; ')}`);
        if (d.problems?.length) L.push(`  - problems: ${d.problems.slice(0, 4).map((p) => (typeof p === 'string' ? p : JSON.stringify(p))).join('; ').slice(0, 400)}`);
        if (d.errors?.length || d.failures?.length) L.push(`  - fold: ${JSON.stringify([...(d.errors || []), ...(d.failures || [])].slice(0, 3)).slice(0, 400)}`);
        const errs = [...(d.toastErrors || []), ...(d.hostErrors || []), ...(d.listenerErrors || [])];
        if (errs.length) L.push(`  - host errors: ${errs.slice(0, 3).join(' | ').slice(0, 400)}`);
        if (d.llm?.length) L.push(`  - LLM calls: ${d.llm.join(', ')}`);
        if (d.hostView && !d.hostView.ok) L.push(`  - host view: ${JSON.stringify(d.hostView).slice(0, 300)}`);
        if (d.error) L.push(`  - harness exception: ${String(d.error).slice(0, 300)}`);
    }
    L.push('');
    // not measurable
    const nm = allChecks.filter((x) => x.status === 'not_measurable');
    const reasons = {};
    for (const x of nm) (reasons[x.reason] ||= []).push(x);
    L.push(`## Not measurable (${nm.length})`, '');
    if (!nm.length) L.push('None.');
    for (const [why, list] of Object.entries(reasons)) L.push(`- ${list.length} checks (${[...new Set(list.map((x) => x.type.split('.')[0]))].join(', ')}): ${why}. Runs: ${[...new Set(list.map((x) => `${x.run}@${x.target}`))].join(', ')}.`);
    L.push('');
    // drift
    const drifted = report.runs.filter((r) => { const d = r.summary?.drift; if (!d) return false; const then = d.play_time ? d.play_time.fold_errors + d.play_time.problems.length : null; const now = r.summary.fold_errors + r.summary.validate_problems; return (then != null && then !== now) || d.mech_same === false || d.state_same === false; });
    L.push('## Engine drift (information, not a check)', '');
    L.push('Runs played on an older engine commit are folded and validated here with the probe\'s engine. Where the run\'s own final integrity (evaluation.json) differs from this engine\'s, or (with `--played-engines`) the played commit folds the chat to another state, it is listed here.', '');
    if (!drifted.length) L.push('No difference.');
    for (const r of drifted) {
        const d = r.summary.drift;
        const pe = d.played_engine;
        L.push(`- ${r.run} (played on ${String(r.played_on).slice(0, 8)}): play time ${d.play_time ? `${d.play_time.fold_errors} fold errors, ${d.play_time.problems.length} problems${d.play_time.problems.length ? ` (${d.play_time.problems.slice(0, 3).join('; ')})` : ''}` : 'unknown'}; this engine ${r.summary.fold_errors} fold errors, ${r.summary.validate_problems} problems`
            + (pe ? `; played commit re-run: ${pe.fold_errors} fold errors, ${pe.problems.length} problems; mechanical state ${d.mech_same ? 'equal' : `differs (${d.mech_diff.slice(0, 3).join('; ')})`}; full state ${d.state_same ? 'equal' : `differs (${d.state_diff.slice(0, 3).join('; ')})`}` : '') + '.');
    }
    L.push('');
    L.push(...METHOD_MD(report));
    L.push('## Calibration', '');
    for (const x of cal.results || []) L.push(`- ${x.ok ? 'ok' : 'FAILED'}: ${x.name}`);
    L.push('');
    if (report.skipped_runs?.length) L.push(`Skipped (not finished: no logs/<RUN>.exit, or no chat.jsonl): ${report.skipped_runs.join(', ')}.`, '');
    return L.join('\n');
}

const METHOD_MD = (report) => [
    '## Method', '',
    '- Input: for every finished run (`logs/<RUN>.exit` exists) the newest saved chat `runs/<RUN>/<stamp>/chat.jsonl` (read only). Each run is probed in its own child process; each case starts from a fresh deep copy of the saved messages.',
    '- Host: the real engine (`index.js` + `src/`) of the given checkout, imported unchanged on a minimal fake SillyTavern context like `tests/v4/host_lib.js` (non-modern host; Chat Completion source "custom", non-streaming, as the runs were played). `fetch` is replaced: the engine\'s own content files are read from disk; every LLM request is answered by the probe or refused and counted; nothing leaves the process.',
    '- SillyTavern 1.19.1 choreography, re-enacted step by step from its `public/script.js`: load = `chat.splice` + `CHAT_CHANGED` (the first load of a child is a page load: index.js imported on the chat); edit = `messageEditDone`/`updateMessage` (trim, `mes`, `swipes[swipe_id]`, `extra.bias`) + `MESSAGE_EDITED`; swipe = `syncMesToSwipe`, overswipe (`swipe_id = swipes.length`, `clearMessageData`, `MESSAGE_SWIPED`, `Generate(\'swipe\')`, `saveReply` with `MESSAGE_RECEIVED` before the swipe_info tail) or `standardSwipe` (`clearMessageData`, `syncSwipeToMes` restoring `mes` and `extra` from `swipe_info`, `MESSAGE_SWIPED`); regenerate = `GENERATION_STARTED`, last reply removed + `MESSAGE_DELETED`, generation interceptor, `CHAT_COMPLETION_SETTINGS_READY`, narrator request through the host\'s fetch wrapper, `saveReply` (new row, `MESSAGE_RECEIVED`, swipe 0), `GENERATION_ENDED`, then the host\'s world job (extractor) is awaited. Listeners are awaited one after another with errors caught, as ST\'s event emitter does.',
    '- Save = what the modern host writes: `[header, ...persistView(chat)]` (src/v4/persist_view.js) as JSON; reload = that file spliced into the same chat + `CHAT_CHANGED` with the same chat id.',
    '- Compared after every step: the whole folded state (canonical JSON) and a mechanical summary (place, minute, turn, HP/MP/STA, gold, XP, level, inventory, equipment, held objects, quests, people, party, encounter, memories); per-message revision flags (inactive/unplayed/protected) and event hashes; the host\'s own view (`averethProjection.verify()` and its status line turn/events/integrity against a fresh fold); error toasts, `[Avereth]` console errors, listener exceptions; LLM calls by purpose.',
    `- Samples: edits on every ${report.every}th player turn, the last one and every protected input (an input whose stored record depends on its exact text: payment, party, HUD action; host \`inputRecordError\`); edit text "${EDIT_TEXT}". Swipes on the last reply, and on every ${report.every}th earlier story reply. Regenerate on the last reply.`,
    '- Generated swipes are answered with a synthetic narrator text and the extractor\'s explicit nothing line (`{"type":"nothing"}`); their reading is whatever the host makes of it (applied, or failed after the one emergency retry when the turn owes answer lines; both are host paths).',
    '- Regenerate replays the run: the narrator returns the saved reply text; each extractor request is answered with the recorded response of the identical request in `chat-completions.jsonl` (same messages, role by role). If no identical request exists, a recorded extract call containing the reply is used only if the new reading equals the saved one; a recorded call without an answer (transport failure) or no match is "not measurable". Any planner/board/other call is unexpected and answered with an error.',
    '- Older-reply swipes: ST\'s arrows swipe only the last message, so the alternative is generated while that reply was the last one (the chat cut after it), swiped back, the original later turns appended and the chat reloaded; this construction is only used if it folds exactly like the saved chat. The alternative is then selected with the swipe picker path (`SWIPE_PICKER`).',
    '- Calibration (below) runs first: the same case functions on a small campaign built with the product\'s own test helpers, against what `tests/v4/continuity211_revisions.test.js`, `tests/v4/fix145_payment_persistence.test.js`, `tools/st_live/campaign_current_smoke.mjs` and `campaign_base_smoke.mjs` assert, plus negative controls (an edit without `MESSAGE_EDITED`, a swipe back that keeps the new swipe\'s `extra`, a Regenerate whose player record is stale) that must fail.',
    '', '### Harness corrections made before these results', '',
    '- `regen.same_record` first failed on P1-B-31004 and P2-W-24041 only in the reading event\'s `d.ms` (call latency, 3423 → 6 ms): a harness comparison error; latency is now ignored (the full state was equal).',
    '- P1-D-31007 and P1-D-31007-T1 first failed `regen.same_state` only in `last.extract_error`: the recorded extract call has no answer (`remote_unknown`), and the probe answered it with an HTTP 502, which the host retries (`extract_emergency`) while the original lost transport is not retried. A harness replay error; such a call is now "not measurable".',
    '- Calibration: a bare nothing line is (correctly) invalid when the turn owes an answer line; the calibration turn answers its rest step.',
    '', '### Check definitions', '',
    ...Object.entries(CHECK_DOC).map(([k, v]) => `- \`${k}\`: ${v}.`),
    '', '## Limits', '',
    '- Not the real SillyTavern UI: DOM rendering, the message editor, the swipe arrows and ST\'s debounced/delayed saves are not run. In real ST the edit save follows `MESSAGE_UPDATED` later; the benign "Stale origin or records before write" notice from that delay (docs/TESTS.md, TECH-17) cannot appear here.',
    '- The modern host path (ST\'s `/script.js` import: persistence wrapper, action composer, `GENERATION_AFTER_COMMANDS`, `MESSAGE_UPDATED`) is not loaded; saving uses the same disk projection (`persistView`) the modern host writes, `saveChat` is a stub.',
    '- Streaming narrator replies are not exercised (the runs were non-streaming).',
    '- Only player messages are edited (no edit of narrator prose). Edits use one neutral text; restoration needs the original text to be trim-stable (ST trims edits).',
    '- Generated swipes carry synthetic prose and the nothing line, not a rich reading; they test the revision machinery, not the extractor.',
    '- Runs played on an older engine commit are measured with this engine; their Regenerate replays recorded answers only where the current engine sends the identical extractor request. Call latency (`d.ms` in the reading\'s events) differs by nature and is ignored in `regen.same_record`.',
    '',
];

async function main(args) {
    if (!args.engine) throw new Error('--engine <engine-root> is required');
    const engine = path.resolve(args.engine);
    let engineCommit = null;
    try { engineCommit = execFileSync('git', ['-C', engine, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(); } catch { /* not a checkout */ }
    if (args['calibrate-only']) {
        const cal = await runChild(['--calibrate', '--engine', engine]);
        console.log(JSON.stringify(cal, null, 1));
        return;
    }
    if (!args.runs || !args.out) throw new Error('--runs <dir> and --out <json> are required');
    const runsDir = path.resolve(args.runs);
    const logs = path.resolve(args.logs || path.join(path.dirname(runsDir), 'logs'));
    const only = typeof args.only === 'string' ? new Set(args.only.split(',').map((s) => s.trim()).filter(Boolean)) : null;
    const every = Number(args.every || 5);
    const all = fs.readdirSync(runsDir).filter((n) => fs.statSync(path.join(runsDir, n)).isDirectory()).sort();
    const chosen = [], skipped = [];
    // a run that finished (exit file) without a run directory (e.g. it failed before saving) is listed, never dropped silently
    const exits = fs.existsSync(logs) ? fs.readdirSync(logs).filter((f) => f.endsWith('.exit')).map((f) => f.slice(0, -5)) : [];
    for (const name of exits.filter((n) => !all.includes(n) && (!only || only.has(n))).sort()) {
        let code = '';
        try { code = fs.readFileSync(path.join(logs, `${name}.exit`), 'utf8').trim(); } catch { /* unreadable */ }
        skipped.push(`${name} (exit file${code ? ` ${code}` : ''}, no run directory)`);
    }
    for (const name of all) {
        if (only && !only.has(name)) continue;
        const finished = fs.existsSync(path.join(logs, `${name}.exit`));
        if (!finished && !args['include-unfinished']) { skipped.push(name); continue; }
        const stamp = fs.readdirSync(path.join(runsDir, name)).filter((s) => fs.existsSync(path.join(runsDir, name, s, 'chat.jsonl'))).sort().at(-1);
        if (!stamp) { skipped.push(`${name} (no chat.jsonl)`); continue; }
        chosen.push({ name, dir: path.join(runsDir, name, stamp) });
    }
    process.stderr.write(`revision probe: engine ${engine} (${engineCommit}); ${chosen.length} runs${skipped.length ? `, skipped ${skipped.join(', ')}` : ''}\n`);
    const calibration = await runChild(['--calibrate', '--engine', engine]);
    process.stderr.write(`calibration: ${calibration.ok ? 'ok' : 'FAILED'}\n`);
    const cache = typeof args['played-engines'] === 'string' ? path.resolve(args['played-engines']) : null;
    const playedEngineFor = (dir) => {
        if (!cache || !engineCommit) return null;
        try {
            const short = JSON.parse(fs.readFileSync(path.join(dir, 'run.json'), 'utf8')).git?.commit;
            if (!short) return null;
            const full = execFileSync('git', ['-C', engine, 'rev-parse', '--verify', '-q', `${short}^{commit}`], { encoding: 'utf8' }).trim();
            if (full === engineCommit) return null;
            const out = path.join(cache, full);
            if (!fs.existsSync(path.join(out, 'index.js'))) {
                fs.mkdirSync(out, { recursive: true });
                // read-only on the repository: the engine directory's tree at that commit
                execFileSync('sh', ['-c', 'git -C "$1" archive "$2" | tar -x -C "$3"', 'sh', engine, full, out]);
            }
            return out;
        } catch (err) { process.stderr.write(`  (no played engine for ${dir}: ${String(err.message).slice(0, 120)})\n`); return null; }
    };
    const runs = [];
    for (const r of chosen) {
        const t0 = Date.now();
        const played = playedEngineFor(r.dir);
        const res = await runChild(['--engine', engine, '--run', r.name, '--run-dir', r.dir, '--every', String(every), ...(engineCommit ? ['--engine-commit', engineCommit] : []),
            ...(played ? ['--played-engine', played] : []), ...(args.verbose ? ['--verbose'] : [])]);
        runs.push(res.fatal ? { run: r.name, dir: r.dir, ...res, checks: [] } : res);
        const t = tally(res.checks || []);
        const f = Object.values(t).reduce((a, v) => a + v.fail, 0), p = Object.values(t).reduce((a, v) => a + v.pass, 0), n = Object.values(t).reduce((a, v) => a + v.not_measurable, 0);
        process.stderr.write(`  ${r.name}: ${res.fatal ? `FATAL ${String(res.fatal).slice(0, 200)}` : `${p} pass, ${f} fail, ${n} n.m.`} (${Math.round((Date.now() - t0) / 1000)} s)\n`);
    }
    const checks = runs.flatMap((r) => r.checks || []);
    const report = {
        probe_version: PROBE_VERSION, generated_at: new Date().toISOString(), engine, engine_commit: engineCommit, runs_dir: runsDir, every,
        calibration, totals: tally(checks), runs, skipped_runs: skipped,
        failures: checks.filter((x) => x.status === 'fail').map((x) => ({ id: x.id, variant: x.variant, classification: x.classification, failed: x.details?.failed, repro: x.details?.repro, diff: x.details?.diff })),
    };
    fs.mkdirSync(path.dirname(path.resolve(args.out)), { recursive: true });
    fs.writeFileSync(path.resolve(args.out), JSON.stringify(report, null, 1));
    if (args.md) fs.writeFileSync(path.resolve(args.md), markdown(report));
    process.stderr.write(`wrote ${path.resolve(args.out)}${args.md ? ` and ${path.resolve(args.md)}` : ''}\n`);
}

const ARGS = parseArgs(process.argv.slice(2));
if (ARGS.child) await childMain(ARGS);
else await main(ARGS).catch((err) => { console.error(err?.stack || err); process.exit(1); });
