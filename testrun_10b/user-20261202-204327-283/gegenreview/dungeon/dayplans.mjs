// Day plans of the two Glimmerdeep companies for the User24 seed 777704589, days 0-3. living.js dayPlan is not exported,
// so its three lines are re-read here with the product's hash32 and rules (sample.mjs validates the real path against M28).
// Usage: node dayplans.mjs <repo-root> [engine-dir]   (engine defaults to <repo-root>/avereth-engine, else ./engine/avereth-engine)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(process.argv[2] || '.');
let engine = process.argv[3] ? path.resolve(process.argv[3]) : path.join(repo, 'avereth-engine');
if (!fs.existsSync(path.join(engine, 'src/util.js'))) engine = path.join(HERE, 'engine', 'avereth-engine');
const { hash32 } = await import(pathToFileURL(path.join(engine, 'src/util.js')));
const rules = JSON.parse(fs.readFileSync(path.join(engine, 'content/rules.json'), 'utf8')).living.party;
const roll = (k) => parseInt(hash32(String(k)), 16);
const between = (k, [a, b]) => (b <= a ? a : a + (roll(k) % (b - a + 1)));
const seed = '777704589|loc.glimmerdeep_grotto';
const out = [];
for (const p of ['party.three_oaks_company', 'party.grey_pennants']) for (let day = 0; day <= 3; day++) {
    const k = `${seed}|${p}|d${day}`;
    const visit = roll(`${k}|visit`) % 100;
    const enter = day * 1440 + between(`${k}|in`, rules.enter_min);
    out.push(visit < rules.visit_pct
        ? { party: p, day, visit_roll: visit, enter, floor1: enter + rules.floor_min, exit: enter + between(`${k}|stay`, rules.stay_min) }
        : { party: p, day, visit_roll: visit, visit: false });
}
fs.writeFileSync(path.join(HERE, 'dayplans.json'), JSON.stringify({ seed, rules, plans: out }, null, 1));
for (const r of out) console.log(JSON.stringify(r));
