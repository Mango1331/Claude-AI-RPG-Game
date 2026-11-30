// r2-page-verify, F1: after one turn in campaign chat A, does a NEW campaign start in a fresh chat of the same page
// session? Run with this directory's harness, whose openChat follows SillyTavern 1.19.1 getChatResult (script.js:7700-7707):
// CHAT_CHANGED, then for a one-message chat MESSAGE_RECEIVED(0,'first_message') + CHARACTER_MESSAGE_RENDERED.
// AV_NO_FIRST_MESSAGE=1 reproduces the original reviewer's stand-in (CHAT_CHANGED only).
// AV_ENGINE=<.270 checkout> runs the base build.
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out } from './harness/lib.mjs';

const greeting = structuredClone(SC.s01_stadt.chat[0]);
delete greeting.extra.avereth; delete greeting.swipes; delete greeting.swipe_id; delete greeting.swipe_info;
const host = await bootHost({ engineDir: ENGINE, chats: { fresh: [greeting], fresh2: [structuredClone(greeting)], market: SC.s07_kampf.chat.slice(0, 25) }, current: 'market', llm: quietLlm() });
const { snap } = ui(host);
out('build', (await import(`${ENGINE}/src/util.js`)).ENGINE_VERSION);
out('first_message emitted on open', !process.env.AV_NO_FIRST_MESSAGE);
const started = () => !!host.chat[0]?.extra?.avereth?.events?.some((e) => e.t === 'campaign.started');
const say = async (text) => {
    const a = snap(); host.type(text); host.enter(); await host.idle(); const b = snap();
    return { user: b.user - a.user, narrated: b.narrated - a.narrated, aborted: b.aborted - a.aborted, campaignOnGreeting: started(),
        composerHidden: host.$('#avereth-action-composer').hidden, status: host.status(), last: String(host.chat.at(-1)?.mes || '').slice(0, 60), toasts: host.toasts.map((t) => t[1]).slice(-1) };
};
const t1 = await say('I look around the market.');
out('1 one turn in campaign chat "market"', t1);
await host.openChat('fresh'); await host.idle();
out('2 fresh chat opened: campaign record on greeting before any message', started());
out('2 composer hidden', host.$('#avereth-action-composer').hidden);
const first = await say('Hello.');
out('3 first message in the fresh chat', first);
const second = await say('Warrior');
out('4 second message in the fresh chat', second);
// back to A and a turn there, then a second new chat
await host.openChat('market'); await host.idle();
const back = await say('I wait a moment.');
out('5 back in "market": a turn', back);
await host.openChat('fresh2'); await host.idle();
out('6 second fresh chat opened: campaign on greeting', started());
const third = await say('Hello there.');
out('6 first message in the second fresh chat', third);
out('dom errors', host.doc._errors.map((e) => String(e.message)));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.message)]));
out('interceptor errors', host.interceptorErrors.map(String));
process.exit(0);
