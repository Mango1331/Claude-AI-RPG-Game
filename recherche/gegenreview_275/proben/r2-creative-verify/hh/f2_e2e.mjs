// r2-creative-verify F2: edit an earlier player message and replay it with "Regenerate" on the stand-in host
// (REAL index.js: MESSAGE_EDITED -> onEditedV4, Generate('regenerate') as SillyTavern 1.19.1 does it, turn cards in the DOM).
// variant: none (nothing after the turn) | system (#equip + #unequip after it) | narrated (a narrated free-text turn after it)
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, U20, out } from './harness/lib.mjs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const { foldChat } = await import(pathToFileURL(path.join(ENGINE, 'src/host.js')).href);
const { turnPairs } = await import(pathToFileURL(path.join(ENGINE, 'src/ui/view/turncard.js')).href);

const SWORD = 'obj.t20.rusted_old_sword';
const variant = process.argv[2] || 'system';
let phase = 'take';
const llm = async ({ purpose }) => {
    if (purpose === 'plan') {
        if (phase === 'take') return JSON.stringify({ commands: [{ seq: 1, type: 'take', object: SWORD, quote: 'I pick up the old sword from the floor' }] });
        return JSON.stringify({ commands: [] });
    }
    if (purpose === 'extract') {
        const minutes = phase === 'replay' ? 10 : phase === 'later' ? 5 : 0;
        const deltas = minutes ? [{ seq: 1, type: 'time', during: 'scene', evidence: 'he looks around a while', minutes }] : [];
        return JSON.stringify({ expected: {}, deltas });
    }
    return '{}';
};
const host = await bootHost({ engineDir: ENGINE, chats: { u20: U20.slice(0, 25) }, current: 'u20', llm,
    narrate: async () => (phase === 'take' ? 'He lifts the rusted sword; its grip is cold.' : phase === 'later' ? 'He looks around the burial niches for a while.' : 'He leaves the sword in the dust and looks over the burial niches for a while.') });
const { click } = ui(host);
const flags = () => host.chat.map((m, i) => `${i}${m.is_user ? 'U' : m.is_system ? 'S' : 'A'}${m.avereth_inactive ? '(in)' : ''}${m.avereth_unplayed ? '(unpl)' : ''}`).slice(24).join(' ');
const cardsInDom = () => host.$$('#chat .av-turncard').map((c) => `${c.dataset.averethTurncard}: ${c.textContent.replace(/\s+/g, ' ').replace('Was hat sich geändert?', '').trim().slice(0, 90)}`);
async function sendText(t) { host.type(t); await click('#send_but', { settle: 10 }); await host.idle(); }

const P = host.chat.length; // 25
await sendText('*I pick up the old sword from the floor*');
out('after take', flags());
if (variant === 'system') {
    phase = 'sys';
    await sendText(`#equip ${SWORD}`);
    await sendText('#unequip weapon');
} else if (variant === 'narrated') {
    phase = 'later';
    await sendText('I look around the burial niches.');
}
await host.settle(150);
out('BEFORE EDIT flags', flags());
out('  cards in DOM (last 3)', cardsInDom().slice(-3));
// SillyTavern's edit of message P: the text changes, MESSAGE_EDITED(P)
phase = 'edit';
host.chat[P].mes = '*I leave the old sword where it lies and look around the room*';
await host.eventSource.emit(host.eventTypes.MESSAGE_EDITED, P);
await host.idle(); await host.settle(150);
out('AFTER EDIT flags', flags());
out('  cards in DOM (last 3)', cardsInDom().slice(-3));
// SillyTavern "Regenerate" (option menu): Generate('regenerate'): the last message is removed when it is not the player's
phase = 'replay';
const calls0 = host.calls.length;
await host.Generate('regenerate');
await host.idle(); await host.settle(200);
out('AFTER REGENERATE flags', flags());
out('  model calls of the replay', host.calls.slice(calls0).map((c) => c.purpose));
const s = foldChat(host.chat).state;
out('  clock minute', s.clock?.minute, 'sword holder', JSON.stringify(s.objects?.[SWORD]?.holder));
const last = host.chat.length - 1;
out('  new reply index', last, 'parent', host.chat[last].extra?.avereth_reply_parent ?? host.chat[last].avereth_parent ?? null);
out('  reply extraction', host.chat[last].extra?.avereth?.extraction?.status, 'events', (host.chat[last].extra?.avereth?.events || []).map((e) => e.t).join(','));
out('  turnPairs tail', JSON.stringify(turnPairs(host.chat).slice(-2)));
out('  card on the new reply', JSON.stringify(cardsInDom().filter((c) => c.startsWith(`${last}:`))));
out('  cards in DOM (last 3)', cardsInDom().slice(-3));
out('  System panel of the new reply', JSON.stringify(String(host.chat[last].extra?.avereth?.panel || '').slice(0, 160)));
out('P display (player message)', JSON.stringify(String(host.chat[P].extra?.display_text || host.chat[P].mes).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 300)));
out('new reply display', JSON.stringify(String(host.chat[last].extra?.display_text || host.chat[last].mes).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 300)));
out('status bar', JSON.stringify((host.$('#avereth-statusbar')?.textContent || '').replace(/\s+/g, ' ').slice(0, 200)));
out('errors', { dom: host.doc._errors.length, emitter: host.eventSource.errors.map((e) => String(e.err).slice(0, 120)), toasts: host.toasts.map((t) => t[1].slice(0, 100)) });
process.exit(0);
