// Q6/Q10: a chat without a campaign (played before the engine; ensureCampaign answers 'legacy') in the same page session
// as an Avereth chat. The composer keeps its last capture ({origin, blocked}) from the last turn of a campaign chat:
// started() returns early where the composer is not enabled (action_composer.js:551), so guard() (:581) compares the
// old capture with the chat of now and index.js:398–404 aborts the generation with the reason in the HIDDEN status line.
// AV_ENGINE=<.270 checkout> runs the same on the base build.
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out, check, done } from './harness/lib.mjs';

const plain = [{ name: 'Narrator', is_user: false, is_system: false, mes: 'Hello there.', extra: {} },
    { name: 'User', is_user: true, is_system: false, mes: 'Hi.', extra: {} }, { name: 'Narrator', is_user: false, is_system: false, mes: 'An ordinary chat.', extra: {} },
    { name: 'User', is_user: true, is_system: false, mes: 'How are you?', extra: {} }, { name: 'Narrator', is_user: false, is_system: false, mes: 'Fine.', extra: {} }];
const host = await bootHost({ engineDir: ENGINE, chats: { plain, market: SC.s07_kampf.chat.slice(0, 25) }, current: 'plain', llm: quietLlm() });
const { snap } = ui(host);
out('build', (await import(`${ENGINE}/src/util.js`)).ENGINE_VERSION);
const say = async (text) => { const a = snap(); host.type(text); host.enter(); await host.idle(); const b = snap(); return { user: b.user - a.user, narrated: b.narrated - a.narrated, aborted: b.aborted - a.aborted, lastIsUser: b.last.user, statusHidden: host.$('#avereth-action-composer').hidden, status: host.status() }; };

const first = await say('A first message in the ordinary chat.');
out('1 ordinary chat, fresh page', first);
out('1 toasts', host.toasts);
check('1 fresh page: the ordinary chat gets its reply (the engine only says once that it does not play here)', first.user === 1 && first.narrated === 1 && first.aborted === 0);

await host.openChat('market'); await host.idle();
const turn = await say('I look around the market.');
out('2 one turn in the Avereth chat', turn);
check('2 the Avereth chat plays a turn', turn.narrated === 1);

await host.openChat('plain'); await host.idle();
const n0 = host.toasts.length;
const second = await say('A second message in the ordinary chat.');
out('3 ordinary chat after one Avereth turn', second);
out('3 new toasts', host.toasts.slice(n0));
check('3 RED: the ordinary chat gets NO reply any more (the generation is aborted), no toast, the reason stands in the hidden status line',
    second.user === 1 && second.narrated === 0 && second.aborted === 1 && second.lastIsUser === true && second.statusHidden === true && host.toasts.length === n0, second.status);
const third = await say('And again.');
check('3 it stays so for every further message of this page session', third.narrated === 0 && third.aborted === 1, third.status);
// a regenerate is aborted the same way
const g0 = snap(); await host.Generate('regenerate'); await host.idle(); const g1 = snap();
out('4 regenerate in the ordinary chat', { narrated: g1.narrated - g0.narrated, aborted: g1.aborted - g0.aborted, len: [g0.len, g1.len] });
// back in the Avereth chat everything works (a new capture is made there)
await host.openChat('market'); await host.idle();
const back = await say('I wait.');
check('5 the Avereth chat itself keeps working', back.narrated === 1, JSON.stringify(back));
out('dom errors', host.doc._errors.map((e) => String(e.stack).split('\n').slice(0, 2).join(' | ')));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.stack).split('\n').slice(0, 2).join(' | ')]));
done();
process.exit(0);
