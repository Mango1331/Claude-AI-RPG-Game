// r2-page (B, error isolation): with the "Anwesende" pane open and its model throwing (AV_MUTATE=people_throws), does a
// travel card still make its draft, is the draft shown (chip), and what does the next typed message do?
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out, done } from './harness/lib.mjs';
const { foldChat } = await import(pathToFileURL(path.join(ENGINE, 'src/host.js')).href);
const host = await bootHost({ engineDir: ENGINE, chats: { market: SC.s07_kampf.chat.slice(0, 25) }, current: 'market', llm: quietLlm() });
const { snap } = ui(host);
out('mutation', process.env.AV_MUTATE || '(none)');
const place0 = foldChat(host.chat).state.scene.at;
await host.openPane('travel');
const card = host.$$('#avereth-travel [data-avereth-travel]').find((x) => !x.disabled);
out('travel card', card?.dataset?.averethTravel);
await host.openPane('present'); // the pane he reads; the travel card element stays in the DOM (its pane is closed)
globalThis.__avThrow = true;
let clickError = null;
try { card.click(); } catch (e) { clickError = e.message; }
await host.settle(5);
const chip = host.chip(), sendRow = host.$('#avereth-action-send-row')?.hidden === false;
out('after the travel card click', { chipShown: chip, sendRowShown: sendRow, status: host.status(), clickError, domErrors: host.doc._errors.map((e) => e.message) });
const a = snap();
host.type('I ask the stallholder about the weather.'); host.enter(); await host.idle();
const b = snap(), u = host.chat.findLast((m) => m.is_user);
out('the next typed message', { sent: b.user - a.user, narrated: b.narrated - a.narrated, aborted: b.aborted - a.aborted,
    input: u.extra?.avereth_action_input ? { kind: u.extra.avereth_action_input.selection?.kind, mode: u.extra.avereth_action_input.mode, label: u.extra.avereth_action_input.label } : null,
    events: (u.extra?.avereth?.events || []).map((e) => e.t), place: [place0, foldChat(host.chat).state.scene.at], toasts: host.toasts.map((t) => t[1]) });
globalThis.__avThrow = false;
done();
process.exit(0);
