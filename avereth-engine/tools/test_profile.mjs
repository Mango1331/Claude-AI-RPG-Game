// Testprofile · Testarchitektur 2.0 (17.12.2026; docs/TESTS.md, Arbeitsweise 01 „Abnahmestrategie“).
//
//   node tools/test_profile.mjs <quick|release> [--list] [--json] [-- <Thema|Datei|Namensteil> …]
//
// Die aktive Suite steht in tests/suite.json: jede Testdatei genau einmal unter einem Thema (regeln, spielerhoheit,
// handel, quests, kampf, welt, save, vertraege, buehne, host, werkzeuge). Ein Profil läuft in EINEM `node --test`-Aufruf,
// jede Datei genau einmal. Keine Korpusvergleiche mehr: Batch- und Modern-Korpus samt Vergleichswerkzeugen sind
// archiviert (Archivstand a4b83ba0, docs/TESTS.md §5). Keine Abhängigkeit außer Node.
//
//   quick     ohne Argument der kurze Schutzsatz (suite.json "quick"), sonst die genannten Themen oder Dateien
//   release   alle aktiven Testdateien: Abschlussprüfung, ungefiltert; Hostintegration zusätzlich: npm run smoke:st:isolated
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SUITE_FILE = 'tests/suite.json';

export function suite(root = ROOT) {
    return JSON.parse(fs.readFileSync(path.join(root, SUITE_FILE), 'utf8'));
}

/** Every test file on disk (path relative to the engine root, forward slashes). */
export function testFiles(root = ROOT) {
    return fs.readdirSync(path.join(root, 'tests'), {recursive:true})
        .map(f => 'tests/' + f.replaceAll('\\', '/'))
        .filter(f => f.endsWith('.test.js') && !f.includes('/fixtures/')).sort();
}

/** The topic of one test file, or null when the manifest does not list it. */
export function topicOf(file, s = suite()) {
    for (const [topic, t] of Object.entries(s.themen)) if (t.dateien.includes(file)) return topic;
    return null;
}

/** Manifest and disk agree: every file once, no listed file missing, quick a subset. Returns the problems. */
export function checkSuite(root = ROOT) {
    const s = suite(root), files = testFiles(root), problems = [];
    const seen = new Set();
    for (const f of Object.values(s.themen).flatMap(t => t.dateien)) {
        if (seen.has(f)) problems.push('doppelt im Manifest: ' + f);
        seen.add(f);
    }
    for (const f of files) if (!seen.has(f)) problems.push('ohne Thema (tests/suite.json): ' + f);
    for (const f of seen) if (!files.includes(f)) problems.push('im Manifest, aber nicht vorhanden: ' + f);
    for (const f of s.quick) if (!seen.has(f)) problems.push('quick ohne Thema: ' + f);
    return problems;
}

export const PROFILES = {
    quick: { note: 'Entwicklungssatz, keine Abnahme. Themen: ' },
    release: { note: 'Hostintegration zusätzlich und gezielt: npm run smoke:st:isolated' },
};

export function select(profile, filters = [], root = ROOT) {
    if (!Object.hasOwn(PROFILES, profile)) throw new Error(`Unbekanntes Profil ${profile} (quick, release)`);
    if (profile === 'release' && filters.length) throw new Error('release ist ungefiltert. Für Themen oder Einzeldateien quick verwenden.');
    const problems = checkSuite(root);
    if (problems.length) throw new Error(problems.join('\n'));
    const s = suite(root);
    const pool = Object.values(s.themen).flatMap(t => t.dateien).sort();
    if (profile === 'release') return pool;
    const matches = new Set();
    for (let term of filters.length ? filters : s.quick) {
        term = term.replaceAll('\\', '/').replace(/^\.\//, '').replace(/^avereth-engine\//, '');
        const hit = Object.hasOwn(s.themen, term) ? s.themen[term].dateien
            : pool.filter(f => term && (term.startsWith('tests/') && term.endsWith('.test.js') ? term === f : f.includes(term)));
        if (!hit.length) throw new Error('Kein Thema und keine passende Testdatei: ' + term);
        for (const f of hit) matches.add(f);
    }
    return [...matches].sort();
}

/** The known failures (tests/suite.json "bekannte_fehler") of the selected files. */
export function knownFailures(files, s = suite()) {
    return (s.bekannte_fehler || []).filter(k => files.includes(k.datei));
}

/** A known failure matches a failed test only by file, exact name and every field of its signature (TA2-01). */
export function matchesKnown(k, p) {
    if (p.status !== 'failed' || p.file !== k.datei || p.name !== k.test) return false;
    const want = k.signatur, got = p.signature;
    return !!want && !!got && Object.keys(want).length > 0
        && Object.entries(want).every(([key, v]) => JSON.stringify(got[key]) === JSON.stringify(v));
}

// A signal, an OS error and an absent summary are all distinct from a passing suite. A failure listed in
// tests/suite.json "bekannte_fehler" with its exact signature is reported apart and does not fail the profile; any
// other failure does – also another failure of the same test – and so does a listed failure that did not occur as
// documented (its entry is stale: fixed, renamed or failing otherwise).
export function outcome(child, files = [], known = []) {
    const { status, signal, error, stdout = '', stderr = '' } = child;
    const diagnostic = String(stderr || stdout || '').slice(-1800);
    if (error || signal || !Number.isInteger(status))
        return { status: 'aborted', reason: error?.message || signal || 'missing exit status' };
    let report;
    try { report = JSON.parse(stdout); } catch { return {status: 'aborted', reason: diagnostic || 'missing report'}; }
    const { counts: c, problems = [], files: seen = [] } = report || {};
    const missing = files.filter(f => !seen.includes(f));
    if (!c || !c.tests || missing.length || c.passed + c.failed + c.cancelled + c.skipped + c.todo !== c.tests)
        return {status: 'incomplete', counts:c, problems, missing, reason: 'missing files or inconsistent counts'};
    const isKnown = p => known.some(k => matchesKnown(k, p));
    const hit = known.filter(k => problems.some(p => matchesKnown(k, p)));
    const stale = known.filter(k => !hit.includes(k));
    const fresh = c.failed > hit.length || (status && !c.failed);
    return { status: c.cancelled ? 'aborted' : fresh ? 'failed' : stale.length ? 'stale'
        : c.skipped || c.todo ? 'incomplete' : 'passed', counts: c, known: hit, stale,
        problems: problems.filter(p => !isKnown(p)) };
}

export function run(profile, filters, { launch = spawnSync, list = false } = {}) {
    const files = select(profile, filters);
    if (!files.length) throw new Error('Leere Auswahl');
    if (list) return {profile, files};
    const git = (...args) => spawnSync('git', args, {cwd:ROOT, encoding:'utf8'}).stdout?.trim();
    const sha = git('rev-parse','HEAD') || null;
    const dirty = sha ? !!git('status','--porcelain','--','.') : null;
    const t0 = Date.now();
    const child = launch(process.execPath, ['--test', '--test-reporter=./tools/test_reporter.mjs', ...files],
        {cwd:ROOT, env:process.env, encoding:'utf8', maxBuffer:32*1024*1024});
    const result = outcome(child, files, knownFailures(files));
    const ms = Date.now() - t0;
    return {profile, files:files.length, version:JSON.parse(fs.readFileSync(path.join(ROOT,'package.json'))).version,
        sha, dirty, ms, ok: result.status === 'passed', phases: [{phase:'node', ms, ...result}]};
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const [profile, ...args] = process.argv.slice(2);
    const list = args.includes('--list');
    try {
        const result = run(profile, args.filter(x => !['--','--list','--json'].includes(x)), {list});
        if (args.includes('--json')) console.log(JSON.stringify(result));
        else if (list) {
            const s = suite();
            console.log(`${profile}: ${result.files.length} Dateien`);
            for (const f of result.files) console.log(`${topicOf(f, s).padEnd(13)} ${f}`);
        } else {
            for (const p of result.phases) {
                const c = p.counts;
                console.log(`${p.phase} ${p.status} (${p.ms} ms)`,
                    c ? `${c.passed}/${c.tests} · Fehler ${c.failed} · Abbruch ${c.cancelled} · Skip ${c.skipped} · TODO ${c.todo}` : '');
                if (p.reason) console.error(p.reason, p.missing?.slice(0,5) || '');
                for (const k of p.known || []) console.log(`bekannt ${k.datei} · ${k.test}`);
                for (const k of p.stale || []) console.error(`bekannter Fehler nicht wie dokumentiert aufgetreten (bestanden, umbenannt oder andere Signatur), Eintrag in tests/suite.json prüfen: ${k.datei} · ${k.test}`);
                for (const x of p.problems?.slice(0,10) || []) console.error(`${x.status} ${x.file}:${x.line} ${x.name}\n${x.reason}`);
            }
            console.log(`[test:${profile}] ${result.version} ${result.sha?.slice(0,8) || 'export'}${result.dirty ? '+lokal' : ''} · ${result.files} Dateien · ${(result.ms/1000).toFixed(1)} s · ${result.ok ? 'OK':'FEHLER'}${result.phases[0].known?.length ? ` · ${result.phases[0].known.length} bekannte Fehler` : ''}`);
            console.log(profile === 'quick' ? PROFILES.quick.note + Object.keys(suite().themen).join(', ') : PROFILES[profile].note);
        }
        if (!list && !result.ok) process.exitCode = 1;
    } catch (e) { console.error(e.message); process.exitCode = 2; }
}
