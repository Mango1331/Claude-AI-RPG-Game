#!/usr/bin/env node
// Architekturtransformation Paket 5 – Gegenproben der Batch-Antwortfälle, deren erweiterte P-Größen (Zeit, Würfe, Kampf/XP)
// von ca87eeba abweichen und die keine Regel des Abgleichs erklärt (tools/replay/arch5_reconcile.mjs, summary.ext_vs_p2).
//
// Batch-Replays spielen eine Antwort auf dem AUFGEZEICHNETEN Vorzustand (dem Ergebnis der alten Engine) und die alte
// Extractorantwort über tools/extract_adapter.mjs (ADAPTED MOCK). Drei Proben trennen diese Artefakte vom Produktverhalten;
// alle ändern nur, was dieses Werkzeug abspielt – nie die Originale (Korpus, Referenz):
//
//   recorded     der Fall wie im Abgleich (aufgezeichneter Vorzustand, Adapter)
//   place_line   ADAPTED MOCK nur hier: die Ortszeile, die eine JSON-Lines-Antwort zur alten Ankunft trüge
//                ({type:place, known:here, alaric_here:true}); der Adapter erzeugt für einen Fund (Weg ohne bekanntes Ziel)
//                keine, so bleibt dort die Ankunft aus
//   place_area   dieselbe Ortszeile auf dem ins Gebietsmodell übertragenen Vorzustand (tests/helpers/area_model.js)
//   chain        Kettenprobe: der Spielerzug davor neu mit dieser Engine (sein neuer Record), dann die Antwort darauf –
//                statt auf dem Vorzustand der alten Engine, die einen schon mit dem Zug gebuchten Weg nicht kennt
//   chain_halt0  ADAPTED MOCK nur hier: wie chain, die Haltzeilen des Adapters (alte Antwort: expected.<n>.arrived false)
//                mit minutes 0 – der Vertragsfall „nie aufgebrochen“ (content/deltas.json halt.minutes, min 0)
//   chain_nohalt ADAPTED MOCK nur hier: wie chain, ohne die Haltzeilen des Adapters
//
// ca87eeba: Zeit/Orte/Kampf seiner Antwort aus dem Abgleich (--recon, ext_vs_p2); sein Spielerzug aus demselben Beleg, wo er
// dort abweicht, sonst gleich dem neuen. Seine Reiseregeln entsprechen der aufgezeichneten Engine, sein Vorzustand also seiner
// Kette.
//
//   node tools/replay/arch5_probe.mjs --recon <reconciliation.json[.gz]> [--out <file.json>] [<Fall> …]
//   (ohne Fälle: die ungeklärten unter summary.ext_vs_p2.unexplained und die einzeln begründeten (ohne Regel) des Belegs)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { engineAt, loadCorpus, replayRun, goldEngine, DEFAULT_CORPUS } from './replay.mjs';
import { toJsonLines } from '../extract_adapter.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const reconFile = opt('--recon');
const outFile = opt('--out');
if (!reconFile) { console.error('usage: arch5_probe.mjs --recon <reconciliation.json[.gz]> [--out file] [cases…]'); process.exit(2); }
const raw = fs.readFileSync(reconFile);
const REC = JSON.parse(reconFile.endsWith('.gz') ? zlib.gunzipSync(raw).toString('utf8') : raw.toString('utf8'));
const ids = args.length ? args : [...new Set([...(REC.summary?.ext_vs_p2?.unexplained || []),
    ...Object.entries(REC.ext_vs_p2 || {}).filter(([, x]) => !x.rule).map(([id]) => id)])];

const { extractJsonObject } = await import(pathToFileURL(path.join(ROOT, 'src/v4/json.js')).href);
const { areaChat } = await import(pathToFileURL(path.join(ROOT, 'tests/helpers/area_model.js')).href);
const E = await engineAt(ROOT);
const runs = loadCorpus(DEFAULT_CORPUS, { gold: goldEngine(E.content) });
const toArea = (c, i) => areaChat(c, (x) => E.host.foldChat(x), i);

const sumOf = (ev = []) => {
    const t = {};
    let n = 0;
    for (const e of ev) if (e.t === 'time.advanced') { t[e.d.why] = (t[e.d.why] || 0) + e.d.minutes; n += e.d.minutes; }
    return { minutes: n, time: t, moves: ev.filter((e) => e.t === 'scene.moved' && e.d.at).map((e) => e.d.at), checks: ev.filter((e) => e.t === 'check.recorded').length,
        xp: ev.filter((e) => e.t === 'xp.changed' || e.t === 'level.up').map((e) => (e.t === 'level.up' ? 'level.up' : `xp:${e.d.who || ''}`)) };
};
const total = (t) => Object.values(t || {}).reduce((a, b) => a + b, 0);

/** The run with the extractor answer of message n changed line by line (ADAPTED MOCK, this probe only). */
function withLines(run, n, change) {
    const calls = run.answers[n] || [];
    const tf = (c) => {
        if (!/extract/.test(c.purpose)) return c;
        const lines = String(toJsonLines(c.content)).split('\n').filter((l) => l.trim());
        const out = change(lines.map((l) => { try { return JSON.parse(l); } catch { return l; } }), c);
        return { ...c, content: out.map((o) => (typeof o === 'string' ? o : JSON.stringify(o))).join('\n') };
    };
    return { ...run, answers: { ...run.answers, [n]: calls.map(tf) } };
}

/** The place lines a JSON Lines answer would carry for the old answer's arrivals (arrive deltas, else an expected step's at). */
function placeLinesOf(run, n) {
    const ex = (run.answers[n] || []).find((c) => /extract/.test(c.purpose));
    const v = ex ? extractJsonObject(ex.content).value : null;
    const prior = E.host.foldChat(run.chat.slice(0, n)).state;
    const lines = [];
    const add = (at) => {
        if (typeof at === 'string') lines.push({ type: 'place', ref: at, name: prior.places?.[at]?.name || at, known: 'here', alaric_here: true });
        else if (at?.new && typeof at.new === 'object') lines.push({ type: 'place', ref: at.new.name, name: at.new.name, kind: at.new.kind || 'site', known: 'here', ...(at.new.parent ? { parent: typeof at.new.parent === 'string' ? at.new.parent : at.new.parent?.new?.name } : {}), alaric_here: true });
    };
    for (const d of v?.deltas || []) if (d.type === 'arrive') add(d.at);
    if (!lines.length) for (const e of Object.values(v?.expected || {})) if (e?.arrived !== false && e?.at) add(e.at);
    return lines;
}

async function replyOf(run, id, { convert = null } = {}) {
    return sumOf((await replayRun(E, run, { only: new Set([id]), ...(convert ? { convert } : {}) })).cases[id]?.events);
}

/** Kettenprobe: the player step n-1 anew (its new record kept through convert), then the reply n on it. */
async function chainOf(run, n) {
    const label = run.source.label;
    const stepId = `${label}#${n - 1}`, id = `${label}#${n}`;
    let held = null;
    const step = sumOf((await replayRun(E, run, { only: new Set([stepId]), convert: (c) => { held = c; return c; } })).cases[stepId]?.events);
    const stepMsg = held?.[n - 1];
    const reply = sumOf((await replayRun(E, run, { only: new Set([id]), convert: (c) => { const x = [...c]; if (stepMsg?.extra?.avereth) x[n - 1] = stepMsg; return x; } })).cases[id]?.events);
    return { step, reply, minutes: step.minutes + reply.minutes, step_record: !!stepMsg?.extra?.avereth };
}

const out = { format: 'arch5-probe-1', engine: E.version || null, recon: path.basename(reconFile), cases: {} };
for (const id of ids) {
    const [label, n0] = id.split('#');
    const n = Number(n0);
    const run = runs.find((r) => r.source.label === label);
    if (!run) { out.cases[id] = { error: 'no such run' }; continue; }
    const lines = placeLinesOf(run, n);
    const withPlace = lines.length ? withLines(run, n, (xs) => [...xs, ...lines]) : null;
    const haltLines = (xs) => xs.map((o) => (o && typeof o === 'object' && o.type === 'halt' ? { ...o, minutes: 0 } : o));
    const hasHalt = String(toJsonLines((run.answers[n] || []).find((c) => /extract/.test(c.purpose))?.content || '')).includes('"type":"halt"');
    const xs = REC.ext_vs_p2?.[`${label}#${n - 1}`], xr = REC.ext_vs_p2?.[id];
    const row = {
        recorded: await replyOf(run, id),
        place_lines: lines,
        place_line: withPlace ? await replyOf(withPlace, id) : null,
        place_area: withPlace ? await replyOf(withPlace, id, { convert: toArea }) : null,
        chain: await chainOf(run, n),
        chain_halt0: hasHalt ? await chainOf(withLines(run, n, haltLines), n) : null,
        chain_nohalt: hasHalt ? await chainOf(withLines(run, n, (xs) => xs.filter((o) => !(o && typeof o === 'object' && o.type === 'halt'))), n) : null,
        p2: xr ? { minutes: total(xr.p2.time), time: xr.p2.time, moves: xr.p2.moves, combat: xr.p2.combat, rejected: xr.p2.rejected } : null,
        p2_step_minutes: xs ? total(xs.p2.time) : null,
    };
    const p2Chain = row.p2 ? (row.p2_step_minutes ?? row.chain.step.minutes) + row.p2.minutes : null;
    row.equal_p2 = {
        place_line: row.place_line && row.p2 ? row.place_line.minutes === row.p2.minutes : null,
        place_area: row.place_area && row.p2 ? row.place_area.minutes === row.p2.minutes : null,
        chain: p2Chain == null ? null : row.chain.minutes === p2Chain,
        chain_halt0: row.chain_halt0 && p2Chain != null ? row.chain_halt0.minutes === p2Chain : null,
        chain_nohalt: row.chain_nohalt && p2Chain != null ? row.chain_nohalt.minutes === p2Chain : null,
    };
    out.cases[id] = row;
    const f = (x) => (x ? `${x.minutes} ${JSON.stringify(x.time)}` : '–');
    console.log(`${id} | aufgezeichnet ${f(row.recorded)} | Ortszeile ${f(row.place_line)} | +Gebiet ${f(row.place_area)} | Kette ${row.chain.step.minutes}+${row.chain.reply.minutes} | Kette halt0 ${row.chain_halt0 ? row.chain_halt0.minutes : '–'} | ohne Halt ${row.chain_nohalt ? row.chain_nohalt.minutes : '–'} | ca87eeba ${row.p2 ? row.p2.minutes : '–'} (Kette ${p2Chain ?? '–'}) | gleich: ${Object.entries(row.equal_p2).filter(([, v]) => v).map(([k]) => k).join(',') || 'keine'}`);
}
if (outFile) fs.writeFileSync(outFile, JSON.stringify(out, null, 1) + '\n');
