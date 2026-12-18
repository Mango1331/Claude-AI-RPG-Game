// The meta block every output carries (Tactical §2.1 duty 6, Reise §5, Wirtschaft §3.4): what the result was computed
// with. Results with different source or content hashes are never one experiment. No timestamps: two runs of the same
// case are byte-identical.
import { ENGINE_VERSION, sourceFingerprint, toolFingerprint, gitCommit } from './engine.mjs';
import { labParams } from './variants.mjs';

export const SCHEMAS = Object.freeze({
  result: 'avereth-sim-result-v1', // one row per case repetition (runner)
  summary: 'avereth-sim-summary-v1',
  combat: 'avereth-econ-combat-v1', // export to the economy lab (Wirtschaft §3.1)
  loadout: 'avereth-econ-loadout-v1', // economy lab → combat (Wirtschaft §3.2)
  adventure: 'avereth-sim-adventure-v1',
});

/** The shared keys of a result row (Reise §5): case id, engine, profile, class, level, rank, seed, start minute. */
export const SHARED_KEYS = Object.freeze(['case', 'engine', 'profile', 'cls', 'level', 'rank', 'seed', 'start_minute']);
/** What the runner adds: variant, content state, comparison pair, status. */
export const RUNNER_KEYS = Object.freeze(['variant', 'content_hash', 'pair', 'rep', 'status']);

export function metaBlock({ schema, engine, task, config = null, seeds = null, extra = {} }) {
  const v = engine.variant;
  const lab = Object.keys(v.lab).length ? Object.fromEntries(Object.entries(v.lab).map(([k, x]) => [k, { value: x, product: false, desc: labParams()[k]?.desc }])) : {};
  return {
    schema, task,
    engine_version: ENGINE_VERSION, commit: gitCommit(), source_sha256: sourceFingerprint(), tool_sha256: toolFingerprint(), content_sha256: engine.contentHash,
    variant: { id: v.id, label: v.label, product: v.product, patches: v.patches.map(({ target, op, value }) => ({ target, op, value })), lab },
    node: process.version, ...(seeds ? { seeds } : {}), ...(config ? { config } : {}), ...extra,
  };
}

/** Status of a value: product (an engine function booked/computed it), lab (a lab mapping of a player/narrator choice),
 * variant (a lab parameter, product:false), fast (statistical fast mode), synthetic (setup, no played career). */
export const STATUS = Object.freeze(['product', 'lab', 'variant', 'fast', 'synthetic']);
