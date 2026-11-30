// r2-page-verify, F2: does the composer's `generating` flag latch after a generation that never reaches the narration?
// (a) '/cut a-b' typed in the input, the way SillyTavern runs it: GENERATION_STARTED (script.js:4299), processCommands ->
//     doMesCut (power-user.js:2821-2859: deleteMessage per message = splice + node removed + MESSAGE_DELETED(chat.length),
//     script.js:1639ff), then saveChatConditional; unblockGeneration with the stop button never shown (no GENERATION_ENDED).
// (b) a hub system action while SillyTavern has no backend connection (script.js:4387-4394; this harness: state.offline).
// AV_ENGINE=<.270 checkout> runs the base build (hub checks are skipped there).
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out } from './harness/lib.mjs';

const host = await bootHost({ engineDir: ENGINE, chats: { market: SC.s07_kampf.chat.slice(0, 25), town: SC.s01_stadt.chat.slice(0, 74) }, current: 'market', llm: quietLlm() });
const { click } = ui(host);
const is275 = !!host.$('#avereth-statusbar');
out('build', (await import(`${ENGINE}/src/util.js`)).ENGINE_VERSION);
host.onSlash = async (text) => {
    const m = /^\/cut\s+(\d+)(?:-(\d+))?/.exec(text.trim());
    if (!m) return;
    const start = Number(m[1]), end = Number(m[2] ?? m[1]);
    for (const msg of host.chat.slice(start, end + 1)) {
        const id = host.chat.indexOf(msg); if (id < 0) continue;
        host.chat.splice(id, 1);
        host.doc.querySelector(`#chat .mes[mesid="${id}"]`)?.remove();
        [...host.doc.querySelectorAll('#chat .mes')].forEach((el, i) => el.setAttribute('mesid', String(i)));
        await host.eventSource.emit(host.eventTypes.MESSAGE_DELETED, host.chat.length);
    }
    await host.ctx.saveChat();
};
const rest = () => host.$('#avereth-rest button');
const view = () => ({ restDisabled: rest()?.disabled, restReason: host.$('#avereth-rest-reason')?.textContent, sendDisabled: host.$('#avereth-action-send')?.disabled, status: host.status(), input: host.textarea.value });
const probeHub = async (label, { use = false } = {}) => {
    if (!is275) { out(label, view()); return; }
    const r = { ...view() };
    await host.openPane('inventory');
    const u = host.$$('#avereth-inventory [data-av-use-now]')[0];
    r.useNowShown = u ? u.dataset.avUseNow : 'none';
    if (use && u) { r.useNow = await click(u); r.afterUse = host.status(); r.inputAfterUse = host.textarea.value; r.len = host.chat.length; }
    await host.openPane('travel');
    const opt = host.$$('#avereth-travel [data-avereth-travel]').find((x) => !x.disabled);
    if (opt) { opt.click(); await host.settle(5); }
    r.travelAnswer = host.status(); r.chip = host.chip();
    if (r.chip) { host.$('#avereth-action-clear')?.click(); await host.settle(5); }
    out(label, r);
};
await probeHub('0 before anything');
const n0 = host.chat.length;
host.type('I look around.'); host.enter(); await host.idle();
out('1 a narrated turn: chat length', [n0, host.chat.length]);
const ev0 = host.eventSource.log.length;
// the player takes the turn back with SillyTavern's own command
host.type(`/cut ${n0}-${n0 + 1}`); host.enter(); await host.idle();
out('2 /cut: slash commands run / chat length', [host.slashCommands, host.chat.length]);
out('2 events of /cut', host.eventSource.log.slice(ev0).map((e) => e[0]).filter((x) => /generation|message_deleted/.test(x)));
await probeHub('2 after /cut (nothing runs)', { use: true });
await host.openChat('town'); await host.idle();
out('3 after a chat switch', view());
await host.openChat('market'); await host.idle();
await probeHub('3b back in market', { use: true });
// swipe/regenerate are generations with the stop button shown: they end with GENERATION_ENDED
host.type('I wait.'); host.enter(); await host.idle();
await probeHub('4 after the next typed narrated turn');
// (b) no backend connection
host.state.offline = true;
if (is275) {
    await host.openPane('rest');
    out('5 offline: click Rast beginnen', await click('#avereth-rest button'));
    await host.idle();
} else { host.type('#rest 30'); host.enter(); await host.idle(); }
out('5 offline: SillyTavern returned without a connection', host.offlineReturns || 0);
host.state.offline = false; // the player connects
await probeHub('6 connected again, the command still in the input');
out('dom errors', host.doc._errors.map((e) => String(e.message)));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.message)]));
process.exit(0);
