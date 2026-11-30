// The implementer's own measurement (tools/ui_perf.mjs: same steps, same counting) on the chats the repository holds
// beyond the replay corpus: 177, 353, 713 and 843 messages. The measure() body is copied from tools/ui_perf.mjs at
// d853050e (lines 46-88); only the list of chats differs. Three runs per chat, median per step.
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { foldChat, createProjection, content, mod, loadJsonl, REPO, LONG843, median } from './lib.mjs';
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const T = path.join(REPO, 'testrun_10b');
const time = (f) => { const t = performance.now(); const v = f(); return [v, performance.now() - t]; };
const ms = (x) => Math.round(x * 10) / 10;
function measure({ name, chat: original }) {
    let calls = 0, folded = 0;
    const fold = (chat, end = chat.length, start = null) => { calls++; folded += end - (start?.index ?? 0); return foldChat(chat, end, start); };
    const take = () => { const v = { calls, folded }; calls = 0; folded = 0; return v; };
    const row = { chat: name, messages: original.length };
    const [, full] = time(() => foldChat(original));
    row.fullFoldMs = ms(full);
    const lastUser = original.findLastIndex((m) => m.is_user);
    const chat = structuredClone(original.slice(0, lastUser));
    const p = createProjection({ fold });
    const [, first] = time(() => p.current(chat));
    row.firstRead = { ms: ms(first), ...take() };
    const [, again] = time(() => p.current(chat));
    row.cachedRead = { ms: ms(again), ...take() };
    const build = (c) => (b, a, u, r) => turnChanges(b, a, c[u].extra?.avereth || null, c[r].extra?.avereth || null, content);
    const [, cardsFirst] = time(() => p.turns(chat, turnPairs(chat), build(chat)));
    row.turnCardsFirst = { ms: ms(cardsFirst), ...take() };
    const [, cardsAgain] = time(() => p.turns(chat, turnPairs(chat), build(chat)));
    row.turnCardsCached = { ms: ms(cardsAgain), ...take() };
    chat.push(...structuredClone(original.slice(lastUser)));
    const [, turn] = time(() => { p.current(chat); p.turns(chat, turnPairs(chat), build(chat)); });
    row.oneTurn = { ms: ms(turn), ...take() };
    row.sameAsFullAfterTurn = p.verify(chat).same; take();
    const last = chat.length - 1, swiped = structuredClone(chat[last]);
    swiped.swipe_id = (swiped.swipe_id ?? 0) + 1; swiped.mes = `${swiped.mes} `; swiped.extra = { ...swiped.extra, avereth: swiped.extra?.avereth ? { ...swiped.extra.avereth } : undefined };
    chat[last] = swiped;
    const [, swipe] = time(() => p.current(chat));
    row.swipeLast = { ms: ms(swipe), ...take() };
    const mid = chat.findIndex((m, i) => i >= Math.floor(chat.length / 2) && !m.is_user && m.extra?.avereth);
    if (mid > 0) {
        chat[mid] = { ...chat[mid], mes: `${chat[mid].mes} (edited)`, extra: { ...chat[mid].extra, avereth: { ...chat[mid].extra.avereth } } };
        const [, edit] = time(() => p.current(chat));
        row.editMiddle = { at: mid, ms: ms(edit), ...take() };
        row.sameAsFullAfterEdit = p.verify(chat).same; take();
    }
    return row;
}
const chats = [
    { name: 'guild-rogue (.153)', chat: loadJsonl(path.join(T, 'archiv/batch-20261103-103117Z/originals/003-guild-rogue.chat.jsonl.gz')) },
    { name: 'guild-mage (.153)', chat: loadJsonl(path.join(T, 'archiv/batch-20261103-103117Z/originals/002-guild-mage.chat.jsonl.gz')) },
    { name: 'guild-warrior (.153)', chat: loadJsonl(path.join(T, 'archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz')) },
    { name: 'guild-warrior (.154)', chat: LONG843() },
];
for (const c of chats) {
    const runs = [measure(c), measure(c), measure(c)];
    const r = runs[0];
    console.log(`${c.name}: ${r.messages} messages · full fold ${median(runs.map((x) => x.fullFoldMs))} ms`);
    for (const k of ['firstRead', 'cachedRead', 'turnCardsFirst', 'turnCardsCached', 'oneTurn', 'swipeLast', 'editMiddle']) {
        const v = r[k];
        if (v) console.log(`  ${k.padEnd(16)} ${String(median(runs.map((x) => x[k].ms))).padStart(8)} ms · ${v.calls} fold calls · ${v.folded} messages folded${v.at ? ` (edit at ${v.at})` : ''}`);
    }
    console.log(`  same as a full fold after a turn: ${runs.every((x) => x.sameAsFullAfterTurn)} · after the edit: ${runs.every((x) => x.sameAsFullAfterEdit)}`);
}
