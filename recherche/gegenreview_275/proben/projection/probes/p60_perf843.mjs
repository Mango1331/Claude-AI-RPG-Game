// Q6: what the projection costs on the longest archived chat (843 messages, testrun_10b/.../001-guild-warrior) and, for
// comparison, on the chat the implementer's table calls the longest (heron-250, 127 messages) and on User20 (53).
// Medians of repeated runs on this machine (shared CPUs: read the relations, not the absolute numbers).
// usage: node p60_perf843.mjs
import path from 'node:path';
import { foldChat, createProjection, actionPrefix, rec, setRec, timed, ms, median, U20, LONG843, loadJsonl, REPO, content, mod, host } from './lib.mjs';
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const heron = () => loadJsonl(path.join(REPO, 'testrun_10b/openrouter-20261127-heron-250/chat.jsonl.gz'));
const build = (c) => (b, a, u, r) => turnChanges(b, a, c[u].extra?.avereth || null, c[r].extra?.avereth || null, content);
const rows = [];
for (const [name, load] of [['User20 (53)', () => U20().chat], ['heron-250 (127)', heron], ['guild-warrior (843)', LONG843]]) {
    const chat = structuredClone(load());
    const n = chat.length, row = { chat: name, messages: n, stateKB: Math.round(JSON.stringify(foldChat(chat).state).length / 1024), chatKB: Math.round(JSON.stringify(chat).length / 1024) };
    row.fullFold = timed(() => foldChat(chat), { warm: 3, runs: 9 });
    row.actionPrefix = timed(() => actionPrefix(chat), { warm: 2, runs: 7 });
    row.cloneState = timed(() => structuredClone(foldChat(chat).state), { warm: 1, runs: 5 }).median - row.fullFold.median;
    const p = createProjection();
    const t0 = performance.now(); p.current(chat); row.firstRead = ms(performance.now() - t0);
    // nothing changed: the stamp comparison of every message
    row.cachedRead = timed(() => p.current(chat), { warm: 20, runs: 200 });
    row.cachedRevision = (() => { p.revision(chat); return timed(() => p.revision(chat), { warm: 20, runs: 200 }); })();
    // only the text of the last message changed (a streamed token), then one read
    const last = chat.at(-1);
    row.readAfterToken = timed(() => { last.mes += ' tok'; p.current(chat); }, { warm: 3, runs: 25 });
    // the same with the revision stamp asked for (Party or Handel pane open, or a draft waiting): actionPrefix again
    row.readAndRevisionAfterToken = timed(() => { last.mes += ' tok'; p.current(chat); p.revision(chat); }, { warm: 2, runs: 9 });
    // one keystroke in the input while the answer streams, as the composer reads (action_composer.js updateRest +
    // partyPanel.update; index.js actionBlocked): hasCampaign + 3 reads of the state; with the Party pane open + revision
    const keystroke = (partyOpen) => () => { last.mes += ' tok'; host.hasCampaign(chat); p.current(chat); p.current(chat); p.current(chat); if (partyOpen) p.revision(chat); };
    row.keystrokeWhileStreaming = timed(keystroke(false), { warm: 2, runs: 15 });
    row.keystrokeWhileStreamingPartyOpen = timed(keystroke(true), { warm: 2, runs: 9 });
    row.keystrokeIdle = timed(() => { host.hasCampaign(chat); p.current(chat); p.current(chat); p.current(chat); p.revision(chat); }, { warm: 5, runs: 50 });
    // a record replaced in the middle of the chat
    const mid = chat.findIndex((m, i) => i >= Math.floor(n / 2) && !m.is_user && rec(m)?.events?.length);
    row.readAfterMidChange = timed(() => { setRec(chat[mid], { ...rec(chat[mid]) }); p.current(chat); }, { warm: 1, runs: 7 });
    // the world reading of the previous answer applied when the next player message is already in the chat (the barrier
    // of the turn path waits for it; the answer's record is replaced one message BEFORE the last player message)
    const lastUser = chat.findLastIndex((m) => m.is_user && !m.is_system);
    const prevReply = chat.findLastIndex((m, i) => i < lastUser && !m.is_user && rec(m)?.extraction);
    row.readAfterLateWorldReading = prevReply > 0 ? timed(() => { setRec(chat[prevReply], { ...rec(chat[prevReply]) }); p.current(chat); }, { warm: 1, runs: 7 }) : null;
    // the world reading of the LAST answer applied (no later message): resumes from the state before the player message
    const lastReply = chat.findLastIndex((m) => !m.is_user && rec(m)?.extraction);
    row.readAfterWorldReadingOfLastAnswer = lastReply > lastUser ? timed(() => { setRec(chat[lastReply], { ...rec(chat[lastReply]) }); p.current(chat); }, { warm: 1, runs: 9 }) : 'n/a (last answer is not behind the last player message)';
    // turn cards: first build of the 12 models, cached, after a change of the last answer
    const p2 = createProjection(); p2.current(chat);
    const t1 = performance.now(); p2.turns(chat, turnPairs(chat), build(chat)); row.turnCardsFirst = ms(performance.now() - t1);
    row.turnCardsCached = timed(() => p2.turns(chat, turnPairs(chat), build(chat)), { warm: 3, runs: 25 });
    row.turnPairsOnly = timed(() => turnPairs(chat), { warm: 3, runs: 25 });
    row.turnCardsAfterLastAnswerChange = timed(() => { last.mes += ' x'; p2.turns(chat, turnPairs(chat), build(chat)); }, { warm: 1, runs: 9 });
    row.stats = (({ reads, folds, full, resumed, checkpoints, memo }) => ({ reads, folds, full, resumed, checkpoints, memo }))(p.stats());
    rows.push(row);
}
const f = (v) => (v && typeof v === 'object' && 'median' in v ? `${v.median} ms (min ${v.min}, max ${v.max})` : typeof v === 'number' ? `${ms(v)} ms` : JSON.stringify(v));
for (const r of rows) { console.log(`\n== ${r.chat}: ${r.messages} messages, chat ${r.chatKB} KB, state ${r.stateKB} KB`); for (const [k, v] of Object.entries(r)) if (!['chat', 'messages', 'stateKB', 'chatKB'].includes(k)) console.log(`  ${k.padEnd(36)} ${f(v)}`); }
import fs from 'node:fs'; fs.writeFileSync(new URL('../out/perf843.json', import.meta.url), JSON.stringify({ node: process.version, rows }, null, 1));
