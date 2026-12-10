// Mechanik-Naturtest 10.12.2026 (continuation of the Architektur-Naturtest): the same guard, one global guard for every
// process and campaign of this order (new billing start, new ledger; nothing carried over from the earlier order).
// Change against the earlier order (documented in the report): an explicit provider refusal BEFORE generation (HTTP 429
// or 503 whose JSON body is an error object without id, choices or usage) is booked with cost 0 instead of holding its
// estimate. In the earlier order 214 such refusals held 0.45 USD that the key counter never billed (billing_final.json:
// key delta 2.312 vs. counted 2.772). Every other unclear result (transport error, error page, 5xx with a body that is not
// such an error object, a 200 without usage.cost) still holds its estimate; the key-usage check stays the ground truth.
// Original header:
// Naturtest 10.12.2026 (Architektur-Naturtest): the K1 lab's guard (from OPT budget_guard2.mjs), one global guard for
// every process and campaign of the order. Changes: operative cap at most 2.95 USD (order limit 3.00 USD, reserve 0.05),
// optional group caps (phase budgets, flexible), roles read like tools/st_live/live/calls.mjs roleOf (incl. the
// emergency extraction), and the queue wait passed through. Original request and response indexed by attempt.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d = null) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const PORT = Number(opt('--port', 8791));
const DIR = path.resolve(opt('--dir', '.'));
// GUARD_UPSTREAM only for the free Phase-0 check against a local fake (faults/guard_fake.mjs); live runs never set it
const UPSTREAM = process.env.GUARD_UPSTREAM || 'https://openrouter.ai/api/v1';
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
const spent = (rows, run = null) => rows.filter((r) => !run || r.run === run).reduce((a, r) => a + (r.cost ?? r.hold ?? 0), 0);
const auth = () => ({ authorization: 'Bearer ' + process.env.OPENROUTER_API_KEY });
if (!process.env.OPENROUTER_API_KEY) throw new Error('upstream key missing');
const OPEN = path.join(DIR, 'inflight.json');
const HALT = path.join(DIR, 'halt.json');
const inflight = new Map(fs.existsSync(OPEN) ? JSON.parse(fs.readFileSync(OPEN)) : []);
const persistOpen = () => { fs.writeFileSync(OPEN + '.tmp',JSON.stringify([...inflight])); fs.renameSync(OPEN + '.tmp', OPEN); }; // id -> {run, est}
let seq = Date.now();
const pending = (run = null) => [...inflight.values()].filter((x) => !run || x.run === run).reduce((a, x) => a + x.est, 0);

async function keyUsage(headers) {
    try {
        const r = await fetch(`${UPSTREAM}/key`, { headers });
        const j = await r.json();
        return r.ok && typeof j?.data?.usage === 'number' ? j.data.usage : NaN;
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
const isPlayer = (body) => /You are a (?:human )?test player of "Avereth"/.test(String(body?.messages?.[0]?.content || ''));
// calls.mjs roleOf of the experiment branch, plus the emergency contract and repairs
function role(body) {
    const msgs = Array.isArray(body?.messages) ? body.messages : [];
    const sys = String(msgs[0]?.content ?? '');
    if (isPlayer(body)) return 'player';
    if (msgs[0]?.content === 'Reply with the single word OK.' || (msgs.length === 1 && /single word OK/.test(String(msgs[0]?.content)))) return 'preflight';
    const repair = msgs.some((m) => m.role === 'assistant') || msgs.length > 2 && msgs[0]?.role === 'system' && msgs.slice(2).some((m) => m.role === 'user');
    if (sys.startsWith('Name new fantasy')) return repair ? 'forge_repair' : 'forge';
    if (sys.startsWith('You are the intent planner')) return repair ? 'plan_repair' : 'plan';
    if (sys.startsWith('You are the command interpreter')) return (sys.includes('Actions with skills, in fights and on things') ? 'plan' : 'interpret') + (repair ? '_repair' : '');
    if (sys.startsWith('You read one reply of a text RPG narrator and report')) {
        const emergency = sys.length < 15000; // the emergency contract (src/v4/extract.js emergencyVocab) is ~8.7k chars, the full one ~36k
        return (emergency ? 'extract_emergency' : 'extract') + (repair ? '_repair' : '');
    }
    if (sys.startsWith('You read one reply of a text RPG narrator')) return 'extract_surrender';
    if (sys.startsWith("You write the official contracts on an Adventurers' Guild board")) return repair ? 'board_repair' : 'board';
    if (msgs.some((m) => String(m.content ?? '').startsWith('[AVERETH ENGINE'))) return 'narrator';
    return 'other';
}
// One token per UTF-8 byte is a conservative input bound for these text-only conversations.
function estimate(body, raw) {
    const limit = body.max_tokens ?? body.max_completion_tokens;
    return (raw.length + 32 * (body.messages?.length || 0) + 2048) * PRICE.prompt + limit * PRICE.completion;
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
        if (req.method === 'GET' && sub === '/models') { // models list, key info: free; forwarded as they are
            const r = await fetch(`${UPSTREAM}${sub}`, { headers });
            res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'application/json' });
            res.end(Buffer.from(await r.arrayBuffer()));
            return;
        }
        if (req.method !== 'POST' || sub !== '/chat/completions') return send(res, 404, { error: { message: `budget guard: ${req.method} ${sub} not served` } });
        let body;
        try { body = JSON.parse(raw.toString('utf8')); } catch { return send(res, 400, { error: { message: 'budget guard: body is not JSON' } }); }
        const cfg = config();
        await ensureStart(headers, cfg.cap);
        const usage = await keyUsage(headers);
        // No await from here until the reservation is persisted.
        const rows = ledger();
        const share = cfg.shares?.[run];
        const group = cfg.runGroup?.[run], groupCap = group ? cfg.groups?.[group] : null;
        const groupSpent = group ? Object.entries(cfg.runGroup).filter(([, g]) => g === group).reduce((a, [r]) => a + spent(rows, r) + pending(r), 0) : 0;
        const est = estimate(body, raw);
        const player = isPlayer(body);
        const total = spent(rows) + pending(), mine = spent(rows, run) + pending(run);
        const keyDelta = Number.isFinite(usage) ? usage - startUsage : NaN;
        const route = routeProblem(body);
        const left = Math.min(cfg.cap - cfg.hardReserve - total, (share ?? 0) - mine, group ? groupCap - groupSpent : Infinity);
        const limit = body.max_tokens ?? body.max_completion_tokens;
        const why = fs.existsSync(HALT) ? 'billing or route audit requires review'
            : !(cfg.cap > 0) || cfg.cap > 2.95 || !(cfg.hardReserve >= 0.03) || !(cfg.turnReserve >= 0) ? 'invalid cap (operative cap must be <= 2.95 USD, reserve >= 0.03)'
            : group && !(groupCap > 0) ? `group ${group} of run ${run} has no cap`
            : !Number.isInteger(limit) || limit < 1 || limit > 943718 || body.stream === true ? 'unsupported output contract'
            : route.length ? `route: ${route.join('; ')}`
            : !(share > 0) ? `run ${run} has no share in ${CONFIG}`
                : !Number.isFinite(keyDelta) ? 'key usage unreadable: no call without a verifiable budget'
                    : keyDelta + pending() + est + cfg.hardReserve >= cfg.cap ? `key usage grew by ${keyDelta.toFixed(4)} USD since the experiment start (cap ${cfg.cap})`
                        : total + est + cfg.hardReserve >= cfg.cap ? `experiment cap: billed+in flight ${total.toFixed(4)} + this call ${est.toFixed(4)} + reserve ${cfg.hardReserve} >= ${cfg.cap} USD`
                            : mine + est >= share ? `run ${run} share: ${mine.toFixed(4)} + this call ${est.toFixed(4)} >= ${share} USD`
                            : group && groupSpent + est >= groupCap ? `group ${group}: ${groupSpent.toFixed(4)} + this call ${est.toFixed(4)} >= ${groupCap} USD`
                                : player && left - est < cfg.turnReserve ? `turn boundary: ${left.toFixed(4)} USD left for run ${run} (experiment or share), below the turn reserve ${cfg.turnReserve}: no new turn`
                                    : null;
        if (why) {
            fs.appendFileSync(LEDGER, JSON.stringify({ at: new Date().toISOString(), run, group: group || null, role: role(body), refused: why, cost: 0 }) + '\n');
            console.log(`[guard ${run}] REFUSED: ${why}`);
            return send(res, 402, { error: { message: `budget guard refused the call (${why})`, code: 402 } });
        }
        id = `${run}#${++seq}`;
        inflight.set(id, { run, est });
        persistOpen();
        fs.appendFileSync(bodiesOf(run), JSON.stringify({ at:new Date().toISOString(), attempt:id, request:body }) + '\n');
        const t0 = Date.now();
        // No implicit upstream retry: each dispatch gets its own reservation and original.
        const r = await fetch(UPSTREAM + '/chat/completions', { method:'POST', headers, body:raw, signal:AbortSignal.timeout(210000) });
        const text = await r.text();
        const ms = Date.now() - t0;
        let j = null;
        try { j = JSON.parse(text); } catch { /* an error page */ }
        const u = j?.usage || {};
        const row = {
            at: new Date().toISOString(), run, group: group || null, role: role(body), attempt:id, status: r.status, ms, retries:0, queue_wait_ms: Number(req.headers['x-queue-wait-ms']) || 0,
            id: j?.id || null, model: j?.model || null, provider: j?.provider || null,
            prompt: u.prompt_tokens ?? null, completion: u.completion_tokens ?? null, reasoning: u.completion_tokens_details?.reasoning_tokens ?? null,
            cached: u.prompt_tokens_details?.cached_tokens ?? null, cost: Number.isFinite(u.cost) && u.cost >= 0 ? u.cost : null, est: Number(est.toFixed(6)), finish: j?.choices?.[0]?.finish_reason ?? null,
            max_tokens: body.max_tokens ?? null, key_delta_before: Number(keyDelta.toFixed(6)),
            error: r.ok ? null : String(j?.error?.message || text).slice(0, 300),
        };
        if (r.ok && j?.provider && j.provider !== 'Wafer') row.route_violation = `answered by ${j.provider}`;
        // an explicit pre-generation refusal of the provider (see header) is free: no id, no choices, no usage, an error object
        const preGen = (r.status === 429 || r.status === 503) && j && typeof j === 'object' && j.error && !j.id && !j.choices && !j.usage;
        if (preGen) { row.cost = 0; row.pre_generation_refusal = true; }
        row.hold = row.cost === null ? est : 0;
        if (row.route_violation || (r.ok && !j?.provider) || row.cost > est) fs.writeFileSync(HALT,JSON.stringify({attempt:id, provider:row.provider,cost:row.cost,est}));
        fs.appendFileSync(LEDGER, JSON.stringify(row) + '\n');
        fs.appendFileSync(bodiesOf(run), JSON.stringify({ at: row.at, attempt:id, id: row.id, response: j ?? text }) + '\n');
        inflight.delete(id); persistOpen();
        const after = ledger();
        console.log(`[guard ${run}] ${row.role} ${r.status} ${row.prompt}/${row.completion} tok ${(row.cost ?? row.hold).toFixed(6)} USD · run ${spent(after, run).toFixed(4)} · total ${spent(after).toFixed(4)} · ${ms} ms`);
        res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'application/json' });
        res.end(text);
    } catch (e) {
        if (id && inflight.has(id)) {
            const hold = inflight.get(id).est;
            fs.appendFileSync(LEDGER,JSON.stringify({at:new Date().toISOString(),attempt:id,run,cost:null,hold,error:String(e?.message || e)})+'\n');
            fs.appendFileSync(bodiesOf(run),JSON.stringify({at:new Date().toISOString(),attempt:id,transportError:String(e?.message || e)})+'\n');
            inflight.delete(id); persistOpen();
        }
        console.log(`[guard ${run}] error ${e?.message || e}`);
        send(res, 502, { error: { message: `budget guard: upstream error ${String(e?.message || e).slice(0, 200)}` } });
    }
});
await ensureStart(auth(), config().cap);
server.listen(PORT, '127.0.0.1', () => console.log(`[guard] listening on http://127.0.0.1:${PORT}/r/<run>/api/v1 · config ${CONFIG} · ledger ${LEDGER}`));
