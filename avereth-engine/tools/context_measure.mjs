// .278 (Fachplan C T-01, T-02, T-04; Fachplan B 1E): the narrator's engine block of two builds over the same folded
// states, turn by turn: its tokens, the sections each build kept or dropped, and (from the newer build's diagnostics)
// the social share of KNOWN PEOPLE and the fields each person got. Also the extractor's system prompt of both builds.
// No model is called; nothing is written but the optional --json file.
//   node tools/context_measure.mjs <old engine root> <new engine root> [--budget 1400] [--json out.json]
// Sources: the replay corpus (tests/replay/corpus, all ten runs) and the archived User21 chat (tests/v4/fixtures).
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const opt = (f, d) => { const i = args.indexOf(f); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const [oldRoot, newRoot] = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (!oldRoot || !newRoot) { console.error('usage: node tools/context_measure.mjs <old root> <new root> [--budget 1400] [--json out.json]'); process.exit(2); }
const budget = Number(opt('--budget', 1400));
const HERE = path.dirname(new URL(import.meta.url).pathname);
const { engineAt, loadRun, loadCorpus } = await import(pathToFileURL(path.join(HERE, 'replay/replay.mjs')).href);

async function build(root) {
    const E = await engineAt(root);
    const extract = await import(pathToFileURL(path.join(root, 'src/v4/extract.js')).href);
    const util = await import(pathToFileURL(path.join(root, 'src/util.js')).href);
    return { ...E, extract, tokens: util.estimateTokens };
}
const A = await build(oldRoot), B = await build(newRoot);

const sources = [];
for (const label of loadCorpus().map((r) => r.source?.label || r.label).filter(Boolean)) sources.push({ label, chat: loadRun(label).chat });
const u21 = path.join(HERE, '../tests/v4/fixtures/user21_276_full.jsonl.gz');
if (fs.existsSync(u21)) sources.push({ label: 'user21', chat: gunzipSync(fs.readFileSync(u21)).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l)) });

const MUST = ['header', 'where', 'pc', 'resolved', 'report'];
const rows = [];
for (const { label, chat } of sources) {
    for (let u = 0; u < chat.length; u++) {
        const m = chat[u], r = m.extra?.avereth;
        if (!m.is_user || !r?.input_hash || r.command) continue;
        let a, b;
        try {
            a = A.host.turnBlock(chat, u, A.content, { budget, rulesBudget: 800 });
            b = B.host.turnBlock(chat, u, B.content, { budget, rulesBudget: 800 });
        } catch (err) { rows.push({ id: `${label}#${u}`, error: String(err.message).slice(0, 160) }); continue; }
        if (b.state.meta?.runtime !== 'v4') continue;
        const s = b.state, ca = a.context, cb = b.context;
        const names = (c) => c.sections.map((x) => x.name);
        const party = Object.values(s.party?.members || {}).filter((x) => x.mode !== 'left' && s.scene.present.includes(x.who)).length;
        const focus = cb.diagnostics?.focusNpcIds || [];
        const input = String(m.mes || '').toLowerCase();
        const talk = focus.some((id) => { const e = s.entities[id]; const n = String(e?.known_name || e?.name || '').toLowerCase(); return n && input.includes(n.split(' ')[0]); });
        const kind = s.encounter ? 'fight' : talk ? 'conversation' : party ? 'companions' : 'other';
        rows.push({ id: `${label}#${u}`, kind, old: ca.tokens, now: cb.tokens, delta: cb.tokens - ca.tokens,
            added: names(cb).filter((x) => !names(ca).includes(x)), removed: names(ca).filter((x) => !names(cb).includes(x)),
            droppedOld: ca.dropped, droppedNow: cb.dropped, mustDropped: cb.dropped.filter((x) => MUST.includes(x)),
            social: cb.diagnostics?.social ? { allowance: cb.diagnostics.social.allowance, used: cb.diagnostics.social.used, entries: cb.diagnostics.social.entries.length, dropped: cb.diagnostics.social.dropped.length,
                cards: Object.keys(cb.diagnostics.social.cards || {}).length, companions: Object.keys(cb.diagnostics.social.companions || {}).length } : null });
    }
}
const ok = rows.filter((r) => !r.error);
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor((s.length - 1) * p))] : null; };
const stats = (list) => { const d = list.map((r) => r.delta); return { n: list.length, oldMean: Math.round(list.reduce((n, r) => n + r.old, 0) / (list.length || 1)), nowMean: Math.round(list.reduce((n, r) => n + r.now, 0) / (list.length || 1)),
    deltaMean: Math.round(10 * d.reduce((n, x) => n + x, 0) / (d.length || 1)) / 10, deltaMedian: q(d, 0.5), deltaP90: q(d, 0.9), deltaMin: q(d, 0), deltaMax: q(d, 1) }; };
const count = (list, key) => { const c = {}; for (const r of list) for (const x of r[key]) c[x] = (c[x] || 0) + 1; return c; };
const byKind = Object.fromEntries(['fight', 'conversation', 'companions', 'other'].map((k) => [k, stats(ok.filter((r) => r.kind === k))]));
const social = ok.filter((r) => r.social);
const summary = {
    old: A.version, now: B.version, budget, turns: ok.length, errors: rows.filter((r) => r.error).length,
    all: stats(ok), byKind,
    sectionsAdded: count(ok, 'added'), sectionsRemoved: count(ok, 'removed'),
    droppedOld: count(ok, 'droppedOld'), droppedNow: count(ok, 'droppedNow'),
    newlyDropped: count(ok.map((r) => ({ x: r.droppedNow.filter((n) => !r.droppedOld.includes(n)) })), 'x'),
    mustDropped: ok.filter((r) => r.mustDropped.length).map((r) => r.id),
    social: { turns: social.length, inFight: social.filter((r) => r.kind === 'fight').map((r) => r.social.allowance).reduce((a, x) => Math.max(a, x), 0),
        allowance: { conversation: q(social.filter((r) => r.kind === 'conversation').map((r) => r.social.allowance), 0.5), other: q(social.filter((r) => r.kind !== 'conversation' && r.kind !== 'fight').map((r) => r.social.allowance), 0.5) },
        usedMax: Math.max(0, ...social.map((r) => r.social.used)), withEntries: social.filter((r) => r.social.entries).length, withDropped: social.filter((r) => r.social.dropped).length,
        cardsMean: Math.round(10 * social.reduce((n, r) => n + r.social.cards, 0) / (social.length || 1)) / 10, companionTurns: social.filter((r) => r.social.companions).length },
    extractorSystem: { old: A.tokens(A.extract.extractorSystem(A.content.deltaVocab)), now: B.tokens(B.extract.extractorSystem(B.content.deltaVocab)) },
};
summary.extractorSystem.delta = summary.extractorSystem.now - summary.extractorSystem.old;
console.log(JSON.stringify(summary, null, 1));
const out = opt('--json', null);
if (out) fs.writeFileSync(out, JSON.stringify({ summary, rows }, null, 1));
