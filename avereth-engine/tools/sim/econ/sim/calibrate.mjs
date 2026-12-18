// Compares the baseline (strategy 'beobachtet', variant V0_ist) with the recordings' bands (out/calibration.json).
// Prints simulated median (p25-p75) beside observed for the same input checkpoints. Not a fit: a plausibility check.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeLab } from './lab.mjs';
import { band, fmt, at } from './stats.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export async function calibrate({ seeds = 40, lab = null, segment = 'user_human', strategy = 'beobachtet', variant = 'V0_ist' } = {}) {
    lab ||= await makeLab();
    const calFile = path.resolve(HERE, '../out/calibration.json');
    const cal = existsSync(calFile) ? JSON.parse(readFileSync(calFile, 'utf8')) : null;
    const seg = cal?.segments?.[segment];
    const runs = [];
    for (const cls of ['warrior', 'mage', 'rogue']) for (let i = 1; i <= seeds; i++) runs.push(lab.run({ cls, strategy, variant, seed: 1000 * i + cls.length, maxInputs: 140, stopLevel: 40 }));
    const rows = [];
    for (const n of [25, 36, 52, 66, 91, 123]) rows.push({ input: n, level: band(runs.map((s) => at(s.timeline, n, 'level'))), gold: band(runs.map((s) => at(s.timeline, n, 'gold'))) });
    const inputsTo = {};
    for (const L of [5, 9, 11, 15, 16]) inputsTo[L] = band(runs.map((s) => s.levelAt[L]).filter((x) => x != null));
    // XP and income over the first 60 inputs
    const first = runs.map((s) => { const t = s.timeline.filter((x) => x.input <= 66); return t.at(-1); });
    const xpPer = band(runs.map((s) => { const t = s.timeline.filter((x) => x.input <= 66).at(-1); if (!t) return null; let xp = t.xp; for (let L = 1; L < t.level; L++) xp += L * 100; return xp / t.input; }));
    return { runs: runs.length, rows, inputsTo, xpPer, observed: seg ? { inputs_to_level: seg.inputs_to_level, xp_per_input: seg.xp_per_input, income_per_100: seg.income_per_100, gold_end: seg.gold_end, inputs: seg.inputs } : null };
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const c = await calibrate();
    console.log(`runs ${c.runs}`);
    for (const r of c.rows) console.log(`@${r.input}: level ${fmt(r.level)}  gold ${fmt(r.gold)}`);
    console.log('inputs to level', Object.entries(c.inputsTo).map(([k, v]) => `L${k} ${fmt(v)}`).join('; '));
    console.log('xp/input (<=66 inputs)', fmt(c.xpPer));
    if (c.observed) console.log('observed', JSON.stringify(c.observed));
}
