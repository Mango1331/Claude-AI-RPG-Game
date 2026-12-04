// A/B/C OpenRouter comparison (Avereth): a local metering pass-through in front of https://openrouter.ai/api/v1.
//
// The live runner's game roles (SillyTavern custom endpoint) and its LLM test player send their requests here
// (AVERETH_OPENROUTER_URL=http://127.0.0.1:<port>/api/v1). The guard forwards them unchanged and
//   - refuses every chat completion once the experiment's spend reaches its cap (HTTP 402, nothing forwarded):
//       ledger total (usage.cost of every answered call of the whole experiment, all variants, persisted)
//       + a reserve for one more call >= cap, or the run's own share is used up, or
//       the key's authoritative usage (GET /api/v1/key) has grown by >= cap since the experiment's first start;
//   - refuses a request that is not the fixed route (model z-ai/glm-5.3-flash, provider.order [wafer/us],
//     allow_fallbacks false, reasoning_effort low): no silent fallback to another model or provider;
//   - appends one ledger line per call (variant, role guess, tokens, cost, provider, status, ms, generation id) and
//     keeps request/response bodies in a per-run file for the archive.
// The API key never passes through here in clear: the runner holds a dummy, the session's egress proxy injects the
// real credential for openrouter.ai. Nothing is written outside --dir.
//
//   node budget_guard.mjs --port 8790 --dir <state dir> --variant A --cap 2.00 --share 0.60 [--reserve 0.02]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d = null) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const PORT = Number(opt('--port', 8790));
const DIR = path.resolve(opt('--dir', '.'));
const VARIANT = String(opt('--variant', 'probe'));
const CAP = Number(opt('--cap', 2));            // USD for the whole experiment (all variants)
const SHARE = Number(opt('--share', CAP));      // USD this variant may spend at most
const RESERVE = Number(opt('--reserve', 0.02)); // USD kept free for the call in flight
const UPSTREAM = 'https://openrouter.ai/api/v1';
const MODEL = 'z-ai/glm-5.3-flash';
const PROVIDER = 'wafer/us';
fs.mkdirSync(DIR, { recursive: true });
const LEDGER = path.join(DIR, 'ledger.jsonl');
const START = path.join(DIR, 'experiment_start.json');
const BODIES = path.join(DIR, `bodies-${VARIANT}.jsonl`);

const ledger = () => (fs.existsSync(LEDGER) ? fs.readFileSync(LEDGER, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
const spent = (rows, v = null) => rows.filter((r) => !v || r.variant === v).reduce((a, r) => a + (Number(r.cost) || 0), 0);
const auth = (req) => ({ authorization: req.headers.authorization || 'Bearer sk-or-v1-dummy' });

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

function role(body) {
    const msgs = body?.messages || [];
    const sys = String(msgs[0]?.content || '');
    const all = msgs.map((m) => (typeof m.content === 'string' ? m.content : JSON.stringify(m.content))).join('\n');
    if (/You are a test player of "Avereth"/.test(sys)) return 'player';
    if (/FACT REPORT REQUEST|deltas|"expected"/.test(all.slice(-6000)) && /FACT REPORT|extract/i.test(all.slice(-6000))) return 'extract?';
    if (/PLAN REQUEST|"commands"/.test(all.slice(-4000))) return 'plan?';
    return 'narrator?';
}

let startUsage = null;
async function ensureStart(headers) {
    if (fs.existsSync(START)) { startUsage = JSON.parse(fs.readFileSync(START, 'utf8')).usage; return; }
    const u = await keyUsage(headers);
    if (!Number.isFinite(u)) throw new Error('cannot read the key usage before the first call');
    startUsage = u;
    fs.writeFileSync(START, JSON.stringify({ usage: u, at: new Date().toISOString(), cap: CAP }) + '\n');
}

const send = (res, status, obj) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };

const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const raw = Buffer.concat(chunks);
    const sub = req.url.replace(/^\/api\/v1/, '');
    const headers = { ...auth(req), 'content-type': req.headers['content-type'] || 'application/json' };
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
        await ensureStart(headers);
        const rows = ledger();
        const total = spent(rows), mine = spent(rows, VARIANT);
        const usage = await keyUsage(headers);
        const keyDelta = Number.isFinite(usage) ? usage - startUsage : NaN;
        const route = routeProblem(body);
        const why = route.length ? `route: ${route.join('; ')}`
            : total + RESERVE >= CAP ? `experiment cap: ledger ${total.toFixed(4)} + reserve ${RESERVE} >= ${CAP} USD`
                : mine + RESERVE >= SHARE ? `variant ${VARIANT} share: ${mine.toFixed(4)} + reserve ${RESERVE} >= ${SHARE} USD`
                    : !Number.isFinite(keyDelta) ? 'key usage unreadable: no call without a verifiable budget'
                        : keyDelta + RESERVE >= CAP ? `key usage grew by ${keyDelta.toFixed(4)} USD since the experiment start (cap ${CAP})` : null;
        if (why) {
            fs.appendFileSync(LEDGER, JSON.stringify({ at: new Date().toISOString(), variant: VARIANT, refused: why, cost: 0 }) + '\n');
            console.log(`[guard ${VARIANT}] REFUSED: ${why}`);
            return send(res, 402, { error: { message: `budget guard refused the call (${why})`, code: 402 } });
        }
        const t0 = Date.now();
        const r = await fetch(`${UPSTREAM}/chat/completions`, { method: 'POST', headers, body: raw });
        const text = await r.text();
        const ms = Date.now() - t0;
        let j = null;
        try { j = JSON.parse(text); } catch { /* an error page */ }
        const u = j?.usage || {};
        const row = {
            at: new Date().toISOString(), variant: VARIANT, role: role(body), status: r.status, ms,
            id: j?.id || null, model: j?.model || null, provider: j?.provider || null,
            prompt: u.prompt_tokens ?? null, completion: u.completion_tokens ?? null, reasoning: u.completion_tokens_details?.reasoning_tokens ?? null,
            cached: u.prompt_tokens_details?.cached_tokens ?? null, cost: Number(u.cost) || 0, finish: j?.choices?.[0]?.finish_reason ?? null,
            max_tokens: body.max_tokens ?? null, key_delta_before: Number(keyDelta.toFixed(6)),
            error: r.ok ? null : String(j?.error?.message || text).slice(0, 300),
        };
        if (r.ok && j?.provider && j.provider !== 'Wafer') row.route_violation = `answered by ${j.provider}`;
        fs.appendFileSync(LEDGER, JSON.stringify(row) + '\n');
        fs.appendFileSync(BODIES, JSON.stringify({ at: row.at, id: row.id, request: body, response: j ?? text }) + '\n');
        console.log(`[guard ${VARIANT}] ${row.role} ${r.status} ${row.prompt}/${row.completion} tok ${row.cost.toFixed(6)} USD · variant ${(mine + row.cost).toFixed(4)} · total ${(total + row.cost).toFixed(4)} · ${ms} ms`);
        res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'application/json' });
        res.end(text);
    } catch (e) {
        console.log(`[guard ${VARIANT}] error ${e?.message || e}`);
        send(res, 502, { error: { message: `budget guard: upstream error ${String(e?.message || e).slice(0, 200)}` } });
    }
});
server.listen(PORT, '127.0.0.1', () => console.log(`[guard ${VARIANT}] listening on http://127.0.0.1:${PORT}/api/v1 · cap ${CAP} USD, share ${SHARE} USD · ledger ${LEDGER}`));
