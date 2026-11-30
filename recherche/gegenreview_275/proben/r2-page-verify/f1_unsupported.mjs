// r2-page-verify, F1 variant: an old campaign this build refuses (campaign.started of build .120, i.e. before CONTRACT_SINCE)
// in the same page session as a current campaign. Fresh page: the interceptor refuses with the UNSUPPORTED CAMPAIGN toast.
// After one turn in the current campaign: does the refusal keep its explanation?
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out } from './harness/lib.mjs';
const old = structuredClone(SC.s07_kampf.chat.slice(0, 25));
const start = old[0].extra.avereth.events.find((e) => e.t === 'campaign.started');
start.d.engine_version = '4.3.0-c.6.6.120';
const mode = process.argv[2] || 'after-turn';
const host = await bootHost({ engineDir: ENGINE, chats: { old, market: SC.s07_kampf.chat.slice(0, 25) }, current: mode === 'fresh-page' ? 'old' : 'market', llm: quietLlm() });
const { snap } = ui(host);
out('build / mode', [(await import(`${ENGINE}/src/util.js`)).ENGINE_VERSION, mode]);
const say = async (text) => { const a = snap(), t0 = host.toasts.length; host.type(text); host.enter(); await host.idle(); const b = snap();
    return { narrated: b.narrated - a.narrated, aborted: b.aborted - a.aborted, composerHidden: host.$('#avereth-action-composer').hidden, status: host.status(), toasts: host.toasts.slice(t0).map((t) => String(t[1]).slice(0, 70)) }; };
if (mode !== 'fresh-page') { out('1 turn in the current campaign', await say('I look around.')); await host.openChat('old'); await host.idle(); }
out('2 message in the old (unsupported) campaign', await say('I go on.'));
process.exit(0);
