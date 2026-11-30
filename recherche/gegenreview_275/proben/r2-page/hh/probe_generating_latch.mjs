// Q1/Q2 (locks): the composer's own "a turn is running" flag is set by GENERATION_STARTED and cleared only by
// GENERATION_ENDED. SillyTavern 1.19.1 emits GENERATION_STARTED for a slash command too (script.js:4299, before
// processCommands :4308) but GENERATION_ENDED only from hideStopButton when the stop button was shown (:3532–3537), which
// a slash command never does (:4311–4315). The stand-in host copies exactly that. What do the hub's actions answer after
// the player ran one slash command? (AV_ENGINE=<.270 checkout> runs the same on the base build.)
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out, check, done } from './harness/lib.mjs';

const RATION = 'obj.t23.trail_ration';
const host = await bootHost({ engineDir: ENGINE, chats: { market: SC.s07_kampf.chat.slice(0, 25), town: SC.s01_stadt.chat.slice(0, 74) }, current: 'market', llm: quietLlm() });
const { snap, click } = ui(host);
const is275 = !!host.$('#avereth-statusbar');
out('build', (await import(`${ENGINE}/src/util.js`)).ENGINE_VERSION);
const rest = () => host.$('#avereth-rest button');

out('before: rest button disabled / reason', [rest().disabled, host.$('#avereth-rest-reason').textContent]);
// the player runs a slash command of SillyTavern (any: /echo, /bg, /cut ...)
host.type('/echo hello');
host.enter();
await host.idle();
out('slash commands run by the host', host.slashCommands);
out('events', host.eventSource.log.filter((e) => /generation/.test(e[0])).map((e) => e[0]));
const a = snap();
out('after /echo: rest button disabled / reason', [rest().disabled, host.$('#avereth-rest-reason').textContent]);
out('after /echo: "Aktion senden" disabled', host.$('#avereth-action-send').disabled);
if (is275) {
    await host.openPane('inventory');
    out('click Benutzen (ration)', await click(`[data-av-use-now="${RATION}"]`));
    const s1 = host.status();
    await host.openPane('travel');
    const opt = host.$$('#avereth-travel [data-avereth-travel]').find((x) => !x.disabled);
    opt.click(); await host.settle(5);
    const s2 = host.status(), chip = host.chip();
    await host.openPane('quests');
    out('click Gildenbrett/Aufgeben…', await click('[data-av-board]'));
    const s3 = host.status();
    const b = snap();
    out('answers', { use: s1, travel: s2, chip, board: s3 });
    check('RED on .275: after one slash command every hub action answers "Erzählung läuft." although nothing runs', /Erzählung läuft/.test(s1) && /Erzählung läuft/.test(s2) && chip === null && b.gens === a.gens && !host.state.is_send_press);
}
check('the rest button is locked with "Erzählung läuft." after a slash command (both builds)', rest().disabled && /Erzählung läuft/.test(host.$('#avereth-rest-reason').textContent));
// a chat switch does not release it
await host.openChat('town'); await host.idle();
out('after a chat switch: rest reason', host.$('#avereth-rest-reason').textContent);
check('a chat switch does not release the flag', /Erzählung läuft/.test(host.$('#avereth-rest-reason').textContent));
// free text still works; the next narrated turn releases the flag
host.type('I wait a moment.');
host.enter();
await host.idle();
out('after a narrated turn: rest reason / status', [host.$('#avereth-rest-reason').textContent, host.status()]);
check('the next narrated turn releases it', !/Erzählung läuft/.test(host.$('#avereth-rest-reason').textContent));
out('dom errors', host.doc._errors.map((e) => String(e.stack).split('\n').slice(0, 2).join(' | ')));
done();
process.exit(0);
