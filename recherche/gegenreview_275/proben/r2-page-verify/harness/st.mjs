// Reviewer's stand-in for the SillyTavern 1.19.1 host, for Node probes of the REAL extension entry (index.js) with its
// real composer, hub, projection, turn cards and background layer. What it copies from SillyTavern (public/script.js of
// the sandbox checkout 82b64a4; line numbers in the comments): the order of events of one Generate() of a typed message
// (non-streaming), the early exit for slash commands (no GENERATION_ENDED), one chat array refilled in place, the
// message DOM (.mes[mesid] > .mes_block > .mes_text; display_text rendered with the "custom-" class prefix), the save
// endpoint pair. It is NOT SillyTavern: everything a probe concludes about the host itself is marked as code reading.
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { installDom, flush } from './dom.mjs';

const escHtml = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const customClasses = (html) => String(html).replace(/class="([^"]*)"/g, (_m, c) => `class="${c.split(/\s+/).filter(Boolean).map((x) => (x.startsWith('custom-') ? x : `custom-${x}`)).join(' ')}"`);

class EventEmitter { // public/lib/eventemitter.js: listeners in order, each awaited, each in its own try/catch
    constructor() { this.events = {}; this.log = []; this.errors = []; }
    on(event, listener) { if (event === undefined) return; (this.events[event] ||= []).push(listener); }
    makeLast(event, listener) { const l = (this.events[event] ||= []); const i = l.indexOf(listener); if (i > -1) l.splice(i, 1); l.push(listener); }
    makeFirst(event, listener) { const l = (this.events[event] ||= []); const i = l.indexOf(listener); if (i > -1) l.splice(i, 1); l.unshift(listener); }
    removeListener(event, listener) { const l = this.events[event] || []; const i = l.indexOf(listener); if (i > -1) l.splice(i, 1); }
    async emit(event, ...args) {
        this.log.push([event, ...args.map((a) => (typeof a === 'object' ? '{}' : a))]);
        for (const listener of (this.events[event] || []).slice()) {
            try { await listener.apply(this, args); } catch (err) { this.errors.push({ event, err }); }
        }
    }
}
const EVENT_NAMES = ['CHAT_CHANGED', 'MESSAGE_RECEIVED', 'MESSAGE_SENT', 'MESSAGE_EDITED', 'MESSAGE_SWIPED', 'MESSAGE_DELETED', 'MESSAGE_UPDATED',
    'GENERATION_STARTED', 'GENERATION_AFTER_COMMANDS', 'GENERATION_ENDED', 'GENERATION_STOPPED', 'CHAT_COMPLETION_SETTINGS_READY',
    'STREAM_TOKEN_RECEIVED', 'CHARACTER_MESSAGE_RENDERED', 'USER_MESSAGE_RENDERED'];

/**
 * Boot the stand-in host and import the extension. chats: {fileName: [messages]} (as saved on the stand-in server).
 * llm: async ({purpose, messages}) => content string (the structured calls of the engine: plan, extract, ...).
 * narrate: ({chat}) => the narrator's reply text.
 */
export async function bootHost({ engineDir, chats, current, llm = null, narrate = null, endedBeforeReceived = false, groupId = null, settings = {} }) {
    const doc = installDom();
    const toasts = [], calls = [], fetches = [];
    globalThis.toastr = { error: (m, t) => toasts.push(['error', String(m), t]), warning: (m, t) => toasts.push(['warning', String(m), t]), info: (m, t) => toasts.push(['info', String(m), t]), success: (m, t) => toasts.push(['success', String(m), t]) };
    const ls = new Map();
    globalThis.localStorage = { getItem: (k) => (ls.has(k) ? ls.get(k) : null), setItem: (k, v) => ls.set(k, String(v)), removeItem: (k) => ls.delete(k) };
    const stScript = await import('./st_script.mjs');
    const AVATAR = 'narrator.png';
    const keyOf = (file) => `${AVATAR}|${file}`;
    const server = new Map();
    for (const [file, messages] of Object.entries(chats)) server.set(keyOf(file), [{ chat_metadata: {}, user_name: 'unused', character_name: 'unused' }, ...structuredClone(messages)]);
    const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
    const state = { backgrounds: [], failSave: false, llm, narrate, endedBeforeReceived, is_send_press: false, stopShown: false, pingMs: 0, saveMs: 0 };
    globalThis.fetch = async (url, options = {}) => {
        const u = String(url);
        if (u.startsWith('file:')) {
            const file = fileURLToPath(u);
            if (!fs.existsSync(file)) return { ok: false, status: 404, json: async () => null };
            return { ok: true, status: 200, json: async () => JSON.parse(fs.readFileSync(file, 'utf8')) };
        }
        fetches.push(u);
        if (u.endsWith('/api/chats/get')) { const o = JSON.parse(options.body); return json(structuredClone(server.get(`${o.avatar_url}|${o.file_name}`) || [])); }
        if (u.endsWith('/api/chats/save')) {
            if (state.saveMs) await new Promise((r) => setTimeout(r, state.saveMs));
            if (state.failSave) return json({ error: true }, 500);
            const o = JSON.parse(options.body); server.set(`${o.avatar_url}|${o.file_name}`, structuredClone(o.chat)); return json({ ok: true });
        }
        if (u.endsWith('/api/backgrounds/all')) return json({ images: state.backgrounds.map((filename) => ({ filename })) });
        if (u.endsWith('/api/backends/chat-completions/generate')) {
            const body = JSON.parse(options.body), purpose = options.averethPhase || 'narrator';
            calls.push({ purpose, messages: body.messages });
            if (!state.llm) return json({ error: { message: 'no llm scripted' } }, 500);
            const content = await state.llm({ purpose, messages: body.messages });
            return json({ choices: [{ message: { content: typeof content === 'string' ? content : JSON.stringify(content) }, finish_reason: 'stop' }], usage: null });
        }
        return json({ error: 'unknown endpoint' }, 404);
    };

    const chat = [];
    let chatMetadata = {}, chatId = null;
    const eventSource = new EventEmitter();
    const eventTypes = Object.fromEntries(EVENT_NAMES.map((n) => [n, n.toLowerCase()]));
    const chatEl = doc.getElementById('chat'), textarea = doc.getElementById('send_textarea'), sendBut = doc.getElementById('send_but'), stop = doc.getElementById('mes_stop');
    const prompts = {};
    const counters = { settingsSaves: 0, updateBlocks: 0, generations: 0, userMessages: 0 };

    const format = (m) => (m.extra?.display_text != null ? customClasses(m.extra.display_text) : escHtml(m.mes).replace(/\n/g, '<br>'));
    function mesEl(i) {
        const m = chat[i], el = doc.createElement('div');
        el.className = 'mes'; el.setAttribute('mesid', String(i)); el.setAttribute('is_user', String(!!m.is_user)); el.setAttribute('is_system', String(!!m.is_system));
        el.innerHTML = '<div class="mes_block"><div class="ch_name"></div><div class="mes_text"></div><div class="mes_bias"></div></div>';
        el.querySelector('.mes_text').innerHTML = format(m);
        return el;
    }
    const markLast = () => { for (const e of chatEl.children) e.classList.remove('last_mes'); chatEl.children.at(-1)?.classList.add('last_mes'); };
    function printMessages() { chatEl.replaceChildren(); for (let i = 0; i < chat.length; i++) chatEl.append(mesEl(i)); markLast(); }
    function addOneMessage(m) { const i = chat.indexOf(m); chatEl.append(mesEl(i < 0 ? chat.length - 1 : i)); markLast(); }
    function updateMessageBlock(id, m) { // script.js:2033: only .mes_text is replaced, no event
        counters.updateBlocks++;
        const el = chatEl.querySelector(`[mesid="${id}"]`);
        if (!el) throw new Error('updateMessageBlock: no element');
        el.querySelector('.mes_text').innerHTML = format(m);
    }

    const ctx = {
        get chat() { return chat; },
        get chatMetadata() { return chatMetadata; },
        characters: [{ avatar: AVATAR, name: 'Narrator', description: '' }],
        characterId: 0,
        get groupId() { return state.groupId ?? groupId; },
        getCurrentChatId: () => chatId,
        name1: 'User', name2: 'Narrator',
        eventSource, eventTypes, event_types: eventTypes,
        extensionSettings: { avereth: { ...settings } },
        saveSettingsDebounced() { counters.settingsSaves++; },
        setExtensionPrompt(key, text) { prompts[key] = text; },
        substituteParams: (x) => x,
        getRequestHeaders: () => ({ 'Content-Type': 'application/json' }),
        mainApi: 'openai',
        chatCompletionSettings: { chat_completion_source: 'custom', custom_url: 'http://mock.invalid/v1', custom_model: 'mock' },
        streamingProcessor: null,
        async saveChat() { // SillyTavern swallows a failed save; the engine's own wrapper of fetch decides
            stScript.setChatSaving(true);
            try {
                await globalThis.fetch('/api/chats/save', { method: 'POST', headers: ctx.getRequestHeaders(), body: JSON.stringify({ ch_name: 'Narrator', file_name: chatId, avatar_url: AVATAR,
                    chat: [{ chat_metadata: chatMetadata, user_name: 'unused', character_name: 'unused' }, ...chat], force: false }) });
            } catch (err) { host.saveErrors.push(err); } finally { stScript.setChatSaving(false); }
        },
        async reloadCurrentChat() { await openChat(chatId); },
        generate: (type) => Generate(type),
        updateMessageBlock, addOneMessage,
        generateRaw: async () => { throw new Error('generateRaw not scripted'); },
    };
    globalThis.SillyTavern = { getContext: () => ctx };

    /** Open a chat file: the one chat array is refilled in place, the metadata object replaced, CHAT_CHANGED emitted. */
    async function openChat(file) {
        chatId = file;
        const saved = structuredClone(server.get(keyOf(file)) || [{ chat_metadata: {} }]);
        chat.length = 0;
        chatMetadata = saved[0]?.chat_metadata || {};
        chat.push(...saved.slice(1));
        printMessages();
        await eventSource.emit(eventTypes.CHAT_CHANGED, chatId); // script.js:7700
        // r2-page-verify: script.js:7703-7707 getChatResult: a chat of exactly one message announces it as the greeting
        // (MESSAGE_RECEIVED 'first_message', then CHARACTER_MESSAGE_RENDERED). Switched off with AV_NO_FIRST_MESSAGE=1.
        if (!process.env.AV_NO_FIRST_MESSAGE && chat.length === 1) {
            await eventSource.emit(eventTypes.MESSAGE_RECEIVED, 0, 'first_message');
            await eventSource.emit(eventTypes.CHARACTER_MESSAGE_RENDERED, 0, 'first_message');
        }
    }

    const showStop = () => { state.stopShown = true; stop.style.display = 'flex'; };
    const hideStop = () => { if (state.stopShown) { state.stopShown = false; stop.style.display = 'none'; eventSource.emit(eventTypes.GENERATION_ENDED, chat.length); } }; // script.js:3532 (not awaited)
    const unblock = () => { state.is_send_press = false; hideStop(); };            // script.js:5693 unblockGeneration → activateSendButtons
    const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));

    /** One Generate() of SillyTavern 1.19.1 (script.js:4290ff), non-streaming, as far as the extension sees it. */
    async function Generate(type = 'normal') {
        counters.generations++;
        await Promise.resolve();                                                       // unshallowCharacter
        await eventSource.emit(eventTypes.GENERATION_STARTED, type, {}, false);        // :4299, also for slash commands
        if (!['regenerate', 'swipe', 'quiet'].includes(type)) {
            const text = textarea.value;
            if (text.trim().startsWith('/')) {                                         // :4308 processCommands → interruptedByCommand
                textarea.value = ''; textarea.dispatchEvent(new Event('input', { bubbles: true }));
                host.slashCommands.push(text);
                if (host.onSlash) await host.onSlash(text);
                unblock();                                                             // :4313 (the stop button was never shown: no GENERATION_ENDED)
                return;
            }
        }
        await eventSource.emit(eventTypes.GENERATION_AFTER_COMMANDS, type, {}, false); // :4321
        await tick(state.pingMs);                                                      // :4337 pingServer
        // r2-page-verify: script.js:4387-4394 (no backend connection): is_send_press=false; return - no unblock, no GENERATION_ENDED
        if (state.offline) { state.is_send_press = false; host.offlineReturns = (host.offlineReturns || 0) + 1; return; }
        let textareaText = '';
        if (type === 'normal' || type === 'continue') {                                // :4399
            state.is_send_press = true;
            textareaText = textarea.value;
            textarea.value = ''; textarea.dispatchEvent(new Event('input', { bubbles: true }));
        } else if (type === 'regenerate' && chat.length && !chat.at(-1).is_user) {     // :4405 the last reply is removed
            chat.length -= 1; chatEl.children.at(-1)?.remove(); markLast();
            await eventSource.emit(eventTypes.MESSAGE_DELETED, chat.length);
        }
        showStop();                                                                    // :4430 deactivateSendButtons
        if (textareaText !== '') {                                                     // :4448 sendMessageAsUser
            const m = { name: 'User', is_user: true, is_system: false, send_date: 'now', mes: textareaText, extra: {} };
            chat.push(m); counters.userMessages++;
            addOneMessage(m);
            await eventSource.emit(eventTypes.MESSAGE_SENT, chat.length - 1);          // :5917
            await eventSource.emit(eventTypes.USER_MESSAGE_RENDERED, chat.length - 1); // :5919
        }
        // :4564 runGenerationInterceptors (errors of an interceptor are caught there)
        let aborted = false;
        const coreChat = chat.filter((m) => !m.is_system).map((m) => ({ ...m }));
        try { await globalThis.averethInterceptor(coreChat, 4096, () => { aborted = true; }, type); } catch (err) { host.interceptorErrors.push(err); }
        if (aborted) { host.aborted++; unblock(); return; }                            // :4567
        // the narrator's answer (the stand-in asks no provider): saveReply, then the events (non-streaming order)
        host.narrated++;
        const text = state.narrate ? await state.narrate({ chat, type }) : 'The moment passes quietly.';
        const reply = { name: 'Narrator', is_user: false, is_system: false, send_date: 'now', mes: text, extra: {} };
        if (type === 'swipe') { const last = chat.at(-1); last.mes = text; last.extra = {}; updateMessageBlock(chat.length - 1, last); }
        else { chat.push(reply); addOneMessage(reply); }
        if (state.endedBeforeReceived) unblock();                                      // streaming order of GENERATION_ENDED
        await eventSource.emit(eventTypes.MESSAGE_RECEIVED, chat.length - 1, type);    // :6716
        await eventSource.emit(eventTypes.CHARACTER_MESSAGE_RENDERED, chat.length - 1, type);
        unblock();
        await ctx.saveChat();                                                          // saveChatConditional
    }

    // the send button: the mutex of script.js:11159 and sendTextareaMessage (:1732: nothing while a send is pressed)
    let sending = null;
    const pressSend = () => {
        host.sendClicks++;
        if (state.is_send_press || sending) { host.ignoredClicks++; return; }
        sending = Generate('normal').catch((err) => host.generateErrors.push(err)).finally(() => { sending = null; });
    };
    sendBut.addEventListener('click', pressSend);
    // Enter in the input calls sendTextareaMessage directly (no click event on #send_but)
    textarea.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.defaultPrevented) { e.preventDefault(); pressSend(); } });

    const host = {
        doc, ctx, chat, server, toasts, calls, fetches, counters, prompts, state, eventSource, eventTypes, textarea, sendBut,
        slashCommands: [], saveErrors: [], interceptorErrors: [], generateErrors: [], aborted: 0, narrated: 0, sendClicks: 0, ignoredClicks: 0, onSlash: null,
        openChat, Generate, printMessages,
        /** Wait until no send, no world reading and no save is running and the timers of the extension have fired. */
        async idle(ms = 400) {
            for (let quiet = 0, i = 0; quiet < 3 && i < 60; i++) {
                await flush(ms / 3);
                const busy = sending || state.is_send_press || /läuft|Speichern|aufgelöst/.test(doc.getElementById('avereth-action-status')?.textContent || '');
                quiet = busy ? 0 : quiet + 1;
            }
        },
        /** Type into the input as the player does. */
        type(text) { textarea.value = text; textarea.dispatchEvent(new Event('input', { bubbles: true })); },
        /** Press Enter in the input. */
        enter() { textarea.focus(); return textarea.dispatchEvent(new Event('keydown', { bubbles: true, cancelable: true, key: 'Enter', shiftKey: false, isComposing: false })); },
        status: () => doc.getElementById('avereth-action-status')?.textContent || '',
        $: (sel) => doc.querySelector(sel),
        $$: (sel) => doc.querySelectorAll(sel),
        tab: (k) => doc.getElementById(`avereth-tab-${k}`),
        pane: (k) => doc.querySelector(`#avereth-panes > [data-av-tab="${k}"]`),
        async openPane(k) { const p = host.pane(k); if (!p.open) host.tab(k).click(); await flush(5); return p; },
        chip: () => { const c = doc.getElementById('avereth-action-chip'); return c && !c.hidden ? c.querySelector('span').textContent : null; },
        settle: flush,
    };
    // the extension itself
    const entry = pathToFileURL(path.join(engineDir, 'index.js')).href;
    const util = await import(pathToFileURL(path.join(engineDir, 'src/util.js')).href);
    ctx.characters[0].description = `SANDBOX NARRATOR CONTRACT\n${util.NARRATOR_CONTRACT_REVISION}`;
    if (current) { // the chat is open before the extension loads, as on a page load
        chatId = current;
        const saved = structuredClone(server.get(keyOf(current)) || [{ chat_metadata: {} }]);
        chatMetadata = saved[0]?.chat_metadata || {}; chat.push(...saved.slice(1)); printMessages();
    }
    await import(entry);
    for (let i = 0; i < 200 && !doc.getElementById('avereth-action-composer'); i++) await flush(10);
    if (!doc.getElementById('avereth-action-composer')) throw new Error(`extension did not initialise: ${JSON.stringify(toasts)}`);
    await flush(300);
    return host;
}
