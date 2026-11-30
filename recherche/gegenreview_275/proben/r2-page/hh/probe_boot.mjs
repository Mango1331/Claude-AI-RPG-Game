// first run of the real index.js on the stand-in host: does it boot, what does the hub show
import { bootHost } from './harness/st.mjs';
import { ENGINE, SC, quietLlm, out } from './harness/lib.mjs';

const host = await bootHost({ engineDir: ENGINE, chats: { town: SC.s01_stadt.chat.slice(0, 74), fight: SC.s07_kampf.chat.slice(0, 81) }, current: 'town', llm: quietLlm() });
out('toasts', host.toasts);
out('status', host.status());
out('statusbar', host.$('#avereth-statusbar').textContent.slice(0, 200));
out('tabs', host.$$('#avereth-tabs .av-tab').map((b) => `${b.dataset.avTab}${b.hidden ? '(hidden)' : ''}${b.disabled ? '(disabled)' : ''}:${b.textContent}`));
out('dom errors', host.doc._errors.map((e) => e.stack.split('\n').slice(0, 3).join(' | ')));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, e.err.stack.split('\n').slice(0, 3).join(' | ')]));
out('cards', host.$$('#chat .av-turncard').length);
out('projection', globalThis.averethProjection.stats());
process.exit(0);
