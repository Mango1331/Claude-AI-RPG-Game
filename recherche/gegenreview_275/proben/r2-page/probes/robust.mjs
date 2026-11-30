// Task 4 (robustness): every model and view for EVERY prefix state of archived chats: exceptions, output sizes, time.
//   node robust.mjs <out.json> [--cstep N] [--freeze] <chat> [<chat> ...]     chat: sc:<scenario> | user20 | path relative to the repository
// Per prefix: every pure model and view of the hub, the map, the background candidates (renderPure, with the second-step
// variants); the turn card of every turn that ends there; on every N-th prefix (and the first 12 and the last) the real
// composer with all panes opened. --freeze: the state handed to the models is deep-frozen (a write throws).
import fs from 'node:fs';
import { load, scenarios, user20, loadJsonl, prefixStates, renderPure, fmtErr, deepFreeze } from './lib.mjs';
import { mountComposer, PANES } from './composer_harness.mjs';
const args = process.argv.slice(2);
const outFile = args.shift();
let cstep = 10, freeze = false;
const names = [];
while (args.length) { const a = args.shift(); if (a === '--cstep') cstep = Number(args.shift()); else if (a === '--freeze') freeze = true; else names.push(a); }
const L = await load();
const SC = scenarios();
const chatOf = (name) => (name.startsWith('sc:') ? SC[name.slice(3)].chat : name === 'user20' ? user20().chat : loadJsonl(name));
const pct = (xs, p) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : 0; };
const r1 = (x) => Math.round(x * 10) / 10;
const result = { freeze, cstep, chats: [], errors: {} };
const err = (key, where, reachable) => { const e = (result.errors[key] ||= { n: 0, reachable: 0, first: where, firstReachable: null }); e.n++; if (reachable) { e.reachable++; e.firstReachable ||= where; } };
const perProducer = new Map();
for (const name of names) {
    const chat = chatOf(name);
    const pairs = L.turncard.turnPairs(chat, 1e9);
    const byEnd = new Map(pairs.map(([u, r]) => [r + 1, [u, r]]));
    const needBefore = new Set(pairs.map(([u]) => u));
    const beforeStates = new Map();
    const row = { name, messages: chat.length, prefixes: 0, started: 0, creation: 0, fights: 0, deadStates: 0, pureMs: [], bytes: [], composerMs: [], composerMounts: 0, cards: 0, cardMs: [], maxBytes: 0, maxAt: null, failures: 0 };
    for (const { end, state, failures } of prefixStates(L.host, chat)) {
        row.prefixes++;
        if (failures.length) row.failures++;
        const prefix = chat.slice(0, end);
        const reachable = L.host.hasCampaign(prefix);
        if (state.meta?.started) row.started++;
        if (state.mode === 'creation') row.creation++;
        if (state.encounter) row.fights++;
        if (state.entities?.pc?.status === 'dead') row.deadStates++;
        if (needBefore.has(end)) beforeStates.set(end, state);
        const s = freeze ? deepFreeze(structuredClone(state)) : state;
        const where = `${name}@${end}`;
        const t0 = performance.now();
        const out = renderPure(L, s);
        row.pureMs.push(performance.now() - t0);
        let bytes = 0;
        for (const o of out) {
            const p = perProducer.get(o.name) || { n: 0, ms: [], maxBytes: 0 };
            p.n++; p.ms.push(o.ms); if (o.html) { p.maxBytes = Math.max(p.maxBytes, o.html.length); bytes += o.html.length; }
            perProducer.set(o.name, p);
            if (o.error) err(`${o.name}: ${fmtErr(o.error)}`, where, reachable);
        }
        row.bytes.push(bytes);
        if (bytes > row.maxBytes) { row.maxBytes = bytes; row.maxAt = end; }
        // the turn card of the turn that ends here
        const pair = byEnd.get(end);
        if (pair) {
            const [u, r] = pair, before = beforeStates.get(u);
            beforeStates.delete(u);
            if (before) {
                const t1 = performance.now();
                try { const html = L.turncard.turnCardHtml(L.changes.turnChanges(freeze ? deepFreeze(structuredClone(before)) : before, s, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, L.content)); if (html) row.cards++; }
                catch (e) { err(`turnCard: ${fmtErr(e)}`, `${name} turn ${u}/${r}`, true); }
                row.cardMs.push(performance.now() - t1);
            }
        }
        // the real composer (hub, travel pane, party pane, trade pane) on this state
        if (reachable && (end % cstep === 0 || end <= 12 || end === chat.length)) {
            const c = await mountComposer(L, { getState: () => s, chat: prefix });
            row.composerMounts++;
            const t2 = performance.now();
            try { c.api.refresh(); } catch (e) { err(`composer.refresh: ${fmtErr(e)}`, where, true); }
            row.composerMs.push(performance.now() - t2);
            for (const p of PANES) {
                try { if (!c.openTab(p)) continue; if (p === 'party') c.dom.document.getElementById('avereth-party-panel').ontoggle?.(); if (p === 'trade') c.dom.document.getElementById('avereth-trade').ontoggle?.(); }
                catch (e) { err(`composer pane ${p}: ${fmtErr(e)}`, where, true); }
            }
            try { c.api.refresh(); } catch (e) { err(`composer.refresh(2): ${fmtErr(e)}`, where, true); }
        }
    }
    const sum = { name, messages: row.messages, prefixes: row.prefixes, started: row.started, creation: row.creation, fights: row.fights, dead: row.deadStates, foldFailurePrefixes: row.failures,
        pure_ms_p50: r1(pct(row.pureMs, 0.5)), pure_ms_p95: r1(pct(row.pureMs, 0.95)), pure_ms_max: r1(Math.max(0, ...row.pureMs)), html_bytes_p50: pct(row.bytes, 0.5), html_bytes_max: row.maxBytes, html_max_at: row.maxAt,
        composer_mounts: row.composerMounts, composer_refresh_ms_p50: r1(pct(row.composerMs, 0.5)), composer_refresh_ms_max: r1(Math.max(0, ...row.composerMs)), turns: pairs.length, cards: row.cards, card_ms_max: r1(Math.max(0, ...row.cardMs)) };
    result.chats.push(sum);
    console.log(JSON.stringify(sum));
}
result.producers = Object.fromEntries([...perProducer.entries()].map(([k, p]) => [k, { n: p.n, ms_p50: r1(pct(p.ms, 0.5)), ms_p95: r1(pct(p.ms, 0.95)), ms_max: r1(Math.max(...p.ms)), max_bytes: p.maxBytes }]));
fs.writeFileSync(outFile, JSON.stringify(result, null, 1));
const keys = Object.keys(result.errors);
console.log(`TOTAL prefixes ${result.chats.reduce((a, c) => a + c.prefixes, 0)}; composer mounts ${result.chats.reduce((a, c) => a + c.composer_mounts, 0)}; turn cards ${result.chats.reduce((a, c) => a + c.cards, 0)} of ${result.chats.reduce((a, c) => a + c.turns, 0)} turns; distinct exceptions ${keys.length}`);
for (const k of keys) console.log(`  x${result.errors[k].n} (reachable ${result.errors[k].reachable}) first ${result.errors[k].first}${result.errors[k].firstReachable ? ` firstReachable ${result.errors[k].firstReachable}` : ''}: ${k}`);
