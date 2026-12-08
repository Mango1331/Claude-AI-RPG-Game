// .278 (Fachplan C T-01, T-02, T-04; Fachplan B 1E): the narrator's engine block of two builds over the same folded
// states, turn by turn: its tokens, the sections each build kept or dropped, and (from the newer build's diagnostics)
// the social share of KNOWN PEOPLE and the fields each person got. Also the extractor's system prompt of both builds.
// No model is called; nothing is written but the optional --json file.
//   node tools/context_measure.mjs <old engine root> <new engine root> [--budget 1400] [--json out.json]
// Sources: the replay corpus (tests/replay/corpus, all ten runs) and the archived User21 chat (tests/v4/fixtures).
// .281 Etappe 8 (F5a Teil C, Fachplan F §3.6, F-P4 A+/ENT-322/343): each side may pack with its own settings, so the
// A/B "old packing at 1.400 against Kontextplan v2 at 2.400" runs on the same turns; the measures M-T, M-S, M-K, M-E and
// M-P of each side are in summary.measures; --timing adds M-L (the person continuity on the end state of every source).
//   [--old-plan off|v2] [--old-budget N] [--new-plan off|v2] [--new-budget N] [--timing]
//   plan off: contextPlan false with budget N; v2: contextBudget N; no plan given: budget N, the engine's own default
//   (an engine before .281 knows only budget). Without the new flags the call measures as before.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { performance } from 'node:perf_hooks';

const args = process.argv.slice(2);
const opt = (f, d) => { const i = args.indexOf(f); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const [oldRoot, newRoot] = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (!oldRoot || !newRoot) { console.error('usage: node tools/context_measure.mjs <old root> <new root> [--budget 1400] [--json out.json]'); process.exit(2); }
const budget = Number(opt('--budget', 1400));
const sideSettings = (plan, b) => ({ budget: b, rulesBudget: 800, ...(plan === 'off' ? { contextPlan: false } : plan === 'v2' ? { contextPlan: true, contextBudget: b } : {}) });
const settingsA = sideSettings(opt('--old-plan', null), Number(opt('--old-budget', budget)));
const settingsB = sideSettings(opt('--new-plan', null), Number(opt('--new-budget', budget)));
const HERE = path.dirname(new URL(import.meta.url).pathname);
const { engineAt, loadRun, loadCorpus } = await import(pathToFileURL(path.join(HERE, 'replay/replay.mjs')).href);

async function build(root) {
    const E = await engineAt(root);
    const extract = await import(pathToFileURL(path.join(root, 'src/v4/extract.js')).href);
    const util = await import(pathToFileURL(path.join(root, 'src/util.js')).href);
    const knowledge = await import(pathToFileURL(path.join(root, 'src/knowledge.js')).href);
    return { ...E, extract, knowledge, tokens: util.estimateTokens };
}
const A = await build(oldRoot), B = await build(newRoot);

const sources = [];
for (const label of loadCorpus().map((r) => r.source?.label || r.label).filter(Boolean)) sources.push({ label, chat: loadRun(label).chat });
const u21 = path.join(HERE, '../tests/v4/fixtures/user21_276_full.jsonl.gz');
if (fs.existsSync(u21)) sources.push({ label: 'user21', chat: gunzipSync(fs.readFileSync(u21)).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l)) });

const MUST = ['header', 'where', 'pc', 'resolved', 'report'];
// Fachplan F §3.6 per turn and side. M-S: the cards of the addressed and acting people (CURRENT INTERLOCUTORS), the
// arrival cards and the companion mechanics delivered. M-K: a turn with KNOWN PEOPLE candidates delivers some (Kanon
// C-F2-B: none in a fight, so fights are counted apart). M-E: a turn with a RELEVANT candidate delivers one. M-P: no
// section of class P (v2) or of the old must-haves dropped. M-T: tokens, overflow of the (flexible) budget, and whether
// a mandatory-field warning (the P guide of v2, ENT-331) goes with it.
// Arch-Paket 2 (§13.5): no arrival cards any more (npc_arrival; PEOPLE OF lines of the GO in PLAYER ACTIONS instead)
const SCENE_CORE = ['npc_compact', 'companions'];
function measureTurn(t, kind) {
    const c = t.context, d = c.diagnostics || {}, s = t.state;
    const delivered = d.delivered || [], dropped = d.dropped || [];
    const has = (name) => delivered.some((x) => x.name === name);
    const ids = (names) => new Set(delivered.filter((x) => names.includes(x.name)).flatMap((x) => x.npcIds || []));
    const core = ids(SCENE_CORE);
    const members = Object.entries(s.party?.members || {}).filter(([id, m]) => m.mode !== 'left' && s.entities[id]?.sheet && s.scene.present.includes(id)).map(([id]) => id);
    const need = [...(d.focusNpcIds || []), ...(d.arrivalNpcIds || [])];
    const so = d.social;
    const cand = so ? so.entries.length + so.dropped.length : 0;
    const rel = delivered.some((x) => x.name === 'relevant') || dropped.some((x) => x.name === 'relevant');
    return {
        tokens: c.tokens, overflow: (d.overflow || 0) > 0, warning: !!(d.mandatory?.over), rulesOver: !!(d.rules?.over), plan: d.plan || 'old',
        scene: need.length || members.length ? need.every((id) => core.has(id)) && (!members.length || has('companions')) : null,
        continuity: cand ? { fight: kind === 'fight', delivered: so.entries.length, candidates: cand } : null,
        memory: rel ? has('relevant') : null, lore: has('lore'),
        mandatoryDropped: d.plan === 'v2' ? dropped.filter((x) => x.klasse === 'P').map((x) => x.name) : (c.dropped || []).filter((x) => MUST.includes(x)),
        dropped: d.plan === 'v2' ? dropped.map((x) => ({ name: x.name, reason: x.reason, partial: !!x.partial })) : (c.dropped || []).map((name) => ({ name, reason: 'budget', partial: false })),
    };
}
const rows = [];
for (const { label, chat } of sources) {
    for (let u = 0; u < chat.length; u++) {
        const m = chat[u], r = m.extra?.avereth;
        if (!m.is_user || !r?.input_hash || r.command) continue;
        let a, b;
        try {
            a = A.host.turnBlock(chat, u, A.content, settingsA);
            b = B.host.turnBlock(chat, u, B.content, settingsB);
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
            mOld: measureTurn(a, kind), mNow: measureTurn(b, kind),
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
// .281 Teil C: the measures of each side (Fachplan F §3.6), on the same turns
const pct = (a, b) => (b ? Math.round(1000 * a / b) / 10 : null);
function measures(key, settings) {
    const m = ok.map((r) => r[key]);
    const tok = m.map((x) => x.tokens);
    const cont = m.filter((x) => x.continuity), contOut = cont.filter((x) => !x.continuity.fight);
    const sc = m.filter((x) => x.scene !== null), mem = m.filter((x) => x.memory !== null);
    const bySource = {};
    for (const x of m) for (const d of x.dropped) {
        const e = bySource[d.name] || (bySource[d.name] = { whole: 0, partial: 0, reasons: {} });
        e[d.partial ? 'partial' : 'whole'] += 1;
        e.reasons[d.reason] = (e.reasons[d.reason] || 0) + 1;
    }
    return {
        settings, plan: [...new Set(m.map((x) => x.plan))],
        tokens: { median: q(tok, 0.5), p95: q(tok, 0.95), max: q(tok, 1), mean: Math.round(tok.reduce((n, x) => n + x, 0) / (tok.length || 1)) },
        overflowTurns: m.filter((x) => x.overflow).length, overflowWithoutWarning: m.filter((x) => x.overflow && !x.warning).length,
        mandatoryWarnings: m.filter((x) => x.warning).length, rulesOver: m.filter((x) => x.rulesOver).length,
        mandatoryDropped: m.filter((x) => x.mandatoryDropped.length).length,
        scene: { turns: sc.length, complete: sc.filter((x) => x.scene).length, pct: pct(sc.filter((x) => x.scene).length, sc.length) },
        continuity: { turns: cont.length, delivered: cont.filter((x) => x.continuity.delivered).length, pct: pct(cont.filter((x) => x.continuity.delivered).length, cont.length),
            outsideFight: { turns: contOut.length, delivered: contOut.filter((x) => x.continuity.delivered).length, pct: pct(contOut.filter((x) => x.continuity.delivered).length, contOut.length),
                entries: contOut.reduce((n, x) => n + x.continuity.delivered, 0), candidates: contOut.reduce((n, x) => n + x.continuity.candidates, 0) } },
        memory: { turns: mem.length, delivered: mem.filter((x) => x.memory).length, pct: pct(mem.filter((x) => x.memory).length, mem.length) },
        loreTurns: m.filter((x) => x.lore).length,
        droppedBySource: Object.fromEntries(Object.entries(bySource).sort((a, b) => (b[1].whole + b[1].partial) - (a[1].whole + a[1].partial))),
    };
}
summary.measures = { old: measures('mOld', settingsA), now: measures('mNow', settingsB) };
// M-L (--timing): npcContinuity on the end state of every source, five calls each (median), without and with the name
// of an absent person he knows; selectPeople where the engine has it. CPU of this machine, no host
if (args.includes('--timing')) {
    const med = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
    const time = (f) => { f(); const t = []; for (let i = 0; i < 5; i++) { const t0 = performance.now(); f(); t.push(performance.now() - t0); } return Math.round(med(t) * 100) / 100; };
    summary.timing = [];
    for (const { label, chat } of sources) {
        const row = { source: label, messages: chat.length };
        for (const [side, E] of [['old', A], ['now', B]]) {
            const s = E.host.foldChat(chat).state;
            const absent = Object.values(s.entities).filter((e) => e.kind === 'npc' && e.known_name !== '' && !s.scene.present.includes(e.id));
            const q2 = absent.length ? `Where is ${absent.at(-1).known_name ?? absent.at(-1).name}?` : '';
            row[side] = { people: absent.length, memories: (s.memories || []).length, npcContinuity: time(() => E.knowledge.npcContinuity(s, '')), withName: time(() => E.knowledge.npcContinuity(s, q2)),
                ...(E.knowledge.selectPeople ? { selectPeople: time(() => E.knowledge.selectPeople(s, { input: q2 })) } : {}) };
        }
        summary.timing.push(row);
    }
}
console.log(JSON.stringify(summary, null, 1));
const out = opt('--json', null);
if (out) fs.writeFileSync(out, JSON.stringify({ summary, rows }, null, 1));
