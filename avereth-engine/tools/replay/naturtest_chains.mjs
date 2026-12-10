// Mechanikrunde, Paket 6 (gekoppelte Originalketten, Fachplan §12.6): every original of the natural test
// (tests/replay/naturtest/) played whole as one chain through an engine – each turn on the chat the previous replay left,
// with the recorded planner and extractor answers (ids carried over by name where the chain made the same thing under
// another id: naturtest.mjs carryIds). A measure, not a judgement: the recorded answers were made for the original's
// states, and where a chosen rule changes what a turn books (N5 B makes the kill two turns earlier, N7 A arrives where the
// original stayed) the later answers name what is no longer so. Per run: turns, replay and fold errors, state problems,
// the turns whose model calls differ from the recording (drift: a repair the recording does not have, a repair no longer
// needed, a call no longer made) and, with --base <engine dir>, the first turn whose booked state or events differ from
// the base engine's chain and the drift that only this engine shows.
//   node tools/replay/naturtest_chains.mjs [--engine <dir>] [--base <dir>] [--json <file>] [run …]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from './replay.mjs';
import { loadNaturtest, replayChain, NATURTEST_DIR } from './naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
export const RUNS = fs.readdirSync(NATURTEST_DIR).filter((f) => f.endsWith('.json.gz')).map((f) => f.replace(/\.json\.gz$/, '')).sort();

/** The whole chain of run `id` on engine E: {turns, chat, state}. */
export async function wholeChain(E, id) {
    const n = loadNaturtest(id).messages.filter((m) => m.is_user).length;
    return replayChain(E, id, 1, n, { carry: true });
}
const recordedCalls = (run, t) => [...(run.answers[t.index] || []), ...(run.answers[t.index + 1] || [])].map((a) => a.purpose);
const drifted = (run, t) => t.action === 'abort' || t.asked.join() !== recordedCalls(run, t).join();
const summary = (t) => { const pc = t.after.entities.pc?.sheet || {}; return JSON.stringify([t.after.scene?.at, pc.level, pc.xp, pc.gold, !!t.after.encounter]); };
const kinds = (t) => [...t.events, ...t.replyEvents].map((e) => e.t).join();

/** The measure of one engine (and its base) over the runs. */
export async function measure({ engine = root, base = null, runs = RUNS } = {}) {
    const E = await engineAt(path.resolve(engine));
    const B = base ? await engineAt(path.resolve(base)) : null;
    const out = {};
    for (const id of runs) {
        const run = loadNaturtest(id);
        const turns = await wholeChain(E, id);
        const last = turns.at(-1);
        const folded = E.host.foldChat(last.chat);
        const saved = E.host.foldChat(JSON.parse(JSON.stringify(last.chat)));
        const { validateState } = await import(path.join(path.resolve(engine), 'src/validate.js'));
        const r = {
            turns: turns.length,
            replayErrors: turns.flatMap((t, k) => t.errors.map((e) => `#${k + 1} ${e}`)),
            foldErrors: (folded.errors || []).length,
            stateProblems: validateState(folded.state, E.content),
            savedSame: JSON.stringify(saved.state) === JSON.stringify(folded.state),
            drift: turns.map((t, k) => (drifted(run, t) ? k + 1 : 0)).filter(Boolean),
            carried: turns.reduce((n, t) => n + Object.keys(t.carried || {}).length, 0),
            end: { at: folded.state.scene?.at, level: folded.state.entities.pc?.sheet?.level, gold: folded.state.entities.pc?.sheet?.gold },
        };
        if (B) {
            const bt = await wholeChain(B, id);
            const first = turns.findIndex((t, k) => summary(t) !== summary(bt[k]) || kinds(t) !== kinds(bt[k]));
            r.firstDifference = first < 0 ? null : first + 1;
            r.driftOnlyHere = turns.map((t, k) => (drifted(run, t) && !drifted(run, bt[k]) ? k + 1 : 0)).filter(Boolean);
            r.baseEnd = { level: bt.at(-1).after.entities.pc?.sheet?.level, gold: bt.at(-1).after.entities.pc?.sheet?.gold };
        }
        out[id] = r;
    }
    return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const args = process.argv.slice(2);
    const opt = (f) => { const i = args.indexOf(f); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
    const engine = opt('--engine') || root, base = opt('--base'), json = opt('--json');
    const res = await measure({ engine, base, runs: args.length ? args : RUNS });
    for (const [id, r] of Object.entries(res)) {
        console.log(`${id.padEnd(10)} turns ${String(r.turns).padStart(3)} · replay errors ${r.replayErrors.length} · fold errors ${r.foldErrors} · state problems ${r.stateProblems.length} · saved=same ${r.savedSame} · drift ${r.drift.length} · ids carried ${r.carried}`
            + (base ? ` · first difference #${r.firstDifference ?? '–'} · drift only here ${r.driftOnlyHere.length ? r.driftOnlyHere.join(',') : '–'}` : ''));
    }
    if (json) fs.writeFileSync(json, `${JSON.stringify(res, null, 1)}\n`);
}
