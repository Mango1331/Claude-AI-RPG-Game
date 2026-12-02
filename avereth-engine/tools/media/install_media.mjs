// Fachplan IMM §9 (Build .283; GPT-IMM-05 = ENT-393): the local installer of the Avereth media pack. It copies the
// user's own pictures, music and ambient sounds (never part of the repository) from the unpacked pack into SillyTavern's
// user folders:
//   <Quelle>/backgrounds/*      → <SillyTavern>/data/<Benutzer>/backgrounds/
//   <Quelle>/audio/music/*     → <SillyTavern>/data/<Benutzer>/assets/bgm/
//   <Quelle>/audio/ambience/*  → <SillyTavern>/data/<Benutzer>/assets/ambient/
// Windows entry: Install-AverethMedia.ps1 (same folder) with the parameters of the plan; it calls this file. SillyTavern
// needs Node, so the same code runs on every target machine and in the tests (tests/ui/e11_atmosphere_install.test.js, T11).
//
//   node tools/media/install_media.mjs --source <dir> --sillytavern <dir> [--user default-user]
//        (default)      preview: checks the pack and the target, changes nothing
//        --execute      copies what is missing (never over an existing file)
//        --ogg          with --execute: OGG Vorbis copies of the six files over 30 MiB beside the original (needs ffmpeg)
//        --replace --backup <dir>   with --execute: replace a different existing file, after a verified copy of it into
//                       <dir> (outside SillyTavern and outside the pack's media folders)
//        --check-only   checks the target (and the record) only and writes the report (e.g. after a SillyTavern update)
//        --remove       preview of what may be removed; with --confirm removes it
//
// Safety rules (GPT-IMM-05):
//   * the manifest's names only, flat, [a-z0-9_.]; the targets only inside data/<user>/{backgrounds,assets/bgm,assets/ambient}
//     of a folder that is a SillyTavern installation; no symlinks followed for a write or a removal
//   * an existing file is never overwritten by default; an identical one is skipped and NOT claimed as the installer's own
//   * the record (data/<user>/avereth_media_install.json, outside the engine folder and the media folders) lists only
//     files the installer wrote, with target, action and the SHA256 actually written, updated only after a verified copy
//   * removal deletes only recorded, unchanged files (same SHA256) at their recorded path; no record: nothing is deleted
//   * the pack itself is only read; nothing is moved; no backup folder is made inside SillyTavern
//   * rest patch GPT-283-R4: work files (an OGG in the making, the record before it is in place) get a unique name and are
//     created exclusively; only a work file this run created is ever removed; a finished OGG is put in place without
//     replacing anything; the user folder is a real folder directly under data/ ("." and ".." are no user)
//   * rest patch GPT-283-R5: the exit code says whether the required files (not the optional OGG copies) are complete
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const MANIFEST_FILE = path.join(HERE, 'avereth_media_manifest.json');
export const RECORD_NAME = 'avereth_media_install.json';
export const REPORT_NAME = 'Avereth_Media_Installbericht.txt';
const NAME_RE = /^[a-z0-9_.]+$/;
const USER_RE = /^(?!\.{1,2}$)[A-Za-z0-9._-]+$/;

export class InstallError extends Error {}

export const loadManifest = (file = MANIFEST_FILE) => JSON.parse(fs.readFileSync(file, 'utf8'));

export function sha256(file) {
    const h = crypto.createHash('sha256');
    const fd = fs.openSync(file, 'r');
    try {
        const buf = Buffer.alloc(1 << 20);
        for (let n; (n = fs.readSync(fd, buf, 0, buf.length, null)) > 0;) h.update(buf.subarray(0, n));
    } finally { fs.closeSync(fd); }
    return h.digest('hex');
}

const lstat = (p) => { try { return fs.lstatSync(p); } catch { return null; } };
const real = (p) => fs.realpathSync(p);
const inside = (root, p) => p === root || p.startsWith(root + path.sep);
const rel = (base, p) => path.relative(base, p).split(path.sep).join('/');

/** The checked target: a SillyTavern installation and one of its existing user folders. */
export function targetOf(sillytavern, user = 'default-user') {
    if (!sillytavern) throw new InstallError('SillyTavern-Ordner fehlt (--sillytavern / -SillyTavern)');
    if (!USER_RE.test(user)) throw new InstallError(`ungültiger Benutzername "${user}" (nur Buchstaben, Ziffern, . _ -)`);
    const st = path.resolve(sillytavern);
    const stat = lstat(st);
    if (!stat?.isDirectory()) throw new InstallError(`${st} ist kein Ordner`);
    if (!fs.existsSync(path.join(st, 'server.js')) || !lstat(path.join(st, 'data'))?.isDirectory())
        throw new InstallError(`${st} ist keine SillyTavern-Installation (server.js und data\\ fehlen)`);
    const stReal = real(st);
    const userDir = path.join(stReal, 'data', user);
    const u = lstat(userDir);
    if (!u?.isDirectory() || u.isSymbolicLink()) throw new InstallError(`SillyTavern-Benutzer "${user}" nicht gefunden (${userDir}); ohne Konten heißt er default-user`);
    // a user folder is a real folder directly under data/ (never data/ itself, never through a link)
    if (path.dirname(real(userDir)) !== real(path.join(stReal, 'data')) || path.basename(real(userDir)) !== user)
        throw new InstallError(`SillyTavern-Benutzer "${user}": ${userDir} ist kein Benutzerordner direkt unter data\\`);
    return { st: stReal, user, userDir: real(userDir) };
}

/** The folders of the media kinds in the target (created only when asked). */
function targetDirs(t, manifest, { create = false } = {}) {
    const out = {};
    for (const [kind, sub] of Object.entries(manifest.target_dirs)) {
        const dir = path.join(t.userDir, ...sub.split('/'));
        // every existing step on the way must be a real directory inside the user folder (no symlink out of it)
        let cur = t.userDir;
        for (const part of sub.split('/')) {
            cur = path.join(cur, part);
            const s = lstat(cur);
            if (s && (s.isSymbolicLink() || !s.isDirectory())) throw new InstallError(`${cur} ist kein gewöhnlicher Ordner (Verknüpfung oder Datei); nichts geschrieben`);
            if (!s && create) fs.mkdirSync(cur);
        }
        out[kind] = dir;
    }
    return out;
}

function validManifest(manifest) {
    const seen = new Set();
    for (const f of manifest.files) {
        for (const n of [f.name, f.ogg].filter(Boolean)) {
            if (!NAME_RE.test(n) || n.startsWith('.')) throw new InstallError(`Manifest: unzulässiger Dateiname ${n}`);
            if (seen.has(`${f.kind}/${n}`)) throw new InstallError(`Manifest: doppelter Name ${n}`);
            seen.add(`${f.kind}/${n}`);
        }
        if (!manifest.target_dirs[f.kind] || !manifest.source_dirs[f.kind]) throw new InstallError(`Manifest: unbekannte Art ${f.kind}`);
    }
    return manifest;
}

/** Step 1 (§9.2): the pack: every manifest file with its exact size; unknown files are named, never copied. */
export function checkSource(source, manifest) {
    if (!source) throw new InstallError('Quellordner fehlt (--source / -Quelle)');
    const src = path.resolve(source);
    if (!lstat(src)?.isDirectory()) throw new InstallError(`Quellordner ${src} nicht gefunden`);
    const files = [], missing = [], different = [], unknown = [];
    for (const f of manifest.files) {
        const p = path.join(src, ...manifest.source_dirs[f.kind].split('/'), f.name);
        const s = lstat(p);
        if (!s || !s.isFile()) missing.push(f.name);
        else if (s.size !== f.bytes) different.push({ name: f.name, bytes: s.size, expected: f.bytes });
        else files.push({ ...f, path: p });
    }
    const known = new Set(manifest.files.map((f) => `${f.kind}/${f.name}`));
    for (const [kind, sub] of Object.entries(manifest.source_dirs)) {
        const dir = path.join(src, ...sub.split('/'));
        if (!lstat(dir)?.isDirectory()) continue;
        for (const n of fs.readdirSync(dir)) if (!known.has(`${kind}/${n}`)) unknown.push(`${sub}/${n}`);
    }
    return { dir: real(src), files, missing, different, unknown };
}

/** The installer's record of this target (null when there is none). */
export function readRecord(t) {
    const file = path.join(t.userDir, RECORD_NAME);
    const s = lstat(file);
    if (!s) return null;
    if (s.isSymbolicLink() || !s.isFile()) throw new InstallError(`${file} ist keine gewöhnliche Datei`);
    const r = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (r.schema !== 'avereth-media-install-1') throw new InstallError(`${file}: unbekanntes Format`);
    return r;
}
/** A work file name nobody else has: <name>.<random>.avereth-tmp (created exclusively by the caller). */
const workName = (file) => `${file}.${crypto.randomBytes(6).toString('hex')}.avereth-tmp`;
/** Create a work file exclusively (fails if anything is there, a link included); returns its path. */
function createWork(file, data = '') {
    for (let i = 0; i < 5; i++) {
        const tmp = workName(file);
        let fd;
        try { fd = fs.openSync(tmp, 'wx'); } catch (err) { if (err.code === 'EEXIST') continue; throw err; }
        try { if (data) fs.writeSync(fd, data); } finally { fs.closeSync(fd); }
        return tmp;
    }
    throw new Error('keine freie Arbeitsdatei');
}
function writeRecord(t, record) {
    const file = path.join(t.userDir, RECORD_NAME);
    const s = lstat(file);
    if (s && (s.isSymbolicLink() || !s.isFile())) throw new InstallError(`${file} ist keine gewöhnliche Datei; Nachweis nicht geschrieben`);
    const tmp = createWork(file, JSON.stringify(record, null, 1) + '\n');
    try { fs.renameSync(tmp, file); } catch (err) { try { fs.unlinkSync(tmp); } catch { /* own work file */ } throw err; }
}
const newRecord = (t) => ({ schema: 'avereth-media-install-1', sillytavern: t.st, user: t.user, user_dir: t.userDir, entries: {}, history: [] });

/** Step 2: what the target holds for every manifest file (and what the record says of it). */
export function checkTarget(t, manifest, source = null, record = readRecord(t)) {
    const dirs = targetDirs(t, manifest);
    const bySource = new Map((source?.files || []).map((f) => [`${f.kind}/${f.name}`, f]));
    const rows = [];
    for (const f of manifest.files) {
        const target = path.join(dirs[f.kind], f.name);
        const key = rel(t.userDir, target);
        const s = lstat(target);
        const own = record?.entries?.[key] || null;
        const src = bySource.get(`${f.kind}/${f.name}`);
        let status, hash = null;
        if (!s) status = 'missing';
        else if (s.isSymbolicLink() || !s.isFile()) status = 'foreign';
        else if (src) {
            if (s.size === src.bytes && sha256(target) === (src.sha256 ||= sha256(src.path))) status = 'identical';
            else status = 'conflict';
        } else if (s.size !== f.bytes) status = 'size_differs';
        // GPT-283-R7: an own file has its recorded SHA256: changed since → not complete (also without the source file)
        else if (own?.sha256 && (hash = sha256(target)) !== own.sha256) status = 'changed';
        else status = 'present';
        rows.push({ kind: f.kind, name: f.name, key, target, status, own: !!own, ...(hash ? { sha256: hash } : {}) });
        if (f.ogg) {
            const ot = path.join(dirs[f.kind], f.ogg), ok = rel(t.userDir, ot), os_ = lstat(ot);
            rows.push({ kind: f.kind, name: f.ogg, key: ok, target: ot, ogg: true, of: f.name, status: !os_ ? 'missing' : os_.isFile() && !os_.isSymbolicLink() ? 'present' : 'foreign', own: !!record?.entries?.[ok] });
        }
    }
    return { dirs, rows };
}

/**
 * GPT-283-R5: the required files (never the optional OGG copies) that are not complete at the target: missing without a
 * source file to copy, of another size, no ordinary file, or different and not replaced; GPT-283-R7: an own file changed
 * since the installer wrote it (its recorded SHA256). A correct target counts even when its source file is missing.
 */
function requiredProblems(rows, copyable = new Set(), conflicts = []) {
    const out = [];
    for (const r of rows) {
        if (r.ogg) continue;
        if (r.status === 'missing' && !copyable.has(r.key)) out.push({ key: r.key, why: 'fehlt' });
        else if (r.status === 'size_differs') out.push({ key: r.key, why: 'abweichende Größe' });
        else if (r.status === 'changed') out.push({ key: r.key, why: 'vom Installer angelegt, seither verändert' });
        else if (r.status === 'foreign') out.push({ key: r.key, why: 'keine gewöhnliche Datei' });
    }
    for (const c of conflicts) if (!out.some((x) => x.key === c.key)) out.push({ key: c.key, why: 'abweichend, nicht ersetzt' });
    return out;
}

function backupPath(backup, t, key) {
    const dir = path.resolve(backup);
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    return path.join(dir, `avereth_media_backup_${stamp}`, ...key.split('/'));
}

/**
 * Install (step 3) or, without execute, the preview of it. Returns the plan and what was done.
 * opts: {source, sillytavern, user, execute, ogg, replace, backup, manifest, convert, copyFile (tests)}
 */
export function install(opts) {
    const manifest = validManifest(opts.manifest || loadManifest());
    const t = targetOf(opts.sillytavern, opts.user);
    const source = checkSource(opts.source, manifest);
    if (inside(t.st, source.dir) || inside(source.dir, t.st)) throw new InstallError('Quelle und SillyTavern dürfen nicht ineinander liegen');
    if (opts.replace) {
        if (!opts.backup) throw new InstallError('Ersetzen braucht einen Sicherungsordner (--backup / -Sicherung) außerhalb von SillyTavern');
        const b = path.resolve(opts.backup);
        const bReal = fs.existsSync(b) ? real(b) : b;
        if (inside(t.st, bReal)) throw new InstallError('Der Sicherungsordner darf nicht in SillyTavern liegen');
        for (const sub of Object.values(manifest.source_dirs)) if (inside(path.join(source.dir, ...sub.split('/')), bReal)) throw new InstallError('Der Sicherungsordner darf nicht in den Medienordnern der Quelle liegen');
    }
    const record = readRecord(t) || newRecord(t);
    if (record.user_dir !== t.userDir) throw new InstallError(`Der Installationsnachweis gehört zu ${record.user_dir}, nicht zu ${t.userDir}; nichts geschrieben`);
    const state = checkTarget(t, manifest, source, record);
    const plan = { copy: [], skip: [], conflict: [], replace: [], ogg: [], ogg_skip: [], foreign: [] };
    const srcOf = new Map(source.files.map((f) => [`${f.kind}/${f.name}`, f]));
    for (const r of state.rows) {
        if (r.ogg) {
            if (!opts.ogg) continue;
            const of = srcOf.get(`${r.kind}/${r.of}`);
            if (!of) continue;
            if (r.status === 'missing') plan.ogg.push({ ...r, from: of.path });
            else plan.ogg_skip.push(r);
            continue;
        }
        const src = srcOf.get(`${r.kind}/${r.name}`);
        if (!src) continue; // missing or different in the pack: named in the source check, never copied
        if (r.status === 'missing') plan.copy.push({ ...r, from: src.path, sha256: src.sha256, bytes: src.bytes });
        else if (r.status === 'identical') plan.skip.push(r);
        else if (r.status === 'foreign') plan.foreign.push(r);
        else if (opts.replace) plan.replace.push({ ...r, from: src.path, sha256: src.sha256 || sha256(src.path), bytes: src.bytes });
        else plan.conflict.push(r);
    }
    const done = { copied: [], replaced: [], ogg: [], failed: [] };
    if (opts.execute) {
        if (opts.ogg && plan.ogg.length && !opts.convert && !ffmpegAvailable()) throw new InstallError('OGG-Kopien brauchen ffmpeg im Pfad (ffmpeg -version); ohne -OggKopien installieren oder ffmpeg einrichten. Nichts geschrieben');
        targetDirs(t, manifest, { create: true });
        const at = () => new Date().toISOString();
        for (const c of plan.copy) {
            let created = false;
            try {
                if (lstat(c.target)) throw new Error('inzwischen vorhanden');
                (opts.copyFile || fs.copyFileSync)(c.from, c.target, fs.constants.COPYFILE_EXCL);
                created = true;
                const h = sha256(c.target), s = fs.statSync(c.target);
                if (h !== (c.sha256 || sha256(c.from)) || s.size !== c.bytes) throw new Error('Prüfsumme nach dem Kopieren abweichend');
                record.entries[c.key] = { target: c.target, action: 'copied', sha256: h, bytes: s.size, at: at() };
                writeRecord(t, record);
                done.copied.push(c.key);
            } catch (err) {
                // a copy this run made itself and could not confirm is taken away again (no half file left as a "conflict")
                if (created && !record.entries[c.key]) { try { fs.unlinkSync(c.target); } catch { /* named in the report */ } }
                done.failed.push({ key: c.key, error: err.message });
            }
        }
        for (const c of plan.replace) {
            try {
                const prev = sha256(c.target);
                const bp = backupPath(opts.backup, t, c.key);
                fs.mkdirSync(path.dirname(bp), { recursive: true });
                fs.copyFileSync(c.target, bp, fs.constants.COPYFILE_EXCL);
                if (sha256(bp) !== prev) throw new Error('Sicherung nicht bestätigt; Ziel unverändert');
                const now = lstat(c.target);
                if (!now?.isFile() || now.isSymbolicLink() || sha256(c.target) !== prev) throw new Error('Ziel inzwischen verändert; nicht ersetzt');
                fs.copyFileSync(c.from, c.target);
                const h = sha256(c.target);
                if (h !== c.sha256) throw new Error('Prüfsumme nach dem Ersetzen abweichend');
                record.entries[c.key] = { target: c.target, action: 'replaced', sha256: h, bytes: fs.statSync(c.target).size, previous_sha256: prev, backup: bp, at: at() };
                writeRecord(t, record);
                done.replaced.push(c.key);
            } catch (err) { done.failed.push({ key: c.key, error: err.message }); }
        }
        for (const c of plan.ogg) {
            let tmp = null, placed = false;
            try {
                if (lstat(c.target)) throw new Error('inzwischen vorhanden');
                tmp = createWork(c.target); // our own, exclusively created work file; the encoder writes into it
                (opts.convert || ffmpegConvert)(c.from, tmp, manifest.ogg.codec);
                placeNew(tmp, c.target); // never over a file that appeared meanwhile
                placed = true;
                fs.unlinkSync(tmp); tmp = null;
                const h = sha256(c.target);
                record.entries[c.key] = { target: c.target, action: 'ogg', sha256: h, bytes: fs.statSync(c.target).size, from: c.of, at: at() };
                writeRecord(t, record);
                done.ogg.push(c.key);
            } catch (err) {
                // only what this run made: its work file, and an OGG it put in place but could not record
                if (tmp) { try { fs.unlinkSync(tmp); } catch { /* named in the report */ } }
                if (placed && !record.entries[c.key]) { try { fs.unlinkSync(c.target); } catch { /* named in the report */ } }
                done.failed.push({ key: c.key, error: err.message, optional: true });
            }
        }
        record.history.push({ at: at(), action: 'install', copied: done.copied.length, replaced: done.replaced.length, ogg: done.ogg.length, skipped: plan.skip.length, conflicts: plan.conflict.length, failed: done.failed.length });
        writeRecord(t, record);
    }
    // what is (after the run) or would be (preview: what the plan copies counts as done) still incomplete
    const problems = opts.execute
        ? requiredProblems(checkTarget(t, manifest, null, record).rows, new Set(), plan.conflict)
        : requiredProblems(state.rows, new Set([...plan.copy, ...plan.replace].map((c) => c.key)), plan.conflict);
    return { target: t, source, plan, done, executed: !!opts.execute, problems };
}

/** Put a finished work file at its target without replacing anything (a hard link fails if the target exists). */
function placeNew(tmp, target) {
    try { fs.linkSync(tmp, target); }
    catch (err) {
        if (err.code === 'EEXIST') throw new Error('inzwischen vorhanden');
        fs.copyFileSync(tmp, target, fs.constants.COPYFILE_EXCL); // a file system without hard links
    }
}

export function ffmpegAvailable() {
    const r = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' });
    return r.status === 0;
}
function ffmpegConvert(from, to, codec) {
    // -y: the output is the installer's own empty work file, created exclusively just before
    const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', from, ...codec, '-f', 'ogg', to], { encoding: 'utf8' });
    if (r.status !== 0) throw new Error(`ffmpeg: ${(r.stderr || r.error?.message || `exit ${r.status}`).trim().slice(0, 300)}`);
}

/** -NurPruefen: the target against the manifest and the record (no pack needed); nothing is changed but the report. */
export function check(opts) {
    const manifest = validManifest(opts.manifest || loadManifest());
    const t = targetOf(opts.sillytavern, opts.user);
    const record = readRecord(t);
    const state = checkTarget(t, manifest, null, record);
    const changed = [];
    const hashed = new Map(state.rows.filter((r) => r.sha256).map((r) => [r.target, r.sha256])); // already read for the rows
    for (const [key, e] of Object.entries(record?.entries || {})) {
        const s = lstat(e.target);
        if (!s) changed.push({ key, status: 'fehlt' });
        else if (!s.isFile() || s.isSymbolicLink() || (hashed.get(e.target) ?? sha256(e.target)) !== e.sha256) changed.push({ key, status: 'geändert' });
    }
    const oggKeys = new Set(state.rows.filter((r) => r.ogg).map((r) => r.key));
    return { target: t, rows: state.rows, record: !!record, changed, problems: requiredProblems(state.rows), changedRequired: changed.filter((c) => !oggKeys.has(c.key)) };
}

/** -Entfernen: only recorded, unchanged files at their recorded place; with confirm they are deleted. */
export function remove(opts) {
    const manifest = validManifest(opts.manifest || loadManifest());
    const t = targetOf(opts.sillytavern, opts.user);
    const record = readRecord(t);
    if (!record) return { target: t, record: false, removable: [], kept: [], removed: [], note: 'Kein Installationsnachweis: es wird nichts entfernt (kein Löschen nach Namen).' };
    if (record.user_dir !== t.userDir) throw new InstallError(`Der Installationsnachweis gehört zu ${record.user_dir}, nicht zu ${t.userDir}; nichts entfernt`);
    const dirs = targetDirs(t, manifest);
    const allowed = new Set();
    for (const f of manifest.files) {
        allowed.add(rel(t.userDir, path.join(dirs[f.kind], f.name)));
        if (f.ogg) allowed.add(rel(t.userDir, path.join(dirs[f.kind], f.ogg)));
    }
    const removable = [], kept = [];
    for (const [key, e] of Object.entries(record.entries)) {
        const expected = path.join(t.userDir, ...key.split('/'));
        const s = lstat(expected);
        if (!allowed.has(key) || path.resolve(e.target) !== expected) kept.push({ key, why: 'Pfad nicht eindeutig' });
        else if (!s) kept.push({ key, why: 'nicht mehr vorhanden' });
        else if (!s.isFile() || s.isSymbolicLink() || !inside(t.userDir, real(path.dirname(expected)))) kept.push({ key, why: 'keine gewöhnliche Datei' });
        else if (sha256(expected) !== e.sha256) kept.push({ key, why: 'verändert (andere Prüfsumme)' });
        else removable.push({ key, target: expected, action: e.action, backup: e.backup || null });
    }
    const removed = [];
    if (opts.confirm) {
        for (const r of removable) {
            try { fs.unlinkSync(r.target); delete record.entries[r.key]; removed.push(r); } catch (err) { kept.push({ key: r.key, why: err.message }); }
        }
        for (const k of kept) if (k.why === 'nicht mehr vorhanden') delete record.entries[k.key];
        record.history.push({ at: new Date().toISOString(), action: 'remove', removed: removed.length, kept: kept.length });
        writeRecord(t, record);
    }
    return { target: t, record: true, removable, kept, removed };
}

// ------------------------------------------------------------------------------------------------------------- report
const countBy = (rows, kind, status) => rows.filter((r) => r.kind === kind && !r.ogg && status.includes(r.status)).length;
export function reportText(kind, r, manifest = loadManifest()) {
    const L = [`Avereth – Medieninstallation (${kind}), ${new Date().toISOString()}`, ''];
    if (r.target) L.push(`SillyTavern: ${r.target.st}`, `Benutzer: ${r.target.user} (${r.target.userDir})`, '');
    if (r.source) {
        L.push(`Quelle: ${r.source.dir}`, `  vollständig: ${r.source.files.length}/${manifest.files.length}`, `  fehlt: ${r.source.missing.length}${r.source.missing.length ? ` (${r.source.missing.join(', ')})` : ''}`,
            `  abweichende Größe: ${r.source.different.length}${r.source.different.length ? ` (${r.source.different.map((d) => d.name).join(', ')})` : ''}`,
            `  unbekannt, nicht kopiert: ${r.source.unknown.length}${r.source.unknown.length ? ` (${r.source.unknown.join(', ')})` : ''}`, '');
    }
    if (r.plan) {
        const p = r.plan;
        L.push(r.executed ? 'Ausgeführt:' : 'Vorschau (nichts geändert):', `  kopieren: ${p.copy.length}`, `  vorhanden und gleich (übersprungen, nicht vereinnahmt): ${p.skip.length}`,
            `  Konflikt (vorhanden, abweichend, nicht überschrieben): ${p.conflict.length}${p.conflict.length ? ` (${p.conflict.map((c) => c.key).join(', ')})` : ''}`,
            `  ersetzen mit Sicherung: ${p.replace.length}`, `  OGG-Kopien: ${p.ogg.length}${p.ogg_skip.length ? `, schon vorhanden: ${p.ogg_skip.length}` : ''}`,
            `  keine gewöhnliche Datei (unberührt): ${p.foreign.length}`);
        if (r.executed) {
            L.push('', `Kopiert: ${r.done.copied.length}, ersetzt: ${r.done.replaced.length}, OGG: ${r.done.ogg.length}, Fehler: ${r.done.failed.length}`);
            for (const f of r.done.failed) L.push(`  ${f.optional ? 'OGG (optional) nicht erstellt' : 'FEHLER'} ${f.key}: ${f.error}`);
        }
        if (r.problems) L.push(r.problems.length ? `UNVOLLSTÄNDIG: ${r.problems.length} Pflichtdatei(en) ${r.executed ? 'nicht korrekt am Ziel' : 'würden fehlen oder abweichen'} (${r.problems.slice(0, 12).map((x) => `${x.key}: ${x.why}`).join('; ')}${r.problems.length > 12 ? ' …' : ''})` : (r.executed ? 'Alle Pflichtdateien vollständig.' : 'Plan vollständig.'));
        L.push('');
    }
    if (r.rows) {
        for (const kind of Object.keys(manifest.target_dirs)) {
            const n = manifest.files.filter((f) => f.kind === kind).length;
            L.push(`${kind}: vorhanden ${countBy(r.rows, kind, ['present', 'identical', 'conflict', 'size_differs', 'changed'])}/${n}, fehlt ${countBy(r.rows, kind, ['missing'])}, Größe abweichend ${countBy(r.rows, kind, ['size_differs'])}`);
        }
        if (r.changed?.length) L.push(`Vom Installer angelegte, seither geänderte oder fehlende Dateien: ${r.changed.map((c) => `${c.key} (${c.status})`).join(', ')}`);
        if (r.problems && !r.plan) L.push(r.problems.length ? `UNVOLLSTÄNDIG: ${r.problems.map((x) => `${x.key}: ${x.why}`).slice(0, 12).join('; ')}${r.problems.length > 12 ? ' …' : ''}` : 'Alle Pflichtdateien vollständig.');
        L.push('');
    }
    if (r.removable) {
        L.push(r.removed?.length ? `Entfernt: ${r.removed.length}` : `Entfernbar (nachweislich vom Installer, unverändert): ${r.removable.length}`);
        for (const x of r.removed || []) if (x.backup) L.push(`  ${x.key}: ersetzt worden; vorige Datei gesichert unter ${x.backup} (nicht automatisch zurückgelegt)`);
        L.push(`Bleiben unangetastet: ${r.kept.length}${r.kept.length ? ` (${r.kept.map((k) => `${k.key}: ${k.why}`).join('; ')})` : ''}`);
        if (r.note) L.push(r.note);
        L.push('');
    }
    if (r.recordEntries) {
        L.push('Installationsnachweis (SHA256 der vom Installer geschriebenen Dateien):');
        for (const [k, e] of Object.entries(r.recordEntries)) L.push(`  ${e.sha256}  ${k}  (${e.action})`);
    }
    return L.join('\n') + '\n';
}

// -------------------------------------------------------------------------------------------------------------- CLI
function parseArgs(argv) {
    const o = {};
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        const take = () => { const v = argv[++i]; if (v === undefined) throw new InstallError(`${a} braucht einen Wert`); return v; };
        if (a === '--source') o.source = take();
        else if (a === '--sillytavern') o.sillytavern = take();
        else if (a === '--user') o.user = take();
        else if (a === '--backup') o.backup = take();
        else if (a === '--execute') o.execute = true;
        else if (a === '--ogg') o.ogg = true;
        else if (a === '--replace') o.replace = true;
        else if (a === '--check-only') o.checkOnly = true;
        else if (a === '--remove') o.remove = true;
        else if (a === '--confirm') o.confirm = true;
        else throw new InstallError(`unbekannte Option ${a}`);
    }
    if ([o.execute, o.checkOnly, o.remove].filter(Boolean).length > 1) throw new InstallError('--execute, --check-only und --remove schließen einander aus');
    if (o.confirm && !o.remove) throw new InstallError('--confirm gilt nur mit --remove');
    if ((o.ogg || o.replace) && !o.execute) throw new InstallError('--ogg und --replace gelten nur mit --execute');
    return o;
}

function writeReport(dir, text) {
    if (!dir) return null;
    const file = path.join(dir, REPORT_NAME);
    try { fs.writeFileSync(file, text); return file; } catch (err) { console.warn(`Bericht nicht geschrieben (${err.message})`); return null; }
}

export function main(argv = process.argv.slice(2), { manifest = loadManifest() } = {}) {
    const o = { ...parseArgs(argv), manifest };
    let text, code = 0;
    if (o.checkOnly) {
        const r = check(o);
        text = reportText('Prüfung', { ...r, recordEntries: readRecord(r.target)?.entries }, manifest);
        code = r.problems.length || r.changedRequired.length ? 1 : 0;
        const file = writeReport(o.source ? path.resolve(o.source) : null, text);
        console.log(text + (file ? `Bericht: ${file}\n` : ''));
    } else if (o.remove) {
        const r = remove(o);
        text = reportText(o.confirm ? 'Entfernen' : 'Vorschau Entfernen', r, manifest);
        const file = o.confirm ? writeReport(o.source ? path.resolve(o.source) : null, text) : null;
        console.log(text + (o.confirm ? '' : 'Nichts entfernt. Zum Entfernen mit --confirm (PowerShell: Bestätigung mit JA) erneut aufrufen.\n') + (file ? `Bericht: ${file}\n` : ''));
    } else {
        const r = install(o);
        const after = r.executed ? check(o) : null;
        text = reportText(r.executed ? 'Installation' : 'Vorschau', { ...r, ...(after ? { rows: after.rows, recordEntries: readRecord(r.target)?.entries } : {}) }, manifest);
        const file = r.executed ? writeReport(r.source.dir, text) : null;
        console.log(text + (r.executed ? '' : 'Vorschau: nichts geändert. Installation mit --execute (PowerShell: -Ausfuehren).\n') + (file ? `Bericht: ${file}\n` : ''));
        // incomplete required files: 1 (also for the preview: the plan cannot complete); a failed optional OGG copy is reported only
        code = r.problems.length ? 1 : 0;
    }
    return code;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try { process.exitCode = main(); } catch (err) {
        console.error(`ABBRUCH: ${err instanceof InstallError ? err.message : err.stack || err}`);
        process.exitCode = 2;
    }
}
