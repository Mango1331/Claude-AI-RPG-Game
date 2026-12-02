// Testprofile (Repository-Konsolidierung 02.12.2026; docs/TESTS.md, Arbeitsweise 01 „Abnahmestrategie“).
//
//   node tools/test_profile.mjs <profil> [--list] [-- <Namensfilter> …]
//
// Jede Testdatei gehört genau einer Klasse an (der Test tests/unit/test_profiles.test.js prüft das); ein Profil ist eine
// Vereinigung von Klassen, jede Datei läuft darin genau einmal, in EINEM `node --test`-Aufruf. Profile mit Replay- oder
// Hostbefehlen führen diese danach aus. Keine Abhängigkeit außer Node.
//
//   quick     gezielte Tests: Dateien der aktuellen Klassen, deren Pfad einen der Namensfilter enthält
//   current   npm test: core + ui + replay (aktueller Produktbestand, ohne Werkzeug-, Legacy- und Korpusvergleiche)
//   core      mechanische Produktregressionen (Node-Hostkampagne eingeschlossen)
//   ui        HUD, Darstellung, Bedienung, Projektionen
//   replay    Replay-Tests + Korpusvergleich gegen die aktive Referenz (Batch und Modern)
//   host      Sandbox-Schutztests; den SillyTavern-Smoke startet `npm run smoke:st:isolated` (Standardkampagne)
//   release   core + ui + replay + host-Tests, danach beide Korpusvergleiche: die vollständige aktuelle Abnahme
//   tools     Live-Runner, Simulator, P0-Werkzeuge, Berichts- und Benchmarkwerkzeuge
//   legacy    historische V3-Testrun-Fixtures (Runtime V3, Testruns 1–11)
//   all       alle Klassen (nur bei konkretem Bedarf)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const UI_FILES = ['tests/unit/hud.test.js', 'tests/unit/hud_10a.test.js', 'tests/unit/display.test.js', 'tests/unit/display_10a.test.js', 'tests/unit/qol_10a3.test.js',
    'tests/v4/fix157_ui_qol.test.js', 'tests/v4/fix161_user_qol.test.js', 'tests/v4/trade_hud_207.test.js', 'tests/v4/user05_qol.test.js'];
const TOOL_FILES = ['tests/unit/location_report.test.js', 'tests/unit/narrator_ab.test.js', 'tests/unit/run_report.test.js',
    'tests/v4/bench_extract_revision.test.js', 'tests/v4/patch82.test.js'];
const HOST_FILES = ['tests/unit/st_sandbox.test.js'];

/** The class of one test file (path relative to the engine root, with forward slashes). */
export function classOf(file) {
    if (HOST_FILES.includes(file)) return 'host';
    if (TOOL_FILES.includes(file) || /^tests\/(live_runner|sim|p0)\//.test(file)) return 'tools';
    if (UI_FILES.includes(file) || file.startsWith('tests/ui/')) return 'ui';
    if (/^tests\/testrun_v\d+\//.test(file)) return 'legacy';
    if (file.startsWith('tests/replay/')) return 'replay';
    if (/^tests\/(v4|unit|scenarios)\//.test(file)) return 'core';
    return null;
}

const REPLAY_CHECK = ['tools/replay/replay.mjs', '--check', 'tests/replay/reference/batch.json.gz', '--accepted', 'tests/replay/reference/accepted.json'];
const REPLAY_MODERN = ['tools/replay/modern.mjs'];
export const PROFILES = {
    quick: { classes: ['core', 'ui', 'replay', 'host'], filtered: true },
    current: { classes: ['core', 'ui', 'replay'] },
    core: { classes: ['core'] },
    ui: { classes: ['ui'] },
    replay: { classes: ['replay'], commands: [REPLAY_CHECK, REPLAY_MODERN] },
    host: { classes: ['host'], note: 'SillyTavern (Sandbox, Mockprovider, Standardkampagne): npm run smoke:st:isolated' },
    release: { classes: ['core', 'ui', 'replay', 'host'], commands: [REPLAY_CHECK, REPLAY_MODERN], note: 'Hostintegration zusätzlich und gezielt: npm run smoke:st:isolated' },
    tools: { classes: ['tools'] },
    legacy: { classes: ['legacy'] },
    all: { classes: ['core', 'ui', 'replay', 'host', 'tools', 'legacy'] },
};

/** Every *.test.js under tests/, relative to the engine root. */
export function testFiles(root = ROOT) {
    const walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true })
        .flatMap((e) => e.isDirectory() ? (e.name === 'fixtures' ? [] : walk(`${d}/${e.name}`)) : e.name.endsWith('.test.js') ? [`${d}/${e.name}`] : []);
    return walk('tests').sort();
}

export function select(profile, filters = [], root = ROOT) {
    const p = PROFILES[profile];
    if (!p) throw new Error(`unbekanntes Profil ${profile}: ${Object.keys(PROFILES).join(', ')}`);
    if (p.filtered && !filters.length) throw new Error('quick braucht mindestens einen Namensfilter, z. B. npm run test:quick -- trade r282_k6');
    return testFiles(root).filter((f) => p.classes.includes(classOf(f)) && (!filters.length || filters.some((x) => f.includes(x))));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const args = process.argv.slice(2);
    const sep = args.indexOf('--');
    const filters = sep >= 0 ? args.slice(sep + 1) : args.slice(1).filter((a) => !a.startsWith('--'));
    const profile = args[0];
    let files;
    try { files = select(profile, filters); } catch (err) { console.error(err.message); process.exit(2); }
    const p = PROFILES[profile];
    if (args.includes('--list')) {
        const by = files.reduce((n, f) => ({ ...n, [classOf(f)]: (n[classOf(f)] || 0) + 1 }), {});
        console.log(`${profile}: ${files.length} Dateien ${JSON.stringify(by)}${p.commands ? ` + ${p.commands.length} Korpusvergleiche` : ''}`);
        for (const f of files) console.log(f);
        process.exit(0);
    }
    if (!files.length) { console.error(`${profile}: keine passende Testdatei`); process.exit(2); }
    const t0 = Date.now();
    const run = (argv) => spawnSync(process.execPath, argv, { cwd: ROOT, stdio: 'inherit' }).status;
    let code = run(['--test', ...files]);
    for (const c of p.commands || []) code = run(c) || code;
    console.log(`[test:${profile}] ${files.length} Testdateien${p.commands ? ` + ${p.commands.length} Korpusvergleiche` : ''} · ${((Date.now() - t0) / 1000).toFixed(1)} s · ${code ? 'FEHLER' : 'OK'}`);
    if (p.note) console.log(`[test:${profile}] ${p.note}`);
    process.exit(code ? 1 : 0);
}
