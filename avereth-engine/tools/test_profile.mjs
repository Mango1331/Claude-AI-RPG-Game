// Testprofile (Repository-Konsolidierung 02.12.2026; docs/TESTS.md, Arbeitsweise 01 „Abnahmestrategie“).
//
//   node tools/test_profile.mjs <profil> [--list] [-- <Namensfilter> …]
//
// Jede Testdatei gehört genau einer Klasse an (der Test tests/unit/test_profiles.test.js prüft das); ein Profil ist eine
// Vereinigung von Klassen, jede Datei läuft darin genau einmal, in EINEM `node --test`-Aufruf. Profile mit Replay- oder
// Hostbefehlen führen Korpusvergleiche vor den Tests aus. Keine Abhängigkeit außer Node.
//
//   quick     kurzer Schutzsatz ohne Argument, sonst gezielte Auswahl
//   current   npm test: core + ui + replay (aktueller Produktbestand, ohne Werkzeug-, Legacy- und Korpusvergleiche)
//   core      mechanische Produktregressionen (Node-Hostkampagne eingeschlossen)
//   ui        HUD, Darstellung, Bedienung, Projektionen
//   replay    Replay-Tests + Korpusvergleich gegen die aktive Referenz (Batch und Modern)
//   host      Sandbox-Schutztests; den SillyTavern-Smoke startet `npm run smoke:st:isolated` (Standardkampagne)
//   release   core + ui + replay + host-Tests, beide Korpusvergleiche: die vollständige aktuelle Abnahme
//   tools     Live-Runner, Simulator, P0-Werkzeuge, Berichts- und Benchmarkwerkzeuge
//   legacy    historische V3-Testrun-Fixtures (Runtime V3, Testruns 1–11)
//   deep      alle Klassen und beide Korpusvergleiche
//   all       alle Klassen (nur bei konkretem Bedarf)
import os from 'node:os';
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
const HISTORY = ['area_k_chain', 'fold_integrity', 'replay'].map(name => `tests/replay/${name}.test.js`);
export const PROFILES = {
    history: { classes: ['replay'], strict: true, note: 'Historische Einzelvergleiche einschließlich ihrer fachlichen Kontrollen.' },
    quick: { classes: ['core', 'ui', 'replay', 'host'], filtered: true },
    current: { classes: ['core', 'ui', 'replay'], note: 'Aktuelle Schutzfälle. Historische Sollvergleiche separat mit test:history oder test:replay.' },
    core: { classes: ['core'] },
    ui: { classes: ['ui'] },
    replay: { classes: ['replay'], commands: [REPLAY_CHECK, REPLAY_MODERN] },
    host: { classes: ['host'], note: 'SillyTavern (Sandbox, Mockprovider, Standardkampagne): npm run smoke:st:isolated' },
    release: { classes: ['core', 'ui', 'replay', 'host'], commands: [REPLAY_CHECK, REPLAY_MODERN], note: 'Hostintegration zusätzlich und gezielt: npm run smoke:st:isolated' },
    tools: { classes: ['tools'] },
    legacy: { classes: ['legacy'] },
    deep: { classes: ['core', 'ui', 'replay', 'host', 'tools', 'legacy'], commands: [REPLAY_CHECK, REPLAY_MODERN] },
    all: { classes: ['core', 'ui', 'replay', 'host', 'tools', 'legacy'] },
};

const QUICK = [
    'v4/quest_families', 'v4/quest_field', 'v4/action_persistence', 'v4/stage_trade_routine', 'ui/stage_atelier', 'ui/stage_atlas',
    'v4/r281_dungeon_lifecycle', 'v4/n10_per', 'replay/chain', 'v4/arch4_failsoft',
    'v4/stage_guild_routine', 'replay/area_k_chain', 'v4/mech_hunt', 'v4/p03_geometry',
    'v4/campaign_current', 'v4/native_actions_212', 'v4/pulse_a',
    'v4/living_world', 'ui/living_world_context', 'ui/stage_polish', 'unit/contracts', 'unit/test_profiles',
].map(name => `tests/${name}.test.js`);

export function testFiles(root = ROOT) {
    return fs.readdirSync(path.join(root, 'tests'), {recursive:true})
        .map(f => 'tests/' + f.replaceAll('\\', '/'))
        .filter(f => f.endsWith('.test.js') && !f.includes('/fixtures/')).sort();
}

export function select(profile, filters = [], root = ROOT) {
    const p = Object.hasOwn(PROFILES, profile) && PROFILES[profile];
    if (!p) throw new Error(`Unbekanntes Profil ${profile}`);
    if ((p.commands || p.strict) && filters.length) throw new Error('Vollvergleich ist ungefiltert. Für Einzeldateien quick verwenden.');
    const files = testFiles(root);
    for (const f of files) if (!classOf(f)) throw new Error('Test ohne Profil: ' + f);
    const pool = files.filter(f => p.classes.includes(classOf(f)));
    if (profile === 'history') {
        if (!HISTORY.every(file => pool.includes(file))) throw new Error('Historische Vergleichsdatei fehlt');
        return HISTORY;
    }
    if (!filters.length && profile !== 'quick') return pool;
    const matches = new Set();
    for (let term of filters.length ? filters : QUICK) {
        term = term.replaceAll('\\', '/').replace(/^\.\//, '').replace(/^avereth-engine\//, '');
        const hit = pool.filter(f => term && (term.startsWith('tests/') && term.endsWith('.test.js')
            ? term === f : f.includes(term)));
        if (!hit.length) throw new Error('Keine passende Testdatei: ' + term);
        for (const f of hit) matches.add(f);
    }
    return [...matches].sort();
}

// A signal, an OS error and an absent summary are all distinct from a passing suite.
export function outcome(child, phase, files = []) {
    const { status, signal, error, stdout = '', stderr = '' } = child;
    const diagnostic = String(stderr || stdout || '').slice(-1800);
    if (error || signal || !Number.isInteger(status))
        return { status: 'aborted', reason: error?.message || signal || 'missing exit status' };
    if (phase !== 'node') {
        const match = String(stdout).match(phase === 'batch'
            ? /^baseline ([a-f0-9]{40}) \(([^)]+)\): (\d+) cases compared.*$/m
            : /^reference ([a-f0-9]{40}) \(([^)]+)\): (\d+) cases,.*$/m);
        if (status !== 0 || !match || Number(match[3]) !== (phase === 'batch' ? 2235 : 298))
            return { status: status ? 'failed' : 'incomplete', reason: diagnostic || 'missing corpus summary' };
        return { status: 'passed', cases: Number(match[3]), reference: match[1], summary: match[0] };
    }
    let report;
    try { report = JSON.parse(stdout); } catch { return {status: 'aborted', reason: diagnostic || 'missing report'}; }
    const { counts: c, problems = [], files: seen = [] } = report || {};
    const missing = files.filter(f => !seen.includes(f));
    if (!c || !c.tests || missing.length || c.passed + c.failed + c.cancelled + c.skipped + c.todo !== c.tests)
        return {status: 'incomplete', counts:c, problems, missing, reason: 'missing files or inconsistent counts'};
    return { status: c.cancelled ? 'aborted' : status || c.failed ? 'failed'
        : c.skipped || c.todo ? 'incomplete' : 'passed', counts: c, problems };
}

export function run(profile, filters, { launch = spawnSync, list = false } = {}) {
    const files = select(profile, filters);
    if (!files.length) throw new Error('Leere Auswahl');
    const commands = PROFILES[profile].commands;
    const replayScope = ['quick', 'current'].includes(profile) ? 'current' : 'strict';
    if (list) return {profile, files, commands, replayScope};
    const git = (...args) => spawnSync('git', args, {cwd:ROOT, encoding:'utf8'}).stdout?.trim();
    const sha = git('rev-parse','HEAD') || null;
    const dirty = sha ? !!git('status','--porcelain','--','.') : null;
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'avereth-check-'));
    const cache = path.join(tmp, 'batch.json');
    const env = {...process.env, AVERETH_REPLAY_SCOPE: replayScope};
    delete env.AVERETH_BATCH_RESULT;
    delete env.AVERETH_COMPARE_ENGINE;
    const t0 = Date.now(), phases = [];
    function step(phase, args) {
        const start = Date.now();
        const child = launch(process.execPath, args, {cwd:ROOT, env, encoding:'utf8', maxBuffer:32*1024*1024});
        const result = outcome(child, phase, files);
        phases.push({phase, ms: Date.now()-start, ...result});
        return result.status === 'passed';
    }
    try {
        if (commands) {
            const batch = step('batch', [...REPLAY_CHECK, '--result', cache]);
            if (batch && fs.existsSync(cache)) env.AVERETH_BATCH_RESULT = cache;
            else if (batch) Object.assign(phases[0], {status:'incomplete', reason:'missing Batch result'});
            step('modern', REPLAY_MODERN);
        }
        step('node', ['--test', '--test-reporter=./tools/test_reporter.mjs', ...files]);
    } finally { fs.rmSync(tmp, {recursive:true, force:true}); }
    return {profile, files:files.length, version:JSON.parse(fs.readFileSync(path.join(ROOT,'package.json'))).version,
        sha, dirty, replayScope,
        ms:Date.now()-t0, ok:phases.every(p=>p.status==='passed'), phases};
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const [profile, ...args] = process.argv.slice(2);
    const list = args.includes('--list');
    try {
        const result = run(profile, args.filter(x => !['--','--list','--json'].includes(x)), {list});
        if (args.includes('--json')) console.log(JSON.stringify(result));
        else if (list) console.log(`${profile}: ${result.files.length} Dateien + ${result.commands?.length || 0} Vergleiche · Replay ${result.replayScope}\n` + result.files.join('\n'));
        else {
            for (const p of result.phases) {
                const c = p.counts;
                console.log(`${p.phase} ${p.status} (${p.ms} ms)`,
                    c ? `${c.passed}/${c.tests} · Fehler ${c.failed} · Abbruch ${c.cancelled} · Skip ${c.skipped} · TODO ${c.todo}` : p.summary || '');
                if (p.reason) console.error(p.reason, p.missing?.slice(0,5) || '');
                for (const x of p.problems?.slice(0,5) || []) console.error(`${x.status} ${x.file}:${x.line} ${x.name}\n${x.reason}`);
            }
            console.log(`[test:${profile}] ${result.version} ${result.sha?.slice(0,8) || 'export'}${result.dirty ? '+lokal' : ''} · ${result.files} Dateien · ${(result.ms/1000).toFixed(1)} s · ${result.ok ? 'OK':'FEHLER'}`);
            if (PROFILES[profile].note) console.log(PROFILES[profile].note);
        }
        if (!list && !result.ok) process.exitCode = 1;
    } catch (e) { console.error(e.message); process.exitCode = 2; }
}
