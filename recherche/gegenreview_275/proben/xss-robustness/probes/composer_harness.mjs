// Mount the real composer (src/action_composer.js: installActionComposer, with the hub, the party pane and the trade
// pane it installs) on the stand-in DOM of fakedom.mjs. The host page is reduced to #send_form > #send_textarea + #send_but
// and #chat. Nothing of the product is changed; every innerHTML write is recorded in dom.writes.
import { makeDom, installGlobals } from './fakedom.mjs';

export async function mountComposer(L, { getState, chat = [], revision = null, blocked = () => null, settings = { actionTextMode: 'hud_free' } }) {
    const dom = installGlobals(makeDom());
    const form = dom.document.createElement('div'); form.id = 'send_form';
    const area = dom.document.createElement('textarea'); area.id = 'send_textarea';
    const sendBut = dom.document.createElement('div'); sendBut.id = 'send_but';
    const chatEl = dom.document.createElement('div'); chatEl.id = 'chat';
    dom.body.append(chatEl, form);
    form.append(area, sendBut);
    const sent = [];
    // SillyTavern's own send: reached only when the composer's capture listener did not stop the click
    sendBut.addEventListener('click', () => { sent.push(area.value); });
    const handlers = {};
    const ctx = {
        chat, characters: [{ avatar: 'narrator.png', name: 'Narrator' }], characterId: 0, getCurrentChatId: () => 'probe-chat', groupId: null,
        chatMetadata: {}, eventSource: { on: (t, fn) => { (handlers[t] ||= []).push(fn); } },
        eventTypes: { GENERATION_ENDED: 'GENERATION_ENDED', GENERATION_STARTED: 'GENERATION_STARTED', GENERATION_AFTER_COMMANDS: 'GENERATION_AFTER_COMMANDS', MESSAGE_SENT: 'MESSAGE_SENT' },
        saveSettingsDebounced() {}, reloadCurrentChat: async () => {}, generate: async () => {},
    };
    const { installActionComposer } = await L.mod('src/action_composer.js');
    const api = installActionComposer({
        context: () => ctx, state: getState, content: () => L.content, enabled: () => true, settings: () => settings, blocked,
        save: async () => {}, retry: async () => {}, status: () => 'Bereit', ...(revision ? { revision } : {}),
    });
    const box = dom.document.getElementById('avereth-action-composer');
    const told = () => dom.document.getElementById('avereth-action-status')?.textContent ?? '';
    const emit = async (t, ...args) => { for (const fn of handlers[t] || []) await fn(...args); };
    /** Open a tab of the hub by a click on its tab button (as the player does). Returns false when the tab is closed. */
    const openTab = (key) => { const b = dom.document.getElementById(`avereth-tab-${key}`); if (!b || b.hidden || b.disabled) return false; if (!b.classList.contains('av-tab-active')) b.click(); return true; };
    const pane = (key) => box.querySelector(`[data-av-tab="${key}"].av-pane`);
    return { dom, api, box, area, sent, handlers, ctx, told, emit, openTab, pane, sendBut };
}

/** The pane keys of the hub and the selectors of the buttons that open a second step (never a send). */
export const PANES = ['travel', 'quests', 'present', 'inventory', 'party', 'trade', 'rest', 'map', 'sheet'];
export const SECOND_STEPS = ['[data-av-abandon]', '[data-av-drop-ask]', '[data-av-give]', '[data-av-accept]', '[data-av-decline]', '[data-av-pt-plus]', '[data-av-assign]', '[data-av-pay]'];
