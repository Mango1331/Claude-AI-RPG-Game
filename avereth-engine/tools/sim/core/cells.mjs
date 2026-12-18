// Cells, pools and pairs over runner rows (GPT-Gegenreview ASL-01). Every row carries its effective case spec
// (row.spec, set by the runner) and its variant:
//   - a detail cell is one case × one variant: every effective parameter, never a display name;
//   - a pool merges only the dimensions it names and says which (pooled) and how many rows it holds;
//   - a pair is the same variant and repetition and the same case apart from the compared axis; references that are
//     missing or not unique are counted, and a comparison with an ambiguous reference is blocked, not guessed.
// The order of variants or cases never changes a result.

export const stable = (x) => (Array.isArray(x) ? `[${x.map(stable).join(',')}]` : x && typeof x === 'object' ? `{${Object.keys(x).sort().map((k) => `${JSON.stringify(k)}:${stable(x[k])}`).join(',')}}` : JSON.stringify(x));
const without = (spec, drop) => Object.fromEntries(Object.entries(spec || {}).filter(([k]) => !drop.includes(k)));

/** The key of a row's case without the dropped dimensions, within its variant. */
export const keyOf = (r, drop = []) => `${r.variant}|${stable(without(r.spec, drop))}`;

/** Group rows by variant and case spec minus `pool` (default: nothing pooled = detail cells). */
export function cellsOf(rows, { pool = [] } = {}) {
  const by = new Map();
  for (const r of rows) {
    const k = keyOf(r, pool);
    if (!by.has(k)) by.set(k, { key: k, variant: r.variant, spec: without(r.spec, pool), pooled: pool, rows: [] });
    by.get(k).rows.push(r);
  }
  return [...by.values()];
}

/** The spec entries that tell cells apart beyond the columns a report shows ("setup" column). */
export function setupOf(cells, shown = []) {
  const keys = new Set(cells.flatMap((x) => Object.keys(x.spec)));
  const vary = [...keys].filter((k) => !shown.includes(k) && new Set(cells.map((x) => stable(x.spec[k]))).size > 1).sort();
  return (x) => vary.map((k) => `${k}=${typeof x.spec[k] === 'object' ? stable(x.spec[k]) : x.spec[k]}`).join(' ');
}

/**
 * Pairs every row with the reference row of the same variant, repetition and case apart from `axis`.
 * isRef(row) names the reference side. Returns {pairs: [[ref, row]], missing, ambiguous}: missing = rows without a
 * reference, ambiguous = rows whose reference is not unique (left out, never picked by order).
 */
export function pairsOf(rows, { axis, isRef }) {
  const refs = new Map(), dup = new Set();
  for (const r of rows.filter(isRef)) {
    const k = `${keyOf(r, axis)}|${r.rep}`;
    if (refs.has(k)) dup.add(k);
    refs.set(k, r);
  }
  const pairs = [];
  let missing = 0, ambiguous = 0, seed_mismatch = 0;
  for (const r of rows) {
    if (isRef(r)) continue;
    const k = `${keyOf(r, axis)}|${r.rep}`;
    if (dup.has(k)) { ambiguous++; continue; }
    const ref = refs.get(k);
    if (!ref) { missing++; continue; }
    // ASL-R01: a pair is one only on the same dice; another seed (the axis is not in pair_ignore) is left out and named
    if (ref.seed !== r.seed) { seed_mismatch++; continue; }
    pairs.push([ref, r]);
  }
  return { pairs, missing, ambiguous, seed_mismatch };
}

/** A markdown table cell: pipes escaped. */
export const md = (x) => String(x ?? '–').replace(/\|/g, '\\|');
