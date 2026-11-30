// r2-page: a SillyTavern group chat (ctx.groupId set) with the extension enabled. guard() (action_composer.js:579-580)
// evaluates key() -> chatOrigin() which throws for a group chat (v4/action_persistence.js:4); the interceptor (index.js:398)
// catches and aborts. AV_ENGINE=<.270 checkout> runs the base build.
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, quietLlm, out, check, done } from './harness/lib.mjs';
const plain = [{ name: 'Narrator', is_user: false, is_system: false, mes: 'Hello there.', extra: {} }];
const host = await bootHost({ engineDir: ENGINE, chats: { plain }, current: 'plain', llm: quietLlm(), groupId: 'group-1' });
const { snap } = ui(host);
out('build', (await import(`${ENGINE}/src/util.js`)).ENGINE_VERSION);
const a = snap(); host.type('Hello, everyone.'); host.enter(); await host.idle(); const b = snap();
const r = { user: b.user - a.user, narrated: b.narrated - a.narrated, aborted: b.aborted - a.aborted, toasts: host.toasts.map((t) => t.slice(0, 2)) };
out('group chat, fresh page, first message', r);
check('RED if aborted: a group chat message gets no reply (generation aborted by the Avereth interceptor)', r.aborted === 1 && r.narrated === 0, JSON.stringify(r));
out('dom errors (input listeners)', host.doc._errors.map((e) => String(e.message)));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.message)]));
done();
process.exit(0);
