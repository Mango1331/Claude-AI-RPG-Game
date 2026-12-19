// The HUD composer (src/action_composer.js: hub tabs, routes, guild, trade, rest, party, combat controls) hosted
// without SillyTavern.
//
// The composer was written against SillyTavern's chat context and send cycle. This adapter gives it exactly that
// surface over a GameSession, so every GUI action of the extension works in the standalone client unchanged:
//   - context(): {chat, chatMetadata, eventTypes, eventSource, characters, characterId, groupId, getCurrentChatId}
//   - the send cycle: GENERATION_STARTED -> GENERATION_AFTER_COMMANDS (the composer reserves its typed input) ->
//     the host takes the reservation (composer.take) and submits text + input to the session -> GENERATION_ENDED.
// What the adapter does NOT copy is SillyTavern's chat lifecycle: no message events, no saves through the composer, no
// stream ownership. The session is the only writer of the transcript.
import { installActionComposer } from '../src/action_composer.js';
import { hasCampaign, foldBlock } from '../src/host.js';
import { campaignSupport } from '../src/v4/runtime.js';

export const EVENTS = Object.freeze({
    GENERATION_STARTED: 'generation_started', GENERATION_AFTER_COMMANDS: 'generation_after_commands',
    GENERATION_ENDED: 'generation_ended', MESSAGE_SENT: 'message_sent', CHAT_CHANGED: 'chat_changed',
});

function emitter() {
    const map = new Map();
    return {
        on(type, fn) { if (!map.has(type)) map.set(type, []); map.get(type).push(fn); },
        emit(type, ...a) { for (const fn of map.get(type) || []) fn(...a); },
    };
}

/**
 * @param {object} o
 * @param {object} o.session the GameSession
 * @param {object} o.content the content pack
 * @param {HTMLElement} o.mount where the composer's box goes (it is created inside #send_form first, then moved)
 * @param {() => boolean} o.offline whether free text can be understood (no planner offline)
 * @param {(text: string, actionInput: object|null) => void} o.submit the client's send (session.submit + UI)
 * @param {(text: string, actionInput: object|null) => string|{handled: true}|null} [o.refuse] why this send cannot be played
 *   (nothing is sent), or {handled: true} when the host played it another way (offline: a matched catalog action)
 * @param {(text: string) => void} [o.hint] shows a refusal at the input
 */
export function hostComposer({ session, content, mount, offline, submit, refuse = () => null, hint = () => {} }) {
    const eventSource = emitter();
    const projection = session.projection; // the session's one cached fold, shared (no second fold of the transcript)
    const ctx = {
        get chat() { return session.chat; },
        get chatMetadata() { return session.meta.chat_metadata || (session.meta.chat_metadata = {}); },
        characters: [{ avatar: 'avereth-standalone', name: 'Avereth' }], characterId: 0, groupId: null,
        getCurrentChatId: () => session.meta.id || 'none',
        eventTypes: EVENTS, eventSource,
        // the composer remembers a chosen text mode through SillyTavern's settings save: here the settings object below
        // is the one copy, kept for the page (nothing to save)
        saveSettingsDebounced: () => {},
    };
    const state = () => projection.current(session.chat).state;
    const playable = () => hasCampaign(session.chat) && !campaignSupport(session.chat);
    // what the composer may not start now: a fold that no longer applies, or a turn being resolved or narrated. The
    // world reading of the last reply does NOT block: the session queues the action and checks it again once read.
    const blocked = () => {
        if (!playable()) return 'No campaign';
        const block = foldBlock(projection.current(session.chat));
        if (block) return `Locked. Message ${block.index} can no longer be applied. Rewind to before it.`;
        return ['resolving', 'narrating'].includes(session.status) ? 'Turn in progress' : null;
    };
    const status = () => {
        const s = session.status;
        if (s === 'reading') return { text: 'Updating world · you can already choose your next action', blocked: false, retry: false };
        if (s === 'narrating') return { text: 'Narrating', blocked: true, retry: false };
        if (s === 'resolving') return { text: 'Resolving action', blocked: true, retry: false };
        return { text: 'Ready', blocked: false, retry: false };
    };
    // one persistent object (the composer writes its mode choice into it). hud_roleplay: the selection is what happens,
    // own words only colour its telling (no planner call); free text alone goes to the planner
    const prefs = { enabled: true, actionTextMode: 'hud_roleplay' };
    const settings = () => prefs;
    const composer = installActionComposer({
        context: () => ctx, state, content: () => content, enabled: playable, settings, blocked,
        save: async () => {}, retry: () => session.rereadWorld(), status, revision: () => projection.revision(session.chat),
    });
    if (!composer) throw new Error('The composer needs #send_form with #send_textarea in the page.');
    const box = document.getElementById('avereth-action-composer');
    mount.append(box);

    const field = () => document.getElementById('send_textarea');
    /** One send: the composer's own cycle, then the session. Returns false when nothing was sent. */
    function send() {
        const text = field().value.trim();
        if (!text) return false;
        // the composer closes the open pane when a turn starts; a send that plays no turn gives it back
        const pane = composer.hub?.active?.();
        eventSource.emit(EVENTS.GENERATION_STARTED, 'normal', {}, false);
        eventSource.emit(EVENTS.GENERATION_AFTER_COMMANDS, 'normal', {}, false);
        const reserved = composer.take();
        const said = field().value.trim() || text; // the composer may have written the natural sentence of a choice
        const no = refuse(reserved?.input?.text || said, reserved?.input || null);
        if (no?.handled) { eventSource.emit(EVENTS.GENERATION_ENDED); return true; } // the host played it another way
        if (no) {
            eventSource.emit(EVENTS.GENERATION_ENDED);
            if (pane && !composer.hub?.active?.()) composer.hub?.select?.(pane);
            hint(no);
            return false;
        }
        field().value = '';
        field().dispatchEvent(new Event('input', { bubbles: true }));
        submit(reserved?.input?.text || said, reserved?.input || null);
        return true;
    }
    session.on('status', () => {
        if (session.status === 'idle' || session.status === 'reading') eventSource.emit(EVENTS.GENERATION_ENDED);
        composer.updateStatus();
    });
    session.on('change', () => { composer.refresh(); });
    session.on('message', () => { composer.refresh(); });
    return { composer, send, projection, state, context: () => ctx, events: eventSource };
}
