// r2-page (B, error isolation): like probe_isolation.mjs, but the player has the "Anwesende" pane open (a pane the hub
// redraws on every refresh) and a model only that pane uses throws (AV_MUTATE=people_throws); the control is a throwing
// turn-card model (AV_MUTATE=turncard_throws), whose caller index.js:1064 has a try/catch.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out, check, done } from './harness/lib.mjs';
const { foldChat } = await import(pathToFileURL(path.join(ENGINE, 'src/host.js')).href);
const host = await bootHost({ engineDir: ENGINE, chats: { market: SC.s07_kampf.chat.slice(0, 25) }, current: 'market', llm: quietLlm() });
const { snap } = ui(host);
out('mutation', process.env.AV_MUTATE || '(none)');
await host.openPane('present');
out('pane open', host.pane('present').open);
const say = async (text) => {
  const a = snap(), t0 = host.toasts.length;
  host.type(text); host.enter(); await host.idle();
  const b = snap(), u = host.chat.findLast((m) => m.is_user);
  return { sent: b.user - a.user, narrated: b.narrated - a.narrated, aborted: b.aborted - a.aborted, bookedOnPlayer: (u?.extra?.avereth?.events || []).map((e) => e.t), toasts: host.toasts.slice(t0).map((t) => t[1]) };
};
globalThis.__avThrow = true;
const r1 = await say('I look around the market.');
out('1 ordinary message while the model throws', r1);
const r2 = await say('I wait for a moment.');
out('2 the next message', r2);
host.tab('present').click(); await host.settle(5);
out('pane closed', !host.pane('present').open);
const r3 = await say('I wait a little longer.');
out('3 with the pane closed', r3);
globalThis.__avThrow = false;
if (process.env.AV_MUTATE === 'people_throws') check('RED: with the pane open a throwing pane model aborts every ordinary message; closing the pane ends it', r1.aborted === 1 && r1.narrated === 0 && r2.aborted === 1 && r3.narrated === 1, JSON.stringify([r1.aborted, r2.aborted, r3.narrated]));
else if (process.env.AV_MUTATE === 'turncard_throws') check('control: a throwing turn-card model does not stop a message (guarded caller)', r1.narrated === 1 && r2.narrated === 1 && r3.narrated === 1);
else check('control: no mutation, all narrated', r1.narrated === 1 && r2.narrated === 1 && r3.narrated === 1);
out('emitter errors', host.eventSource.errors.map((e) => `${e.event}: ${e.err.message}`).slice(0, 4));
done();
process.exit(0);
