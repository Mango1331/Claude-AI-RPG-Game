// Handel 11 §8, V1: der bezahlte Lauf. Je Satz zuerst A0 (der heutige Planner im echten Produktpfad prepareGenerationAsync,
// gebucht von A0), dann der neue Arm (Stufe-3-Vertrag, eine Reparatur wie A0, ausgewertet mit consentOf). Modell und Route
// wie im Produkt: GLM-5.3-Flash, wafer/us, keine Ausweichanbieter, reasoning low. Harte Kostengrenze über usage.cost aller
// Läufe (out/trade_compare/spent.json); ab der Grenze kein Aufruf mehr.
//   node tools/trade_compare/run.mjs [--probe] [--only id,id] [--limit-usd 0.40] [--jobs 3]
// Nachvergleich (Auftrag 15): nur der neue Arm mit Gegenüber, eigene Ergebnisdatei und eigene Grenze für diesen Lauf:
//   node tools/trade_compare/run.mjs --arms S3P --file v1b_results.jsonl --limit-usd 0.48 --run-cap 0.15
import fs from 'node:fs';
import path from 'node:path';
import { ENG, OUT, content, prefixOf, input, readJson, writeJson, bookText } from './lib.mjs';
import { stage3System, stage3User, parseAnswer, contractErrors } from './stage3.mjs';

const { prepareGenerationAsync } = await import(ENG + '/src/v4/runtime.js');
const { rec } = await import(ENG + '/src/host.js');
const { OPENROUTER_MODEL, OPENROUTER_PROVIDER, OPENROUTER_REASONING_EFFORT } = await import(ENG + '/tools/st_live/live/openrouter.mjs');

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
export const HARD_CAP = 0.48;
const LIMIT = Math.min(HARD_CAP, Number(opt('--limit-usd', '0.40')));
const JOBS = Number(opt('--jobs', '3'));
const ARMS = opt('--arms', 'A0,S3').split(',');
// the run's own cap on top of the cumulative one; a margin of 0.01 USD keeps the calls in flight under it
const RUN_CAP = Number(opt('--run-cap', 'Infinity'));
const SPENT = path.join(OUT, 'spent.json');
const CALLS = path.join(OUT, 'calls.jsonl');

let spent = readJson(SPENT, { usd: 0, calls: 0 });
const START = spent.usd;
const saveSpent = () => writeJson(SPENT, spent);

/** One chat completion on the product route; throws once the cost limit is reached. */
export async function complete(messages, { temperature = 0.1, maxTokens = 2000, tag = '' } = {}) {
    if (spent.usd >= LIMIT) { const e = new Error(`cost limit ${LIMIT} USD reached (${spent.usd.toFixed(4)})`); e.code = 'CAP'; throw e; }
    if (spent.usd - START >= RUN_CAP - 0.01) { const e = new Error(`run cap ${RUN_CAP} USD reached (${(spent.usd - START).toFixed(4)} this run)`); e.code = 'CAP'; throw e; }
    const body = { model: OPENROUTER_MODEL, messages, temperature, max_tokens: maxTokens, reasoning_effort: OPENROUTER_REASONING_EFFORT,
        provider: { order: [OPENROUTER_PROVIDER], allow_fallbacks: false }, usage: { include: true } };
    let res, j;
    for (let attempt = 0; attempt < 3; attempt++) {
        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), 180000);
        try {
            res = await fetch('https://openrouter.ai/api/v1/chat/completions', { method: 'POST', signal: ctl.signal,
                headers: { 'content-type': 'application/json', authorization: 'Bearer proxy-injected' }, body: JSON.stringify(body) });
            j = await res.json().catch(() => null);
        } catch (e) { j = { error: { message: String(e.message || e) } }; res = { status: 0 }; }
        finally { clearTimeout(timer); }
        if (res.status === 200 && j?.choices?.length) break;
        if (![0, 408, 429, 500, 502, 503, 504].includes(res.status)) break;
        await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
    }
    const cost = Number(j?.usage?.cost) || 0;
    spent.usd += cost; spent.calls += 1; saveSpent();
    const ch = j?.choices?.[0];
    const out = { content: ch?.message?.content ?? null, finish_reason: ch?.finish_reason ?? null, usage: j?.usage ?? null, provider: j?.provider ?? null, error: res.status === 200 ? null : (j?.error?.message || `status ${res.status}`) };
    fs.appendFileSync(CALLS, JSON.stringify({ tag, status: res.status, cost, usage: j?.usage ?? null, provider: j?.provider ?? null, finish: out.finish_reason, error: out.error, content: out.content }) + '\n');
    if (out.error && !out.content) { const e = new Error(out.error); e.code = 'LLM_PROVIDER'; e.status = res.status; throw e; }
    return out;
}

// --------------------------------------------------------------------------------------------- A0
async function runA0(e) {
    const chat = [...structuredClone(prefixOf(e.run, e.index)), input(e.text)];
    const asked = [];
    const llm = async (req) => {
        if (!/^plan/.test(req.purpose)) return null;
        const a = await complete(req.messages, { temperature: req.temperature, maxTokens: req.maxTokens, tag: `A0:${e.id}:${req.purpose}` });
        asked.push({ purpose: req.purpose, content: a.content, usage: a.usage });
        return { content: a.content, finish_reason: a.finish_reason, usage: a.usage };
    };
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm });
    const u = chat.findLast((m) => m.is_user);
    const record = rec(u) || {};
    return { action: r.action, panels: r.panels || null, asked, plan: record.plan || null, interp: record.interp || null,
        events: record.events || [], system: record.system || null, rejected: record.rejected || null,
        outcome: (record.events || []).findLast((x) => x.t === 'outcome.recorded')?.d.outcome || null };
}

// --------------------------------------------------------------------------------------------- Stage 3
export const REPAIR = (errors) => `Your answer could not be used: ${errors.join('; ')}. Answer the PLAYER MESSAGE again with the corrected JSON object alone.`;
async function runS3(e, systems, { partner = false } = {}) {
    const arm = partner ? 'S3P' : 'S3';
    const system = stage3System(systems[e.system], { partner }).system;
    const messages = [{ role: 'system', content: system }, { role: 'user', content: stage3User(e.user, partner ? bookText(e.book, { ids: true }) : e.bookText) }, ...(e.extra || [])];
    const present = partner ? e.present || [] : null;
    const first = await complete(messages, { temperature: 0.1, maxTokens: 2000, tag: `${arm}:${e.id}:plan` });
    const asked = [{ purpose: 'plan', content: first.content, usage: first.usage }];
    let p = parseAnswer(first.content);
    let errors = p.error ? [p.error] : contractErrors(p.commands, e.book, present);
    if (errors.length) {
        const second = await complete([...messages, { role: 'assistant', content: String(first.content ?? '') }, { role: 'user', content: REPAIR(errors) }], { temperature: 0.1, maxTokens: 2000, tag: `${arm}:${e.id}:plan_repair` });
        asked.push({ purpose: 'plan_repair', content: second.content, usage: second.usage });
        const q = parseAnswer(second.content);
        const e2 = q.error ? [q.error] : contractErrors(q.commands, e.book, present);
        if (!e2.length || p.error) { p = q; errors = e2; }
    }
    return { asked, commands: p.commands || null, errors };
}

async function main() {
    const material = readJson(path.join(OUT, 'material.json'));
    const systems = readJson(path.join(OUT, 'systems.json'));
    const only = opt('--only', null)?.split(',');
    const file = path.join(OUT, opt('--file', 'v1_results.jsonl'));
    const done = new Set(fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((x) => !x.error).map((x) => `${x.arm}:${x.id}`) : []);
    if (args.includes('--probe')) {
        const a = await complete([{ role: 'user', content: 'Answer with the JSON object {"ok": true} only.' }], { maxTokens: 200, tag: 'probe' });
        console.log(JSON.stringify(a, null, 1)); console.log('spent', spent); return;
    }
    const todo = material.filter((e) => !only || only.includes(e.id));
    let i = 0, stop = false;
    const worker = async () => {
        while (!stop && i < todo.length) {
            const e = todo[i++];
            for (const arm of ARMS) {
                if (stop || done.has(`${arm}:${e.id}`)) continue;
                try {
                    const r = arm === 'A0' ? await runA0(e) : await runS3(e, systems, { partner: arm === 'S3P' });
                    fs.appendFileSync(file, JSON.stringify({ id: e.id, arm, ...r }) + '\n');
                } catch (err) {
                    if (err.code === 'CAP') { stop = true; console.log('\nSTOP', err.message); break; }
                    fs.appendFileSync(file, JSON.stringify({ id: e.id, arm, error: String(err.message || err).slice(0, 300) }) + '\n');
                }
            }
            process.stdout.write(`\r${i}/${todo.length} · ${spent.usd.toFixed(4)} USD (this run ${(spent.usd - START).toFixed(4)}) · ${spent.calls} calls   `);
        }
    };
    await Promise.all(Array.from({ length: JOBS }, worker));
    console.log('\ndone; spent', spent);
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
