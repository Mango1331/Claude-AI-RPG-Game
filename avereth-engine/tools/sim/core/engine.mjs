// Engine adapter of the Adventure Simulation Lab: the one place that loads the product content, applies content
// variants IN MEMORY (before loadContentPack indexes them) and fingerprints what a result was computed with.
// No product file is written. Every rule stays in src/: a variant only changes the data the engine reads.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadContentPack } from '../../../src/content.js';
import { ENGINE_VERSION } from '../../../src/util.js';
import { applyPatches, normaliseVariant } from './variants.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export { ENGINE_VERSION };

const readRaw = (n) => fs.readFileSync(path.join(ROOT, 'content', n), 'utf8');
let sourceHash = null;
let commit;

/** SHA-256 over src/ and content/ (paths and bytes), as tools/sim/combat.mjs fingerprint(). */
export function sourceFingerprint() {
  if (sourceHash) return sourceHash;
  const h = createHash('sha256');
  for (const dir of ['src', 'content']) {
    const walk = (d) => { for (const n of fs.readdirSync(d).sort()) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else { h.update(path.relative(ROOT, p)); h.update(fs.readFileSync(p)); } } };
    walk(path.join(ROOT, dir));
  }
  return (sourceHash = h.digest('hex'));
}

let toolHash = null;
/** SHA-256 over the lab's own code and configs (tools/sim: .mjs, .json, .md; ASL-07): sourceFingerprint covers the product
 * (src, content), this the tool that drove it; outside git it is the tool's version. Output folders are not read. */
export function toolFingerprint() {
  if (toolHash) return toolHash;
  const h = createHash('sha256'), base = path.join(ROOT, 'tools', 'sim');
  const walk = (d) => { for (const n of fs.readdirSync(d).sort()) { if (n.startsWith('.') || n === 'node_modules' || n === 'sim-out') continue; const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(mjs|json|md)$/.test(n)) { h.update(path.relative(base, p)); h.update(fs.readFileSync(p)); } } };
  walk(base);
  return (toolHash = h.digest('hex'));
}

/** The checkout's commit (null outside a git checkout). Informational: results are compared by hashes. */
export function gitCommit() {
  if (commit !== undefined) return commit;
  try { commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { commit = null; }
  return commit;
}

const cache = new Map();
/**
 * The content pack with a variant applied. variant: null | {id, patches: [...], lab: {...}} (see variants.mjs).
 * Returns {c, variant, contentHash}; c is shared per variant id (do not mutate it).
 */
export async function loadEngine(variant = null) {
  const v = normaliseVariant(variant);
  const key = v.key;
  if (cache.has(key)) return cache.get(key);
  const h = createHash('sha256');
  const files = {};
  const c = await loadContentPack(async (n) => {
    const raw = JSON.parse(readRaw(n));
    const patched = applyPatches(n, raw, v.patches);
    files[n] = true;
    h.update(n);
    h.update(JSON.stringify(patched));
    return patched;
  });
  const unknown = v.patches.filter((p) => !files[p.file]);
  if (unknown.length) throw Error(`variant ${v.id}: unknown content file ${unknown.map((p) => p.file).join(', ')}`);
  const out = { c, variant: v, contentHash: h.digest('hex') };
  cache.set(key, out);
  return out;
}
