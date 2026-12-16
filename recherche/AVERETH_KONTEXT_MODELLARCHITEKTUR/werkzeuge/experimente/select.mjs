// Deterministic selection of situations from the 112 recorded II-B turns.
import zlib from 'node:zlib'; import fs from 'node:fs';
export const turns = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./turns.json.gz', import.meta.url))));
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; }; }
export function shuffle(a, seed) { const r = rng(seed), b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
// narrator: 12 by profile, later turns of a campaign first (more history and memory)
export function narratorSet(n = { travel: 3, scene: 2, explore: 2, guild: 2, combat: 1, trade: 1, talk: 1 }, seed = 7) {
  const out = [];
  for (const [p, k] of Object.entries(n)) {
    const pool = shuffle(turns.filter(t => t.profile === p && t.narr), seed);
    // spread over campaigns: take round-robin by campaign
    const byK = {}; for (const t of pool) (byK[t.k] ||= []).push(t);
    const keys = Object.keys(byK); let i = 0;
    while (out.filter(t => t.profile === p).length < k && keys.some(x => byK[x].length)) { const x = keys[i++ % keys.length]; if (byK[x].length) out.push(byK[x].shift()); }
  }
  return out;
}
// extractor: 24, every original line type that occurs at least twice covered where possible, the rest random
export function extractorSet(n = 24, seed = 11) {
  const pool = shuffle(turns.filter(t => t.extract), seed), out = [], covered = new Set();
  const types = (t) => new Set(String(t.extract.response.text).split('\n').map(l => { try { return JSON.parse(l).type; } catch { return null; } }).filter(Boolean));
  for (const t of pool) { const ts = types(t); if ([...ts].some(x => !covered.has(x)) && out.length < n * 0.6) { out.push(t); ts.forEach(x => covered.add(x)); } }
  for (const t of pool) if (out.length < n && !out.includes(t)) out.push(t);
  return out;
}
export const plannerSet = () => turns.filter(t => t.plan);
