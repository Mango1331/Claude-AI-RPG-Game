// Differential replay (Q2, Q4): every recorded turn of a chat is played again offline on ONE build, with the answers the
// records themselves kept (plan.raw, extraction.raw). No provider call. Two builds run in two processes; the dumps are compared.
//
// Per player message u (record removed, the chat cut after it):   prepareGenerationAsync  -> llm requests, result, new record
// Per reply i after it:
//   path A "old record": the stored player record stays (as an older build wrote it), the reply is processed again
//   path B "fresh":      the reply is processed on the chat that holds the freshly resolved player record of THIS build
//
// Usage: node replay_dump.mjs <p270|p275> <out.json> <spec>...     spec = fixture:<name> | <path of a chat.jsonl(.gz)>
//        --full keeps the full texts (prompts, context) in the dump (for small sets); otherwise hashes and sizes only.
import fs from 'node:fs';
import { ROOTS, mod, productContent, loadJsonl, fixtures, canonical, sha, REPO } from './lib.mjs';

const argv = process.argv.slice(2);
const FULL = argv.includes('--full');
const LIMIT = Number((argv.find((a) => a.startsWith('--limit=')) || '').slice(8)) || 0; // per chat: the first and the last N recorded player turns
const [build, outFile, ...specs] = argv.filter((a) => !a.startsWith('--'));
const root = ROOTS[build];
const host = await mod(root, 'src/host.js');
const runtime = await mod(root, 'src/v4/runtime.js');
const content = await productContent(root);
// the product defaults of index.js DEFAULTS that reach the engine (identical keys on both builds)
const settings = { enabled: true, compactOutput: false, budget: 1400, rulesBudget: 800, recentTurns: 4, depth: 0, hud: 'closed', historyTurns: 4, stripTrackers: true, recoverReports: true, runtime: 'v4', planner: true, settingsRev: 2 };

const VOLATILE = new Set(['ms', 'perf', 'engine_ms', 'fold_ms', 'wait_ms']);
/** A record without what differs from run to run (times) and without the build stamp (reported separately). */
const norm = (x) => JSON.parse(JSON.stringify(x ?? null, (k, v) => (VOLATILE.has(k) ? undefined : v)));
const text = (s) => (FULL ? { sha: sha(String(s)), bytes: String(s).length, text: String(s) } : { sha: sha(String(s)), bytes: String(s).length });
const req = (call) => ({ purpose: call.purpose, temperature: call.temperature ?? null, maxTokens: call.maxTokens ?? null, messages: call.messages.map((m) => ({ role: m.role, ...text(m.content) })) });

function scriptedLlm(queues, calls) {
    return async (call) => {
        calls.push(req(call));
        const base = call.purpose.replace(/_(?:repair|recovery)$/, '');
        const q = queues[base];
        if (!q || !q.length) { calls.at(-1).unscripted = true; const e = new Error(`unscripted ${call.purpose}`); e.code = 'LLM_PROVIDER'; e.status = 400; e.retryable = false; throw e; }
        return q.shift();
    };
}
const recOut = (m) => { const r = host.rec(m); if (!r) return null; const { build: b, ...rest } = norm(r); return { build: b ?? null, record: rest }; };
const stateSha = (chat) => { const f = host.foldChat(chat); return { state: sha(canonical(f.state)), errors: f.errors.length, failures: f.failures.length }; };

async function playerTurn(chat, u) {
    const stored = host.rec(chat[u]);
    const a = structuredClone(chat.slice(0, u + 1));
    delete a[u].extra.avereth; delete a[u].extra.display_text;
    if (stored?.command) a[u].is_system = false; // SillyTavern marks a handled command line is_system afterwards
    const calls = [];
    const queues = { plan: [...(stored?.plan?.raw || [])] };
    let result, threw = null;
    try { result = await runtime.prepareGenerationAsync(a, content, { type: 'normal', settings, llm: scriptedLlm(queues, calls) }); }
    catch (e) { threw = String(e.message).slice(0, 300); }
    const out = { calls, threw, unscripted: calls.some((c) => c.unscripted), left: queues.plan.length };
    if (result) {
        const { context, panels, hud, loreKeys, block, ...rest } = result;
        out.result = { ...norm(rest), ...(context != null ? { context: text(typeof context === 'string' ? context : canonical(context)) } : {}), ...(panels ? { panels: text(panels.join('\n\n')) } : {}), ...(hud ? { hud: text(hud) } : {}), ...(loreKeys ? { loreKeys: text(canonical(loreKeys)) } : {}), ...(block ? { block: norm(block) } : {}) };
    }
    out.rec = recOut(a[u]);
    out.rec_sha = sha(canonical(out.rec?.record ?? null));
    out.after = stateSha(a);
    out.display = a[u].extra?.display_text ? text(a[u].extra.display_text) : null;
    return { out, chat: a };
}

async function replyTurn(chat, i, storedRec, storedMsg) {
    // chat: the prefix up to and including the reply i; the reply's record is removed, its stored text is the model's reply
    const b = chat;
    delete b[i].extra.avereth; delete b[i].extra.display_text;
    const out = {};
    try {
        const received = runtime.processReplyAny(b, i, content, { hud: 'closed' });
        out.received = norm(received);
        const er = runtime.extractionRequest(b, i, content);
        out.request = er ? { messages: er.messages.map((m) => ({ role: m.role, ...text(m.content) })), expectedKeys: er.expectedKeys ?? null, sceneRequired: er.sceneRequired ?? null, negotiation: !!er.negotiation } : null;
        if (received.extract) {
            const calls = [];
            const raw = storedRec?.extraction?.raw;
            const queues = { extract: raw != null ? [JSON.stringify(raw)] : [] };
            const ex = await runtime.runExtraction(b, i, content, scriptedLlm(queues, calls), { hud: 'closed' });
            out.extraction = norm(ex); out.calls = calls; out.unscripted = calls.some((c) => c.unscripted);
        }
    } catch (e) { out.threw = String(e.message).slice(0, 300); }
    out.rec = recOut(b[i]);
    out.rec_sha = sha(canonical(out.rec?.record ?? null));
    out.mes = text(b[i].mes);
    out.display = b[i].extra?.display_text ? text(b[i].extra.display_text) : null;
    out.after = stateSha(b);
    return out;
}

const fx = fixtures();
const result = { build, turns: {} };
let nPlayer = 0, nReply = 0;
for (const spec of specs) {
    const chat = spec.startsWith('fixture:') ? fx[spec.slice(8)].chat : loadJsonl(spec.startsWith('/') ? spec : `${REPO}/${spec}`);
    const name = spec.startsWith('/') ? spec.slice(REPO.length + 1) : spec;
    const turns = chat.map((m, u) => u).filter((u) => chat[u].is_user && host.rec(chat[u]) && !chat[u].avereth_inactive && !chat[u].avereth_unplayed);
    const chosen = new Set(LIMIT && turns.length > 2 * LIMIT ? [...turns.slice(0, LIMIT), ...turns.slice(-LIMIT)] : turns);
    for (let u = 0; u < chat.length; u++) {
        const m = chat[u], r = host.rec(m);
        if (!chosen.has(u)) continue;
        const key = `${name}#${u}`;
        const kind = m.extra?.avereth_action_input ? `typed:${m.extra.avereth_action_input.selection?.kind}/${m.extra.avereth_action_input.mode}` : r.command ? 'command' : r.plan ? 'planned' : (r.route || 'other');
        const entry = { kind, input: String(m.mes).slice(0, 80), stored_build: r.build ?? null, stored_events: (r.events || []).length };
        const p = await playerTurn(chat, u); nPlayer++;
        entry.player = p.out;
        // does the fresh record book the very events the stored record holds (the build that wrote it)?
        entry.player.same_as_stored = sha(canonical(norm(r.events || []))) === sha(canonical(p.out.rec?.record?.events ?? []));
        // the reply that followed: the next active narrator message before the next player message
        let i = -1;
        for (let k = u + 1; k < chat.length; k++) { if (chat[k].is_user && !chat[k].is_system) break; if (!chat[k].is_user && !chat[k].is_system && host.rec(chat[k])) { i = k; break; } }
        if (i > 0 && host.rec(chat[i])?.extraction) {
            const stored = host.rec(chat[i]);
            entry.reply_index = i; entry.reply_status = stored.extraction.status;
            entry.replyA = await replyTurn(structuredClone(chat.slice(0, i + 1)), i, stored); nReply++;
            entry.replyA.same_as_stored = sha(canonical(norm(stored.events || []))) === sha(canonical(entry.replyA.rec?.record?.events ?? []));
            // path B: the fresh player record of this build, then the same reply text
            const b = [...p.chat, ...structuredClone(chat.slice(u + 1, i + 1))];
            entry.replyB = await replyTurn(b, i, stored); nReply++;
        }
        result.turns[key] = entry;
    }
}
fs.writeFileSync(outFile, JSON.stringify(result));
console.log(`${build}: ${specs.length} chats, ${nPlayer} player turns, ${nReply} reply passes -> ${outFile}`);
