// Mechanikrunde (Fachplan §12.4, Abschluss): the compact free travel evaluation of the natural test's movement originals
// under one grid, for two engines on the same inputs (each player turn on the original's own prefix: its state and dice;
// recorded planner and extractor answers). No study: what a turn that moves him, or asks to, books.
// Grid per player turn (commands of the System aside):
//   go        the recorded plan has a way (go, journey.continue, or an intent he sets out on now)
//   no_go     no way in the plan, but his words ask for one (a verb of going with a goal); counted, never judged
// and for every go turn its result: arrived (the turn ends at the way's goal or a place the reply's report or the engine
// made for it), halted (a halt on the road or short of the goal), stayed (he did not move; the way NOT DONE, refused
// or held back), scene (a move within the place he stands at, or he is there already), open (the recording ends the
// turn without a result: no outcome to judge); minutes booked; a blockade episode is two or more go turns in a row that
// stay. A stay is no verdict on its own: the report names each one's cause (the turn's line, or the plan's dropped way).
// Beside it, as the Fachplan asks: the way's target (known: a place he names by id; new: a place the plan names anew;
// scene: a spot within the place; continue: the journey he is on; intent: an errand he sets out on now), its span by the
// places before and after (local within one settlement or one countryside, gate between a settlement and its countryside,
// area between two settlements' regions), an open PULSE window on the turn, and for every arrival the next player turn
// played on (a chain of the two, ids carried): ok, not_done (a NOT DONE line) or error.
// GPT-MECH-04 (Mechanik-Naturtest 10.12.2026): a changed place id alone proves no arrival. Beside the grid above (unchanged,
// for comparison with the earlier evaluation) every go turn gets a verdict on what he meant:
//   journey    he goes on along a journey he is on (its goal is the journey's; the old grid's arrived)
//   goal       he ends at the goal he chose (a known place: it or a place in it; a new one: a place whose name his goal's
//              words cover, either way), in the right area (a way whose words leave his town ends out of it: GPT-MECH-04)
//   goal_area  at the goal he chose, but in the wrong area (his words leave the town, the place is one of the town)
//   other      he moved, but not to the goal he chose (another place's id)
//   halt       a halt on the way (the story's or PULSE's), his choice of a stop included
//   scene      a move within the place he stands at
//   block      he stayed and the turn says why (a refusal, NOT DONE): a candidate false blockade, for the evaluator to judge
//   stayed     he stayed without a stated reason (the plan dropped the way, the reply ignored it)
//   open       no outcome to judge
// and the follow-up of a goal or other arrival: repeat when his next message asks again for a way to the same goal
// (he did not see himself arrive), as well as next (the next turn played on). Movement wishes the planner lost (no_go)
// count into wishes = go + no_go; carried = go / wishes.
//   node tools/replay/naturtest_travel_eval.mjs --base <engine dir> [--engine <dir>] [--json <file>] [run …]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from './replay.mjs';
import { loadNaturtest, replayTurn, replayChain } from './naturtest.mjs';
import { RUNS } from './naturtest_chains.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const { covers, leavesSettlement } = await import('../../src/v4/movement.js');
const { settlementOf, placeName } = await import('../../src/v4/domain.js');
const { dungeonOf } = await import('../../src/v4/dungeon.js');
const WAYS = new Set(['go', 'journey.continue']);
const GOING = /\b(?:go|goes|head|heads|walk|walks|travel|return|ride|set (?:out|off)|make (?:my|his) way|cross(?:es)?|follow|leave|climb|enter|step (?:out|outside|inside)|back to)\b[^.!?]{0,80}\b(?:to|toward|towards|into|for|back|out|across|along|through|up|down)\b/i;

function planOf(run, i) {
    const a = (run.answers[i] || []).filter((x) => /^plan/.test(x.purpose)).at(-1);
    try { return JSON.parse(a?.content || '{}').commands || []; } catch { return []; }
}
function classify(t) {
    const ev = [...t.events, ...t.replyEvents];
    const moved = ev.filter((e) => e.t === 'scene.moved' && e.d.at);
    const minutes = ev.filter((e) => e.t === 'time.advanced' && e.d.why === 'travel').reduce((n, e) => n + (e.d.minutes || 0), 0);
    const outcome = t.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome;
    const lines = (outcome?.actions || []).join('\n');
    const halted = /road halted|halted|HALT/i.test(lines) || ev.some((e) => e.t === 'scene.moved' && /^On the way to/.test(e.d.place || '') && !e.d.at);
    const from = t.before.scene?.at, to = t.after.scene?.at;
    const dropped = t.events.find((e) => e.t === 'cmd.interpreted')?.d?.dropped?.find((c) => WAYS.has(c.type));
    let result;
    if (to !== from && moved.length) result = halted ? 'halted' : 'arrived';
    else if (halted) result = 'halted';
    else if (!outcome) result = 'open';
    else if (/within the place|he stays at|already at/i.test(lines) || (/^NOTHING TO BOOK/.test(lines) && !dropped)) result = 'scene';
    else result = 'stayed';
    const reason = result === 'stayed' ? (lines.match(/NOT DONE[^\n]{0,120}|refused[^\n]{0,120}/i)?.[0] || (dropped ? `way dropped: ${dropped.rule}` : null)) : null;
    return { result, minutes, reason };
}

function targetOf(cmds) {
    const c = cmds.find((x) => WAYS.has(x.type) || (x.type === 'intent.set' && x.go_now));
    if (c.type === 'journey.continue') return 'continue';
    if (c.type === 'intent.set') return 'intent';
    if (typeof c.to === 'string') return 'known';
    if (c.to?.new) return 'new';
    return 'scene';
}
/** The goals his ways name, in order: a known place's id, else its words (the new place's name, the step's words). */
function goalsOf(cmds) {
    return cmds.filter((x) => WAYS.has(x.type) || (x.type === 'intent.set' && x.go_now)).map((c) => {
        if (c.type === 'journey.continue') return { journey: true };
        if (typeof c.to === 'string') return { id: c.to };
        const words = typeof c.to?.new === 'string' ? c.to.new : c.to?.new?.name || c.choice || c.goal || null;
        return words ? { words: String(words) } : null;
    }).filter(Boolean);
}
const goalOf = (cmds) => goalsOf(cmds).at(-1) || null;
const STOP = new Set(['the', 'and', 'with', 'from', 'into', 'onto', 'toward', 'towards', 'past', 'across', 'beyond', 'after', 'under', 'over', 'along', 'near', 'by', 'of', 'to', 'at', 'in', 'on', 'up', 'down', 'back', 'out', 'my', 'his', 'her', 'their', 'our', 'a', 'an']);
const keys = (x) => String(x || '').toLowerCase().replace(/[’']s\b/g, '').split(/[^a-z]+/).filter((w) => w.length >= 3 && !STOP.has(w)).map((w) => w.replace(/s$/, ''));
/** The same place by its words: half or more of the content words of the shorter name stand in the other (stems). */
function sameWords(a, b) {
    const x = keys(a), y = keys(b);
    if (!x.length || !y.length) return false;
    const [short, long] = x.length <= y.length ? [x, new Set(y)] : [y, new Set(x)];
    return short.filter((w) => long.has(w)).length * 2 >= short.length;
}
/** GPT-MECH-04: what he meant, not only whether the id changed (see the head of this file). */
function verdictOf(t, row, goals, text) {
    if (row.result === 'open') return 'open';
    if (row.result === 'halted') return 'halt';
    if (row.result === 'scene') return 'scene';
    if (row.result === 'stayed') return row.reason ? 'block' : 'stayed';
    const s = t.after, at = s.scene?.at, from = t.before.scene?.at;
    const goal = goals.at(-1) || null;
    if (goal?.journey) return 'journey';
    // a step on inside a Dungeon ("I go on", "deeper"): its next part is the goal
    if (goal?.words && !keys(goal.words).length && /\blevel\b|\bpart\b/.test(String(s.places[at]?.name || ''))) return 'goal';
    // a known goal: the place, a room or part of it; words: the place's name, or the Dungeon he is in by its name
    const deep = dungeonOf(s, at);
    const hits = (g) => (g.id ? (at === g.id || String(at).startsWith(`${g.id}.`) || s.places[at]?.parent === g.id || deep === g.id)
        : sameWords(g.words, s.places[at]?.name) || (!!deep && sameWords(g.words, s.places[deep]?.name)));
    if (!goals.some(hits)) return 'other';
    const town = settlementOf(t.before, from);
    const leaves = !!town && !goal?.id && leavesSettlement(`${text} ${goal?.words || ''}`, placeName(t.before, town));
    return leaves && settlementOf(s, at) === town ? 'goal_area' : 'goal';
}
const region = (at) => String(at || '').split('.').slice(0, 2).join('.');
const outside = (at) => /\.umland\b|^realm\./.test(String(at || ''));
function spanOf(t) {
    const a = t.before.scene?.at, b = t.after.scene?.at;
    if (!a || !b || a === b) return 'none';
    if (region(a) !== region(b)) return 'area';
    return outside(a) === outside(b) ? 'local' : 'gate';
}
const count = (rows, key) => rows.reduce((o, r) => { if (r[key] != null) o[r[key]] = (o[r[key]] || 0) + 1; return o; }, {});

/** The grid of one engine over the runs: per run its counts, per turn its row. */
export async function evaluate(E, runs = RUNS) {
    const out = {};
    for (const id of runs) {
        const run = loadNaturtest(id);
        const rows = [];
        const users = run.messages.map((m, i) => (m.is_user ? i : -1)).filter((i) => i >= 0);
        for (let n = 1; n <= users.length; n++) {
            const i = users[n - 1];
            const m = run.messages[i];
            if (m.extra?.avereth?.command || /^#/.test(String(m.mes).trim())) continue;
            const cmds = planOf(run, i);
            const way = cmds.some((c) => WAYS.has(c.type) || (c.type === 'intent.set' && c.go_now));
            if (!way) { if (GOING.test(m.mes)) rows.push({ n, kind: 'no_go' }); continue; }
            const t = await replayTurn(E, id, n);
            const row = { n, kind: 'go', ...classify(t), errors: t.errors.length, target: targetOf(cmds), span: spanOf(t), pulse: t.events.find((e) => e.t === 'pulse.rolled' && e.d?.open)?.d?.kind || null };
            const goal = goalOf(cmds);
            row.verdict = verdictOf(t, row, goalsOf(cmds), m.mes);
            if (row.kind === 'go') Object.assign(row, { goal: goal?.id || goal?.words || null, at: t.after.places[t.after.scene?.at]?.name || t.after.scene?.at || null });
            const next = users[n];
            // he asks again for a way to the same goal in his next message: he did not see himself arrive
            if (['goal', 'goal_area', 'other'].includes(row.verdict) && next != null) {
                const again = goalOf(planOf(run, next));
                row.repeat = !!goal && !!again && ((goal.id && again.id === goal.id) || sameWords(goal.words, again.words));
            }
            if (row.result === 'arrived' && next != null && !run.messages[next].extra?.avereth?.command && !/^#/.test(String(run.messages[next].mes).trim())) {
                const [, f] = await replayChain(E, id, n, n + 1, { carry: true });
                const lines = (f.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome?.actions || []).join('\n');
                row.next = f.errors.length ? 'error' : /NOT DONE/.test(lines) ? 'not_done' : 'ok';
            }
            rows.push(row);
        }
        const go = rows.filter((r) => r.kind === 'go');
        let episodes = 0, run_ = 0;
        for (const r of go) { if (r.result === 'stayed') { run_ += 1; if (run_ === 2) episodes += 1; } else run_ = 0; }
        out[id] = { rows, counts: { go: go.length, no_go: rows.length - go.length, arrived: go.filter((r) => r.result === 'arrived').length, halted: go.filter((r) => r.result === 'halted').length, scene: go.filter((r) => r.result === 'scene').length, open: go.filter((r) => r.result === 'open').length, stayed: go.filter((r) => r.result === 'stayed').length, minutes: go.reduce((s, r) => s + r.minutes, 0), episodes }, by: { target: count(go, 'target'), span: count(go, 'span'), pulse: count(go, 'pulse'), next: count(go, 'next'), verdict: count(go, 'verdict'), repeat: go.filter((r) => r.repeat).length } };
    }
    return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const args = process.argv.slice(2);
    const opt = (f) => { const i = args.indexOf(f); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
    const engine = opt('--engine') || root, base = opt('--base'), json = opt('--json');
    const runs = args.length ? args : RUNS;
    const res = { engine: await evaluate(await engineAt(path.resolve(engine)), runs) };
    if (base) res.base = await evaluate(await engineAt(path.resolve(base)), runs);
    const sum = (r) => Object.values(r).reduce((a, x) => { for (const [k, v] of Object.entries(x.counts)) a[k] = (a[k] || 0) + v; return a; }, {});
    for (const [name, r] of Object.entries(res)) console.log(name.padEnd(6), JSON.stringify(sum(r)));
    // the grid's cross table per engine: target × result, span of the arrivals, follow-up of the arrivals, PULSE windows
    for (const [name, r] of Object.entries(res)) {
        const go = Object.values(r).flatMap((x) => x.rows).filter((x) => x.kind === 'go');
        const cross = {};
        for (const x of go) { const k = cross[x.target] || (cross[x.target] = {}); k[x.result] = (k[x.result] || 0) + 1; }
        console.log(name.padEnd(6), 'target×result', JSON.stringify(cross));
        console.log(name.padEnd(6), 'span', JSON.stringify(count(go, 'span')), 'next', JSON.stringify(count(go, 'next')), 'pulse', JSON.stringify(count(go, 'pulse')), 'errors', go.reduce((n, x) => n + x.errors, 0));
        // GPT-MECH-04: what he meant (verdict), his repeated asks, and the wishes the planner carried
        const wishes = Object.values(r).flatMap((x) => x.rows).length;
        console.log(name.padEnd(6), 'verdict', JSON.stringify(count(go, 'verdict')), 'repeat', go.filter((x) => x.repeat).length, 'wishes', wishes, 'carried', wishes ? `${(100 * go.length / wishes).toFixed(1)} %` : '-');
    }
    if (base) for (const id of runs) {
        const a = res.base[id].rows, b = res.engine[id].rows;
        const diff = b.filter((r) => r.kind === 'go').map((r) => [r, a.find((x) => x.n === r.n)]).filter(([r, x]) => x && x.result !== r.result).map(([r, x]) => `#${r.n} ${x.result}→${r.result}`);
        console.log(id.padEnd(10), JSON.stringify(res.engine[id].counts), diff.length ? `changed: ${diff.join(', ')}` : '');
    }
    if (json) fs.writeFileSync(json, `${JSON.stringify(res, null, 1)}\n`);
}
