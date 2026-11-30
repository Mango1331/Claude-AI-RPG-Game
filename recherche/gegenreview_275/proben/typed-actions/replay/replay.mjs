// Differential replay (Q7): every player turn and every reply of archived chats is resolved again from the fold of its
// prefix with the archived model answers (record.plan.raw, record.extraction.raw), on the engine at <root>. The digest of
// each resulting record is written to <out>; two builds are compared by compare.mjs. Read-only on the chats.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const [root, out, ...files] = process.argv.slice(2);
const { loadProductContent } = await import(`${root}/tests/helpers.js`);
const { prepareGenerationAsync, processReplyAny, runExtraction } = await import(`${root}/src/v4/runtime.js`);
const { foldChat, rec } = await import(`${root}/src/host.js`);
const content = await loadProductContent();
const sha = (x) => createHash('sha1').update(typeof x === 'string' ? x : JSON.stringify(x)).digest('hex').slice(0, 12);
const VOLATILE = new Set(['ms', 'version', 'perf', 'build', 'wait_ms', 'engine_ms', 'folds', 'fold_ms']);
const norm = (v) => Array.isArray(v) ? v.map(norm) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => !VOLATILE.has(k)).map(([k, x]) => [k, norm(x)])) : v;
function loadChats(file) {
    const raw = file.endsWith('.gz') ? gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8');
    if (file.includes('scenarios.json')) return Object.entries(JSON.parse(raw).scenarios).map(([k, v]) => [k, v.chat]);
    if (file.includes('user20_270.json')) { const j = JSON.parse(raw); return [['u20', j.chat, j.answers]]; }
    const lines = raw.split('\n').filter(Boolean).map((l) => JSON.parse(l));
    return [[file.split('/').slice(-3).join('/'), lines.slice(1)]]; // the first line is the header
}
const fresh = (m) => { const extra = structuredClone(m.extra || {}); delete extra.avereth; delete extra.display_text; const x = structuredClone(m); x.extra = extra; delete x.avereth_unplayed; if (x.is_user) x.is_system = false; return x; };
const result = {};
for (const file of files) for (const [name, chat, answers] of loadChats(file)) {
    const turns = [];
    for (let i = 1; i < chat.length; i++) {
        const m = chat[i], r = rec(m);
        if (!r || m.avereth_inactive) continue;
        const prefix = chat.slice(0, i);
        let before;
        try { before = foldChat(prefix); } catch (e) { turns.push({ i, kind: 'fold-threw', err: String(e.message).slice(0, 200) }); continue; }
        const head = { i, user: !!m.is_user, text: String(m.mes).slice(0, 60), before: sha(norm(before.state)), failures: (before.failures || []).length };
        if (m.is_user) {
            const typed = !!m.extra?.avereth_action_input;
            const command = /^\s*#/.test(m.mes);
            const queue = [...(r.plan?.raw || []).map((c) => ({ purpose: 'plan', content: c })), ...((answers?.[i] || []).filter((a) => a.purpose === 'board'))];
            const calls = [], unexpected = [];
            const llm = async ({ purpose }) => {
                calls.push(purpose);
                const k = queue.findIndex((q) => purpose === q.purpose || (q.purpose === 'plan' && purpose.startsWith('plan')));
                if (k < 0) { unexpected.push(purpose); throw new Error(`no archived answer for ${purpose}`); }
                return queue.splice(k, 1)[0].content;
            };
            const c2 = [...structuredClone(prefix), fresh(m)];
            let res, err = null;
            try { res = await prepareGenerationAsync(c2, content, { type: 'normal', settings: {}, llm }); } catch (e) { err = String(e.message).slice(0, 200); }
            const nr = rec(c2[i]);
            const events = norm(nr?.events || []);
            turns.push({ ...head, kind: typed ? 'typed' : command ? 'command' : 'free', route: nr?.route, action: res?.action ?? null, err, calls, unexpected, action_error: nr?.action_error || null,
                types: (nr?.events || []).map((e) => e.t).join(','), resolved: (nr?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.type}:${e.d.status}${e.d.reason ? '(' + e.d.reason + ')' : ''}`).join('|'),
                digest: sha(events), lines: sha(norm((nr?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome?.actions || [])),
                archived: sha(norm(r.events || [])), panels: sha(res?.panels || []), notice: res?.notice || null });
        } else if (!m.is_user && !m.is_system && r.extraction?.raw) {
            const calls = [];
            const llm = async ({ purpose }) => { calls.push(purpose); if (purpose === 'extract') return JSON.stringify(r.extraction.raw); throw new Error(`no archived answer for ${purpose}`); };
            const c2 = [...structuredClone(prefix), fresh(m)];
            let err = null;
            try { const p = processReplyAny(c2, i, content, {}); if (p?.extract) await runExtraction(c2, i, content, llm); } catch (e) { err = String(e.message).slice(0, 200); }
            const nr = rec(c2[i]);
            turns.push({ ...head, kind: 'reply', err, calls, types: (nr?.events || []).map((e) => e.t).join(','), rejected: (nr?.events || []).filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.type || e.d.delta?.type}:${String(e.d.reason || e.d.why || '').slice(0, 60)}`).join('|'),
                digest: sha(norm(nr?.events || [])), archived: sha(norm(r.events || [])), status: nr?.extraction?.status || null });
        }
    }
    result[name] = turns;
    console.error(`${name}: ${turns.length} turns`);
}
fs.writeFileSync(out, JSON.stringify(result));
