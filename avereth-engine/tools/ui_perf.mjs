// E2–E5/M2 (UI masterplan §5.4 with GPR4, §6.5): what the shared projection costs on a short chat, on the User20
// originals and on the longest archived chat of the modern replay corpus. Offline (no host, no provider): every fold call
// is counted with the messages it folds. Measured per chat: one plain full fold (the reference), the first read through
// the projection, a repeated read (cache), one further turn (two messages appended), a swipe of the last answer, an
// edit in the middle of the chat (everything after it is folded again), the turn-card models of the last 12 turns
// (first and after one further turn), and whether every cached head equals a full fold.
// usage: node tools/ui_perf.mjs [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';
import { foldChat } from '../src/host.js';
import { createProjection } from '../src/ui/projection.js';
import { turnChanges } from '../src/ui/model/turn_changes.js';
import { turnPairs } from '../src/ui/view/turncard.js';
import { loadProductContent } from '../tests/helpers.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const gz = (p) => JSON.parse(gunzipSync(fs.readFileSync(path.join(root, p))));
const content = await loadProductContent();

function corpusLongest() {
    const dir = 'tests/replay/modern';
    const pool = gz(`${dir}/messages.json.gz`), sources = JSON.parse(fs.readFileSync(path.join(root, dir, 'sources.json')));
    let best = null;
    for (const arm of Object.keys(sources)) {
        const run = gz(`${dir}/${arm}.json.gz`), chat = run.messages.map((k) => pool[k]);
        if (!best || chat.length > best.chat.length) best = { name: arm.split('20261127-')[1] || arm, chat };
    }
    return best;
}
const SC = gz('tests/ui/fixtures/scenarios.json.gz').scenarios;
const longest = corpusLongest();
const chats = [
    { name: 'short (s02_gildenbrett)', chat: SC.s02_gildenbrett.chat },
    { name: 'User20 originals (.270)', chat: gz('tests/v4/fixtures/user20_270.json.gz').chat },
    { name: `longest corpus chat (${longest.name})`, chat: longest.chat },
];

const time = (f) => { const t = performance.now(); const v = f(); return [v, performance.now() - t]; };
const ms = (x) => Math.round(x * 10) / 10;

function measure({ name, chat: original }) {
    let calls = 0, folded = 0;
    const fold = (chat, end = chat.length, start = null) => { calls++; folded += end - (start?.index ?? 0); return foldChat(chat, end, start); };
    const take = () => { const v = { calls, folded }; calls = 0; folded = 0; return v; };
    const row = { chat: name, messages: original.length };
    // the reference: one plain full fold
    const [, full] = time(() => foldChat(original));
    row.fullFoldMs = ms(full);
    // the chat without its last turn, read through the projection (first read, then from the cache)
    const lastUser = original.findLastIndex((m) => m.is_user);
    const chat = structuredClone(original.slice(0, lastUser));
    const p = createProjection({ fold });
    const [, first] = time(() => p.current(chat));
    row.firstRead = { ms: ms(first), ...take() };
    const [, again] = time(() => p.current(chat));
    row.cachedRead = { ms: ms(again), ...take() };
    // the turn-card models of the last 12 turns
    const build = (c) => (b, a, u, r) => turnChanges(b, a, c[u].extra?.avereth || null, c[r].extra?.avereth || null, content);
    const [, cardsFirst] = time(() => p.turns(chat, turnPairs(chat), build(chat)));
    row.turnCardsFirst = { ms: ms(cardsFirst), ...take() };
    const [, cardsAgain] = time(() => p.turns(chat, turnPairs(chat), build(chat)));
    row.turnCardsCached = { ms: ms(cardsAgain), ...take() };
    // one further turn: the player message and its answer are appended
    chat.push(...structuredClone(original.slice(lastUser)));
    const [, turn] = time(() => { p.current(chat); p.turns(chat, turnPairs(chat), build(chat)); });
    row.oneTurn = { ms: ms(turn), ...take() };
    row.sameAsFullAfterTurn = p.verify(chat).same; take();
    // a swipe of the last answer (SillyTavern swaps the message's record and text)
    const last = chat.length - 1, swiped = structuredClone(chat[last]);
    swiped.swipe_id = (swiped.swipe_id ?? 0) + 1; swiped.mes = `${swiped.mes} `; swiped.extra = { ...swiped.extra, avereth: swiped.extra?.avereth ? { ...swiped.extra.avereth } : undefined };
    chat[last] = swiped;
    const [, swipe] = time(() => p.current(chat));
    row.swipeLast = { ms: ms(swipe), ...take() };
    // an edit in the middle: the projection folds again from before it, never a stale state
    const mid = chat.findIndex((m, i) => i >= Math.floor(chat.length / 2) && !m.is_user && m.extra?.avereth);
    if (mid > 0) {
        chat[mid] = { ...chat[mid], mes: `${chat[mid].mes} (edited)`, extra: { ...chat[mid].extra, avereth: { ...chat[mid].extra.avereth } } };
        const [, edit] = time(() => p.current(chat));
        row.editMiddle = { at: mid, ms: ms(edit), ...take() };
        row.sameAsFullAfterEdit = p.verify(chat).same; take();
    }
    row.stats = p.stats();
    delete row.stats.mismatches;
    return row;
}

const rows = chats.map(measure);
const out = process.argv.includes('--json') ? process.argv[process.argv.indexOf('--json') + 1] : null;
if (out) fs.writeFileSync(out, JSON.stringify({ node: process.version, rows }, null, 1));
for (const r of rows) {
    console.log(`${r.chat}: ${r.messages} messages · full fold ${r.fullFoldMs} ms`);
    for (const k of ['firstRead', 'cachedRead', 'turnCardsFirst', 'turnCardsCached', 'oneTurn', 'swipeLast', 'editMiddle']) {
        const v = r[k];
        if (v) console.log(`  ${k.padEnd(16)} ${String(v.ms).padStart(8)} ms · ${v.calls} fold calls · ${v.folded} messages folded${v.at ? ` (edit at ${v.at})` : ''}`);
    }
    console.log(`  same as a full fold after a turn: ${r.sameAsFullAfterTurn}${'sameAsFullAfterEdit' in r ? ` · after the edit: ${r.sameAsFullAfterEdit}` : ''}`);
}
