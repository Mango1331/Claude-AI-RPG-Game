// A / C-offen / C-modified OpenRouter comparison (Avereth): one local metering pass-through in front of
// https://openrouter.ai/api/v1 for all runs of the experiment (guard v2).
//
// Each run reaches it under its own prefix: AVERETH_OPENROUTER_URL=http://127.0.0.1:<port>/r/<run key>/api/v1 (the
// SillyTavern custom endpoint of the game roles and the LLM test player alike). The guard forwards a request unchanged
// (same body, same fixed route) and
//   - keeps the whole experiment under its cap: every answered call's usage.cost (ledger, persisted) PLUS an upper estimate
//     for each call still in flight (not yet billed) PLUS the new call's own estimate must stay below cap - hardReserve;
//     and the key's authoritative usage (GET /api/v1/key) must have grown by less than cap - hardReserve since the start;
//   - ends runs only at a turn boundary: a test player's call (the start of a new turn) is refused (HTTP 402, the runner
//     stops the run cleanly as "player failure: provider rejected") once the experiment or the run's own share has less
//     than turnReserve left – the calls of a turn already begun keep the hard cap only;
//   - refuses every request off the fixed route (model z-ai/glm-5.3-flash, provider.order [wafer/us], allow_fallbacks
//     false, reasoning_effort low): no silent fallback to another model or provider;
//   - retries a 429/502/503/504 of the same request on the same route at most twice (logged);
//   - writes one ledger line per call (run, role, tokens, cost, provider, status, ms, id, estimate) and the request/response
//     bodies per run for the archive.
// Shares and reserves are read from <dir>/budget.json on every request (adjustable between seeds without a restart):
//   {"cap": 3.0, "hardReserve": 0.03, "turnReserve": 0.03, "shares": {"<run key>": 0.48, ...}}
// A run key without a share is refused. The API key never passes here in clear: the runner holds a dummy, the session's
// egress proxy injects the real credential for openrouter.ai.
//   NODE_USE_ENV_PROXY=1 node budget_guard2.mjs --port 8790 --dir <state dir>
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d = null) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const PORT = Number(opt('--port', 8790));
const DIR = path.resolve(opt('--dir', '.'));
const UPSTREAM = 'https://openrouter.ai/api/v1';
const MODEL = 'z-ai/glm-5.3-flash';
const PROVIDER = 'wafer/us';
const PRICE = { prompt: 0.042e-6, completion: 0.184e-6 }; // USD per token on this route (upper estimate only; the bill is usage.cost)
fs.mkdirSync(DIR, { recursive: true });
const LEDGER = path.join(DIR, 'ledger.jsonl');
const START = path.join(DIR, 'experiment_start.json');
const CONFIG = path.join(DIR, 'budget.json');
const bodiesOf = (run) => path.join(DIR, `bodies-${run}.jsonl`);

const config = () => JSON.parse(fs.readFileSync(CONFIG, 'utf8'));
const ledger = () => (fs.existsSync(LEDGER) ? fs.readFileSync(LEDGER, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
const spent = (rows, run = null) => rows.filter((r) => !run || r.run === run).reduce((a, r) => a + (Number(r.cost) || 0), 0);
const auth = (req) => ({ authorization: req.headers.authorization || 'Bearer sk-or-v1-dummy' });
const inflight = new Map(); // id -> {run, est}
let seq = 0;
const pending = (run = null) => [...inflight.values()].filter((x) => !run || x.run === run).reduce((a, x) => a + x.est, 0);

async function keyUsage(headers) {
    try {
        const r = await fetch(`${UPSTREAM}/key`, { headers });
        const j = await r.json();
        return Number(j?.data?.usage);
    } catch { return NaN; }
}
function routeProblem(body) {
    const p = [];
    if (body?.model !== MODEL) p.push(`model ${JSON.stringify(body?.model)} is not ${MODEL}`);
    const order = body?.provider?.order;
    if (!Array.isArray(order) || order.length !== 1 || order[0] !== PROVIDER) p.push(`provider.order ${JSON.stringify(order)} is not [${PROVIDER}]`);
    if (body?.provider?.allow_fallbacks !== false) p.push('provider.allow_fallbacks is not false');
    if (body?.reasoning_effort !== 'low') p.push(`reasoning_effort ${JSON.stringify(body?.reasoning_effort)} is not low`);
    return p;
}
const isPlayer = (body) => /You are a test player of "Avereth"/.test(String(body?.messages?.[0]?.content || ''));
function role(body) {
    if (isPlayer(body)) return 'player';
    const last = (body?.messages || []).map((m) => (typeof m.content === 'string' ? m.content : JSON.stringify(m.content))).join('\n').slice(-8000);
    if (/FACT REPORT REQUEST|FORMAT RULES \(schema-critical\)/.test(last) || /"deltas"/.test(last)) return 'extract?';
    if (/PLAN REQUEST|"commands"/.test(last)) return 'plan?';
    return 'narrator?';
}
/** An upper estimate of one call: its prompt (about 3 characters a token) and its whole completion budget. */
function estimate(body, raw) {
    const chars = raw.length;
    const maxOut = Number(body?.max_tokens || body?.max_completion_tokens) || 16000;
    return (chars / 3) * PRICE.prompt + maxOut * PRICE.completion;
}

let startUsage = null;
async function ensureStart(headers, cap) {
    if (startUsage !== null) return;
    if (fs.existsSync(START)) { startUsage = JSON.parse(fs.readFileSync(START, 'utf8')).usage; return; }
    const u = await keyUsage(headers);
    if (!Number.isFinite(u)) throw new Error('cannot read the key usage before the first call');
    startUsage = u;
    fs.writeFileSync(START, JSON.stringify({ usage: u, at: new Date().toISOString(), cap }) + '\n');
}
const send = (res, status, obj) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const raw = Buffer.concat(chunks);
    const m = req.url.match(/^\/r\/([A-Za-z0-9_.-]+)\/api\/v1(\/.*)?$/);
    if (!m) return send(res, 404, { error: { message: `budget guard: ${req.url} has no run prefix /r/<run>/api/v1` } });
    const run = m[1];
    const sub = m[2] || '';
    const headers = { ...auth(req), 'content-type': req.headers['content-type'] || 'application/json' };
    let id = null;
    try {
        if (req.method === 'GET') { // models list, key info: free; forwarded as they are
            const r = await fetch(`${UPSTREAM}${sub}`, { headers });
            res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'application/json' });
            res.end(Buffer.from(await r.arrayBuffer()));
            return;
        }
        if (req.method !== 'POST' || !/^\/chat\/completions\b/.test(sub)) return send(res, 404, { error: { message: `budget guard: ${req.method} ${sub} not served` } });
        let body;
        try { body = JSON.parse(raw.toString('utf8')); } catch { return send(res, 400, { error: { message: 'budget guard: body is not JSON' } }); }
        const cfg = config();
        await ensureStart(headers, cfg.cap);
        const rows = ledger();
        const share = cfg.shares?.[run];
        const est = estimate(body, raw);
        const player = isPlayer(body);
        const total = spent(rows) + pending(), mine = spent(rows, run) + pending(run);
        const usage = await keyUsage(headers);
        const keyDelta = Number.isFinite(usage) ? usage - startUsage : NaN;
        const route = routeProblem(body);
        const left = Math.min(cfg.cap - total, (share ?? 0) - mine);
        const why = route.length ? `route: ${route.join('; ')}`
            : !(share > 0) ? `run ${run} has no share in ${CONFIG}`
                : !Number.isFinite(keyDelta) ? 'key usage unreadable: no call without a verifiable budget'
                    : keyDelta + est + cfg.hardReserve >= cfg.cap ? `key usage grew by ${keyDelta.toFixed(4)} USD since the experiment start (cap ${cfg.cap})`
                        : total + est + cfg.hardReserve >= cfg.cap ? `experiment cap: billed+in flight ${total.toFixed(4)} + this call ${est.toFixed(4)} + reserve ${cfg.hardReserve} >= ${cfg.cap} USD`
                            : mine + est >= share ? `run ${run} share: ${mine.toFixed(4)} + this call ${est.toFixed(4)} >= ${share} USD`
                                : player && left - est < cfg.turnReserve ? `turn boundary: ${left.toFixed(4)} USD left for run ${run} (experiment or share), below the turn reserve ${cfg.turnReserve}: no new turn`
                                    : null;
        if (why) {
            fs.appendFileSync(LEDGER, JSON.stringify({ at: new Date().toISOString(), run, role: role(body), refused: why, cost: 0 }) + '\n');
            console.log(`[guard ${run}] REFUSED: ${why}`);
            return send(res, 402, { error: { message: `budget guard refused the call (${why})`, code: 402 } });
        }
        id = `${run}#${++seq}`;
        inflight.set(id, { run, est });
        const t0 = Date.now();
        let r, text, retries = 0;
        for (;;) {
            r = await fetch(`${UPSTREAM}/chat/completions`, { method: 'POST', headers, body: raw });
            text = await r.text();
            if (![429, 502, 503, 504].includes(r.status) || retries >= 2) break;
            retries += 1;
            console.log(`[guard ${run}] ${r.status} – same request again on the same route in ${retries * 4} s`);
            await wait(retries * 4000);
        }
        const ms = Date.now() - t0;
        let j = null;
        try { j = JSON.parse(text); } catch { /* an error page */ }
        const u = j?.usage || {};
        const row = {
            at: new Date().toISOString(), run, role: role(body), status: r.status, ms, retries,
            id: j?.id || null, model: j?.model || null, provider: j?.provider || null,
            prompt: u.prompt_tokens ?? null, completion: u.completion_tokens ?? null, reasoning: u.completion_tokens_details?.reasoning_tokens ?? null,
            cached: u.prompt_tokens_details?.cached_tokens ?? null, cost: Number(u.cost) || 0, est: Number(est.toFixed(6)), finish: j?.choices?.[0]?.finish_reason ?? null,
            max_tokens: body.max_tokens ?? null, key_delta_before: Number(keyDelta.toFixed(6)),
            error: r.ok ? null : String(j?.error?.message || text).slice(0, 300),
        };
        if (r.ok && j?.provider && j.provider !== 'Wafer') row.route_violation = `answered by ${j.provider}`;
        fs.appendFileSync(LEDGER, JSON.stringify(row) + '\n');
        inflight.delete(id);
        fs.appendFileSync(bodiesOf(run), JSON.stringify({ at: row.at, id: row.id, request: body, response: j ?? text }) + '\n');
        const after = ledger();
        console.log(`[guard ${run}] ${row.role} ${r.status} ${row.prompt}/${row.completion} tok ${row.cost.toFixed(6)} USD · run ${spent(after, run).toFixed(4)} · total ${spent(after).toFixed(4)} · ${ms} ms`);
        res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'application/json' });
        res.end(text);
    } catch (e) {
        if (id) inflight.delete(id);
        console.log(`[guard ${run}] error ${e?.message || e}`);
        send(res, 502, { error: { message: `budget guard: upstream error ${String(e?.message || e).slice(0, 200)}` } });
    }
});
server.listen(PORT, '127.0.0.1', () => console.log(`[guard] listening on http://127.0.0.1:${PORT}/r/<run>/api/v1 · config ${CONFIG} · ledger ${LEDGER}`));
