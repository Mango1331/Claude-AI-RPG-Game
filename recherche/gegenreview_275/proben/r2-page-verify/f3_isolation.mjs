// r2-page-verify, F3: a display-only model of the hub that throws (AV_MUTATE, a load-time source change in this process
// only; on while globalThis.__avThrow). (1) What happens to ordinary typed messages, what is booked on them, does the
// clock move? (2) A travel card chosen while it throws: is the draft visible, and what does the next typed message do?
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out } from './harness/lib.mjs';

const { foldChat } = await import(pathToFileURL(path.join(ENGINE, 'src/host.js')).href);
const host = await bootHost({ engineDir: ENGINE, chats: { market: SC.s07_kampf.chat.slice(0, 25) }, current: 'market', llm: quietLlm() });
const { snap } = ui(host);
out('build / mutation', [(await import(`${ENGINE}/src/util.js`)).ENGINE_VERSION, process.env.AV_MUTATE || '(none)']);
const fold = () => foldChat(host.chat).state;
const say = async (text) => {
    const a = snap(), t0 = host.toasts.length, m0 = fold().clock.minute, n0 = host.chat.length;
    host.type(text); host.enter(); await host.idle();
    const b = snap(), u = host.chat.findLast((m) => m.is_user);
    return { narrated: b.narrated - a.narrated, aborted: b.aborted - a.aborted, grew: host.chat.length - n0,
        bookedOnPlayer: (u?.extra?.avereth?.events || []).map((e) => e.t), input: u?.extra?.avereth_action_input?.selection?.kind || null,
        minute: [m0, fold().clock.minute], at: fold().scene.at, toasts: host.toasts.slice(t0).map((t) => t[1]), status: host.status() };
};
out('1 control', await say('I look around the market.'));
globalThis.__avThrow = true;
out('2 while the model throws', await say('I walk to the well and wait there.'));
out('3 next message', await say('I keep waiting.'));
globalThis.__avThrow = false;
out('4 model healthy again', await say('And now?'));
// (2) a draft chosen while the display throws
await host.openPane('travel');
const card = host.$$('#avereth-travel [data-avereth-travel]').find((x) => !x.disabled);
globalThis.__avThrow = true;
const e0 = host.doc._errors.length;
card.click(); await host.settle(5);
out('5 travel card clicked while throwing', { card: card.dataset.averethTravel, chip: host.chip(), sendRowShown: host.$('#avereth-action-send-row')?.hidden === false,
    domErrors: host.doc._errors.slice(e0).map((e) => e.message) });
const six = await say('I ask the stallholder about the weather.');
out('6 next typed message (still throwing)', six);
globalThis.__avThrow = false;
const seven = await say('I ask again.');
out('7 next typed message (healthy)', seven);
out('interceptor errors', host.interceptorErrors.map(String));
process.exit(0);
