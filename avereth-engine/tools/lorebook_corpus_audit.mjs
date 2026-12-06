// Lorebook load audit over a corpus of real narrator generations (and synthetic probes), for one or more lorebooks.
// Each corpus line is one generation: { run, turn, messages: [{name, is_user, mes, is_system?}], bridgeKeys: [...],
// sceneClass, actualWI? } — messages are the chat SillyTavern scanned (after the engine's projectPromptHistory), oldest
// first; bridgeKeys are the engine's Lore Bridge keys for that generation (src/context.js loreKeys). Probe lines may add
// { label, expect: [comment prefixes], forbid: [comment prefixes] }.
// Activation is tools/wi_sim.mjs (SillyTavern 1.19.1 checkWorldInfo). The budget is counted like SillyTavern for a GLM
// model via OpenRouter/Custom: tiktoken cl100k_base + 6 per count. js-tiktoken is not a dependency of the engine; when it
// cannot be imported (npm i --no-save js-tiktoken@1, or NODE_PATH), the engine estimate chars/4.3 is used for the budget
// too and the report says so. Prompt cost is reported as the engine estimate (chars/4.3) of the World Info block.
//
// Usage: node tools/lorebook_corpus_audit.mjs --corpus a.jsonl[,b.jsonl] --book old.json[,new.json] [--budget 1800]
//          [--depth 2] [--validate] [--json out.json] [--probes probes.jsonl]
//   --validate  also runs every lorebook uncapped (the archived runs used SillyTavern's default 25 % budget, no cap)
//               and compares the first lorebook's World Info block byte for byte with the recorded actualWI.
import { readFileSync, writeFileSync } from 'node:fs';
import { lorebookEntries, activate, tokens as estimate } from './wi_sim.mjs';

const arg = (name, dflt) => {
    const i = process.argv.indexOf(`--${name}`);
    if (i < 0) return dflt;
    const v = process.argv[i + 1];
    return v === undefined || v.startsWith('--') ? true : v;
};

let cl100k = null;
{
    // ESM import ignores NODE_PATH; resolve js-tiktoken from here or from a NODE_PATH folder through require
    const { createRequire } = await import('node:module');
    const { join } = await import('node:path');
    const bases = [new URL(import.meta.url).pathname, ...(process.env.NODE_PATH || '').split(':').filter(Boolean).map((p) => join(p, 'x.js'))];
    for (const base of bases) {
        try {
            const enc = createRequire(base)('js-tiktoken').getEncoding('cl100k_base');
            cl100k = (s) => enc.encode(String(s)).length;
            break;
        } catch { /* optional */ }
    }
}
const budgetCount = cl100k || estimate;

const readJsonl = (paths) => paths.flatMap((p) => readFileSync(p, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)));
const books = String(arg('book', '')).split(',').filter(Boolean).map((p) => ({ path: p, entries: lorebookEntries(JSON.parse(readFileSync(p, 'utf8'))) }));
const corpus = arg('corpus') ? readJsonl(String(arg('corpus')).split(',')) : [];
const probes = arg('probes') ? readJsonl(String(arg('probes')).split(',')) : [];
const budget = Number(arg('budget', 1800));
const depth = Number(arg('depth', 2));
if (!books.length || (!corpus.length && !probes.length)) {
    console.error('usage: --corpus a.jsonl --book lorebook.json[,other.json] [--budget 1800] [--depth 2] [--validate] [--probes p.jsonl] [--json out.json]');
    process.exit(2);
}

const run = (book, g, cap) => {
    const r = activate(book.entries, g.messages, { depth, budget: cap, inject: [(g.bridgeKeys || []).join('\n')], countTokens: budgetCount, overhead: cl100k ? 6 : 0 });
    return {
        kept: r.kept.map((x) => x.e.uid),
        keys: Object.fromEntries(r.kept.filter((x) => x.how !== 'constant').map((x) => [x.e.uid, x.key])),
        cut: r.cut.map((x) => x.e.uid),
        est: r.before ? estimate(r.before) : 0,
        cl: cl100k && r.before ? cl100k(r.before) : null,
        before: r.before,
    };
};

const pct = (a, p) => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const avg = (a) => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0);
const name = (book, uid) => book.entries.find((e) => e.uid === uid)?.comment || `#${uid}`;

const report = { budget, depth, tokenizer: cl100k ? 'cl100k_base+6 (js-tiktoken)' : 'chars/4.3 (js-tiktoken missing)', books: [] };
for (const book of books) {
    const rows = corpus.map((g) => ({ g, r: run(book, g, budget) }));
    const byClass = {};
    for (const { g, r } of rows) (byClass[g.sceneClass || '?'] ||= []).push(r);
    const fires = {};
    const cuts = {};
    for (const { r } of rows) {
        for (const u of r.kept) fires[u] = (fires[u] || 0) + 1;
        for (const u of r.cut) cuts[u] = (cuts[u] || 0) + 1;
    }
    const est = rows.map((x) => x.r.est);
    const entry = {
        path: book.path,
        entries: book.entries.length,
        constantEst: estimate(book.entries.filter((e) => e.constant).map((e) => e.content).join('\n')),
        gens: rows.length,
        est: { avg: avg(est), p50: pct(est, 0.5), p95: pct(est, 0.95), max: Math.max(0, ...est), min: est.length ? Math.min(...est) : 0 },
        cl100k: cl100k ? { avg: avg(rows.map((x) => x.r.cl)), max: Math.max(0, ...rows.map((x) => x.r.cl)) } : null,
        activeAvg: rows.length ? +(rows.reduce((a, x) => a + x.r.kept.length, 0) / rows.length).toFixed(2) : 0,
        gensWithCut: rows.filter((x) => x.r.cut.length).length,
        cutEntries: rows.reduce((a, x) => a + x.r.cut.length, 0),
        byClass: Object.fromEntries(Object.entries(byClass).map(([k, rs]) => [k, { n: rs.length, avg: avg(rs.map((r) => r.est)), max: Math.max(...rs.map((r) => r.est)), cuts: rs.filter((r) => r.cut.length).length }])),
        fires: Object.fromEntries(Object.entries(fires).sort((a, b) => b[1] - a[1]).map(([u, n]) => [`${u} ${name(book, Number(u))}`, n])),
        cuts: Object.fromEntries(Object.entries(cuts).sort((a, b) => b[1] - a[1]).map(([u, n]) => [`${u} ${name(book, Number(u))}`, n])),
    };
    if (arg('validate') && book === books[0]) {
        let checked = 0; let exact = 0; const diffs = [];
        for (const g of corpus) {
            if (typeof g.actualWI !== 'string') continue;
            checked += 1;
            const r = run(book, g, 1e9);
            if (r.before === g.actualWI.trim() || r.before === g.actualWI) exact += 1;
            else if (diffs.length < 10) diffs.push({ run: g.run, turn: g.turn, sim: r.kept, simLen: r.before.length, actualLen: g.actualWI.length });
        }
        entry.validation = { checked, exact, diffs };
    }
    if (probes.length) {
        entry.probes = probes.map((p) => {
            const r = run(book, p, budget);
            const names = r.kept.map((u) => name(book, u));
            const missing = (p.expect || []).filter((x) => !names.some((n) => n.startsWith(x)));
            const unwanted = (p.forbid || []).filter((x) => names.some((n) => n.startsWith(x)));
            return { label: p.label, est: r.est, active: r.kept.filter((u) => !book.entries.find((e) => e.uid === u)?.constant).map((u) => `${name(book, u)} [${r.keys[u]}]`), cut: r.cut.map((u) => name(book, u)), ok: !missing.length && !unwanted.length, missing, unwanted };
        });
    }
    report.books.push(entry);
}

if (arg('json')) writeFileSync(String(arg('json')), JSON.stringify(report, null, 1));
console.log(`tokenizer for the budget: ${report.tokenizer}; budget ${budget}, depth ${depth}`);
for (const b of report.books) {
    console.log(`\n== ${b.path}: ${b.entries} entries, constant ≈ ${b.constantEst} tok, ${b.gens} generations`);
    console.log(`   WI block (chars/4.3): avg ${b.est.avg}, p50 ${b.est.p50}, p95 ${b.est.p95}, min ${b.est.min}, max ${b.est.max}${b.cl100k ? `; cl100k avg ${b.cl100k.avg}, max ${b.cl100k.max}` : ''}`);
    console.log(`   active entries avg ${b.activeAvg}; generations with a budget cut ${b.gensWithCut} (${b.cutEntries} entries dropped)`);
    for (const [k, v] of Object.entries(b.byClass)) console.log(`   ${k.padEnd(12)} n=${String(v.n).padStart(4)} avg ${String(v.avg).padStart(5)} max ${String(v.max).padStart(5)} cut-gens ${v.cuts}`);
    if (b.validation) console.log(`   validation vs actualWI (uncapped): ${b.validation.exact}/${b.validation.checked} byte-identical`);
    if (b.probes) for (const p of b.probes) console.log(`   probe ${p.ok ? 'ok  ' : 'FAIL'} ${p.label}: ${p.est} tok; ${p.active.join('; ') || '—'}${p.missing.length ? ` | missing ${p.missing}` : ''}${p.unwanted.length ? ` | unwanted ${p.unwanted}` : ''}${p.cut.length ? ` | cut ${p.cut}` : ''}`);
}
