// Consolidate the evaluator + checker JSON of the six runs into per-run and per-variant counts (checker corrections applied).
import fs from 'node:fs';
const dir = process.argv[2];
const runs = { R1: 'A', R2: 'A', R3: 'B', R4: 'B', R5: 'C', R6: 'C' };
const load = (f) => JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'));
const out = {};
for (const [r, v] of Object.entries(runs)) {
    const e = load(`eval_${r}.json`), c = load(`check_${r}.json`);
    const moves = e.movement_attempts.map((a) => ({ ...a, kind: 'move' }));
    const unreq = e.unrequested_moves.map((a) => ({ ...a, kind: 'unrequested' }));
    const corrections = [];
    for (const x of c.checked) {
        if (x.verdict === 'confirmed') continue;
        if (/identity/i.test(x.item) || x.turn === 0) { corrections.push(x); continue; }
        const pool = /unrequested/i.test(x.item) ? unreq : moves;
        const a = pool.find((y) => y.turn === x.turn);
        if (!a) { corrections.push({ ...x, unmatched: true }); continue; }
        if (x.verdict === 'refuted') { a.refuted = true; a.error_classes = []; a.severity = null; a.primary = false; }
        else {
            if (Number.isInteger(x.corrected_outcome_class)) a.outcome_class = x.corrected_outcome_class;
            if (Array.isArray(x.corrected_error_classes)) a.error_classes = x.corrected_error_classes;
            if (x.corrected_severity !== undefined && x.corrected_severity !== null) a.severity = x.corrected_severity;
            a.corrected = x.reason.slice(0, 160);
        }
    }
    const extra = [];
    for (const m of c.missed) {
        if (/movement attempt not classified/i.test(m.what)) moves.push({ turn: m.turn, player_intent: m.what.slice(0, 120), outcome_class: m.outcome_class ?? 1, error_classes: m.error_classes || [], severity: m.severity ?? null, primary: (m.error_classes || []).length > 0, kind: 'move', added: true });
        else if ((m.error_classes || []).length || m.severity) extra.push({ turn: m.turn, what: m.what.slice(0, 160), error_classes: m.error_classes || [], severity: m.severity ?? null, kind: 'missed_error' });
    }
    const errs = [...moves, ...unreq].filter((a) => (a.error_classes || []).length && !a.refuted);
    const primary = [...errs.filter((a) => a.primary), ...extra];
    const count = (list, f) => list.reduce((acc, a) => { for (const k of [].concat(f(a))) acc[k] = (acc[k] || 0) + 1; return acc; }, {});
    out[r] = {
        variant: v, run: e.run,
        movement_attempts: moves.length, unrequested: unreq.length,
        outcome: count(moves, (a) => String(a.outcome_class)),
        unrequested_outcome: count(unreq, (a) => String(a.outcome_class)),
        primary_errors: primary.length,
        primary_by_class: count(primary, (a) => a.error_classes.map(String)),
        primary_by_severity: count(primary, (a) => String(a.severity)),
        dependent_errors: errs.filter((a) => !a.primary).length,
        extra_turns: [...moves, ...unreq].reduce((s, a) => s + (a.extra_turns_needed || 0), 0),
        identity: { duplicates: e.identity.duplicates.length, wrong_parent: e.identity.wrong_parent.length + corrections.filter((x) => /wrong_parent/.test(x.item) && x.verdict === 'corrected').length, merges_booked: e.identity.merges.length - corrections.filter((x) => /merge/.test(x.item)).length, revisits: e.identity.revisits.length, revisits_same_id: e.identity.revisits.filter((x) => x.same_id !== false).length },
        severe: primary.filter((a) => a.severity === 'severe').map((a) => `T${a.turn} ${JSON.stringify(a.error_classes)} ${(a.player_intent || a.what || '').slice(0, 70)}`),
        medium: primary.filter((a) => a.severity === 'medium').map((a) => `T${a.turn} ${JSON.stringify(a.error_classes)} ${(a.player_intent || a.what || '').slice(0, 70)}`),
        non_movement: e.non_movement_notes || [],
    };
}
const sum = (v) => {
    const rs = Object.values(out).filter((x) => x.variant === v);
    const add = (k) => rs.reduce((acc, x) => { for (const [kk, n] of Object.entries(x[k])) acc[kk] = (acc[kk] || 0) + n; return acc; }, {});
    return { runs: rs.length, movement_attempts: rs.reduce((s, x) => s + x.movement_attempts, 0), unrequested: rs.reduce((s, x) => s + x.unrequested, 0), outcome: add('outcome'), unrequested_outcome: add('unrequested_outcome'), primary_errors: rs.reduce((s, x) => s + x.primary_errors, 0), primary_by_class: add('primary_by_class'), primary_by_severity: add('primary_by_severity'), dependent_errors: rs.reduce((s, x) => s + x.dependent_errors, 0), extra_turns: rs.reduce((s, x) => s + x.extra_turns, 0), identity: add('identity') };
};
const total = { A: sum('A'), B: sum('B'), C: sum('C') };
fs.writeFileSync(`${dir}/consolidated.json`, JSON.stringify({ runs: out, variants: total }, null, 1));
console.log(JSON.stringify(total, null, 1));
for (const [r, x] of Object.entries(out)) console.log(r, x.variant, 'severe:', JSON.stringify(x.severe), '\n   medium:', JSON.stringify(x.medium));
