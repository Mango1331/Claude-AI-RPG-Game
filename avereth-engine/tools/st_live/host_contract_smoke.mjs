// UI-0 (E0, recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.1): the SillyTavern host contract this
// engine relies on, checked in the isolated sandbox with the mock provider. It reports early when a SillyTavern update
// breaks an assumption: the context members, event names, DOM anchors and native modules the extension uses, the
// generate interceptor of the manifest, the rendering of extra.display_text, and the order of the host events of one
// narrated turn and one swipe (recorded in full, so two SillyTavern versions can be compared line by line).
//
// It only observes: listeners are added and removed again, the interceptor is wrapped and restored, nothing is saved,
// no model is called by the probe itself. Start it after character creation, finish it after the base turns.

/** Events the extension listens to today, and the two the turn card of E4 needs. */
export const CONTRACT_EVENTS = ['CHAT_CHANGED', 'MESSAGE_RECEIVED', 'MESSAGE_SENT', 'MESSAGE_EDITED', 'MESSAGE_SWIPED', 'MESSAGE_DELETED',
    'MESSAGE_UPDATED', 'GENERATION_STARTED', 'GENERATION_AFTER_COMMANDS', 'GENERATION_ENDED', 'GENERATION_STOPPED',
    'CHAT_COMPLETION_SETTINGS_READY', 'STREAM_TOKEN_RECEIVED', 'CHARACTER_MESSAGE_RENDERED', 'USER_MESSAGE_RENDERED'];
/** Context functions and members read or called by index.js, src/ and the composer. */
export const CONTRACT_FUNCTIONS = ['saveChat', 'reloadCurrentChat', 'generate', 'generateRaw', 'saveSettingsDebounced', 'setExtensionPrompt',
    'addOneMessage', 'getCurrentChatId', 'getRequestHeaders', 'substituteParams', 'updateMessageBlock', 'selectCharacterById'];
export const CONTRACT_MEMBERS = ['chat', 'chatMetadata', 'characters', 'characterId', 'extensionSettings', 'eventSource', 'mainApi', 'chatCompletionSettings'];
/** DOM anchors of the composer, the replies and the background layer. */
export const CONTRACT_ANCHORS = ['#send_form', '#send_textarea', '#send_but', '#mes_stop', '#chat', '#bg1', '#extensions_settings2'];

export async function hostContractStart({ page }) {
    return page.evaluate(async ({ events, fns, members, anchors }) => {
        const c = SillyTavern.getContext();
        const ev = c.eventTypes || c.event_types || {};
        const host = await import('/script.js').catch(() => ({}));
        const sse = await import('/scripts/sse-stream.js').catch(() => ({}));
        const statics = {
            eventNames: Object.fromEntries(events.map((k) => [k, typeof ev[k] === 'string'])),
            functions: Object.fromEntries(fns.map((k) => [k, typeof c[k] === 'function'])),
            members: Object.fromEntries(members.map((k) => [k, k in c])),
            makeLast: typeof c.eventSource?.makeLast === 'function' && typeof c.eventSource?.removeListener === 'function',
            nativeSave: typeof host.cancelDebouncedChatSave === 'function' && 'isChatSaving' in host,
            messageFormatting: typeof host.messageFormatting === 'function',
            sseStream: typeof sse.default === 'function',
            interceptor: typeof globalThis.averethInterceptor === 'function',
            anchors: Object.fromEntries(anchors.map((sel) => [sel, !!document.querySelector(sel)])),
            messageText: !!document.querySelector('#chat .mes[mesid] .mes_text'),
            chatMetadataObject: !!c.chatMetadata && typeof c.chatMetadata === 'object',
        };
        // the recorder: every contract event with its first argument, and every interceptor call, in one sequence
        const log = [];
        const listeners = [];
        for (const k of events) {
            if (typeof ev[k] !== 'string') continue;
            const f = (a) => log.push({ e: k, a: typeof a === 'number' || typeof a === 'string' ? a : null, n: SillyTavern.getContext().chat.length });
            c.eventSource.on(ev[k], f);
            listeners.push([ev[k], f]);
        }
        const original = globalThis.averethInterceptor;
        let intercepted = 0;
        if (typeof original === 'function') {
            globalThis.averethInterceptor = async function (...args) {
                intercepted++;
                log.push({ e: 'INTERCEPTOR', a: args[3] ?? null, n: SillyTavern.getContext().chat.length, user: !!args[0]?.at?.(-1)?.is_user });
                return original.apply(this, args);
            };
        }
        window.__averethContract = { statics, log, stop() {
            for (const [k, f] of listeners) c.eventSource.removeListener(k, f);
            if (typeof original === 'function') globalThis.averethInterceptor = original;
            return intercepted;
        } };
        return statics;
    }, { events: CONTRACT_EVENTS, fns: CONTRACT_FUNCTIONS, members: CONTRACT_MEMBERS, anchors: CONTRACT_ANCHORS });
}

/** Index of the first entry of event e at or after `from` in the log, -1 if none. */
const at = (log, e, from = 0) => { for (let i = from; i < log.length; i++) if (log[i].e === e) return i; return -1; };

/**
 * The checks and the recorded sequences. `turn` is the player text of the first narrated base turn, `swiped` the text
 * of the base turn whose reply is swiped (run_c.mjs: 'world').
 */
export async function hostContractFinish({ page, turn, swiped }) {
    const r = await page.evaluate(({ turn, swiped }) => {
        const p = window.__averethContract;
        const intercepted = p.stop();
        const c = SillyTavern.getContext();
        const userIndex = (t) => c.chat.findIndex((m) => m.is_user && m.mes === t);
        // display_text: what the engine stores as the visible text of a reply is what SillyTavern shows
        const shown = [...document.querySelectorAll('#chat .mes[mesid]')].map((el) => ({ id: Number(el.getAttribute('mesid')), text: el.querySelector('.mes_text')?.innerText || '' }));
        const withDisplay = c.chat.map((m, i) => ({ i, d: m.extra?.display_text })).filter((x) => typeof x.d === 'string' && x.d.length > 40);
        const displayRendered = withDisplay.length > 0 && withDisplay.every((x) => {
            const el = shown.find((s) => s.id === x.i);
            if (!el) return true; // not in the rendered window
            const probe = x.d.replace(/[`*_#>|]/g, ' ').split(/\s+/).filter((w) => w.length > 5).slice(0, 4);
            return probe.every((w) => el.text.includes(w.replace(/[^\w'-]/g, '')) || el.text.includes(w));
        });
        return { log: p.log, intercepted, statics: p.statics, userTurn: userIndex(turn), userSwiped: userIndex(swiped), displayRendered,
            bg: !!document.querySelector('#bg1') && typeof getComputedStyle(document.querySelector('#bg1')).backgroundImage === 'string' };
    }, { turn, swiped });
    const { log } = r;
    // the sequence of the first narrated turn: from the first MESSAGE_SENT of its user message to its MESSAGE_RECEIVED
    const sent = log.findIndex((x) => x.e === 'MESSAGE_SENT' && x.a === r.userTurn);
    const startOf = (i) => { let j = i; while (j > 0 && !['GENERATION_STARTED'].includes(log[j].e)) j--; return j; };
    const s0 = sent >= 0 ? startOf(sent) : -1;
    const received = sent >= 0 ? log.findIndex((x, i) => i > sent && x.e === 'MESSAGE_RECEIVED' && x.a === r.userTurn + 1) : -1;
    const rendered = received >= 0 ? log.findIndex((x, i) => i > received && x.e === 'CHARACTER_MESSAGE_RENDERED' && x.a === r.userTurn + 1) : -1;
    const turnLog = s0 >= 0 && received >= 0 ? log.slice(s0, Math.max(received, rendered) + 1) : [];
    const swipe = log.findIndex((x) => x.e === 'MESSAGE_SWIPED' && x.a === r.userSwiped + 1);
    const swipeEnd = swipe >= 0 ? log.findIndex((x, i) => i > swipe && x.e === 'MESSAGE_RECEIVED' && x.a === r.userSwiped + 1) : -1;
    const swipeLog = swipe >= 0 && swipeEnd >= 0 ? log.slice(swipe, swipeEnd + 2) : [];
    const ix = (e) => at(turnLog, e);
    const seq = (a) => a.map((x) => `${x.e}${x.a === null || x.a === undefined ? '' : `(${x.a})`}`);
    const checks = {
        eventNames: Object.values(r.statics.eventNames).every(Boolean),
        contextFunctions: Object.values(r.statics.functions).every(Boolean),
        contextMembers: Object.values(r.statics.members).every(Boolean),
        listenerOrdering: r.statics.makeLast,
        nativeSaveExports: r.statics.nativeSave,
        sseStreamModule: r.statics.sseStream,
        messageFormatting: r.statics.messageFormatting,
        interceptorRegistered: r.statics.interceptor,
        domAnchors: Object.values(r.statics.anchors).every(Boolean) && r.statics.messageText,
        chatMetadataReadable: r.statics.chatMetadataObject,
        // the engine binds the HUD input to the save before MESSAGE_SENT (action_composer) …
        afterCommandsBeforeSent: ix('GENERATION_AFTER_COMMANDS') >= 0 && ix('MESSAGE_SENT') > ix('GENERATION_AFTER_COMMANDS'),
        // … builds its block in the interceptor with the user message already in the chat …
        interceptorSeesUserMessage: ix('INTERCEPTOR') > ix('MESSAGE_SENT') && turnLog[ix('INTERCEPTOR')]?.user === true,
        // … finds the block in the outgoing request …
        interceptorBeforeRequest: ix('CHAT_COMPLETION_SETTINGS_READY') > ix('INTERCEPTOR'),
        // … and renders after the reply is stored (turn card of E4)
        userRenderedAfterSent: ix('USER_MESSAGE_RENDERED') > ix('MESSAGE_SENT'),
        characterRenderedAfterReceived: rendered > received && received > sent,
        generationEnded: ix('GENERATION_ENDED') > ix('GENERATION_STARTED'),
        swipeRegenerates: swipeLog.length > 0 && at(swipeLog, 'INTERCEPTOR') > 0 && at(swipeLog, 'MESSAGE_RECEIVED') > at(swipeLog, 'INTERCEPTOR'),
        interceptorCalled: r.intercepted > 0,
        displayTextRendered: r.displayRendered,
        backgroundLayer: r.bg,
    };
    return { checks, sequences: { turn: seq(turnLog), swipe: seq(swipeLog) }, statics: r.statics };
}
