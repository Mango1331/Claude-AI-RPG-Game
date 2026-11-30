// Q10: error isolation. A display model of the hub is made to throw (AV_MUTATE, a source change at load time in the
// reviewer's process only; switched on by globalThis.__avThrow). What happens to an ordinary typed message?
//   node --import ./harness/register.mjs probe_isolation.mjs            (unchanged product: the control run)
//   AV_MUTATE=status_throws node --import ./harness/register.mjs probe_isolation.mjs
//   AV_MUTATE=rest_throws   node --import ./harness/register.mjs probe_isolation.mjs
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out, check, done } from './harness/lib.mjs';

const { foldChat } = await import(pathToFileURL(path.join(ENGINE, 'src/host.js')).href);
const host = await bootHost({ engineDir: ENGINE, chats: { market: SC.s07_kampf.chat.slice(0, 25) }, current: 'market', llm: quietLlm() });
const { snap } = ui(host);
out('mutation', process.env.AV_MUTATE || '(none)');
const say = async (text) => {
    const a = snap(), t0 = host.toasts.length, e0 = host.eventSource.errors.length;
    host.type(text); host.enter(); await host.idle();
    const b = snap(), u = host.chat.findLast((m) => m.is_user), r = host.chat.at(-1);
    return { sent: b.user - a.user, narrated: b.narrated - a.narrated, aborted: b.aborted - a.aborted, booked: (u?.extra?.avereth?.events || []).length, minute: foldChat(host.chat).state.clock.minute,
        replyRecord: r.is_user ? null : r.extra?.avereth?.extraction?.status ?? 'none', status: b.status, toasts: host.toasts.slice(t0).map((t) => t[1]),
        listenerErrors: host.eventSource.errors.slice(e0).map((e) => `${e.event}: ${e.err.message}`), extractCalls: host.calls.filter((c) => c.purpose === 'extract').length };
};
const minute0 = foldChat(host.chat).state.clock.minute;
const ok = await say('I look around the market.');
out('1 control turn', ok);
check('1 without a failing model a typed message is planned, narrated and read', ok.narrated === 1 && ok.aborted === 0 && ok.replyRecord === 'applied');

globalThis.__avThrow = true;
const bad = await say('I walk over to the well and wait there for ten minutes.');
out('2 turn while the model throws', bad);
const third = await say('I try once more.');
out('3 the next message', third);
globalThis.__avThrow = false;
const healed = await say('And now?');
out('4 after the model works again', healed);
if (process.env.AV_MUTATE) {
    check('RED: a throwing display model stops ordinary messages (aborted, no narration)', bad.narrated === 0 && bad.aborted === 1);
    out('   the player message was sent', bad.sent === 1);
    out('   events booked on the aborted player message', bad.booked);
    out('   toasts', bad.toasts);
} else check('control: no abort', bad.narrated === 1 && third.narrated === 1);
out('dom errors', host.doc._errors.map((e) => String(e.stack).split('\n').slice(0, 2).join(' | ')));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.stack).split('\n').slice(0, 4).join(' | ')]).slice(0, 4));
out('interceptor errors', host.interceptorErrors.map(String));
done();
process.exit(0);
