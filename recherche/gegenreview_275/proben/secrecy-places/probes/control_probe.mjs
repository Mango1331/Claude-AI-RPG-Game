// Positive control of the differential harness: with one protection of the product broken (engine_mut), the matrix of
// probes/diff_matrix.mjs must report visible differences that the pristine product does not show.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const MUT = new URL('../engine_mut/', import.meta.url).pathname;
const PRISTINE = new URL('../engine/', import.meta.url).pathname;
const HERE = new URL('./', import.meta.url).pathname;
const MUTS = [
    ['A exits from the full state', 'src/v4/travel_options.js', 'for (const e of exitsFrom(view, at)) {', 'for (const e of exitsFrom(s, at)) {'],
    ['B hidden ways offered', 'src/v4/travel_options.js', 'for (const e of exitsFrom(view, at)) {', 'for (const e of exitsFrom(view, at, { hidden: true })) {'],
    ['D map draws hidden ways', 'src/ui/model/dungeon_map.js', 'for (const p of rooms) for (const e of exitsFrom(s, p.id)) {', 'for (const p of rooms) for (const e of exitsFrom(s, p.id, { hidden: true })) {'],
    ['H map counts never-seen creatures', 'src/ui/model/dungeon_map.js', "e.left?.at === id && !(s.scene.present || []).includes(e.id)", "(e.left?.at === id || e.at === id) && !(s.scene.present || []).includes(e.id)"],
    ['I disproved place offered', 'src/v4/travel_options.js', "s.places[id].kind === 'realm' || !knownPlace(s, id)) return false;", "s.places[id].kind === 'realm') return false;"],
];
const run = () => execFileSync('node', [path.join(HERE, 'diff_matrix.mjs')], { cwd: HERE, encoding: 'utf8', env: { ...process.env, ENGINE: MUT } });
const summary = (out) => { const head = out.split('\n')[0]; const by = {}; for (const m of out.matchAll(/^### .+?  ×  (\S+) /gm)) by[m[1]] = (by[m[1]] || 0) + 1; return `${head} ${JSON.stringify(by)}`; };
console.log('pristine :', summary(run()));
for (const [name, file, from, to] of MUTS) {
    const p = path.join(MUT, file), orig = fs.readFileSync(path.join(PRISTINE, file), 'utf8');
    fs.writeFileSync(p, orig.replace(from, to));
    let out; try { out = run(); } finally { fs.writeFileSync(p, orig); }
    console.log(`mutant ${name}:`, summary(out));
}
