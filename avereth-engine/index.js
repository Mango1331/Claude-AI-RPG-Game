import { generationSource } from './src/v4/revisions.js';
import { readNarratorFrames, streamReply } from './src/v4/narrator_stream.js';
import { actionStatusView } from './src/action_status.js';
// SillyTavern binding for the Avereth Engine. All game logic lives in src/ (pure ES modules, tested in Node);
// this file only wires SillyTavern events to src/host.js (V3 campaigns) and src/v4/runtime.js (Runtime V4 campaigns,
// docs/RUNTIME_V4_PLAN.md: interpreter before the narrator, extractor after it, the narrator writes prose only).
// Runtime V4:
//   * generate interceptor  -> the previous reply's world is committed first (barrier), then the player's message is
//                              interpreted (LLM), guarded and resolved; the engine block carries PLAYER ACTIONS
//   * MESSAGE_RECEIVED      -> the reply is prose; the extractor (LLM) reads it in the background, the firewall and the
//                              world handlers commit it, the HUD follows
// Runtime V3 (campaigns started before 4.0, or with the setting "V3"):
//   * generate interceptor  -> resolve the player's message, inject the engine block (setExtensionPrompt)
//   * MESSAGE_RECEIVED      -> validate the narrator's fact report, strip it from the visible text; a missing report is
//                              asked for in a separate report-only request while the player reads (generateRaw)
//   * '#' commands          -> answered by the engine as a hidden System panel, no LLM call
//   * Lore Bridge           -> the current realm and location as World Info scan text (never part of the prompt), so
//                              the narrator card's lorebook (lorebook/, docs/LOREBOOK.md) activates the right entries
import { loadContentPack } from './src/content.js';
import { onEdited, foldChat, foldBlock, ensureCampaign, hasCampaign, hasStoredCampaign, projectPromptHistory, messageEvents, lastPlayerIndex, lastReplyIndex, showPanel, reportRequest, applyReportAnswer, rec, setRec } from './src/host.js';
import { RECORD_V4, prepareGenerationAsync, commentRound, processReplyAny, runExtraction, applyExtraction, pendingExtraction, reopenExtraction, rereadableReply, campaignRuntime, campaignPath, campaignSupport, onEditedV4, onSwipedV4, restoreStoredReply, refreshRevisionDisplay, restoreEditedView, perfSummary } from './src/v4/runtime.js';
import { commentedPanel } from './src/v4/combat_director.js';
import { createNarratorRecovery, narratorProviderResponse, providerResponseError } from './src/v4/narrator_recovery.js';
import { verifySavedChat } from './src/v4/continuation.js';
import { createWorldJobs } from './src/v4/world_jobs.js';
import { validateState } from './src/validate.js';
import { newSeed } from './src/rng.js';
import { parseSwaps, hash32, ENGINE_VERSION, NARRATOR_CONTRACT_REVISION } from './src/util.js';
import { migrateSettings, SETTINGS_REV } from './src/settings.js';
import { testXpFactor } from './src/progression.js';
import { installDraftActions } from './src/ui_actions.js';
import { createRequestControl, capacityError } from './src/v4/request_control.js';
import { createChatPersistence, decodeSave, chatOrigin, originKey } from './src/v4/action_persistence.js';
import { installActionComposer } from './src/action_composer.js';
import { hudMode } from './src/hud.js';
import { installStage } from './src/ui/stage/frame.js';
import { createProjection } from './src/ui/projection.js';
import { decorateTurnCards } from './src/ui/view/turncard.js';
import { applySceneBackground, backgroundFiles, sceneBackgroundState } from './src/ui/view/background_layer.js';
import { placeKey } from './src/ui/model/background.js';
import { createSceneHistory, atmosphereSituation } from './src/ui/model/atmosphere.js';
import { installAtmosphere, assetFiles } from './src/ui/view/audio_engine.js';
import { mediaReport, mediaReportText } from './src/ui/model/media_check.js';
import { mountAtmosphereBar } from './src/ui/view/atmosphere_bar.js';
import { statusModel } from './src/ui/model/status.js';

const MODULE = 'avereth';
const PROMPT_KEY = 'avereth_engine';
const LORE_KEY = 'avereth_lore_keys';
const DEFAULTS = { enabled: true, compactHistory: true, turnCards: true, legacyHud: false, sceneBackground: true, backgroundMap: {}, compactOutput: false, budget: 1400, contextPlan: true, contextBudget: 2400, rulesBudget: 800, catalogCaps: true, hintSlot: true, boardVariable: true, recentTurns: 4, depth: 0, showDebug: false, loreSource: 'auto', wordSwaps: 'ledger=register', hud: 'closed', historyTurns: 4, stripTrackers: true, recoverReports: true, runtime: 'v4', planner: true, combatNarration: 'narrated', xpMultiplier: 1, settingsRev: SETTINGS_REV };
const REPORT_WAIT_MS = 60000; // the next turn waits this long at most for a report still being asked for
const LLM_TIMEOUT_MS = 120000;

let content = null;
let nativeHost = null;
let lastContext = null;
let lastProjection = null;
let legacyWarned = null;
let persistenceBlocked = null;
// Build .107 (audit of .106): SillyTavern 1.19 keeps one chat array for every chat and refills it in place, so the
// block names its chat and record: another chat is never blocked or released by it
const blockPersistence = (c, id) => { persistenceBlocked = { chat: c.chat, chatId: hostChatKey(c), id, message: c.chat[id] }; };
// Architecture patch A (.127): a campaign record that no longer folds whole stops every new authoritative step. The
// host only shows it (no chat message, no save, no failure record): the player loads a valid state or deletes from there
let foldWarned = null;
function showFoldBlock(block) {
    if (!block) return;
    const key = `${hostChatKey(ctx())}:${block.index}:${block.type}`;
    if (foldWarned !== key) toastr.error(block.notice, 'Avereth Engine', { timeOut: 0, extendedTimeOut: 0 });
    foldWarned = key;
}
// Architecture patch B1 (.130): a campaign of a retired protocol (V3, path A, Ruleset 1, an older F configuration) is
// refused at every host entry before anything is resolved, asked, recorded or saved; the notice says why, once per chat
let supportWarned = null;
function unsupported(chat) {
    const block = campaignSupport(chat);
    if (!block) return null;
    const key = `${hostChatKey(ctx())}:${block.reason}`;
    if (supportWarned !== key) toastr.error(block.notice, 'Avereth Engine', { timeOut: 0, extendedTimeOut: 0 });
    supportWarned = key;
    return block;
}
// B1 review (.131): the greeting that stores this campaign's start no longer matches its record (changed without the
// edit event the engine re-reads): nothing is started over it and nothing is booked; the notice says how to recover
let hiddenWarned = null;
function hiddenStart() {
    if (hiddenWarned === hostChatKey(ctx())) return;
    hiddenWarned = hostChatKey(ctx());
    toastr.error('CAMPAIGN START HIDDEN — the greeting that holds this campaign\'s start record was changed without the engine '
        + 'reading the edit. The engine starts no second campaign over it. Nothing was booked, saved or sent to a model. '
        + 'Swipe back to the original greeting, or edit and save the greeting once more so the engine re-reads it.',
    'Avereth Engine', { timeOut: 0, extendedTimeOut: 0 });
}
// Hotfix .137 (natural batch 20261031-125921Z: CAMPAIGN START HIDDEN at turn 1 for all three classes): SillyTavern keeps a
// greeting raw ({{user}}, {{pick::…}}) until it writes the resolved text into chat[0].mes, when message 0 is rendered
// (script.js messageFormatting) and at the first generation (Generate). When it rebuilds a chat nobody has played yet
// from the card (createOrEditCharacter, e.g. on the runner's chat rename) it announces the greeting (MESSAGE_RECEIVED
// 'first_message') before rendering it, so the campaign was started on the raw text and hidden right after. Right before
// a start, the greeting is resolved once by SillyTavern's own substituteParams ({{pick}} is seeded per chat: the text it
// shows and keeps). Never once a start record is stored: a later change of the greeting stays a change.
function settleGreeting(c) {
    const first = c.chat?.[0];
    if (!first || first.is_user || first.is_system || hasStoredCampaign(c.chat) || typeof c.substituteParams !== 'function') return;
    const resolved = c.substituteParams(first.mes);
    if (typeof resolved === 'string' && resolved !== first.mes) first.mes = resolved;
}
let pendingReport = null; // {chatId, id, hash, job}: the report request of the latest reply, while it runs
let llmPath = null; // Runtime V4: which call the last LLM request used ('custom endpoint' | 'generateRaw')
let narrationStart = null; // Patch 8.2: {chatId, user, t}: when the engine block of a story turn was handed to SillyTavern
let narratorRequest = null;
let generationRequest = 0; // an older async interceptor must never publish into a newer request or chat
let actionStatus = 'Bereit';
let actionComposer = null, stage = null;
const modernHost = () => !!ctx().eventTypes?.MESSAGE_SENT && !!ctx().chatMetadata;
function setActionStatus(text) {
    actionStatus=text;
    refreshActionStatus();
}
const streamNotice = 'Erzählung unvollständig – per Swipe oder Regenerate neu erzählen';
const streamOwners = new WeakMap();
let NativeEventSourceStream;
const incomplete = msg => rec(msg)?.extraction?.status === 'incomplete';
function bindStreamReply() {
    const c = ctx(), owner = streamOwners.get(c.streamingProcessor);
    const msg = streamReply(owner, c, generationRequest);
    if (msg && !owner.reply) {
        owner.reply = msg;
        owner.swipe = msg.swipe_id ?? 0;
        owner.previous = rec(msg);
        // A native save, reload or failed swipe may happen before MESSAGE_RECEIVED (or without it).
        setRec(msg, { v: RECORD_V4, events: [], extraction: { status: 'incomplete' } });
        refreshActionStatus();
    }
    return msg;
}
function latestReply(c) { return c.chat[lastReplyIndex(c.chat, c.chat.length)]; }
function actionView() {
    const open=worldOpen();
    return actionStatusView({unknown:requestControl.blocked(providerKey()),worldRunning:!!worldJobs.currentJob(),
        saving:!!persistence?.pending(),saveFailed:persistenceBlocked?.chatId===hostChatKey(ctx()),
        invalidInput:ctx().chat.some(m=>!m.avereth_inactive && m.avereth_protected_edit),
        incomplete:incomplete(latestReply(ctx())),worldPending:!!open,worldIncomplete:hasCampaign(ctx().chat) && rereadableReply(ctx().chat)>=0,phase:actionStatus});
}
function refreshActionStatus() {
    const node=document.getElementById('avereth-action-status');
    if (node) {
        const view = actionView();
        node.textContent = view.text;
        node.dataset.blocked = String(view.blocked);
    }
    actionComposer?.updateStatus();
}
function providerKey() {
    const s = ctx().chatCompletionSettings || {};
    let endpoint = '';
    try { const url = new URL(s.custom_url); endpoint = url.origin + url.pathname; } catch { /* built-in source */ }
    return `${s.chat_completion_source || ctx().mainApi}:${endpoint}`;
}
const requestControl = createRequestControl({storage:globalThis.localStorage,locks:globalThis.navigator?.locks,
    changed:(_key,s) => { if (s.leases.some(l=>l.status==='unknown')) setActionStatus('Remoteabschluss unbekannt – kein automatischer neuer Versuch'); },
});
let persistence;
async function saveAtOrigin(c, current = () => true) {
    if (!modernHost()) return c.saveChat();
    const epoch=generationRequest;
    return persistence.save(c, () => epoch===generationRequest && current());
}
// Arch-Paket 4 (§13.7.4): only a reading still pending is open; a failed one booked the turn's standard results and the
// turn goes on (no world_not_applied block any more)
function worldOpen() {
    const c=ctx(),i=lastReplyIndex(c.chat,c.chat.length),r=rec(c.chat[i]);
    return r?.extraction?.status === 'pending' ? {id:i,record:r} : null;
}
function actionBlocked({slash=false}={}) {
    const view=actionView();if(view.blocked)return view.text;
    if(slash)return null;
    // §5.5 (review of .275): a campaign record that no longer folds whole refuses every action of the composer and the
    // hub with the host's reason, before anything is written into the input (the turn path would block it anyway)
    const c=ctx(),block=hasCampaign(c.chat)?foldBlock(projection.current(c.chat)):null;
    return block?`Gesperrt: Nachricht ${block.index} lässt sich nicht mehr anwenden. Einen gültigen Stand laden oder die Nachrichten ab ${block.index} löschen.`:null;
}
async function resumeActionCompletion() {
    if(requestControl.blocked(providerKey())) {
        if(!globalThis.confirm('Der vorige Remoteabschluss ist unbekannt. Prüfe die Providerbelegung. Ein einziger neuer Versuch kann eine noch laufende Anfrage überlappen. Trotzdem freigeben?'))return;
        if(!await requestControl.allowOne(providerKey()))throw new Error('Kein weiterer Wiederholungsversuch freigegeben');
    }
    const c=ctx();
    // Arch-Paket 4 (§13.7.4): the button says "Erneut übernehmen" only for an incomplete world takeover and nothing else open
    const reread=actionView().retryLabel==='Erneut übernehmen';
    // Retry only the exact save / extraction. Never replay the user mechanics to repair persistence.
    await saveAtOrigin(c);persistenceBlocked=null;
    const open=worldOpen();
    if(open && !c.chat.slice(open.id+1).some(m=>!m.avereth_inactive && m.is_user && rec(m)?.events?.length)) {
        await saveAtOrigin(c);await startWorld(open.id);
    } else if(!open && reread) {
        // the latest reply read again with the full contract through the guarded path; its record is replaced as a whole
        const id=rereadableReply(c.chat);
        if(id>=0 && reopenExtraction(c.chat,id,content,{hud:hudMode(settings())})) {
            try { rerender(c,id); } catch (error) { console.error('[Avereth] display failed',error); }
            await saveAtOrigin(c);await startWorld(id);
        }
    }
    setActionStatus(worldOpen()?'Weltabgleich weiterhin offen':'Gespeichert');
}

function hostChatKey(c) { return JSON.stringify([c.characters?.[c.characterId]?.avatar || '',c.getCurrentChatId()]); }

function ctx() {
    return SillyTavern.getContext();
}

// UI masterplan §5.4 (E2, GPR4): one shared projection of the folded chat for every surface; the turn path folds by itself
const projection = createProjection();
globalThis.averethProjection = { stats: () => projection.stats(), verify: () => projection.verify(ctx().chat).same };
// E5: what the background layer shows (diagnostics for the host smokes; read only)
globalThis.averethBackground = { state: () => sceneBackgroundState() };

function settings() {
    const { extensionSettings } = ctx();
    // Patch 7.2: settings saved before 4.3.0-c.6.6.21 keep their planner value for the campaigns started then (src/settings.js)
    extensionSettings[MODULE] = migrateSettings(extensionSettings[MODULE], DEFAULTS);
    return extensionSettings[MODULE];
}

async function loadContent() {
    const base = new URL('.', import.meta.url);
    content = await loadContentPack(async (name) => {
        const res = await fetch(new URL(`content/${name}`, base));
        if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
        return res.json();
    });
}

function setPrompt(text) {
    const c = ctx();
    c.setExtensionPrompt(PROMPT_KEY, text || '', 1 /* IN_CHAT */, settings().depth, false, 0 /* SYSTEM */);
}

/** Lore Bridge: position NONE (-1) is never inserted into the prompt; scan = true lets World Info match it. */
function setLoreKeys(keys) {
    const c = ctx();
    c.setExtensionPrompt(LORE_KEY, (keys || []).join('\n'), -1 /* NONE */, 0, true /* scanned by World Info */, 0);
}

/** The lorebook linked to the narrator card as Character Lore, if any (SillyTavern keeps it in data.extensions.world). */
function cardLorebook() {
    const c = ctx();
    return c.characters?.[c.characterId]?.data?.extensions?.world || '';
}

/** Descriptive world lore from the card's lorebook instead of the engine block ('auto': whenever the card has one). */
function loreFromWorldInfo() {
    const src = settings().loreSource;
    return src === 'worldinfo' || (src === 'auto' && !!cardLorebook());
}

/** Settings for the engine block. Turns still in the prompt's history window are not retrieved again, turns before it are. */
/** The runtime a campaign started in this chat gets (the setting applies to new campaigns only). */
// Architecture patch B1 (.130): every new campaign starts on the one supported protocol (V4-C); the old runtime and
// planner settings no longer choose a retired variant (their UI goes with package E)
function newRuntime() {
    return 'v4';
}

/** Patch 7.2: the path a V4 campaign started now keeps; since B1 always C (the semantic planner). */
function newPlanner() {
    return true;
}

/** User30 .289 AP6: the test XP factor a campaign started now keeps (1 = normal; src/progression.js testXpFactor). */
function newXpMultiplier() {
    return testXpFactor(settings().xpMultiplier);
}

function engineSettings() {
    const s = settings();
    const recentTurns = s.historyTurns > 0 ? Math.min(s.recentTurns, s.historyTurns) : s.recentTurns;
    // Kampfregie: the hybrid modes keep a round local only where the stage shows it (combat_director.js)
    return { ...s, recentTurns, engineLore: !loreFromWorldInfo(), combatStage: !!stage?.isActive?.() };
}

function postPanel(text, hud = null, prose = null) {
    const c = ctx();
    // Kampfforschung III: a local round's commentary stands above its receipt, as prose (the message is a System one:
    // never in the narrator's history; the next told turn hears it from the record as colour only)
    const message = {
        name: 'Avereth System', is_user: false, is_system: true, send_date: new Date().toLocaleString(),
        mes: (prose ? `*${String(prose).replace(/\*/g, '')}*\n\n` : '') + '```\n' + (prose ? commentedPanel(text) : text) + '\n```', extra: { type: 'comment', isSmallSys: false, avereth_panel: true, ...(prose ? { avereth_comment: true } : {}) },
    };
    if (hud) showPanel(message,'',hud,{playerFacing:true});
    c.chat.push(message);
    c.addOneMessage(message);
    return message;
}

// ------------------------------------------------------------------------------------------ Runtime V4 LLM calls
/**
 * One structured LLM call of Runtime V4 (interpreter, extractor, Board generator): plain JSON per instruction, low
 * temperature (P0/S0, S1, S2). With the Chat Completion source "Custom (OpenAI-compatible)" the request goes to
 * SillyTavern's own endpoint exactly as the P0 tools sent it (tools/p0/lib/provider.mjs, verified against ST 1.19):
 * SillyTavern adds the API key, the extension never sees it. Any other source uses generateRaw (temperature as the
 * active preset sets it).
 */
async function v4Llm({ messages, temperature = 0.1, maxTokens = 2500, signal = null, purpose = 'structured' }) {
    const c = ctx();
    const oai = c.chatCompletionSettings;
    if (c.mainApi === 'openai' && oai?.chat_completion_source === 'custom' && typeof c.getRequestHeaders === 'function') {
        llmPath = 'custom endpoint';
        const ctl = new AbortController();
        let timedOut = false;
        const abortWithWorld = () => ctl.abort();
        if (signal?.aborted) ctl.abort();
        else signal?.addEventListener('abort', abortWithWorld, { once: true });
        const timer = setTimeout(() => {
            if (modernHost()) setActionStatus('Provider antwortet noch – Belegung bleibt reserviert');
            else { timedOut = true; ctl.abort(); }
        }, LLM_TIMEOUT_MS);
        try {
            const body = {
                chat_completion_source: 'custom', custom_url: oai.custom_url, model: oai.custom_model, messages, max_tokens: maxTokens, temperature, stream: false,
                custom_include_body: String(oai.custom_include_body || ''), custom_exclude_body: String(oai.custom_exclude_body || ''),
                custom_include_headers: String(oai.custom_include_headers || ''), custom_prompt_post_processing: oai.custom_prompt_post_processing || '',
            };
            // Only a rejected browser request gets transport provenance. Setup/program errors remain unknown.
            const pending = fetch('/api/backends/chat-completions/generate', { method: 'POST', headers: c.getRequestHeaders(), body: JSON.stringify(body), signal: ctl.signal, averethPhase:purpose });
            let res;
            try { res = await pending; }
            catch (error) {
                if (error instanceof TypeError && error.message === 'Failed to fetch') {
                    throw Object.assign(new Error(error.message), { code: 'LLM_TRANSPORT', phase: 'fetch', settled: true });
                }
                throw error;
            }
            const json = await res.json().catch(() => null);
            if (!res.ok || !json || json.error || !json.choices) throw providerResponseError(res.status, json);
            const m = json.choices[0]?.message || {};
            const text = typeof m.content === 'string' ? m.content : Array.isArray(m.content) ? m.content.map((x) => x?.text || '').join('') : '';
            // Patch 8.2: why the answer ended and the provider's token counts go along as telemetry (runtime.js callMeta)
            return { content: text, finish_reason: json.choices[0]?.finish_reason ?? null, usage: json.usage ?? null };
        } catch (error) {
            if (modernHost() && requestControl.blocked(providerKey())) throw capacityError();
            if (signal?.aborted) throw Object.assign(new Error('LLM request cancelled by caller'), { code: 'LLM_CANCELLED' });
            if (timedOut) throw Object.assign(new Error(`LLM request timed out after ${LLM_TIMEOUT_MS} ms`), { code: 'LLM_TIMEOUT' });
            throw error;
        } finally {
            clearTimeout(timer);
            signal?.removeEventListener('abort', abortWithWorld);
        }
    }
    llmPath = 'generateRaw';
    if (typeof c.generateRaw !== 'function') throw new Error('SillyTavern offers no generateRaw');
    if (signal?.aborted) throw Object.assign(new Error('world extraction cancelled'), { code: 'LLM_CANCELLED' });
    // generateRaw takes one prompt: a repair's earlier answer and error list follow the request as text
    const [system, ...rest] = messages;
    const prompt = rest.map((m) => (m.role === 'assistant' ? `YOUR PREVIOUS ANSWER:\n${m.content}` : m.content)).join('\n\n');
    return c.generateRaw({ systemPrompt: system?.content || '', prompt, responseLength: maxTokens });
}

/** 10B-4c.2: capture the origin chat and active swipe for each world job.
 * Switched/reloaded chats can only be updated by their OWN newly resumed job.
 */
async function afterHostSaves(isCurrent, apply) {
    // ST marks its conditional save before compressing the snapshot; the Engine queue also covers direct saves.
    // Wait only for existing work. No retry, acknowledgement or new save is created here.
    while (isCurrent() && (nativeHost?.isChatSaving || persistence?.pending()))
        await new Promise(resolve => setTimeout(resolve, 25));
    return isCurrent() ? apply() : {changed:false,cancelled:true};
}
const worldJobs = createWorldJobs({
    changed:refreshActionStatus,
    settled: metrics => console.info('[Avereth] world completion',JSON.stringify(metrics)),
    active: () => {
        const c = ctx();
        return { chat: c.chat, chatId: hostChatKey(c) };
    },
    run: async (chat, id, { isCurrent, signal }) => {
        if (campaignSupport(chat)) return { changed: false, unsupported: true };
        const result = await runExtraction(chat, id, content, (req) => v4Llm({ ...req, signal }), { hud: hudMode(settings()), compactOutput: settings().compactOutput === true, catalogCaps: settings().catalogCaps !== false, readGuildOnArrival:globalThis.document?.body?.classList?.contains?.('avs-active'), isCurrent, commit:apply=>afterHostSaves(isCurrent,apply) });
        if (result?.foldBlocked && isCurrent()) { showFoldBlock(result.foldBlocked); renderDebug(); }
        return result;
    },
    failed: async ({chat, id, hash}, error, isCurrent) => {
        const r = await afterHostSaves(isCurrent,()=>applyExtraction(chat,id,content,null,{hash,error:String(error?.message || error),errorKind:'engine',hud:hudMode(settings())}));
        // review of .275: the turn card says "fehlgeschlagen" now, not "läuft" until the next message
        if (isCurrent()) { stage?.settle(chat,id); scheduleTurnCards?.(); scheduleBackground(false); }
        return r;
    },
    applied: async ({ id }, result, isCurrent) => {
        if (!isCurrent()) return;
        const c = ctx();
        try { rerender(c, id); } catch (error) { console.error('[Avereth] display failed',error); }
        if (!isCurrent()) return;
        stage?.settle(c.chat,id);
        if(rec(c.chat[id])?.reply_view?.opened)stage?.book(c.chat,id);
        // review of .275: the world reading booked the reply: its turn card and the scene background follow at once (before
        // the save, so a failed save still shows what was booked)
        scheduleTurnCards?.(); scheduleBackground(false);
        try {
            await saveAtOrigin(c);
            if (rec(c.chat[id])?.continuation) await verifySavedChat(c,id,isCurrent);
        } catch (error) {
            if (isCurrent()) blockPersistence(c, id);
            throw error;
        }
        if (isCurrent()) renderDebug();
    },
    onError: (err) => console.error('[Avereth] world extraction failed', err),
});
function startWorld(id) {
    setActionStatus('Weltabgleich läuft');
    return worldJobs.start(id);
}

// ------------------------------------------------------------------------------------------ interceptor
globalThis.averethInterceptor = async function (chat, contextSize, abort, type) {
    const request = ++generationRequest;
    const c = ctx();
    const chatId = hostChatKey(c);
    const isCurrent = () => request === generationRequest && ctx().chat === c.chat && hostChatKey(ctx()) === chatId;
    const s = settings();
    if (!s.enabled || !content) {
        if (content) { setPrompt(''); setLoreKeys([]); }
        return;
    }
    try {
        if(modernHost()) {
            const bindingError=await actionComposer?.guard();
            if ((!type || type === 'normal' || type === 'continue') && incomplete(latestReply(ctx()))) {
                abort(true); setActionStatus(streamNotice); return;
            }
            if(bindingError || requestControl.blocked(providerKey())) {
                abort(true);setActionStatus(bindingError || 'Remoteabschluss unbekannt');return;
            }
        }
        // B1 review (.131): the version guard reads the stored start record before anything may start a campaign, so a
        // refused campaign is never re-initialised over; a stored start hidden by a changed greeting is never replaced
        if (unsupported(c.chat)) { abort(true); setPrompt(''); setLoreKeys([]); renderDebug(); return; }
        if (!hasCampaign(c.chat)) {
            settleGreeting(c);
            const created = ensureCampaign(c.chat, content, { seed: newSeed(), runtime: newRuntime(), planner: newPlanner(), xpMultiplier: newXpMultiplier() });
            if (created === 'legacy') {
                if (legacyWarned !== hostChatKey(c)) toastr.warning('Avereth Engine: this chat was played without the engine. Start a new chat to use it.');
                legacyWarned = hostChatKey(c);
                setPrompt('');
                return;
            }
            if (created === 'hidden') { abort(true); setPrompt(''); setLoreKeys([]); hiddenStart(); renderDebug(); return; }
        }
        // the report still being asked for belongs to the turn before this new message: its facts come first
        if (pendingReport && pendingReport.chatId === hostChatKey(c) && (!type || type === 'normal') && lastPlayerIndex(c.chat) > pendingReport.id) {
            await Promise.race([pendingReport.job, new Promise((done) => setTimeout(done, REPORT_WAIT_MS))]);
            if (!isCurrent()) { abort(true); return; }
        }
        // Runtime V4 barrier: never overlap a new normal turn with the previous reply's extractor/repair.
        // The LLM call itself has a finite timeout; letting a second call overtake it can exceed provider concurrency.
        // Patch 8.2: how long it waited is kept with the turn's record (telemetry)
        let waited = null;
        if ((!type || type === 'normal') && campaignRuntime(c.chat) === 'v4') {
            // The saved reply may still be pending after a page reload, a
            // disconnected provider, or a chat switch. Resume BEFORE the new
            // player turn can let closeLatePending() mark it late.
            const id = pendingExtraction(c.chat);
            if (id >= 0 && lastPlayerIndex(c.chat) > id) startWorld(id);
            const job = worldJobs.currentJob();
            // The extraction may have applied its events while the host is
            // still saving the chat. Await that save before resolving the
            // next turn even when pendingExtraction() already became -1.
            if (job && lastPlayerIndex(c.chat) > worldJobs.currentId()) {
                const w0 = Date.now();
                const completed = await job;
                if (completed?.persistenceFailed) throw new Error('World records could not be saved safely; no new turn was started.');
                if (completed?.foldBlocked) { abort(true); setPrompt(''); showFoldBlock(completed.foldBlocked); renderDebug(); return; }
                if (!isCurrent()) { abort(true); return; }
                waited = Date.now() - w0;
            }
        }
        const blocked = persistenceBlocked;
        if (blocked && blocked.chat === c.chat && blocked.chatId === hostChatKey(c)) {
            // the same records still in memory: exactly they must be on disk. A chat opened again since was read
            // from disk (its unsaved records are gone from memory too): its records up to there are checked as they are
            const end = c.chat[blocked.id] === blocked.message ? blocked.id : Math.min(blocked.id, c.chat.length - 1);
            await verifySavedChat(c, end, isCurrent);
            if (persistenceBlocked === blocked) persistenceBlocked = null;
        }
        if(!type || type==='normal')stage?.start(c.chat,lastPlayerIndex(c.chat));
        setActionStatus('Aktion wird aufgelöst');
        const r = await prepareGenerationAsync(c.chat, content, { type, settings: engineSettings(), llm: v4Llm, waited, isCurrent });
        // ST's abort callback is local to this interceptor invocation, not the shared generation AbortController.
        if (!isCurrent()) { abort(true); return; }
        if (r.stale) { abort(true); return; }
        setLoreKeys(r.loreKeys);
        if (r.action === 'clear' || r.action === 'none') {
            // 'clear': quiet/impersonate generations get no engine block; 'none': no campaign or no player message yet
            setPrompt('');
            if (r.dirty) await saveAtOrigin(c);
            return;
        }
        if (r.action === 'fold_blocked') {
            abort(true);
            setPrompt('');
            showFoldBlock(r.block);
            renderDebug();
            return;
        }
        if (r.action === 'not_executed') {
            abort(true);
            setPrompt('');
            const existing=c.chat.find(m => m.extra?.avereth_notice_for === r.index);
            if (!existing) {
                const notice=postPanel(r.notice);
                notice.extra.avereth_notice_for=r.index;
            }
            const end=c.chat.length-1;
            try {
                await saveAtOrigin(c);
                await verifySavedChat(c,end,isCurrent);
            } catch (error) {
                if (isCurrent()) blockPersistence(c, end);
                throw error;
            }
            renderDebug();
            return;
        }
        if (r.action === 'abort') {
            abort(true);
            setPrompt('');
            if (r.notice) toastr.error(r.notice);
            if (r.dirty) await saveAtOrigin(c);
            return;
        }
        if (r.action === 'panels') {
            abort(true);
            setPrompt('');
            // the command line is UI, not story: hide it from future prompts (like /hide) and answer as a System panel
            c.chat[r.index].is_system = true;
            document.querySelector(`#chat .mes[mesid="${r.index}"]`)?.setAttribute('is_system', 'true');
            if(!type || type==='normal')stage?.book(c.chat,r.index);
            // Kampfforschung III: the commentary is asked while the stage plays the round (the composer waits for it);
            // its failure leaves the receipt alone (runtime.js commentRound)
            let said = null;
            if (r.comment) {
                // the round is booked: on disk before the commentary is asked (a chat left meanwhile keeps its round)
                await saveAtOrigin(c, isCurrent);
                setActionStatus('Kampfkommentar');
                said = await commentRound(c.chat, r.index, content, v4Llm, { isCurrent }).catch((err) => { console.warn('[Avereth] commentary failed', err); return null; });
                if (!isCurrent()) return;
            }
            postPanel(r.panels.join('\n\n'),r.hud,said?.text || null);
            await saveAtOrigin(c);
            // UI masterplan §5.5: a system action redraws the composer and the status too (the projection sees the panel)
            renderDebug();
            scheduleBackground(false);
            return;
        }
        lastContext = r.context;
        setPrompt(r.context.text);
        setActionStatus('Erzählung läuft');
        const user = lastPlayerIndex(c.chat);
        if(!type || type==='normal')stage?.book(c.chat,user,true);
        narrationStart = { chatId: hostChatKey(c), user, source: type === 'continue' ? null : generationSource(c.chat, user), t: Date.now(), inputHash: hash32(c.chat[lastPlayerIndex(c.chat)]?.mes || ''), context: r.context.diagnostics, epoch: generationRequest, chat: c.chat };
        // prompt-only: retired tracker blocks out of the history, and only the last exchanges (the saved chat is untouched)
        lastProjection = projectPromptHistory(chat, { keepTurns: Number(s.historyTurns) || 0, currentInput:c.chat[lastPlayerIndex(c.chat)] });
        if (r.errors?.length) console.warn('[Avereth] fold errors', r.errors);
        if (r.dirty) await saveAtOrigin(c);
        renderDebug();
        // Fachplan IMM §6.3: a fight booked with the player's turn is heard while it is told (a timer: nothing waits for it)
        scheduleBackground(false);
    } catch (err) {
        if (!isCurrent()) { abort(true); return; }
        abort(true);
        console.error('[Avereth] interceptor failed', err);
        toastr.error(`Avereth Engine: ${err.message}`);
        setPrompt('');
    }
};

// ------------------------------------------------------------------------------------------ events
/**
 * Re-draw a message SillyTavern has already rendered. Without streaming, MESSAGE_RECEIVED fires before the message is
 * drawn: SillyTavern then renders our cleaned text itself, and updateMessageBlock on the missing element throws inside
 * its reasoning UI (Testrun 2). A display problem must never stop the engine from saving its record.
 */
function rerender(c, id) {
    if (!document.querySelector(`#chat [mesid="${id}"]`)) return;
    try {
        c.updateMessageBlock(id, c.chat[id]);
    } catch (err) {
        console.warn('[Avereth] could not re-render message', id, err);
    }
}

const narratorRecovery = createNarratorRecovery({
    active: () => { const c = ctx(); return { chat: c.chat, chatId: hostChatKey(c), epoch: generationRequest,
        enabled: settings().enabled && settings().recoverReports && (!modernHost() || !requestControl.blocked(providerKey())) && typeof c.generate === 'function', group: c.groupId,
        busy: !!document.querySelector('#mes_stop')?.offsetParent }; },
    save: () => saveAtOrigin(ctx()),
    generate: type => ctx().generate(type),
    failed: error => toastr.warning(`Avereth: narrator recovery failed (${error.message}); regenerate manually.`),
});

// ST 1.19 exposes request-ready but no structured generation-error event.
// Observe only its exact non-streaming Narrator request; all other fetches are untouched.
const hostFetch = globalThis.fetch.bind(globalThis);
persistence = createChatPersistence({request:hostFetch,headers:()=>ctx().getRequestHeaders(),active:ctx,locks:globalThis.navigator?.locks,compact:()=>settings().compactHistory !== false,settled:refreshActionStatus,
    changed:(status,key,error)=>{
        try {if(key!==originKey(chatOrigin(ctx())))return;}catch{return;}
        if(status==='saved')persistenceBlocked=null;
        if(status==='error' && !/Stale|Older native/.test(error?.message || ''))blockPersistence(ctx(),ctx().chat.length-1);
        setActionStatus(status==='saving'?'Speichern':status==='saved'?'Gespeichert':`Speichern offen: ${error?.message || ''}`);
    },
});
globalThis.fetch = async function (url, options) {
    if (modernHost() && settings().enabled && String(url).endsWith('/api/chats/save')) {
        const data = await decodeSave(options);
        // The delayed payload may belong to an Avereth chat which is no longer active.
        if(!hasStoredCampaign(data.chat.slice(1)) && !hasStoredCampaign(ctx().chat))return hostFetch(url,options);
        try {return await persistence.write(data);}
        catch(error) {
            // Rejection is not a save receipt. ST's native saveChat checks response.ok; a 2xx here
            // would silently acknowledge an origin/snapshot which never reached persistence.
            if(/Stale|Older native/.test(error.message))return Response.json({error:'avereth_save_rejected',message:error.message},{status:409,statusText:error.message});
            throw error;
        }
    }
    const physical = () => {
        if (!modernHost() || !settings().enabled || !String(url).endsWith('/api/backends/chat-completions/generate')) return hostFetch(url, options);
        const body = JSON.parse(options.body), c=ctx(), userIndex=lastPlayerIndex(c.chat), user=c.chat[userIndex], input=user?.extra?.avereth_action_input;
        const processor = c.streamingProcessor;
        let inspectStream;
        if (body.stream && processor && options.signal === processor.abortController.signal && user &&
            !c.groupId && hasCampaign(c.chat) && campaignRuntime(c.chat) === 'v4') {
            let finish;
            const receipt = new Promise(resolve => { finish = resolve; });
            streamOwners.set(processor, { processor, receipt, chat: c.chat, chatId: c.getCurrentChatId(),
                characterId: c.characterId, epoch: generationRequest, index: userIndex, user, input: user.mes, inputId: input?.id, revision: input?.revision });
            inspectStream = copy => readNarratorFrames(copy.body.pipeThrough(new NativeEventSourceStream()), finish);
        }
        return requestControl.fetchRequest(providerKey(),()=>hostFetch(url,options),{signal:options.signal,stream:!!body.stream, inspectStream,
            meta:{phase:options.averethPhase || ((body.messages || []).some(m=>String(m.content).includes('[AVERETH ENGINE'))?'narrator':'host_other'),
                origin_chat:hostChatKey(c),input_id:input?.id || (user ? `user:${userIndex}:${hash32(user.mes || '')}` : null),revision:input?.revision ?? null,generation_epoch:generationRequest}});
    };
    const job = narratorRequest;
    if (!job || !String(url).endsWith('/api/backends/chat-completions/generate') || options?.body !== job.body)
        return physical();
    narratorRequest = null;
    return narratorProviderResponse(physical, {
        signal: options.signal,
        isCurrent: () => {
            const c = ctx();
            return (!modernHost() || !requestControl.blocked(providerKey())) && settings().enabled && settings().recoverReports && c.chat === job.chat && hostChatKey(c) === job.chatId
                && generationRequest === job.epoch && c.chat[job.u] === job.user && job.user.mes === job.input
                && rec(job.user) === job.record && c.chat.length === job.length;
        },
        mark: data => { setRec(job.user, { ...job.record, narrator_recovery: data }); job.record = rec(job.user); },
        save: () => saveAtOrigin(ctx()),
    });
};

async function onMessageReceived(messageId, type) {
    projection.invalidate(Number.isInteger(Number(messageId)) ? Number(messageId) : 'all');
    if (!settings().enabled || !content) return;
    const c = ctx();
    const chat = c.chat; // stable origin, even if getContext() later points at another chat
    const chatId = hostChatKey(c);
    try {
        if (unsupported(chat)) { renderDebug(); return; }
        const processor = c.streamingProcessor, owner = streamOwners.get(processor);
        const msg = chat[Number(messageId)];
        if (owner && processor.messageId === Number(messageId) && type !== 'first_message') {
            if (owner.handled || !bindStreamReply() || msg !== owner.reply) return;
            owner.handled = true;
            const text = msg.mes;
            const complete = processor.isFinished && !processor.isStopped && !processor.abortController.signal.aborted && await owner.receipt;
            if (streamReply(owner, ctx(), generationRequest) !== msg || msg.mes !== text) return;
            if (!complete || processor.abortController.signal.aborted) {
                showPanel(msg, streamNotice, '', {playerFacing:true});
                setRec(msg, { v: RECORD_V4, text_hash:hash32(text), events:[], panel:streamNotice, extraction:{status:'incomplete'} });
                rerender(c, Number(messageId));
                await saveAtOrigin(c);
                return;
            }
            // Preserve .203's identical-text deduplication for an already committed revision.
            if (owner.previous?.text_hash === hash32(text) && owner.previous.extraction?.status !== 'incomplete')
                setRec(msg, owner.previous);
            else delete msg.extra.avereth;
        } else if (incomplete(msg)) return;
        const recover = settings().recoverReports && typeof c.generateRaw === 'function';
        // the greeting of a new chat arrives here too (SillyTavern: MESSAGE_RECEIVED 'first_message') and starts the campaign
        // Patch 8.2: the narrator's time, from the engine block handed over to the reply received (telemetry)
        const snapshot = narrationStart;
        const validSnapshot = snapshot?.chat === chat && snapshot.chatId === chatId && snapshot.epoch === generationRequest
            && Number(messageId) > snapshot.user && snapshot.inputHash === hash32(chat[snapshot.user]?.mes || '');
        narrationStart = null;
        if (!hasCampaign(chat)) settleGreeting(c); // the greeting of a new chat starts the campaign here (hotfix .137)
        const r = processReplyAny(chat, Number(messageId), content, {
            seed: newSeed(), swaps: parseSwaps(settings().wordSwaps), hud: hudMode(settings()), stripTrackers: settings().stripTrackers,
            recover, runtime: newRuntime(), planner: newPlanner(), xpMultiplier: newXpMultiplier(),
            narrationMs: validSnapshot ? Date.now() - snapshot.t : null,
            narratorContext: validSnapshot ? snapshot.context : null,
            generatedFrom: validSnapshot && type !== 'first_message' ? snapshot.source : null,
        });
        if (r.foldBlocked) { showFoldBlock(r.foldBlocked); renderDebug(); return; }
        if (!r.changed) return;
        rerender(c, Number(messageId));
        try {
            await saveAtOrigin(c);
        } catch (error) {
            // The very first save can race a host metadata update. The campaign already exists
            // in memory, but the normal composer refresh below has not run yet. Expose the
            // existing explicit completion action for this exact greeting. Never retry here.
            if (type !== 'first_message' || chat.length !== 1 || chat[0] !== msg ||
                chat !== ctx().chat || chatId !== hostChatKey(ctx()) || !hasCampaign(chat)) throw error;
            blockPersistence(c, 0);
            setActionStatus('Speichern offen – Kampagnenstart prüfen');
            renderDebug();
            console.warn('[Avereth] greeting save pending', error);
            return;
        }
        // MESSAGE_RECEIVED can finish saving after the user switched chats.
        // Never start a world job at the same index in an unrelated chat.
        if (ctx().chat !== chat || hostChatKey(ctx()) !== chatId) return;
        if (r.result?.rejected?.length) console.info('[Avereth] rejected report items', r.result.rejected);
        renderDebug();
        if (r.recover) requestReport(Number(messageId));
        if (r.extract) startWorld(Number(messageId));
        // Patch 8.2: a reply without story text is not read (runtime.js processReplyAny); the System block says so too
        if (r.empty) {
            if (narratorRecovery.queue(Number(messageId))) narratorRecovery.finish();
            else toastr.warning('Avereth Engine: the narrator returned no story text after recovery. Swipe or regenerate the reply.');
        }
    } catch (err) {
        console.error('[Avereth] reply processing failed', err);
        toastr.error(`Avereth Engine: ${err.message}`);
    }
}

/**
 * The reply had no valid fact report: ask for it in a separate report-only request (host.js reportRequest) while the
 * player reads, and apply the answer as if the narrator had written it. The next player message waits for it.
 */
function requestReport(id) {
    const c = ctx();
    const chatId = hostChatKey(c);
    if (typeof c.generateRaw !== 'function') return;
    const req = reportRequest(c.chat, id, content, { settings: engineSettings() });
    // the same text is asked for once; a new swipe of the same message is a new request
    if (!req || (pendingReport?.chatId === chatId && pendingReport.id === id && pendingReport.hash === req.hash)) return;
    const started = Date.now();
    const job = (async () => {
        let answer = null;
        try {
            answer = await c.generateRaw({ systemPrompt: req.systemPrompt, prompt: req.prompt, responseLength: 1024 });
        } catch (err) {
            console.warn('[Avereth] report request failed', err);
        }
        const now = ctx();
        if (hostChatKey(now) !== chatId) return;
        const res = applyReportAnswer(now.chat, id, content, answer, { hash: req.hash, ms: Date.now() - started, hud: hudMode(settings()), stripTrackers: settings().stripTrackers });
        if (!res.changed) return;
        rerender(now, id);
        await saveAtOrigin(now);
        renderDebug();
    })().catch((err) => console.error('[Avereth] report request failed', err));
    pendingReport = { chatId, id, hash: req.hash, job };
    job.finally(() => { if (pendingReport?.job === job) pendingReport = null; });
}

/** A report request (V3) or a world extraction (V4) cut off by a reload or a chat switch: the latest reply asks again. */
function resumeReport() {
    const c = ctx();
    if (!settings().enabled || !content || !c.chat?.length) return;
    if (campaignSupport(c.chat)) return;
    if (campaignRuntime(c.chat) === 'v4') {
        const id = pendingExtraction(c.chat);
        if (id >= 0) startWorld(id);
        return;
    }
    if (!settings().recoverReports) return;
    const id = c.chat.findLastIndex((m) => !m.is_user && !m.is_system);
    if (id >= 0 && c.chat[id].extra?.avereth?.recovery === 'pending') requestReport(id);
}

function clearRevisionContext() {
    lastContext = null;
    lastProjection = null;
    setPrompt('');
    setLoreKeys([]);
}

const updatedEdits = new WeakMap();
async function onNativeEditRendered(messageId) {
    const c = ctx(), id = Number(messageId), msg = c.chat[id];
    if (!msg || updatedEdits.get(msg) !== generationRequest) return;
    updatedEdits.delete(msg);
    const before = msg.extra?.display_text;
    if (!before) restoreEditedView(c.chat,id,content,hudMode(settings()));
    if (msg.extra?.display_text) rerender(c,id);
    if (msg.extra?.display_text !== before) await saveAtOrigin(c);
}

async function onMessageEdited(messageId) {
    stage?.reset();
    projection.invalidate(Number.isInteger(Number(messageId)) ? Number(messageId) : 'all');
    generationRequest++;
    narratorRecovery.invalidate();
    worldJobs.invalidate(); // pending reply or preceding player message may have changed
    if (!settings().enabled) return;
    const c = ctx();
    try {
        if (unsupported(c.chat)) return;
        const r = campaignRuntime(c.chat) === 'v4' ? onEditedV4(c.chat, Number(messageId), content, { hud: hudMode(settings()), stripTrackers: settings().stripTrackers }) : onEdited(c.chat, Number(messageId), content);
        if (!r.changed) {
            resumeReport(); // edits to a player message can also cancel a pending world job
            return;
        }
        clearRevisionContext();
        // Native formatting and the built-in Translate extension both finish on MESSAGE_UPDATED.
        // Order at edit time, after extensions have installed their own handlers.
        if (modernHost() && c.eventTypes.MESSAGE_UPDATED && c.eventSource.makeLast && r.text) {
            updatedEdits.set(c.chat[Number(messageId)],generationRequest);
            c.eventSource.makeLast(c.eventTypes.MESSAGE_UPDATED,onNativeEditRendered);
        } else if (r.text) {
            const msg = c.chat[Number(messageId)];
            setTimeout(() => { if (ctx().chat[Number(messageId)] === msg) rerender(c,Number(messageId)); },0);
        }
        if (restoreStoredReply(c.chat, Number(messageId), content, projection)) rerender(c, Number(messageId));
        for (const row of r.changedRows || []) { restoreStoredReply(c.chat, row, content, projection); rerender(c, row); }
        if (r.refused) toastr.warning(`Avereth Engine: ${r.refused}`);
        await saveAtOrigin(c);
        renderDebug();
        resumeReport(); // if the latest reply is still pending, re-read its current text
    } catch (err) {
        console.error('[Avereth] edit processing failed', err);
        toastr.error(`Avereth Engine: ${err.message}`);
    }
}

// ------------------------------------------------------------------------------------------ settings UI
/**
 * Runtime V4: does the character card hold the current narrator contract (its revision line)? A card with an older
 * contract plays with rules the engine no longer expects (live run 30.09.2026 22:41: a card from before 4.1.2).
 */
function contractState() {
    const card = ctx().characters?.[ctx().characterId];
    const text = String(card?.description || card?.data?.description || '');
    if (!text.includes('SANDBOX NARRATOR CONTRACT')) return 'not on the card';
    return text.includes(NARRATOR_CONTRACT_REVISION) ? 'current' : 'OUTDATED';
}

let contractWarned = null;
function renderDebug() {
    actionComposer?.refresh();
    const el = document.getElementById('avereth_status');
    if (!el || !content) return;
    const c = ctx();
    const { state, errors } = projection.current(c.chat);
    const contract = state.meta.started && state.meta.runtime === 'v4' ? contractState() : null;
    if (contract && contract !== 'current' && contractWarned !== hostChatKey(c)) {
        contractWarned = hostChatKey(c);
        toastr.warning(`Avereth Engine: the narrator contract on this character card is ${contract === 'OUTDATED' ? 'outdated' : 'missing'}. Replace the card description with content/narrator/Avereth_Narrator_Contract_v4.txt of this build (${NARRATOR_CONTRACT_REVISION}).`);
    }
    const problems = state.meta.started ? validateState(state, content) : [];
    const perf = state.meta.runtime === 'v4' ? perfSummary(c.chat) : null; // Patch 8.2: the last turn's times
    el.textContent = `Avereth Engine ${ENGINE_VERSION} | ` + (state.meta.started
        ? `runtime ${state.meta.runtime || 'v3'}${state.meta.runtime === 'v4' && llmPath ? ` (LLM: ${llmPath})` : ''} | turn ${state.turn} | mode ${state.mode} | events ${c.chat.reduce((a, m) => a + messageEvents(m).length, 0)} | integrity: ${problems.length || errors.length ? `${problems.length + errors.length} problem(s)` : 'OK'}${lastContext ? ` | last block ~${lastContext.tokens} tokens` : ''}${lastProjection ? ` | history: ${lastProjection.removed} older message(s) left out, ${lastProjection.stripped} tracker block(s) removed` : ''} | lore: ${loreFromWorldInfo() ? `World Info${cardLorebook() ? ` (${cardLorebook()})` : ''}` : 'engine'}${contract ? ` | narrator contract: ${contract}` : ''}${perf ? ` | last turn: ${perf}` : ''}`
        : 'no campaign in this chat');
    const dbg = document.getElementById('avereth_debug');
    if (dbg) dbg.value = settings().showDebug ? [lastContext?.text || '', ...problems, ...errors].join('\n') : '';
}

function exportLog() {
    const c = ctx();
    // build: the engine build that wrote the message's record (none: written before 3.1.0)
    const log = c.chat.map((m, i) => ({ i, user: !!m.is_user, build: m.extra?.avereth?.build, events: messageEvents(m) })).filter((x) => x.events.length);
    const blob = new Blob([JSON.stringify(log, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `avereth-events-${hostChatKey(c) || 'chat'}.json`;
    a.click();
}

// .281 F0 (Fachplan F §4.8, F-P12; ENT-330): over http:// in a LAN the browser has no Web Locks. HUD ids still work
// (src/util.js randomId) and saves keep their in-tab queue and checks, but nothing coordinates them across browser tabs:
// the settings say so instead of implying the protection of a secure context.
function secureContextNote() {
    return globalThis.navigator?.locks ? '' : '<div class="avereth-row avereth-status">No secure context (HTTPS or localhost): saves are not coordinated across browser tabs. Play a campaign in one tab only.</div>';
}
function mountSettings() {
    const s = settings();
    const html = `
<div class="avereth-settings">
  <div class="inline-drawer">
    <div class="inline-drawer-toggle inline-drawer-header"><b>Avereth Engine</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div>
    <div class="inline-drawer-content">
      <label class="avereth-row"><input type="checkbox" id="avereth_enabled"> Engine active</label>
      ${secureContextNote()}
      <label class="avereth-row" title="V4: the engine interprets the player's message, the narrator writes prose only, the engine reads the reply afterwards (needs the V4 narrator contract and preset). V3: the narrator writes an <avereth> fact report. Applies to campaigns started from now on; a running campaign keeps its runtime.">Runtime for new campaigns <select id="avereth_runtime">
        <option value="v4">V4 (interpreter + extractor, prose only)</option>
        <option value="v3">V3 (fact report in the reply)</option>
      </select></label>
      <label class="avereth-row" title="V4-C, the product path (V4 campaigns): one planner call reads every free-text message, in fights too (skill aliases, free target references, skills on things, several actions); a validator checks it and the engine resolves it. Off: the historical V4-A path (regex in fights, interpreter in the story). Applies to campaigns started from now on; a running campaign keeps its path.">Semantic planner (V4-C) for new campaigns <input type="checkbox" id="avereth_planner"></label>
      <label class="avereth-row" title="Kampfregie (experiment): how HUD rounds of a fight are told. Erzählt: every round is narrated (N + X), as on the product path (the default). Hybrid: a HUD round without own words is resolved by the engine and shown on the stage and as a System panel, without a model call; the opening against people who can be talked to, turning points (a talker badly hurt or losing a comrade, an ally down or near the end, Alaric in peril, a champion badly hurt or down, the last foe, someone joins, leaves or turns) and the end of the fight are narrated, with the untold rounds in the narrator's context. Hybrid eng (N3): as Hybrid, but local only when Alaric fights alone against creatures without a mind of their own; companions, people, humanoids, flights and chases are narrated. Both hybrid modes need the stage: in the classic view every round is narrated. Mechanisch: every HUD round stays local, the end of the fight too, except Alaric's death and a development (a Skill, an offer), which are always narrated. Kommentar (Kampfforschung III): as Mechanisch, but each local round gets a short commentary (one small model call with the round's facts only, no extraction; it binds nothing). Adaptiv: a moment with people in it (who can be talked to, a known face, a companion, a boss, someone leaving or turning, the end of a fight against minds) is narrated; another turning point gets a commentary; a round without one stays on the stage alone. Own words (typed text, HUD + own text, the box Runde erzählen) always open the story.">Kampfregie <select id="avereth_combatnarration">
        <option value="narrated">Erzählt (jede Runde)</option>
        <option value="hybrid">Hybrid (Wendepunkte erzählt)</option>
        <option value="hybrid_strict">Hybrid eng (N3: allein gegen Kreaturen)</option>
        <option value="mechanical">Mechanisch (nur Bühne)</option>
        <option value="commentary">Kommentar (jede lokale Runde kurz kommentiert)</option>
        <option value="adaptive">Adaptiv (sozial erzählt, Wendepunkte kommentiert, sonst Bühne)</option>
      </select></label>
      <label class="avereth-row" title=".281 F5a: the engine block packed by its source register: mandatory fields never displaced, rule texts in the rules allowance, scene and continuity in the flexible budget by the situation of the turn. Off: the old packing with the context budget below."><input type="checkbox" id="avereth_contextplan"> Context plan v2</label>
      <label class="avereth-row" title=".281 F5b: the planner's and the extractor's catalogs show their directories in tiers: what the turn refers to or needs, and the known names of the message and the last reply, always in full; places, objects, contracts and people beyond the starting caps short or by name (every id stays valid); the gear market in full only in a trade. Off: the full directories of .280."><input type="checkbox" id="avereth_catalogcaps"> Directory caps (planner/extractor)</label>
      <label class="avereth-row" title=".281 D1a: a NEW Guild board has one variable slot beside its hunts and its Dungeon clearance: a contract to reach a named place or to recover a client's thing there (contract v2), else the fallback hunt of the same answer; no second generator call. Off: new boards as in .280 (hunts and clearance only). Contracts already posted or taken keep their terms and are turned in and paid as before."><input type="checkbox" id="avereth_boardvariable"> Variable board slot (new Guild boards)</label>
      <label class="avereth-row" title=".281 B 2F/2C: at most one optional engine hint per turn for the narrator (world evidence of a PULSE window, an open matter he knows of, a person he knows who may come by; later the people present), never offered twice unchanged, and a soft line with the last two actual incidents. Off: no optional occasion lines; the PULSE window itself, its booked event and cue, presence and every booking stay the same."><input type="checkbox" id="avereth_hintslot"> Hint slot (optional occasion lines)</label>
      <label class="avereth-row" title="Context plan v2: flexible budget for scene and continuity (mandatory fields and rules are outside it). 2400 is the first candidate, 1400 the old comparison base.">Flexible context budget, plan v2 (tokens) <input type="number" id="avereth_contextbudget" min="400" max="6000" step="100"></label>
      <label class="avereth-row" title="the old packing (context plan v2 off): one budget for everything but the rules and a few own allowances">Context budget, old packing (tokens) <input type="number" id="avereth_budget" min="400" max="6000" step="100"></label>
      <label class="avereth-row">Rules allowance (tokens) <input type="number" id="avereth_rules" min="0" max="3000" step="100"></label>
      <label class="avereth-row">Recent turns not re-retrieved <input type="number" id="avereth_recent" min="0" max="50" step="1"></label>
      <label class="avereth-row" title="player messages kept in the prompt with their replies, the current one included (4 = the current message and the 3 exchanges before it); older turns reach the narrator through the engine block. 0 = whole history. The saved chat is never changed.">History window (exchanges) <input type="number" id="avereth_history" min="0" max="100" step="1"></label>
      <label class="avereth-row" title="remove World_State / Character_Sheet / New_NPC / NPC_Update blocks from new replies (the engine HUD replaces them)"><input type="checkbox" id="avereth_strip"> Remove tracker blocks from new replies</label>
      <label class="avereth-row" title="a reply without a valid fact report gets a separate, short report-only request while you read it (same API and model); the next message waits for it"><input type="checkbox" id="avereth_recover"> Ask for a missing fact report separately</label>
      <label class="avereth-row">Injection depth <input type="number" id="avereth_depth" min="0" max="20" step="1"></label>
      <label class="avereth-row">World lore <select id="avereth_lore">
        <option value="auto">Auto: card lorebook if linked, else engine</option>
        <option value="worldinfo">Card lorebook (World Info)</option>
        <option value="engine">Engine</option>
      </select></label>
      <label class="avereth-row"><input type="checkbox" id="avereth_compact_output"> Compact extractor JSON (experiment)</label>
      <label class="avereth-row" title="V3 only: whole words the narrator overuses, replaced in its replies. Runtime V4 leaves narrator prose unchanged because it is also extractor evidence.">Word replacements (V3 only) <input type="text" id="avereth_swaps" placeholder="from=to"></label>
      <label class="avereth-row" title="Character and World panels under each reply, rendered from the engine state (never sent to the narrator)">HUD under replies <select id="avereth_hud">
        <option value="closed">Folded (summary line)</option>
        <option value="open">Open</option>
        <option value="off">Off</option>
      </select></label>
      <label class="avereth-row" title="Die letzten 20 Antworten behalten ihre Anzeige. Ältere Anzeigen werden beim Lesen rekonstruiert."><input type="checkbox" id="avereth_compact_history"> Ältere Kampagnenanzeigen kompakt speichern</label>
      <label class="avereth-row" title="E4: a short card under the last answers: what changed (place, time, resources, items, quests); display only"><input type="checkbox" id="avereth_turncards"> Zugkarte „Was hat sich geändert?“</label>
      <label class="avereth-row" title=".277 (decision E4): the old character and party HUD in every answer; hidden by default (the status bar, the tabs and the World panel show the same and more); nothing stored changes"><input type="checkbox" id="avereth_legacyhud"> Altes Charakter- und Party-HUD in den Antworten zeigen</label>
      <label class="avereth-row" title="E5: a background image from your own SillyTavern backgrounds folder by place and time of day; a chat background you locked in SillyTavern always wins"><input type="checkbox" id="avereth_scenebg"> Automatische Hintergrundbilder</label>
      <div class="avereth-row avereth-bgmap-head"><span>Eigene Bilder je Ort</span> <div class="menu_button" id="avereth_bg_here" title="the current place of this chat; generated places are stored for this campaign only">Bild für diesen Ort</div></div>
      <div id="avereth_bgmap" class="avereth-bgmap"></div>
      <div class="avereth-row avereth-atmo-head"><b>Atmosphäre (Musik und Umgebung)</b></div>
      <label class="avereth-row" title="Fachplan IMM: Musik und Umgebungsgeräusche aus deinen eigenen Dateien in SillyTavern (data/&lt;Benutzer&gt;/assets/bgm und assets/ambient), nach Ort, Tageszeit und Kampf. Gilt für dieses Gerät; nichts davon gelangt in Chat, Spielstand oder Prompt."><input type="checkbox" id="avereth_atmo_on"> Musik und Umgebungsgeräusche</label>
      <label class="avereth-row" title="die kompakte Leiste unter der Statusleiste: Lautstärke, Stumm, Sperre und Titelwechsel je Kanal"><input type="checkbox" id="avereth_atmo_bar"> Audioleiste anzeigen</label>
      <div class="avereth-row"><div class="menu_button" id="avereth_media_check" title="vergleicht die von SillyTavern gelisteten Bilder, Musik- und Umgebungsdateien mit dem Medienkatalog">Mediendateien prüfen</div><div class="menu_button" id="avereth_atmo_reset" title="hebt Sperren und Handwahl beider Kanäle auf und versucht übersprungene Dateien erneut">Sperren und Auswahl zurücksetzen</div></div>
      <div class="avereth-status avereth-media-report" id="avereth_media_report"></div>
      <div class="avereth-status" id="avereth_dynamic_audio"></div>
      <label class="avereth-row" title="Nur für persönliche Tests (User30 .289): jede ab jetzt neu gestartete Kampagne erhält alle regulären XP (Kampf und Aufträge) mal diesem Faktor und behält ihn. Laufende Kampagnen ändern sich nicht. Levelschwellen, Gegner, Gold und Beute bleiben gleich. 1 = normal.">Test: XP-Multiplikator neuer Kampagnen <input type="number" id="avereth_xp_multiplier" min="0.1" max="10" step="0.1"></label>
      <label class="avereth-row"><input type="checkbox" id="avereth_debug_toggle"> Show last engine block</label>
      <div class="avereth-status" id="avereth_status"></div>
      <textarea id="avereth_debug" readonly></textarea>
      <div class="avereth-row"><div class="menu_button" id="avereth_export">Export event log</div></div>
    </div>
  </div>
</div>`;
    document.getElementById('extensions_settings2')?.insertAdjacentHTML('beforeend', html);
    const bind = (id, key, conv) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.type === 'checkbox') el.checked = !!s[key]; else el.value = s[key];
        el.addEventListener('change', () => {
            settings()[key] = el.type === 'checkbox' ? el.checked : conv(el.value);
            ctx().saveSettingsDebounced();
            if (key === 'enabled' && !el.checked) { setPrompt(''); setLoreKeys([]); }
            renderDebug();
            if (key === 'sceneBackground' || key === 'enabled') scheduleBackground(false);
            if (key === 'turnCards' || key === 'enabled') scheduleTurnCards?.();
            if (key === 'legacyHud') applyLegacyHud();
        });
    };
    bind('avereth_enabled', 'enabled');
    bind('avereth_runtime', 'runtime', String);
    bind('avereth_planner', 'planner');
    bind('avereth_combatnarration', 'combatNarration', String);
    bind('avereth_contextplan', 'contextPlan');
    bind('avereth_catalogcaps', 'catalogCaps');
    bind('avereth_hintslot', 'hintSlot');
    bind('avereth_boardvariable', 'boardVariable');
    bind('avereth_contextbudget', 'contextBudget', Number);
    bind('avereth_budget', 'budget', Number);
    bind('avereth_rules', 'rulesBudget', Number);
    bind('avereth_recent', 'recentTurns', Number);
    bind('avereth_history', 'historyTurns', Number);
    bind('avereth_compact_history', 'compactHistory');
    bind('avereth_strip', 'stripTrackers');
    bind('avereth_recover', 'recoverReports');
    bind('avereth_depth', 'depth', Number);
    bind('avereth_lore', 'loreSource', String);
    bind('avereth_swaps', 'wordSwaps', String);
    bind('avereth_compact_output', 'compactOutput');
    bind('avereth_hud', 'hud', String);
    bind('avereth_debug_toggle', 'showDebug');
    bind('avereth_xp_multiplier', 'xpMultiplier', testXpFactor);
    bind('avereth_turncards', 'turnCards');
    bind('avereth_scenebg', 'sceneBackground');
    bind('avereth_legacyhud', 'legacyHud');
    applyLegacyHud();
    document.getElementById('avereth_export')?.addEventListener('click', exportLog);
    drawBackgroundMap();
    document.getElementById('avereth_bg_here')?.addEventListener('click', () => addBackgroundHere());
    mountAtmosphereSettings();
}

// Fachplan IMM §8.5: the atmosphere's own switches (preferences of this device, never the extension settings)
function mountAtmosphereSettings() {
    const on = document.getElementById('avereth_atmo_on'), bar = document.getElementById('avereth_atmo_bar');
    const p = atmosphere.prefs();
    if (on) { on.checked = p.on; on.addEventListener('change', () => { atmosphere.setOn(on.checked); scheduleBackground(false); }); }
    if (bar) { bar.checked = p.bar; bar.addEventListener('change', () => { atmosphere.setPref('bar', bar.checked); atmosphereBar.render(); }); }
    document.getElementById('avereth_media_check')?.addEventListener('click', () => checkMediaFiles());
    document.getElementById('avereth_atmo_reset')?.addEventListener('click', () => { atmosphere.resetChoices(); scheduleBackground(false); });
    showDynamicAudio();
}
function showDynamicAudio() {
    const el = document.getElementById('avereth_dynamic_audio');
    if (!el) return;
    const d = dynamicAudio();
    el.textContent = !d.installed ? 'Dynamic Audio: nicht installiert.' : d.active ? 'Dynamic Audio ist installiert und aktiv: die Avereth-Atmosphäre pausiert, solange es läuft (im Erweiterungsmenü abschaltbar).' : `Dynamic Audio: installiert, ${d.disabled ? 'deaktiviert' : 'aus'}.`;
}
async function checkMediaFiles() {
    const box = document.getElementById('avereth_media_report');
    if (box) box.textContent = 'Prüfe …';
    const c = ctx();
    const [pics, audio] = await Promise.all([backgroundFiles(c.getRequestHeaders(), { refresh: true }), refreshAudioFiles()]);
    const report = mediaReport({ backgrounds: [...pics], music: audio.music, ambient: audio.ambient });
    const state = hasCampaign(c.chat) ? projection.current(c.chat).state : null;
    const names = Object.fromEntries(report.capitals_without_image.map((id) => [id, state?.places?.[id]?.name || id.replace(/^loc\./, '').replace(/_/g, ' ')]));
    if (box) box.textContent = mediaReportText(report, names);
    showDynamicAudio();
    scheduleBackground(false);
}

// .277 (decision E4): the old character and party HUD in the answers is shown only on request (a class on <body>; the
// stored messages and states are never changed)
function applyLegacyHud() { document.body?.classList.toggle('av-legacy-hud', settings().legacyHud === true); }

// E5 (UI masterplan §6.7, F7): the player's own pictures per place, written only by these explicit settings actions
function campaignSeed(chat) { return chat?.[0]?.extra?.avereth?.events?.find((e) => e.t === 'campaign.started')?.d?.seed ?? null; }
async function drawBackgroundMap() {
    const box = document.getElementById('avereth_bgmap');
    if (!box) return;
    const map = settings().backgroundMap || {};
    const files = [...await backgroundFiles(ctx().getRequestHeaders())].sort();
    box.replaceChildren();
    for (const [key, file] of Object.entries(map)) {
        const row = document.createElement('div'); row.className = 'avereth-row';
        const label = document.createElement('span'); label.textContent = key; label.style.flex = '1';
        const pick = document.createElement('select'); pick.dataset.key = key; pick.className = 'text_pole';
        for (const f of [...new Set([file, ...files])]) pick.add(new Option(f, f));
        pick.value = file;
        pick.onchange = () => { editBackgroundMap((m) => { m[key] = pick.value; }); scheduleBackground(); };
        const del = document.createElement('div'); del.className = 'menu_button'; del.textContent = 'Entfernen';
        del.onclick = () => { editBackgroundMap((m) => { delete m[key]; }); drawBackgroundMap(); scheduleBackground(); };
        row.append(label, pick, del); box.append(row);
    }
    if (!Object.keys(map).length) { const none = document.createElement('div'); none.className = 'avereth-row'; none.textContent = 'Keine eigenen Zuordnungen. Bilder liegen im SillyTavern-Hintergrundordner (z. B. avereth_city.jpg).'; box.append(none); }
}
async function addBackgroundHere() {
    const c = ctx(), s = projection.current(c.chat).state, at = s?.scene?.at;
    if (!at || !content) { toastr.info('Kein Ort in diesem Chat.'); return; }
    const files = [...await backgroundFiles(c.getRequestHeaders(), { refresh: true })].sort();
    if (!files.length) { toastr.info('Im SillyTavern-Hintergrundordner liegen keine Bilder.'); return; }
    const key = placeKey(s, content, at, campaignSeed(c.chat));
    // the row starts with the picture shown now (else one of his Avereth pictures); he picks the one he wants in it
    const now = sceneBackgroundState().shown?.file;
    if (!settings().backgroundMap?.[key]) editBackgroundMap((m) => { m[key] = now || files.find((f) => /^avereth_/i.test(f)) || files[0]; });
    await drawBackgroundMap();
    document.querySelector(`#avereth_bgmap select[data-key="${CSS.escape(key)}"]`)?.focus();
    scheduleBackground();
}
// never the shared default object: the list is replaced as a whole
function editBackgroundMap(edit) {
    const s = settings(), map = { ...(s.backgroundMap || {}) };
    edit(map);
    s.backgroundMap = map;
    ctx().saveSettingsDebounced();
}
let backgroundTimer = null, backgroundChat = null, scheduleTurnCards = null;
const sceneHistory = createSceneHistory();
function scheduleBackground(chatChanged = false) {
    clearTimeout(backgroundTimer);
    backgroundTimer = setTimeout(() => runBackground(chatChanged), 150);
}
// Fachplan IMM §6.9: SillyTavern's Dynamic Audio (Extension-Audio) installed, switched on in its own settings, not disabled
let stExtensions = null;
function dynamicAudio() {
    const names = stExtensions?.extensionNames || [];
    const name = names.find((n) => /(^|\/)(SillyTavern-)?Extension-Audio$/i.test(n));
    const es = ctx().extensionSettings || {};
    const installed = !!name, disabled = installed && (es.disabledExtensions || []).includes(name);
    return { installed, disabled, active: installed && !disabled && es.audio?.enabled === true };
}
// Fachplan IMM §6.7: the music and ambient files SillyTavern lists (at the start, at a chat change, on request)
let audioFiles = { music: [], ambient: [] };
async function refreshAudioFiles() {
    const c = ctx();
    audioFiles = await assetFiles(c.getRequestHeaders({ omitContentType: true }));
    return audioFiles;
}
const atmosphere = installAtmosphere({ dynamicAudio: () => { try { return dynamicAudio().active; } catch { return false; } }, onChange: (st) => { atmosphereView?.(st); const on = document.getElementById('avereth_atmo_on'); if (on) on.checked = st.on; } });
let atmosphereView = null, lastSituation = null, lastClock = '', barVisible = false;
// Fachplan IMM §8 (O3-A): the bar under the status bar draws the player's state (its element is made by the hub)
const atmosphereBar = mountAtmosphereBar({ player: atmosphere, clock: () => lastClock, visible: () => barVisible });
atmosphereView = () => atmosphereBar.render();
/** §5.9/§6.8: the latest answer is still being told or read (streaming, world reading): the scene stays as it was. */
function settlingReply(c) {
    const r = rec(latestReply(c));
    return !!r?.extraction && ['incomplete', 'pending'].includes(r.extraction.status);
}
function runBackground(chatChanged) {
    let c;
    try { c = ctx(); } catch { return; } // the host is gone (page or test teardown): nothing to show
    if (!c?.chat) return;
    const on = settings().enabled && content && hasCampaign(c.chat) && campaignRuntime(c.chat) === 'v4';
    const changed = chatChanged || backgroundChat !== c.chat;
    backgroundChat = c.chat;
    // Fachplan IMM §4.7: the confirmed arrivals of the active history, kept per projection head (cosmetic, never stored)
    const head = on ? projection.current(c.chat) : null;
    const keep = !!head && !changed && settlingReply(c);
    let history = null;
    if (head && !keep) { try { history = sceneHistory.update(c.chat, head, content, { before: (chat, i) => projection.before(chat, i), budgetMs: 40 }); } catch (err) { console.warn('[Avereth] scene history', err); } }
    // a long history is read in slices: the next slice right after this one; the picture stays until it is done
    if (history?.pending) { clearTimeout(backgroundTimer); backgroundTimer = setTimeout(() => runBackground(changed), 0); }
    if (!keep) applySceneBackground({ state: head ? head.state : null, content, enabled: on && settings().sceneBackground !== false,
        locked: !!c.chatMetadata?.custom_background, manual: settings().backgroundMap || {}, campaign: campaignSeed(c.chat),
        headers: c.getRequestHeaders(), chatChanged: changed, history, broken: !!head?.failures?.length }).then(()=>stage?.schedule()).catch((err) => console.warn('[Avereth] background', err));
    // the music and the ambient sound of the same situation; never from a state that does not fold whole
    try {
        if (head && !keep && !head.failures?.length) lastSituation = atmosphereSituation(head.state, content, { chat: c.chat });
        if (!head) lastSituation = null;
        const sm = head?.state?.meta?.started ? statusModel(head.state, content) : null;
        lastClock = sm ? `${sm.clock} · ${sm.dayPart}` : '';
        barVisible = !!on;
        atmosphere.update({ situation: lastSituation, files: audioFiles, campaign: campaignSeed(c.chat), chatKey: hostChatKey(c), enabled: !!on });
        atmosphereBar.render();
    } catch (err) { console.warn('[Avereth] atmosphere', err); }
}

// ------------------------------------------------------------------------------------------ init
(async function init() {
    try {
        await loadContent();
    } catch (err) {
        console.error('[Avereth] content pack failed to load', err);
        toastr.error('Avereth Engine: content pack failed to load; engine disabled.');
        return;
    }
    const c = ctx();
    const ev = c.eventTypes || c.event_types;
    const chatElement = document.querySelector('#chat');
    function restoreRow(id) {
        const now = ctx();
        if (settings().enabled && content && restoreStoredReply(now.chat, id, content, projection)) rerender(now, id);
    }
    function restoreVisible() {
        for (const row of chatElement?.querySelectorAll('.mes[mesid]') || []) restoreRow(Number(row.getAttribute('mesid')));
    }
    // ST prepends older rows when the player opens more history. Restoring only the new
    // elements avoids replaying the transcript whenever a message body is reformatted.
    if (chatElement) new MutationObserver(changes => {
        for (const change of changes) for (const node of change.addedNodes)
            if (node.matches?.('.mes[mesid]')) restoreRow(Number(node.getAttribute('mesid')));
    }).observe(chatElement, {childList:true});
    restoreVisible();
    installDraftActions(document);
    if (ev.STREAM_TOKEN_RECEIVED) c.eventSource.on(ev.STREAM_TOKEN_RECEIVED, bindStreamReply);
    c.eventSource.on(ev.MESSAGE_RECEIVED, onMessageReceived);
    // ST 1.19 non-streaming hides Stop (GENERATION_ENDED) before MESSAGE_RECEIVED. Keep the
    // origin/epoch-bound context until that reply arrives; a new generation or cancellation invalidates it.
    c.eventSource.on(ev.GENERATION_STARTED, type => { if(type==='regenerate'||type==='swipe')stage?.reset(); narrationStart = null; });
    c.eventSource.on(ev.GENERATION_ENDED, () => { bindStreamReply(); narratorRecovery.finish(); });
    c.eventSource.on(ev.CHAT_COMPLETION_SETTINGS_READY, data => {
        narratorRequest = null;
        const a = ctx(), u = lastPlayerIndex(a.chat), user = a.chat[u], record = rec(user);
        // ST can retain an errored processor until the next native generation finishes.
        if (!data.stream && narrationStart?.epoch === generationRequest) streamOwners.delete(a.streamingProcessor);
        if (data.stream || a.groupId || !settings().enabled || !settings().recoverReports || !record?.events?.length
            || record.narrator_recovery || narrationStart?.chatId !== hostChatKey(a) || narrationStart?.user !== u
            || !(data.messages || []).some(m => String(m.content).includes('[AVERETH ENGINE'))) return;
        narratorRequest = { body: JSON.stringify(data), chat: a.chat, chatId: hostChatKey(a), epoch: generationRequest,
            u, user, input: user.mes, record, length: a.chat.length };
    });
    c.eventSource.on(ev.GENERATION_STOPPED, () => { stage?.reset(); bindStreamReply(); generationRequest++; actionComposer?.invalidate('Generierung gestoppt; keine neue Aktion gebucht'); worldJobs.invalidate(); narratorRecovery.invalidate(); narrationStart = null; });
    c.eventSource.on(ev.MESSAGE_EDITED, onMessageEdited);
    // state is always re-folded from the chat, so these events only refresh the status line; the interceptor sets
    // the engine block before every generation (normal, swipe, regenerate, continue)
    c.eventSource.on(ev.CHAT_CHANGED, () => {
        projection.invalidate('all');
        stage?.reset();
        sceneHistory.reset();
        if (settings().enabled && content && campaignRuntime(ctx().chat) === 'v4') refreshRevisionDisplay(ctx().chat);
        restoreVisible();
        actionStatus='Bereit'; // transient phase labels belong to the chat being left, not its successor
        generationRequest++;
        narrationStart = null;
        narratorRecovery.invalidate();
        worldJobs.invalidate();
        clearRevisionContext();
        renderDebug();
        resumeReport();
    });
    for (const t of [ev.MESSAGE_DELETED, ev.MESSAGE_SWIPED]) c.eventSource.on(t, async id => {
        stage?.reset();
        projection.invalidate(Number.isInteger(Number(id)) ? Number(id) : 'all');
        generationRequest++;
        narrationStart = null;
        narratorRecovery.invalidate();
        worldJobs.invalidate();
        const now = ctx();
        if (settings().enabled && content && campaignRuntime(now.chat) === 'v4') {
            clearRevisionContext();
            if (t === ev.MESSAGE_SWIPED) {
                const rows = onSwipedV4(now.chat, Number(id));
                restoreRow(Number(id));
                for (const row of rows) { restoreRow(row); rerender(now, row); }
                // A new empty swipe is still being generated. Only selection of an existing
                // recorded answer needs an immediate receipt in place of ST's deferred save.
                const selected = now.chat[Number(id)];
                if (selected && rec(selected)?.text_hash === hash32(selected.mes)) {
                    try { await saveAtOrigin(now); }
                    catch (err) {
                        console.error('[Avereth] revision save failed', err);
                        refreshActionStatus();
                        return;
                    }
                }
            } else refreshRevisionDisplay(now.chat);
        }
        renderDebug();
        resumeReport();
    });
    mountSettings();
    if(modernHost()) {
        nativeHost = await import('/script.js');
        ({default: NativeEventSourceStream} = await import('/scripts/sse-stream.js'));
        c.eventSource.on(ev.GENERATION_AFTER_COMMANDS,async(type,_params,dryRun)=>{
            if(dryRun || !settings().enabled || !hasCampaign(ctx().chat) || ctx().groupId
                || ![undefined,'normal','regenerate','swipe','continue'].includes(type))return;
            // ST awaits this event before changing messages/context or reserving the HUD input.
            // Slash commands which cancel Generate never get here and retain their deferred save.
            // Drain only an existing save; do not add a write or mistake ST's swallowed errors for success.
            // The upcoming native save persists the new input together with any pending edits.
            nativeHost.cancelDebouncedChatSave();
            while(nativeHost.isChatSaving)await new Promise(resolve=>setTimeout(resolve,25));
            nativeHost.cancelDebouncedChatSave();
        });
        actionComposer=installActionComposer({context:ctx,state:()=>projection.current(ctx().chat).state,revision:()=>projection.revision(ctx().chat),content:()=>content,
            enabled:()=>settings().enabled && hasCampaign(ctx().chat) && campaignRuntime(ctx().chat)==='v4' && campaignPath(ctx().chat)==='c' && !campaignSupport(ctx().chat),settings,
            blocked:actionBlocked,save:saveAtOrigin,retry:resumeActionCompletion,status:()=>actionView()});
        stage=installStage({context:ctx,
            planning:()=>!!worldJobs.currentJob() && !requestControl.blocked(providerKey()),
            phase:generating=>{
                if(worldJobs.currentJob())return 'Weltabgleich läuft';
                if(!generating)return null;
                if(worldOpen())return 'Weltabgleich steht aus';
                if(narrationStart)return 'Erzählung läuft';
                return actionStatus==='Aktion wird aufgelöst'?actionStatus:'Zug wird vorbereitet';
            },
            profile:()=>hash32(JSON.stringify([hostChatKey(ctx()),campaignSeed(ctx().chat)])).toString(36),composer:actionComposer,projection,content:()=>content,record:rec,
            enabled:()=>settings().enabled && hasCampaign(ctx().chat) && campaignRuntime(ctx().chat)==='v4' && campaignPath(ctx().chat)==='c' && !campaignSupport(ctx().chat)});
        c.eventSource.on(ev.CHAT_CHANGED,()=>actionComposer?.resume());
        actionComposer?.resume();
        // E4 (UI masterplan §6.5): turn cards under the last answers, from the projection; display only, after every render
        // .276 (review B4): a player who follows the story (the chat stands at its end) sees the newest card: after it is put
        // in or changed (a narrated turn, a system action, a world reading that ends later) the chat goes on to its end; a
        // player who scrolled up keeps his place. Whether he follows is read from his own scrolling, before the card grows
        // (a scroll up that the scroll event has not reported yet counts too: the position is lower than the last one seen)
        const chatEl=document.getElementById('chat');
        const atEnd=()=>!chatEl || chatEl.scrollHeight-chatEl.scrollTop-chatEl.clientHeight<=48;
        let following=atEnd(),lastTop=chatEl?.scrollTop??0;
        chatEl?.addEventListener('scroll',()=>{following=atEnd();lastTop=chatEl.scrollTop;},{passive:true});
        let cardTimer=null;
        const cards=()=>{clearTimeout(cardTimer);cardTimer=setTimeout(()=>{
            let now;try{now=ctx();}catch{return;} // the host is gone (page or test teardown)
            if(!now?.chat)return;
            const on=settings().enabled && content && settings().turnCards!==false && hasCampaign(now.chat) && campaignRuntime(now.chat)==='v4';
            if(!on){document.querySelectorAll('#chat .av-turncard').forEach(x=>x.remove());return;}
            const follow=(following && (chatEl?.scrollTop??0)>=lastTop-2) || atEnd();
            const t0=performance.now();
            try{decorateTurnCards({chat:now.chat,projection,content});}catch(err){console.warn('[Avereth] turn cards',err);}
            globalThis.averethTurnCardMs=Math.round(performance.now()-t0);
            if(follow && chatEl && !atEnd()){chatEl.scrollTop=chatEl.scrollHeight;lastTop=chatEl.scrollTop;}
        },100);};
        for(const k of ['CHAT_CHANGED','CHARACTER_MESSAGE_RENDERED','USER_MESSAGE_RENDERED','MESSAGE_UPDATED','MESSAGE_SWIPED','MESSAGE_DELETED','MESSAGE_EDITED','MESSAGE_RECEIVED','GENERATION_ENDED'])
            if(ev[k])c.eventSource.on(ev[k],cards);
        // E5: the background follows the confirmed active state: a change of place or time of day, reload, swipe, edit,
        // deletion and a chat change; never a draft, never a timer
        for(const k of ['CHARACTER_MESSAGE_RENDERED','MESSAGE_UPDATED','MESSAGE_SWIPED','MESSAGE_DELETED','MESSAGE_EDITED','MESSAGE_RECEIVED','GENERATION_ENDED'])
            if(ev[k])c.eventSource.on(ev[k],()=>scheduleBackground(false));
        if(ev.CHAT_CHANGED)c.eventSource.on(ev.CHAT_CHANGED,()=>{scheduleBackground(true);refreshAudioFiles().then(()=>scheduleBackground(false),()=>{});});
        scheduleBackground(true);
        // Fachplan IMM §6.7, §6.9: the music and ambient lists, and SillyTavern's extension list for Dynamic Audio
        stExtensions = await import('/scripts/extensions.js').catch(() => null);
        showDynamicAudio();
        refreshAudioFiles().then(()=>scheduleBackground(false),()=>{});
        if(chatEl)new MutationObserver(cards).observe(chatEl,{childList:true});
        scheduleTurnCards=cards;
        cards();
    }
    if (settings().enabled && content && campaignRuntime(c.chat) === 'v4') refreshRevisionDisplay(c.chat);
    renderDebug();
    resumeReport(); // also recover a pending reply after a full browser reload
})();
