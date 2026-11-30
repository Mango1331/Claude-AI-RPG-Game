// Q7: refresh cost on the real index.js: what one keystroke, one refresh, one tab click, one narrated turn and one system
// action read and fold (projection statistics), and how long they take on a short chat and on the longest archived
// chat (843 messages, testrun_10b/archiv/batch-20261103-171839Z). Times are Node on this machine with the stand-in DOM
// (innerHTML parsing is slower than a browser's): they show orders of magnitude and growth, not browser milliseconds.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { bootHost } from './harness/st.mjs';
import { ENGINE, SC, quietLlm, out } from './harness/lib.mjs';

const LONG = '/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz';
const long = gunzipSync(fs.readFileSync(LONG)).toString('utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).slice(1);
const host = await bootHost({ engineDir: ENGINE, chats: { short: SC.s07_kampf.chat.slice(0, 25), town: SC.s01_stadt.chat.slice(0, 109), long }, current: 'short', llm: quietLlm() });
const stats = () => { const s = globalThis.averethProjection.stats(); return { reads: s.reads, folds: s.folds, full: s.full, resumed: s.resumed }; };
const diff = (a, b) => Object.fromEntries(Object.keys(b).map((k) => [k, b[k] - a[k]]));
const med = (xs) => xs.slice().sort((a, b) => a - b)[Math.floor(xs.length / 2)];
async function measure(name) {
    await host.openChat(name); await host.idle();
    const n = host.chat.length, res = { messages: n };
    // a keystroke in SillyTavern's input (the composer's input listeners)
    let a = stats(), t = [];
    for (let i = 0; i < 15; i++) { const t0 = performance.now(); host.type('x'.repeat(i + 1)); t.push(performance.now() - t0); }
    res.keystroke = { ...diff(a, stats()), per: 15, ms: +med(t).toFixed(2) };
    host.type('');
    // one refresh from outside (a settings change calls renderDebug, as a received message or a finished world reading does)
    const el = host.$('#avereth_debug_toggle');
    a = stats(); t = [];
    for (let i = 0; i < 6; i++) { const t0 = performance.now(); el.checked = !el.checked; el.dispatchEvent(new Event('change', { bubbles: true })); t.push(performance.now() - t0); }
    res.refreshClosed = { ...diff(a, stats()), per: 6, ms: +med(t).toFixed(2) };
    // the same with the inventory pane open
    host.tab('inventory').click(); await host.settle(5);
    a = stats(); t = [];
    for (let i = 0; i < 6; i++) { const t0 = performance.now(); el.checked = !el.checked; el.dispatchEvent(new Event('change', { bubbles: true })); t.push(performance.now() - t0); }
    res.refreshInventoryOpen = { ...diff(a, stats()), per: 6, ms: +med(t).toFixed(2) };
    // tab clicks (open another pane)
    a = stats(); t = [];
    for (const k of ['quests', 'present', 'sheet', 'inventory', 'quests', 'present']) { const t0 = performance.now(); host.tab(k).click(); t.push(performance.now() - t0); await host.settle(2); }
    res.tabClick = { ...diff(a, stats()), per: 6, ms: +med(t).toFixed(2) };
    host.tab(host.$$('#avereth-panes > .av-pane').find((p) => p.open)?.dataset.avTab || 'present').click(); await host.settle(5);
    // the turn cards (the extension's own measure of one pass)
    res.turnCardMs = globalThis.averethTurnCardMs;
    return res;
}
const short = await measure('short');
out('short', short);
const town = await measure('town');
out('town (109)', town);
const big = await measure('long');
out('long (843)', big);
// one narrated turn and one system action on the long chat: reads and folds of the display (the turn path folds by itself)
let a = stats(); const t0 = performance.now();
host.type('I look around.'); host.enter(); await host.idle();
out('long: one narrated turn', { ...diff(a, stats()), wallMs: Math.round(performance.now() - t0), status: host.status(), toasts: host.toasts.slice(-2) });
out('projection equals a full fold', globalThis.averethProjection.verify());
out('dom errors', host.doc._errors.map((e) => String(e.stack).split('\n').slice(0, 2).join(' | ')).slice(0, 3));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.stack).split('\n').slice(0, 2).join(' | ')]).slice(0, 3));
process.exit(0);
