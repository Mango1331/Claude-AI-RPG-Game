// r2-page: does a NEW Avereth campaign start in the same page session after one turn in another campaign chat?
// The composer keeps its last capture (action_composer.js:552 started() returns early while the composer is not enabled,
// i.e. in a chat without a campaign yet); guard() (:579-581) compares that stale capture with the new chat; the interceptor
// (index.js:396-404) aborts before ensureCampaign (index.js:409ff). AV_ENGINE=<.270 checkout> runs the base build.
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out, check, done } from './harness/lib.mjs';
const greeting = structuredClone(SC.s01_stadt.chat[0]);
delete greeting.extra.avereth; delete greeting.swipes; delete greeting.swipe_id; delete greeting.swipe_info;
const fresh = [greeting];
const mode = process.argv[2] || 'after-turn';
const host = await bootHost({ engineDir: ENGINE, chats: { fresh, fresh2: structuredClone(fresh), market: SC.s07_kampf.chat.slice(0, 25) }, current: mode === 'control' ? 'fresh' : 'market', llm: quietLlm() });
const { snap } = ui(host);
out('build', (await import(`${ENGINE}/src/util.js`)).ENGINE_VERSION);
out('mode', mode);
const say = async (text) => { const a = snap(); host.type(text); host.enter(); await host.idle(); const b = snap();
    return { user: b.user - a.user, narrated: b.narrated - a.narrated, aborted: b.aborted - a.aborted, campaignRecordOnGreeting: !!host.chat[0]?.extra?.avereth?.events?.some((e) => e.t === 'campaign.started'),
        composerHidden: host.$('#avereth-action-composer').hidden, status: host.status(), toasts: host.toasts.map((t) => t[1]).slice(-2) }; };
if (mode !== 'control') {
    const t = await say('I look around the market.');
    out('1 one turn in the Avereth chat "market"', t);
    await host.openChat('fresh'); await host.idle();
}
const first = await say('Hello.');
out('2 first message in a fresh chat with the Avereth greeting', first);
const second = await say('Hello again.');
out('3 second try', second);
if (mode === 'control') check('control: on a fresh page the first message starts the campaign (record on the greeting; the creation step answers with its System panel, so the generation is ended by the engine)', first.campaignRecordOnGreeting && /CHARACTER CREATION|SYSTEM/.test(host.chat.at(-1)?.mes || ''), String(host.chat.at(-1)?.mes).slice(0, 80));
else check('RED if aborted: after a turn in another campaign the new campaign does not start (generation aborted, no campaign record, no toast)', first.aborted === 1 && !first.campaignRecordOnGreeting, JSON.stringify(first));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.message)]));
out('interceptor errors', host.interceptorErrors.map(String));
done();
process.exit(0);
