// Reviewer probe (read-only): the projection of d853050e on the LONGEST archived chat (plan §7/§9: guild-warrior, 843
// messages), which tools/ui_perf.mjs of the product does not measure (it takes the longest chat of tests/replay/modern).
// usage: node perf843.mjs <engine root> <chat.jsonl(.gz)> [label]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { performance } from 'node:perf_hooks';

const [root, file, label = path.basename(file)] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat } = await mod('src/host.js');
const { createProjection } = await mod('src/ui/projection.js');
const { actionPrefix, availableActions } = await mod('src/action_input.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const { statusModel } = await mod('src/ui/model/status.js');
const { tabStates } = await mod('src/ui/view/hub.js');
const { travelOptions } = await mod('src/v4/travel_options.js');
const { backgroundCandidates } = await mod('src/ui/model/background.js');
const { loadProductContent } = await mod('tests/helpers.js');
const content = await loadProductContent();

const text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8');
const original = text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);

const ms = (x) => Math.round(x * 100) / 100;
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
const timeN = (f, n = 5) => { const out = []; let v; for (let i = 0; i < n; i++) { const t = performance.now(); v = f(); out.push(performance.now() - t); } return [v, median(out), Math.min(...out), Math.max(...out)]; };
const time1 = (f) => { const t = performance.now(); const v = f(); return [v, performance.now() - t]; };

let calls = 0, folded = 0, fullCalls = 0;
const fold = (chat, end = chat.length, start = null) => { calls++; if (!start) fullCalls++; folded += end - (start?.index ?? 0); return foldChat(chat, end, start); };
const take = () => { const v = { calls, fullCalls, folded }; calls = 0; folded = 0; fullCalls = 0; return v; };

const out = { chat: label, messages: original.length };
const [fullFold, fullMed, fullMin, fullMax] = timeN(() => foldChat(original), 5);
out.fullFold = { medianMs: ms(fullMed), minMs: ms(fullMin), maxMs: ms(fullMax), failures: fullFold.failures.length, errors: fullFold.errors.length, stateKB: Math.round(JSON.stringify(fullFold.state).length / 1024) };
const [, apMed] = timeN(() => actionPrefix(original), 5);
out.actionPrefixMs = ms(apMed);

const lastUser = original.findLastIndex((m) => m.is_user);
const chat = structuredClone(original.slice(0, lastUser));
const p = createProjection({ fold });
let r;
[r, out.firstReadMs] = time1(() => p.current(chat)); out.firstReadMs = ms(out.firstReadMs); out.firstRead = take();
// the cached read: the stamp comparison of every message
const [, cMed, cMin, cMax] = timeN(() => p.current(chat), 200);
out.cachedRead = { medianMs: ms(cMed), minMs: ms(cMin), maxMs: ms(cMax), ...take() };
// the revision stamp: first (actionPrefix) and cached
let t; [, t] = time1(() => p.revision(chat)); out.revisionFirstMs = ms(t);
const [, rvMed] = timeN(() => p.revision(chat), 50); out.revisionCachedMs = ms(rvMed); take();
// one refresh of the hub's models as the composer does it (about ten state reads plus the models)
const refreshOnce = () => {
    let s;
    for (let i = 0; i < 10; i++) s = p.current(chat).state;
    availableActions(s, content);
    const tr = travelOptions(s, content);
    const sm = s.meta?.started && s.entities?.pc?.sheet ? statusModel(s, content) : null;
    tabStates(s, content, { travel: tr.options.filter((o) => !o.disabled).length, travelBlocked: tr.blocked || null, trade: 0 });
    backgroundCandidates(s, content, {});
    return sm;
};
let hubErr = null;
try { const [, hMed, hMin, hMax] = timeN(refreshOnce, 20); out.hubRefresh = { medianMs: ms(hMed), minMs: ms(hMin), maxMs: ms(hMax) }; } catch (e) { hubErr = String(e.message); out.hubRefresh = { error: hubErr }; }
take();
// turn cards of the last 12 turns: first and cached
const build = (c) => (b, a, u, rr) => turnChanges(b, a, c[u].extra?.avereth || null, c[rr].extra?.avereth || null, content);
try {
    [, t] = time1(() => p.turns(chat, turnPairs(chat), build(chat))); out.turnCardsFirst = { ms: ms(t), pairs: turnPairs(chat).length, ...take() };
    [, t] = time1(() => p.turns(chat, turnPairs(chat), build(chat))); out.turnCardsCached = { ms: ms(t), ...take() };
} catch (e) { out.turnCards = { error: String(e.message) }; take(); }
// one further turn: the player message, then its answer (two reads, as the host sees two changed states at least)
chat.push(structuredClone(original[lastUser]));
[, t] = time1(() => p.current(chat)); out.afterPlayerMessage = { ms: ms(t), ...take() };
chat.push(...structuredClone(original.slice(lastUser + 1)));
[, t] = time1(() => { p.current(chat); try { p.turns(chat, turnPairs(chat), build(chat)); } catch { /* old records */ } }); out.afterAnswer = { ms: ms(t), ...take() };
out.sameAsFullAfterTurn = p.verify(chat).same; take();
// a swipe of the last answer
const last = chat.length - 1, swiped = structuredClone(chat[last]);
swiped.swipe_id = (swiped.swipe_id ?? 0) + 1; swiped.mes = `${swiped.mes} `; swiped.extra = { ...swiped.extra, avereth: swiped.extra?.avereth ? { ...swiped.extra.avereth } : undefined };
chat[last] = swiped;
[, t] = time1(() => p.current(chat)); out.swipeLast = { ms: ms(t), ...take() };
out.sameAsFullAfterSwipe = p.verify(chat).same; take();
// an edit in the middle
const mid = chat.findIndex((m, i) => i >= Math.floor(chat.length / 2) && !m.is_user && m.extra?.avereth);
if (mid > 0) {
    chat[mid] = { ...chat[mid], mes: `${chat[mid].mes} (edited)`, extra: { ...chat[mid].extra, avereth: { ...chat[mid].extra.avereth } } };
    [, t] = time1(() => p.current(chat)); out.editMiddle = { at: mid, ms: ms(t), ...take() };
    out.sameAsFullAfterEdit = p.verify(chat).same; take();
}
// what the projection holds (the head, the checkpoints, the stamps, the turn models)
const st = p.stats();
out.held = { checkpoints: st.checkpoints, memo: st.memo, headStateKB: Math.round(JSON.stringify(p.current(chat).state).length / 1024) };
out.heldEstimateKB = out.held.headStateKB * (1 + st.checkpoints.length);
out.stats = { reads: st.reads, folds: st.folds, full: st.full, resumed: st.resumed };
console.log(JSON.stringify(out, null, 1));
