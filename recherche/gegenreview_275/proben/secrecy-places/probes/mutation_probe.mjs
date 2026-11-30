// Mutation probe of the secrecy tests (private copy engine_mut only): break one protection of the product at a time and
// run every UI test file. A mutation that leaves all tests green is a hole in the tests, not a product defect.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const MUT = new URL('../engine_mut/', import.meta.url).pathname;
const PRISTINE = new URL('../engine/', import.meta.url).pathname;
const TESTS = fs.readdirSync(path.join(MUT, 'tests/ui')).filter((f) => f.endsWith('.test.js') && !f.startsWith('zz_')).map((f) => `tests/ui/${f}`);
const MUTS = [
    ['A travel: the ways from here read from the full state (a hidden bar shows on an exit card)', 'src/v4/travel_options.js', 'for (const e of exitsFrom(view, at)) {', 'for (const e of exitsFrom(s, at)) {'],
    ['B travel: hidden ways from here are offered too', 'src/v4/travel_options.js', 'for (const e of exitsFrom(view, at)) {', 'for (const e of exitsFrom(view, at, { hidden: true })) {'],
    ['C travel: the way to the gate checked on the full state (a hidden bar closes "Zum Ausgang" and "Hinaus und weiter")', 'src/v4/travel_options.js', 'const toGate = wayReason(view, content, at, out);', 'const toGate = wayReason(s, content, at, out);'],
    ['D map: hidden ways between known rooms are drawn', 'src/ui/model/dungeon_map.js', 'for (const p of rooms) for (const e of exitsFrom(s, p.id)) {', 'for (const p of rooms) for (const e of exitsFrom(s, p.id, { hidden: true })) {'],
    ['E map: a hidden bar on a known way is drawn', 'src/ui/model/dungeon_map.js', 'blocked: bar && !bar.hidden ? bar.name : null', 'blocked: bar ? bar.name : null'],
    ['F map: hidden features of a room are its notes', 'src/ui/model/dungeon_map.js', 'featuresAt(s, p.id).filter((f) => !f.hidden && f.at === p.id)', 'featuresAt(s, p.id, { hidden: true }).filter((f) => f.at === p.id)'],
    ['G map: every room of the Dungeon is a node (not only the known ones)', 'src/ui/model/dungeon_map.js', '.filter((p) => roomKnown(s, p.id));', ';'],
    ['H map: every living creature placed in a room counts as a known danger (never seen ones too)', 'src/ui/model/dungeon_map.js', "e.left?.at === id && !(s.scene.present || []).includes(e.id)", "(e.left?.at === id || e.at === id) && !(s.scene.present || []).includes(e.id)"],
    ['I travel: a place whose report proved false is offered again', 'src/v4/travel_options.js', "s.places[id].kind === 'realm' || !knownPlace(s, id)) return false;", "s.places[id].kind === 'realm') return false;"],
    ['J pane "Bekannt hier": hidden features of the place are listed', 'src/ui/model/panes.js', 'featuresAt(s, s.scene?.at).filter((f) => !f.hidden)', 'featuresAt(s, s.scene?.at, { hidden: true })'],
    ['K travel: a room he does not know is offered from inside (roomKnown dropped)', 'src/v4/travel_options.js', 'return !d || d === id || (d === sit.complex && roomKnown(s, id));', 'return !d || d === id || (d === sit.complex);'],
    ['L map: the unexplored stubs of every option, also far ones (no change expected: control)', 'src/ui/model/dungeon_map.js', "const back = wayBack(nodes, edges, here, d);", "const back = wayBack(nodes, edges.map((e) => ({ ...e, blocked: null })), here, d);"],
];
const only = process.argv[2];
for (const [name, file, from, to] of MUTS) {
    if (only && !name.startsWith(only)) continue;
    const p = path.join(MUT, file), orig = fs.readFileSync(path.join(PRISTINE, file), 'utf8');
    if (!orig.includes(from)) { console.log(`?? ${name}: pattern not found`); continue; }
    fs.writeFileSync(p, orig.replace(from, to));
    let out = '', failed = false;
    try { out = execFileSync('node', ['--test', ...TESTS], { cwd: MUT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 240000 }); } catch (e) { failed = true; out = `${e.stdout || ''}${e.stderr || ''}`; }
    fs.writeFileSync(p, orig);
    const fails = [...out.matchAll(/^not ok \d+ - (.+)$/gm)].map((m) => m[1]);
    const n = /# tests (\d+)/.exec(out)?.[1], f = /# fail (\d+)/.exec(out)?.[1];
    console.log(`${fails.length ? 'CAUGHT ' : 'SURVIVES'} ${name}\n          tests ${n}, fail ${f}${fails.length ? `: ${fails.slice(0, 3).map((x) => x.slice(0, 110)).join(' | ')}` : ''}`);
}
