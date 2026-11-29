// Offline fold measurement on the real engine code of a checkout (read-only; no provider call, nothing written to the
// checkout or the archive). Usage:
//   node measure.mjs <engine root> <testrun_10b> <src> [<src> ...]
// <src> is a path relative to testrun_10b: file.jsonl | file.jsonl.gz | archive.tar.gz::member | archive.zip::member
//
// What is called (all product code, unmodified):
//   host.foldChat(chat, end)            src/host.js:96     the fold every UI path uses today
//   host.foldBlock(fold)                src/host.js:148    "is this fold whole"
//   host.messageEvents / inputRecordError / rec            the per-message gates foldChat applies
//   state.applyEvent / emptyState / fold(events, base)     src/state.js:94 / :24 / :62
//   actionPrefix(chat)                  src/action_input.js:23   today's revision stamp of HUD selections
// The "incremental" variant below is a replica of foldChat's loop in THIS script (same gates, same applyEvent, same
// staged transaction) that additionally clones the state at reply boundaries; its result is compared with foldChat.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url';

const [root, runs, ...sources] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const [host, state, revisions, util, runtime, actionInput] = await Promise.all([
    mod('src/host.js'), mod('src/state.js'), mod('src/v4/revisions.js'), mod('src/util.js'), mod('src/v4/runtime.js'), mod('src/action_input.js'),
]);
const MAX = 1 << 30;
function load(src) {
    const [file, member] = src.split('::');
    const full = path.join(runs, file);
    let text;
    if (!member) text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(full)).toString('utf8') : fs.readFileSync(full, 'utf8');
    else {
        const buf = /\.zip$/.test(file) ? execFileSync('unzip', ['-p', full, member], { maxBuffer: MAX }) : execFileSync('tar', ['xzOf', full, member], { maxBuffer: MAX });
        text = /\.gz$/.test(member) ? zlib.gunzipSync(buf).toString('utf8') : buf.toString('utf8');
    }
    return text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);
}
const now = () => performance.now();
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };
function timed(fn, { warm = 10, runs = 5 } = {}) {
    for (let i = 0; i < warm; i++) fn();
    const ms = [];
    for (let i = 0; i < runs; i++) { const t = now(); fn(); ms.push(now() - t); }
    return { median: median(ms), min: Math.min(...ms), max: Math.max(...ms) };
}
const r2 = (x) => Math.round(x * 100) / 100;

/** foldChat's loop (src/host.js:96-141) with a hook after every message; uses the product's own gates and reducer. */
function foldWithSnapshots(chat, capture) {
    let s = state.emptyState();
    const failures = [];
    for (let i = 0; i < chat.length; i++) {
        if (revisions.activeMessage(chat[i])) {
            const invalid = host.inputRecordError(chat[i], i);
            if (invalid) { failures.push({ index: i, ...invalid }); break; }
            const events = host.messageEvents(chat[i]);
            if (events.some((e) => e.t.startsWith('party.') || e.t === 'combat.negotiation' || (e.t === 'decision.closed' && e.d.expect))) {
                const staged = util.clone(s);
                let failed = false;
                for (const e of events) { try { state.applyEvent(staged, e); } catch (err) { failures.push({ index: i, type: e.t, error: String(err.message) }); failed = true; break; } }
                if (failed) break;
                s = staged;
            } else {
                for (const e of events) { try { state.applyEvent(s, e); } catch (err) { failures.push({ index: i, type: e.t, error: String(err.message) }); } }
            }
        }
        capture?.(i, s);
    }
    return { state: s, failures };
}

const out = [];
for (const src of sources) {
    const chat = load(src);
    const row = { src, messages: chat.length };
    row.records = chat.filter((m) => Array.isArray(host.rec(m)?.events)).length;
    row.events_stored = chat.reduce((a, m) => a + (host.rec(m)?.events?.length || 0), 0);
    row.events_active = chat.reduce((a, m) => a + host.messageEvents(m).length, 0);
    row.inactive = chat.filter((m) => !revisions.activeMessage(m)).length;
    row.start_build = runtime.campaignStart(chat)?.engine_version || null;
    row.support = runtime.campaignSupport(chat)?.reason || 'supported';
    const whole = host.foldChat(chat);
    row.fold_failures = whole.failures.length;
    row.first_failure = whole.failures[0] ? `${whole.failures[0].index}:${whole.failures[0].type}:${String(whole.failures[0].error).slice(0, 80)}` : null;
    row.turn = whole.state.turn; row.mode = whole.state.mode;
    row.event_types = [...new Set(chat.flatMap((m) => host.messageEvents(m).map((e) => e.t)))].length;

    // 1) one full fold of the whole chat
    row.full_fold_ms = timed(() => host.foldChat(chat));

    // 2) the last 12 active replies that carry a record (the prototype's selection, src/ui01/turncard.js:78)
    const replies = [];
    for (let i = chat.length - 1; i >= 0 && replies.length < 12; i--) if (!chat[i].is_user && !chat[i].is_system && host.rec(chat[i]) && revisions.activeMessage(chat[i])) replies.push(i);
    replies.reverse();
    const userOf = (i) => { let u = i - 1; while (u >= 0 && !chat[u]?.is_user) u--; return u; };
    row.replies = replies.length; row.reply_range = [replies[0], replies.at(-1)];
    row.after_only_12_ms = timed(() => { for (const i of replies) host.foldChat(chat, i + 1); });
    row.before_after_24_ms = timed(() => { for (const i of replies) { host.foldChat(chat, Math.max(0, userOf(i))); host.foldChat(chat, i + 1); } });

    // 3) one pass with a snapshot at reply boundaries
    const isReply = (i) => !chat[i].is_user && !chat[i].is_system && !!host.rec(chat[i]) && revisions.activeMessage(chat[i]);
    row.pass_no_snapshot_ms = timed(() => foldWithSnapshots(chat, null));
    // the per-message gates alone (activeMessage, inputRecordError, messageEvents: text hashes), no reducer
    row.gates_only_ms = timed(() => { for (let i = 0; i < chat.length; i++) if (revisions.activeMessage(chat[i]) && !host.inputRecordError(chat[i], i)) host.messageEvents(chat[i]); });
    const want = new Set(replies);
    // the boundaries a before/after card of the 12 turns needs: before each player message and after each reply
    const want24 = new Set([...replies, ...replies.map((i) => userOf(i) - 1)]);
    row.boundaries_24 = want24.size;
    row.pass_snap24_structured_ms = timed(() => foldWithSnapshots(chat, (i, s) => { if (want24.has(i)) structuredClone(s); }));
    row.pass_snap12_structured_ms = timed(() => foldWithSnapshots(chat, (i, s) => { if (want.has(i)) structuredClone(s); }));
    row.pass_snapAll_structured_ms = timed(() => foldWithSnapshots(chat, (i, s) => { if (isReply(i)) structuredClone(s); }));
    row.pass_snapAll_json_ms = timed(() => foldWithSnapshots(chat, (i, s) => { if (isReply(i)) JSON.parse(JSON.stringify(s)); }));
    row.all_replies = chat.filter((_, i) => isReply(i)).length;

    // equivalence of the replica with the product fold: final state and each of the 12 boundaries
    const snaps = new Map(), sizes = [];
    const pass = foldWithSnapshots(chat, (i, s) => { if (isReply(i)) { sizes.push([i, JSON.stringify(s).length]); if (want.has(i)) snaps.set(i, structuredClone(s)); } });
    row.replica_equal_final = JSON.stringify(pass.state) === JSON.stringify(whole.state);
    row.replica_equal_boundaries = replies.every((i) => JSON.stringify(snaps.get(i)) === JSON.stringify(host.foldChat(chat, i + 1).state));

    // state size and clone cost at the end, and its growth
    const final = whole.state;
    const json = JSON.stringify(final);
    row.state_json_chars = json.length;
    row.state_json_utf8_bytes = Buffer.byteLength(json);
    row.state_size_first_mid_last = [sizes[0]?.[1], sizes[Math.floor(sizes.length / 2)]?.[1], sizes.at(-1)?.[1]];
    row.clone_structured_ms = timed(() => structuredClone(final), { warm: 5, runs: 15 });
    row.clone_json_ms = timed(() => JSON.parse(JSON.stringify(final)), { warm: 5, runs: 15 });
    row.stringify_ms = timed(() => JSON.stringify(final), { warm: 5, runs: 15 });
    row.top_keys = Object.entries(final).map(([k, v]) => [k, JSON.stringify(v)?.length || 0]).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, n]) => `${k}:${n}`);

    // 4) extending a snapshot by one turn with the product's own fold(events, base) (src/state.js:62: clones base once)
    const steps = [];
    for (let k = 1; k < replies.length; k++) {
        const from = replies[k - 1], to = replies[k];
        const events = [];
        for (let i = from + 1; i <= to; i++) if (revisions.activeMessage(chat[i])) events.push(...host.messageEvents(chat[i]));
        const base = snaps.get(from);
        let equal = null;
        try { equal = JSON.stringify(state.fold(events, base)) === JSON.stringify(snaps.get(to)); } catch (e) { equal = `throws: ${String(e.message).slice(0, 60)}`; }
        const t = timed(() => { try { state.fold(events, base); } catch { /* measured anyway */ } }, { warm: 5, runs: 5 });
        // the same step split: the clone of the base, then the reducer alone on that private copy
        const c = [], a = [];
        for (let n = 0; n < 8; n++) { let t0 = now(); const copy = util.clone(base); const t1 = now(); try { for (const e of events) state.applyEvent(copy, e); } catch { /* measured anyway */ } const t2 = now(); if (n >= 3) { c.push(t1 - t0); a.push(t2 - t1); } }
        steps.push({ events: events.length, ms: t.median, clone: median(c), apply: median(a), equal });
    }
    row.incremental_turn_ms = { median: r2(median(steps.map((x) => x.ms))), max: r2(Math.max(...steps.map((x) => x.ms))), clone_median: r2(median(steps.map((x) => x.clone))), apply_median: r2(median(steps.map((x) => x.apply))), apply_max: r2(Math.max(...steps.map((x) => x.apply))), events_median: median(steps.map((x) => x.events)), all_equal: steps.every((x) => x.equal === true), not_equal: steps.filter((x) => x.equal !== true).map((x) => x.equal) };

    // 5) today's revision stamp over the whole chat (canonical JSON + hash32), and the raw chat size it serializes
    row.actionPrefix_ms = timed(() => actionInput.actionPrefix(chat));
    row.chat_json_chars = JSON.stringify(chat).length;

    // 6) what the browser itself recorded while these turns were played (rec.perf of player messages, runtime.js:832)
    const perf = chat.map((m) => host.rec(m)?.perf).filter((p) => p && Number.isFinite(p.folds));
    row.recorded_perf = perf.length ? { turns: perf.length, folds_median: median(perf.map((p) => p.folds)), folds_max: Math.max(...perf.map((p) => p.folds)), fold_ms_median: median(perf.map((p) => p.fold_ms)), fold_ms_last12_median: median(perf.slice(-12).map((p) => p.fold_ms)), ms_per_fold_last12: r2(median(perf.slice(-12).filter((p) => p.folds).map((p) => p.fold_ms / p.folds))) } : null;

    for (const k of Object.keys(row)) if (row[k] && typeof row[k] === 'object' && 'median' in row[k] && 'min' in row[k]) row[k] = { median: r2(row[k].median), min: r2(row[k].min), max: r2(row[k].max) };
    out.push(row);
    console.log(JSON.stringify(row, null, 1));
}
if (process.env.MEASURE_OUT) fs.writeFileSync(process.env.MEASURE_OUT, JSON.stringify({ node: process.version, engine: util.ENGINE_VERSION, rows: out }, null, 1));
