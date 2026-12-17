// Testarchitektur 2.0 (17.12.2026): Batch-Korpus, Referenz und Vergleichsaufruf sind archiviert (Tag
// archiv/testarchitektur-1-304, docs/TESTS.md). Diese Datei bleibt als Bibliothek (engineAt, replayRun, recordFingerprint)
// für den isolierten Host-Smoke (hud_matrix_smoke.mjs) und tools/replay/naturtest.mjs; der Kommandozeilenvergleich unten
// braucht die archivierten Dateien und ist kein Bestandteil der Testprofile mehr.
//
// Architecture patch A (.127), A1: offline processing replay of the original batch corpus (tools/replay/build_corpus.mjs).
// Every recorded player turn and narrator reply is processed again by the real product path on its original prior state
// (the chat as saved up to that message), with the model answers the record made; no provider request. Player turns go
// through runtime.prepareGenerationAsync (planner, guard, board, forge, command handlers), replies through
// processReplyAny + runExtraction (parser, repair loop, firewall, world handlers, applyExtraction).
//
// The compared output of a case is its record as the product writes it: events (order, ids, RNG positions) and the
// record outputs corrections/system/rejected/continuation (plus the extraction status of a reply and the host action of
// a player turn). Only the named diagnostic fields in IGNORED are left out; nothing else is normalized.
//
//   node tools/replay/replay.mjs [--engine <root>] [--corpus <dir>] [--write-baseline <file> --sha <commit>]
//                                [--check <reference file>] [--accepted <file>] [--rebase <file> --sha <commit>]
//                                [--original] [--show <n>]
//
// --write-baseline  store the outputs of the engine at --engine (the chosen start commit) with its SHA
// --check           compare the outputs of --engine with a stored reference; exit 1 on any difference not accepted
// --accepted        the reviewed differences: per record with its exact output (fingerprint), or, for differences
//                   without any effect on the folded state (class "protocol"), a reasoned rule over named event types
//                   or record fields (Repository-Konsolidierung 02.12.2026; tests/replay/reference/README.md)
// --rebase          after a review: write the next active reference, only when nothing is open or stale (rolling
//                   reference instead of an ever longer chain of accepted lists)
// --original        additionally count differences to the events the original build stored (build drift, informative)
import { recordedBoardSlot } from './contract_board_slot.mjs';
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
import { hasContract, contractText } from './contract_c.mjs';
import { hasFinanceContract, financeText } from './contract_f.mjs';
import { hasTradeContract, tradeText } from './contract_s3.mjs';
import { recording, adaptedTo } from '../gold/convert.mjs';
import { toJsonLines } from '../extract_adapter.mjs';

export const DEFAULT_CORPUS = path.join(ROOT, 'tests/replay/corpus');
// The active reference (Repository-Konsolidierung 02.12.2026): the outputs of product .282 (920d1d7b), written after the
// .126 baseline and its whole chain of accepted lists (accepted_r282.json) showed no open and no stale difference. The
// .126 baseline and the chain are archived at 920d1d7b (tests/replay/reference/README.md).
export const DEFAULT_BASELINE = path.join(ROOT, 'tests/replay/reference/batch.json.gz');
export const DEFAULT_ACCEPTED = path.join(ROOT, 'tests/replay/reference/accepted.json');

/** The only fields left out of a comparison: timing and version labels of diagnostic events (a replayed model answers
 * in 0–1 ms, so extract.failed's measured time differs between runs). */
export const IGNORED = { 'extract.applied': ['ms', 'version'], 'cmd.interpreted': ['ms', 'version'], 'extract.failed': ['ms'] };

export function normalizeEvent(e) {
    const drop = IGNORED[e?.t];
    if (!drop || !e.d) return e;
    const d = { ...e.d };
    for (const k of drop) delete d[k];
    return { ...e, d };
}

const pick = (r, keys) => Object.fromEntries(keys.filter((k) => r?.[k] !== undefined).map((k) => [k, r[k]]));

/** The compared output of one record. */
export function recordOutput(r, extra = {}) {
    return {
        ...extra,
        events: (r?.events || []).map(normalizeEvent),
        ...pick(r, ['corrections', 'system', 'rejected', 'continuation']),
        ...(r?.extraction ? { extraction: r.extraction.status } : {}),
    };
}

// Architekturtransformation Paket 1C (ENT-417): corpus and reference were recorded in the bisheriges Münzsystem. An
// engine whose content knows gold as its only coin (no rules.currency) replays them value-equally adapted on load
// (tools/gold/convert.mjs, 1 cp = 1 Gold, the records' hashes kept true); the files themselves are never changed.
export const goldEngine = (content) => !!content?.rules && !content.rules.currency;
const GOLD_HERE = goldEngine({ rules: JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'rules.json'), 'utf8')) });
const adapted = (run, gold) => (gold && !run.gold ? { ...recording(run), gold: true } : run);

export function loadCorpus(dir = DEFAULT_CORPUS, { gold = GOLD_HERE } = {}) {
    return fs.readdirSync(dir).filter((f) => f.endsWith('.json.gz')).sort().map((f) => adapted(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(dir, f))).toString('utf8')), gold));
}

export function loadRun(label, dir = DEFAULT_CORPUS, { gold = GOLD_HERE } = {}) {
    return adapted(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(dir, `${label}.json.gz`))).toString('utf8')), gold);
}

/** A stored reference as an engine of gold reads it: its outputs value-equally adapted, once (Paket 1C), their text
 * hashes and evidence ranges moved to the adapted texts of the corpus they were recorded on. */
export function referenceFor(reference, gold = GOLD_HERE, dir = DEFAULT_CORPUS) {
    if (!gold || reference.gold) return reference;
    const runs = Object.fromEntries(Object.entries(reference.runs).map(([label, run]) => {
        const file = path.join(dir, `${label}.json.gz`);
        const chat = fs.existsSync(file) ? JSON.parse(zlib.gunzipSync(fs.readFileSync(file)).toString('utf8')).chat : [];
        return [label, adaptedTo(run, chat)];
    }));
    return { ...reference, runs, gold: true };
}

export async function engineAt(root = ROOT) {
    const url = (p) => pathToFileURL(path.join(root, p)).href;
    const [host, runtime, contentMod, state, validate, util, party] = await Promise.all([
        import(url('src/host.js')), import(url('src/v4/runtime.js')), import(url('src/content.js')),
        import(url('src/state.js')), import(url('src/validate.js')), import(url('src/util.js')), import(url('src/party.js')).catch(() => null),
    ]);
    const content = await contentMod.loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(root, 'content', n), 'utf8')));
    return { host, runtime, state, validate, util, content, party, version: util.ENGINE_VERSION };
}

/** A scripted model: the recorded answers of one message, in order; a different request is a visible replay error.
 * convert: package C's transparent conversion of an older extractor answer (tools/replay/contract_c.mjs). */
function scripted(answers = [], convert = null) {
    const queue = [...answers];
    let adapted = 0;
    const asked = [];
    const llm = async ({ purpose, messages }) => {
        asked.push(purpose);
        const next = queue.shift();
        if (!next) throw Object.assign(new Error(`replay: no recorded answer for ${purpose}`), { code: 'REPLAY_UNSCRIPTED' });
        // Arch-Paket 4: the emergency retry (extract_emergency) answers in the place of a recorded repair or recovery
        const role = (p) => p.replace(/_(?:repair|recovery|emergency)$/, '');
        if (role(next.purpose) !== role(purpose)) throw Object.assign(new Error(`replay: recorded ${next.purpose}, asked ${purpose}`), { code: 'REPLAY_UNSCRIPTED' });
        if (next.missing) throw Object.assign(new Error('replay: answer missing from the completion log'), { code: 'REPLAY_UNSCRIPTED' });
        if (next.error) {
            const code = { timeout: 'LLM_TIMEOUT', cancelled: 'LLM_CANCELLED', provider: 'LLM_PROVIDER' }[next.error.kind];
            throw Object.assign(new Error(`replayed ${next.error.kind} error`), code ? { code } : {}, next.error.status ? { status: next.error.status } : {},
                typeof next.error.retryable === 'boolean' ? { retryable: next.error.retryable } : {});
        }
        let text = convert ? convert(next.content, purpose) : next.content;
        // ADAPTED MOCK (Arch-P4): converted from the recorded JSON envelope – an extractor answer of the old contract is
        // played as JSON Lines of the current one (tools/extract_adapter.mjs); the record says so (adapted)
        if (/^extract/.test(purpose)) { const lines = toJsonLines(text); if (lines !== text) adapted += 1; text = lines; }
        return recordedBoardSlot(text, purpose, messages);
    };
    return { llm, asked, left: () => queue.length, adapted: () => adapted };
}

/** Replay one corpus run with the engine at `root`. only: the case ids to replay (all when null); convert(chat, i): the
 * recorded chat before case i as a counter-check reads it (Arch-P5: tests/helpers/area_model.js areaChat, ADAPTED; never
 * for a reference or a check). */
export async function replayRun(E, run, { only = null, convert = null } = {}) {
    const { host, runtime, content, util } = E;
    const chat = run.chat;
    const cases = {};
    const coverage = { player: 0, player_board: 0, player_forge: 0, player_control: 0, player_failed: 0, reply: 0, reply_failed: 0, reply_skipped_empty: 0, skipped: {} };
    const skip = (why) => { coverage.skipped[why] = (coverage.skipped[why] || 0) + 1; };
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        const r = m.extra?.avereth;
        if (!r) continue;
        const id = `${run.source.label}#${i}`;
        if (only && !only.has(id)) continue;
        // only the message under test is copied: the product writes nothing into earlier messages here
        const copy = convert ? convert(chat.slice(0, i + 1), i) : chat.slice(0, i + 1);
        const own = structuredClone(m);
        delete own.extra.avereth;
        copy[i] = own;
        if (m.is_user) {
            if (!r.input_hash) { skip('player record without input'); continue; }
            if (m.is_system && r.command) own.is_system = false; // a command line the host hid after answering it
            // Build .142: a recorded planner answer from before the finance contract gets its disclosed translation
            // (tools/replay/contract_f.mjs); it adds evidence only where the recorded words carry the recorded number
            // Handel Stufe 3: und ein Plan aus der Zeit vor cmd-2.0 die Übersetzung auf das Angebotsbuch (contract_s3.mjs)
            const trade3 = hasTradeContract(content.commandVocab);
            const prior = hasFinanceContract(content.deltaVocab) || trade3 ? host.foldChat(copy, i).state : null;
            const s = scripted(run.answers[i], prior ? (text, purpose) => {
                const t = hasFinanceContract(content.deltaVocab) ? financeText(text, purpose, prior, content, { message: own.mes ?? null }) : text;
                return trade3 && /^(?:plan|interpret)/.test(purpose) ? tradeText(t, prior, content) : t;
            } : null);
            let res;
            try {
                res = await runtime.prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: s.llm });
            } catch (err) {
                cases[id] = { kind: 'player', error: String(err.message).slice(0, 200) };
                continue;
            }
            const out = host.rec(own);
            cases[id] = recordOutput(out, { kind: 'player', action: res.action, ...(s.left() ? { unused_answers: s.left() } : {}) });
            coverage.player += 1;
            if (r.board) coverage.player_board += 1;
            if (r.forge) coverage.player_forge += 1;
            if (!r.plan) coverage.player_control += 1;
            if (r.interp?.failed) coverage.player_failed += 1;
        } else {
            if (m.is_system) continue;
            if (r.text_hash !== util.hash32(m.mes)) { skip('stale swipe record'); continue; }
            if (r.system_answer) { skip('system answer (no world)'); continue; }
            if (!r.extraction && r.events?.some((e) => e.t === 'campaign.started')) { skip('campaign start'); continue; }
            if (r.extraction?.status === 'late') { skip('extraction closed late'); continue; }
            // package C (.132): an engine of the population contract gets the recorded answer converted, the state it is
            // converted against being the one the reply is applied to (the fold before it)
            const finance = hasFinanceContract(content.deltaVocab);
            const before = hasContract(content.deltaVocab) || finance ? host.foldChat(copy, i).state : null;
            // Build .142: and an extractor answer from before the finance contract its translation (contract_f.mjs)
            const s = scripted(run.answers[i], before ? (text, purpose) => {
                let t = /^extract/.test(purpose) && hasContract(content.deltaVocab) ? contractText(text, before, content, { prose: copy[i]?.mes ?? null }) : text;
                if (finance) t = financeText(t, purpose, before, content, { prose: copy[i]?.mes ?? null });
                return t;
            } : null);
            let p;
            let x = null;
            try {
                p = runtime.processReplyAny(copy, i, content, {});
                if (p.extract) x = await runtime.runExtraction(copy, i, content, s.llm);
            } catch (err) {
                cases[id] = { kind: 'reply', error: String(err.message).slice(0, 200) };
                continue;
            }
            const out = host.rec(own);
            cases[id] = recordOutput(out, { kind: 'reply', ...(x?.foldBlocked ? { foldBlocked: x.foldBlocked.index } : {}), ...(s.left() ? { unused_answers: s.left() } : {}), ...(s.adapted() ? { adapted: s.adapted() } : {}) });
            if (s.adapted()) coverage.reply_adapted = (coverage.reply_adapted || 0) + 1;
            if (r.extraction?.status === 'skipped') coverage.reply_skipped_empty += 1;
            else if (r.extraction?.status === 'failed') coverage.reply_failed += 1;
            coverage.reply += 1;
        }
    }
    return { cases, coverage };
}

/** The original events, folded record by record with validateState after each one (reducer and state invariants). */
export function foldCheck(E, run) {
    const { state: st, validate, content, host } = E;
    const s = st.emptyState();
    const problems = [];
    let events = 0, historic = 0;
    for (let i = 0; i < run.chat.length; i++) {
        const evs = host.messageEvents(run.chat[i]);
        if (!evs.length) continue;
        for (const e of evs) {
            try { st.applyEvent(s, e); events += 1; } catch (err) { problems.push(`#${i} ${e.t}: ${err.message}`); }
        }
        if (!s.meta.started) continue;
        // ADAPTED (Arch-P5, §13.4.5): the corpus was recorded before the area model; a hunt of the old model has no area
        // and is reported by validateState on every record. Exactly these are counted apart (no save migration is
        // wanted; tests/helpers/area_model.js validateRecorded does the same in the tests); every other problem stays one
        const old = new Set(Object.values(s.quests || {}).filter((q) => q.hunt && !q.hunt.area).map((q) => `quest ${q.id} has no hunting population`));
        for (const p of validate.validateState(s, content)) { if (old.has(p)) historic += 1; else problems.push(`#${i}: ${p}`); }
    }
    const whole = host.foldChat(run.chat);
    return { events, problems: problems.slice(0, 20), problem_count: problems.length, fold_errors: whole.errors.length, ...(historic ? { historic_hunts: historic } : {}) };
}

/** Original stored events against replayed events (informative build drift; not an acceptance criterion). */
export function originalDrift(run, cases) {
    let same = 0;
    const differing = [];
    for (const [id, out] of Object.entries(cases)) {
        const i = Number(id.split('#')[1]);
        const stored = (run.chat[i].extra.avereth.events || []).map(normalizeEvent);
        if (JSON.stringify(stored) === JSON.stringify(out.events || [])) same += 1;
        else differing.push(i);
    }
    return { same, different: differing.length, records: differing };
}

/** First differing event of two outputs, for the per-record list. */
export function firstDifference(a, b) {
    const ea = a?.events || [];
    const eb = b?.events || [];
    for (let k = 0; k < Math.max(ea.length, eb.length); k++) {
        const x = JSON.stringify(ea[k]);
        const y = JSON.stringify(eb[k]);
        if (x !== y) return { event: k, baseline: ea[k]?.t ?? null, now: eb[k]?.t ?? null };
    }
    for (const key of ['action', 'corrections', 'system', 'rejected', 'continuation', 'extraction', 'error', 'foldBlocked', 'unused_answers']) {
        if (JSON.stringify(a?.[key]) !== JSON.stringify(b?.[key])) return { field: key };
    }
    return null;
}

export async function replayCorpus(root = ROOT, corpusDir = DEFAULT_CORPUS, { labels = null } = {}) {
    const E = await engineAt(root);
    const runs = loadCorpus(corpusDir, { gold: goldEngine(E.content) }).filter((r) => !labels || labels.includes(r.source.label));
    const result = { engine: E.version, ...(goldEngine(E.content) ? { gold: true } : {}), runs: {} };
    for (const run of runs) {
        const { cases, coverage } = await replayRun(E, run);
        result.runs[run.source.label] = { source: run.source, coverage, fold: foldCheck(E, run), cases, drift: originalDrift(run, cases) };
    }
    return result;
}

/** JSON with sorted keys (undefined left out): the same output gives the same text whatever order its keys were built in. */
export function canonicalJson(v) {
    if (Array.isArray(v)) return `[${v.map((x) => (x === undefined ? 'null' : canonicalJson(x))).join(',')}]`;
    if (v && typeof v === 'object') return `{${Object.keys(v).sort().filter((k) => v[k] !== undefined).map((k) => `${JSON.stringify(k)}:${canonicalJson(v[k])}`).join(',')}}`;
    return JSON.stringify(v);
}

/**
 * Review of package C: the fingerprint of one record's complete compared output (every event normalized as the
 * comparison normalizes it, corrections, system, rejected, continuation, extraction status, action, errors). An accepted
 * difference holds for exactly the output it was checked with, never for the record id alone.
 */
export function recordFingerprint(out) {
    const x = out ? { ...out, events: (out.events || []).map(normalizeEvent) } : null;
    return `sha256:${crypto.createHash('sha256').update(canonicalJson(x)).digest('hex')}`;
}

/**
 * The differences an accepted list (tests/replay/accepted_c132_vs_126.json) covers: a listed record whose replayed output
 * has exactly the listed fingerprint. A listed record with any other output is an open difference ("accepted record
 * changed"); a listed record that no longer differs is stale. Run-level integrity findings are never accepted.
 * @returns {{open: object[], accepted: string[], stale: string[]}}
 */
export function acceptedDiffs(diffs, accepted, result) {
    const open = [];
    const covered = [];
    const caseOf = (id) => result.runs[id.split('#')[0]]?.cases?.[id];
    for (const d of diffs) {
        const a = accepted?.[d.id];
        if (!a || !d.id.includes('#')) { open.push(d); continue; }
        const now = recordFingerprint(caseOf(d.id));
        if (now === a.fingerprint) covered.push(d.id);
        else open.push({ ...d, accepted_record_changed: { expected: a.fingerprint || null, now } });
    }
    const stale = Object.keys(accepted || {}).filter((id) => !diffs.some((d) => d.id === id) && result.runs[id.split('#')[0]]);
    return { open, accepted: covered, stale };
}

/**
 * The acceptance comparison. Every run the baseline names must have been replayed (and no unknown run may appear), every
 * case must match, and a replayed run must have no replay error, fold error or validation problem: any of these is a
 * listed difference, so `--check` fails on it by itself (review of .127).
 */
export function compareToBaseline(baseline, result) {
    const diffs = [];
    let compared = 0;
    for (const label of Object.keys(baseline.runs)) {
        if (!result.runs[label]) diffs.push({ id: label, missing: 'baseline run not replayed' });
    }
    for (const [label, run] of Object.entries(result.runs)) {
        const errors = Object.values(run.cases).filter((c) => c.error).length;
        if (errors) diffs.push({ id: label, integrity: `${errors} replay error(s)` });
        if (run.fold?.fold_errors) diffs.push({ id: label, integrity: `${run.fold.fold_errors} fold error(s)` });
        if (run.fold?.problem_count) diffs.push({ id: label, integrity: `${run.fold.problem_count} validation problem(s)` });
        const base = baseline.runs[label];
        if (!base) { diffs.push({ id: label, missing: 'run not in baseline' }); continue; }
        const ids = new Set([...Object.keys(base.cases), ...Object.keys(run.cases)]);
        for (const id of ids) {
            compared += 1;
            const d = firstDifference(base.cases[id], run.cases[id]);
            if (d || !base.cases[id] || !run.cases[id]) diffs.push({ id, ...(d || { missing: !base.cases[id] ? 'new case' : 'case gone' }) });
        }
    }
    return { compared, diffs };
}

/** The state right before record i of a corpus run, as the replay processes it (the chat as saved, the record removed). */
export function priorState(E, run, i) {
    const copy = run.chat.slice(0, i + 1);
    const own = structuredClone(copy[i]);
    if (own.extra) delete own.extra.avereth;
    copy[i] = own;
    return E.host.foldChat(copy, i).state;
}

function applied(E, prior, events) {
    const s = structuredClone(prior);
    try { for (const e of events || []) E.state.applyEvent(s, e); } catch (err) { return { error: String(err.message).slice(0, 120) }; }
    return s;
}

/** The differing paths (two levels deep) of two states, for the reviewer: where a difference changes the world. */
export function statePaths(a, b, depth = 2, prefix = '') {
    if (canonicalJson(a) === canonicalJson(b)) return [];
    const objects = a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b);
    if (!objects || depth === 0) return [prefix || '(state)'];
    const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
    return keys.flatMap((k) => statePaths(a[k], b[k], depth - 1, prefix ? `${prefix}.${k}` : k));
}

// The parts of the folded state that record only the last turn for display and diagnosis (src/state.js: last, inputs);
// a difference confined to them changes no saved fact of the world.
export const DIAGNOSTIC_STATE = ['last', 'inputs'];
// The mechanical parts of the state (possession, money, combat, quests, progression, place and time); every other
// state path is narrative memory (facts, knowledge, memories, relations, threads, PULSE, …). Informative for the review.
export const MECHANICAL_STATE = ['entities', 'objects', 'quests', 'encounter', 'offers', 'credits', 'claims', 'party', 'dungeons', 'guild', 'services', 'growth', 'clock', 'scene', 'places', 'rng', 'turn', 'skill_defs', 'passive_defs', 'career', 'pending_combat', 'anchors'];

/**
 * The class of one record difference, decided on the real prior state of the record: "state" when the record's events
 * fold to another world than the reference's events (with its paths, and whether a mechanical part is among them),
 * "diagnostic" when only the display/diagnosis record of the last turn differs (DIAGNOSTIC_STATE), "protocol" when the
 * world after the record is the same (diagnostic events, record fields, wording of corrections). A case that is new,
 * gone or failed is "structure". Only "protocol" and "diagnostic" differences may be accepted by a rule.
 */
export function classifyDiff(E, runs, reference, result, d) {
    if (!d.id.includes('#')) return { class: 'structure' };
    const label = d.id.split('#')[0];
    const a = reference.runs[label]?.cases?.[d.id], b = result.runs[label]?.cases?.[d.id];
    if (!a || !b || a.error || b.error) return { class: 'structure' };
    const prior = priorState(E, runs[label], Number(d.id.split('#')[1]));
    const x = applied(E, prior, a.events), y = applied(E, prior, b.events);
    const paths = statePaths(x, y);
    if (!paths.length) return { class: 'protocol' };
    const top = (p) => p.split('.')[0];
    if (paths.every((p) => DIAGNOSTIC_STATE.includes(top(p)))) return { class: 'diagnostic', paths: paths.slice(0, 12) };
    return { class: 'state', mechanical: paths.some((p) => MECHANICAL_STATE.includes(top(p))), paths: paths.slice(0, 12) };
}
export const RULE_CLASSES = ['protocol', 'diagnostic'];

/** Whether a reasoned rule covers a protocol difference: equal outputs once its event types and record fields are left out. */
export function ruleCovers(rule, a, b) {
    if (!rule?.reason || !((rule.events || []).length || (rule.fields || []).length)) return false;
    const drop = new Set(rule.events || []);
    const strip = (o) => {
        const x = { ...o, events: (o?.events || []).filter((e) => !drop.has(e.t)).map(normalizeEvent) };
        for (const f of rule.fields || []) delete x[f];
        return canonicalJson(x);
    };
    return strip(a) === strip(b);
}

/**
 * The open differences once the rules of an accepted list are applied: a rule accepts only a "protocol" difference
 * (classified on the real prior state), never a change of the world, a new, gone or failed case or a run finding.
 * @returns {{open: object[], byRule: {id: string, rule: number}[]}}
 */
export function applyRules(E, runs, reference, result, open, rules = []) {
    const left = [];
    const byRule = [];
    for (const d of open) {
        const c = rules.length ? classifyDiff(E, runs, reference, result, d) : null;
        const label = d.id.split('#')[0];
        const k = RULE_CLASSES.includes(c?.class) ? rules.findIndex((r) => ruleCovers(r, reference.runs[label].cases[d.id], result.runs[label].cases[d.id])) : -1;
        if (k >= 0) byRule.push({ id: d.id, rule: k });
        else left.push(c ? { ...d, ...c } : d);
        // a rule covers equal outputs once its events/fields are left out; the state class guarantees the rest
    }
    return { open: left, byRule };
}

export function readAccepted(file) {
    const list = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!list.inherits) return list;
    const base = readAccepted(path.join(path.dirname(file), list.inherits));
    for (const [id, entry] of Object.entries(list.cases)) {
        if (base.cases[id]?.fingerprint !== entry.previous) throw new Error('Changed previous acceptance for ' + id);
    }
    return {...list, cases:{...base.cases, ...list.cases}};
}

function summary(result) {
    const lines = [];
    for (const [label, run] of Object.entries(result.runs)) {
        const c = run.coverage;
        const errors = Object.values(run.cases).filter((x) => x.error).length;
        lines.push(`${label}: player ${c.player} (board ${c.player_board}, forge ${c.player_forge}, control ${c.player_control}, planner failed ${c.player_failed}) · reply ${c.reply} (extraction failed ${c.reply_failed}, empty ${c.reply_skipped_empty}) · skipped ${JSON.stringify(c.skipped)} · replay errors ${errors} · fold ${run.fold.events} events, ${run.fold.fold_errors} fold errors, ${run.fold.problem_count} validation problems${run.fold.historic_hunts ? ` (+${run.fold.historic_hunts} of historic hunts, counted apart)` : ''} · vs original build ${run.drift.same} same / ${run.drift.different} different`);
    }
    return lines.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const args = process.argv.slice(2);
    const opt = (name) => { const k = args.indexOf(name); return k >= 0 ? args[k + 1] : null; };
    const root = path.resolve(opt('--engine') || ROOT);
    const corpus = path.resolve(opt('--corpus') || DEFAULT_CORPUS);
    const t0 = Date.now();
    const result = await replayCorpus(root, corpus);
    console.log(`engine ${result.engine} at ${root} · ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    console.log(summary(result));
    // A private, single-run result for the comparison tests. Never read a previous run.
    if (opt('--result')) fs.writeFileSync(opt('--result'), JSON.stringify(result), {flag: 'wx'});
    const write = opt('--write-baseline');
    if (write) {
        const sha = opt('--sha');
        if (!sha) { console.error('--write-baseline needs --sha <commit of --engine>'); process.exit(2); }
        const baseline = { format: 'avereth-replay-baseline-1', sha, engine: result.engine, ignored: IGNORED, ...(result.gold ? { gold: true } : {}),
            runs: Object.fromEntries(Object.entries(result.runs).map(([k, v]) => [k, { source: v.source, coverage: v.coverage, cases: v.cases }])) };
        fs.writeFileSync(write, zlib.gzipSync(JSON.stringify(baseline), { level: 9 }));
        console.log(`baseline written: ${write} (${sha})`);
    }
    const check = opt('--check');
    if (check) {
        const E = await engineAt(root);
        const gold = goldEngine(E.content);
        const baseline = referenceFor(JSON.parse(zlib.gunzipSync(fs.readFileSync(check)).toString('utf8')), gold, corpus);
        const { compared, diffs: all } = compareToBaseline(baseline, result);
        // --accepted <file>: the reasoned list of the records an intended change makes differ (package C:
        // tests/replay/accepted_c132_vs_126.json), each accepted only with the exact output it was checked with
        // (its fingerprint); a listed record with another output, or one that no longer differs, fails the check
        const file = opt('--accepted');
        const list = file ? readAccepted(file) : null;
        // --write-fingerprints: after an intended, reviewed change, record the current outputs of the listed records
        if (file && args.includes('--write-fingerprints')) {
            if (list.inherits) throw new Error('Review inherited fingerprints individually');
            for (const id of Object.keys(list.cases)) list.cases[id].fingerprint = recordFingerprint(result.runs[id.split('#')[0]]?.cases?.[id]);
            list.engine = result.engine;
            fs.writeFileSync(file, `${JSON.stringify(list, null, 1)}\n`);
            console.log(`fingerprints written: ${file} (${Object.keys(list.cases).length} records, ${result.engine})`);
        }
        const fingerprinted = acceptedDiffs(all, list?.cases || {}, result);
        const { accepted, stale } = fingerprinted;
        // every difference left open is classified on its real prior state (state or protocol); rules accept protocol ones
        const runsByLabel = Object.fromEntries(loadCorpus(corpus, { gold }).map((r) => [r.source.label, r]));
        const { open: ruled, byRule } = applyRules(E, runsByLabel, baseline, result, fingerprinted.open, list?.rules || []);
        const open = ruled.map((d) => (d.class ? d : { ...d, ...classifyDiff(E, runsByLabel, baseline, result, d) }));
        const kinds = open.reduce((n, d) => { const k = d.class === 'state' ? (d.mechanical ? 'state:mechanical' : 'state:narrative') : d.class; return { ...n, [k]: (n[k] || 0) + 1 }; }, {});
        console.log(`baseline ${baseline.sha} (${baseline.engine}): ${compared} cases compared, ${all.length} differing${file ? `, ${accepted.length} of them accepted with their exact output, ${byRule.length} by a protocol rule, ${open.length} not accepted ${JSON.stringify(kinds)}, ${stale.length} accepted but equal` : ` ${JSON.stringify(kinds)}`}`);
        if (args.includes('--categories')) {
            const categories = { semantic: [], protocol: [], mechanical: [], unexplained: [] };
            // The four categories describe this review against its direct predecessor.
            // Older entries still have to match their original exact fingerprints.
            const reviewed = file && list.inherits ? JSON.parse(fs.readFileSync(file,'utf8')).cases : list?.cases || {};
            const inherited = accepted.filter(id => !Object.hasOwn(reviewed,id));
            for (const id of accepted.filter(id => Object.hasOwn(reviewed,id))) {
                const category = list.cases[id].category;
                categories[Object.hasOwn(categories, category) ? category : 'unexplained'].push(id);
            }
            categories.unexplained.push(...open.map(d => d.id), ...stale);
            console.log(JSON.stringify({inherited:inherited.length,...categories}));
            if (categories.unexplained.length) process.exitCode = 1;
        }
        for (const d of open.slice(0, Number(opt('--show') || 50))) console.log(JSON.stringify(d));
        for (const id of stale) console.log(JSON.stringify({ id, accepted_but_equal: true }));
        if (open.length || stale.length) process.exitCode = 1;
        // --rebase <file> --sha <commit>: the next active reference, only from a fully reviewed state
        const next = opt('--rebase');
        if (next) {
            const sha = opt('--sha');
            if (!sha) { console.error('--rebase needs --sha <commit of --engine>'); process.exit(2); }
            if (open.length || stale.length) { console.error(`--rebase refused: ${open.length} open, ${stale.length} stale`); process.exit(2); }
            const reference = { format: 'avereth-replay-baseline-1', sha, engine: result.engine, ignored: IGNORED, ...(result.gold ? { gold: true } : {}),
                previous: { sha: baseline.sha, engine: baseline.engine, differing: all.length, accepted: accepted.length, by_rule: byRule.length },
                runs: Object.fromEntries(Object.entries(result.runs).map(([k, v]) => [k, { source: v.source, coverage: v.coverage, cases: v.cases }])) };
            fs.writeFileSync(next, zlib.gzipSync(JSON.stringify(reference), { level: 9 }));
            console.log(`reference written: ${next} (${sha}, previous ${baseline.sha})`);
        }
    }
}
