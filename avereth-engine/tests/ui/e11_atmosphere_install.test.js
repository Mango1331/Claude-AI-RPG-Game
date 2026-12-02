// IMM T11 (Fachplan IMM §9.2, §11.1; GPT-IMM-05 = ENT-393): the local installer in isolated test folders. The real
// manifest's 123 names with small synthetic contents (no media). Preview changes nothing; an identical existing file is
// skipped and not claimed; a different one stays unless explicitly replaced with a verified backup outside SillyTavern;
// copied files and generated OGG copies are recorded with their SHA256; removal deletes only recorded unchanged files and
// nothing without a record; a wrong user or path is refused; the pack stays unchanged. The Node core is what
// Install-AverethMedia.ps1 calls; the PowerShell entry itself is not executed here (no PowerShell in this environment).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { install, check, remove, readRecord, loadManifest, ffmpegAvailable, InstallError, RECORD_NAME, REPORT_NAME, main } from '../../tools/media/install_media.mjs';

const REAL = loadManifest();
// every test folder is made by mkdtemp below and only those are taken away again
const ROOTS = [];
test.after(() => { for (const r of ROOTS) if (path.basename(r).startsWith('avereth-imm-t11-')) fs.rmSync(r, { recursive: true, force: true }); });
const body = (f) => Buffer.from(`${f.name}|avereth-test\n`.repeat(2));
const sha = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

/** A fresh SillyTavern stand-in, a pack with the manifest's names (small contents) and the manifest for those sizes. */
function world() {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'avereth-imm-t11-'));
    ROOTS.push(root);
    const st = path.join(root, 'SillyTavern'), src = path.join(root, 'pack');
    fs.mkdirSync(path.join(st, 'data', 'default-user'), { recursive: true });
    fs.writeFileSync(path.join(st, 'server.js'), '// stand-in\n');
    const manifest = structuredClone(REAL);
    for (const f of manifest.files) {
        const dir = path.join(src, ...manifest.source_dirs[f.kind].split('/'));
        fs.mkdirSync(dir, { recursive: true });
        const b = body(f);
        fs.writeFileSync(path.join(dir, f.name), b);
        f.bytes = b.length;
    }
    return { root, st, src, manifest, user: path.join(st, 'data', 'default-user'), opts: { source: src, sillytavern: st, manifest } };
}
const tree = (dir) => {
    const out = {};
    const walk = (d) => { if (!fs.existsSync(d)) return; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else out[path.relative(dir, p)] = sha(p); } };
    walk(dir);
    return out;
};
const target = (w, kind, name) => path.join(w.user, ...w.manifest.target_dirs[kind].split('/'), name);
const fakeOgg = (from, to) => fs.writeFileSync(to, Buffer.concat([Buffer.from('OggS-test|'), fs.readFileSync(from).subarray(0, 8)]));

test('T11 preview: all 123 manifest files are checked; nothing is written in SillyTavern or the pack; unknown files are named, never copied', () => {
    const w = world();
    fs.writeFileSync(path.join(w.src, 'backgrounds', 'my_holiday.png'), 'x');
    const stBefore = tree(w.st), srcBefore = tree(w.src);
    const r = install(w.opts);
    assert.equal(r.executed, false);
    assert.equal(r.source.files.length, 123);
    assert.deepEqual([r.source.missing.length, r.source.different.length], [0, 0]);
    assert.deepEqual(r.source.unknown, ['backgrounds/my_holiday.png']);
    assert.equal(r.plan.copy.length, 123);
    assert.deepEqual(tree(w.st), stBefore, 'SillyTavern untouched (no folder, no record)');
    assert.deepEqual(tree(w.src), srcBefore, 'pack untouched');
    // a missing and a resized file in the pack are named and not planned
    fs.unlinkSync(path.join(w.src, 'audio', 'music', 'avereth_music_boss_determined_pursuit.wav'));
    fs.appendFileSync(path.join(w.src, 'audio', 'ambience', 'avereth_ambient_water_ammer.wav'), 'more');
    const r2 = install(w.opts);
    assert.deepEqual(r2.source.missing, ['avereth_music_boss_determined_pursuit.wav']);
    assert.deepEqual(r2.source.different.map((d) => d.name), ['avereth_ambient_water_ammer.wav']);
    assert.equal(r2.plan.copy.length, 121);
});

test('T11 install: copies what is missing; an identical existing file is skipped and not claimed; a different one stays; the record holds what was written', () => {
    const w = world();
    const same = w.manifest.files.find((f) => f.name === 'avereth_ashbridge.png');
    const other = w.manifest.files.find((f) => f.name === 'avereth_alderwatch.png');
    fs.mkdirSync(path.dirname(target(w, 'background', 'x')), { recursive: true });
    fs.writeFileSync(target(w, 'background', same.name), body(same));
    fs.writeFileSync(target(w, 'background', other.name), 'his own picture');
    const srcBefore = tree(w.src);
    const r = install({ ...w.opts, execute: true });
    assert.equal(r.done.copied.length, 121);
    assert.deepEqual(r.plan.skip.map((x) => x.name), [same.name]);
    assert.deepEqual(r.plan.conflict.map((x) => x.name), [other.name]);
    assert.equal(fs.readFileSync(target(w, 'background', other.name), 'utf8'), 'his own picture', 'not overwritten');
    const rec = readRecord({ userDir: fs.realpathSync(w.user) });
    assert.equal(Object.keys(rec.entries).length, 121);
    assert.ok(!rec.entries['backgrounds/avereth_ashbridge.png'], 'the identical file that was there is not the installer\'s');
    assert.ok(!rec.entries['backgrounds/avereth_alderwatch.png']);
    for (const [k, e] of Object.entries(rec.entries)) { assert.equal(e.action, 'copied'); assert.equal(e.sha256, sha(e.target), k); assert.ok(path.isAbsolute(e.target)); }
    assert.equal(rec.user_dir, fs.realpathSync(w.user));
    assert.ok(fs.existsSync(target(w, 'music', 'avereth_music_road_exploration.wav')) && fs.existsSync(target(w, 'ambient', 'avereth_ambient_night_crickets.wav')));
    assert.deepEqual(tree(w.src), srcBefore, 'pack unchanged');
    // a second run copies nothing and keeps the record
    const again = install({ ...w.opts, execute: true });
    assert.equal(again.done.copied.length, 0);
    assert.equal(again.plan.skip.length, 122);
    assert.equal(Object.keys(readRecord({ userDir: fs.realpathSync(w.user) }).entries).length, 121);
    // the check of the target: everything there, nothing of the installer's changed
    const c = check(w.opts);
    assert.equal(c.rows.filter((x) => !x.ogg && x.status === 'missing').length, 0);
    assert.deepEqual(c.changed, []);
});

test('T11 replace: only on request, only with a verified backup outside SillyTavern and outside the pack\'s media folders, recorded', () => {
    const w = world();
    const f = w.manifest.files.find((x) => x.name === 'avereth_glassmere.png');
    fs.mkdirSync(path.dirname(target(w, 'background', 'x')), { recursive: true });
    fs.writeFileSync(target(w, 'background', f.name), 'older picture');
    assert.throws(() => install({ ...w.opts, execute: true, replace: true }), InstallError);
    assert.throws(() => install({ ...w.opts, execute: true, replace: true, backup: path.join(w.st, 'bak') }), /nicht in SillyTavern/);
    assert.throws(() => install({ ...w.opts, execute: true, replace: true, backup: path.join(w.src, 'backgrounds', 'bak') }), /Medienordnern der Quelle/);
    assert.ok(!fs.existsSync(path.join(w.st, 'bak')) && fs.readFileSync(target(w, 'background', f.name), 'utf8') === 'older picture', 'a refused call writes nothing');
    const backup = path.join(w.root, 'backup');
    const r = install({ ...w.opts, execute: true, replace: true, backup });
    assert.deepEqual(r.done.replaced, ['backgrounds/avereth_glassmere.png']);
    const e = readRecord({ userDir: fs.realpathSync(w.user) }).entries['backgrounds/avereth_glassmere.png'];
    assert.equal(e.action, 'replaced');
    assert.equal(fs.readFileSync(e.backup, 'utf8'), 'older picture');
    assert.ok(e.backup.startsWith(backup + path.sep));
    assert.equal(e.previous_sha256, crypto.createHash('sha256').update('older picture').digest('hex'));
    assert.equal(sha(target(w, 'background', f.name)), e.sha256);
});

test('T11 a copy that cannot be confirmed (a broken write): the half file this run made is taken away, not recorded, reported', () => {
    const w = world();
    let n = 0;
    const brokenOnce = (from, to, flags) => { fs.copyFileSync(from, to, flags); if (++n === 1) fs.writeFileSync(to, 'half'); };
    const r = install({ ...w.opts, execute: true, copyFile: brokenOnce });
    assert.equal(r.done.failed.length, 1);
    assert.match(r.done.failed[0].error, /Prüfsumme/);
    const key = r.done.failed[0].key, file = path.join(w.user, ...key.split('/'));
    assert.ok(!fs.existsSync(file), 'the unconfirmed file is gone');
    assert.ok(!readRecord({ userDir: fs.realpathSync(w.user) }).entries[key]);
    assert.equal(r.done.copied.length, 122);
    // the next run copies it (it is simply missing, no conflict)
    assert.equal(install({ ...w.opts, execute: true }).done.copied.length, 1);
});

test('T11 OGG copies: only for the six large files, beside the original, recorded with the SHA256 written; an existing OGG is not touched', () => {
    const w = world();
    fs.mkdirSync(path.dirname(target(w, 'music', 'x')), { recursive: true });
    fs.writeFileSync(target(w, 'music', 'avereth_music_road_sunset_plains.ogg'), 'his own ogg');
    const r = install({ ...w.opts, execute: true, ogg: true, convert: fakeOgg });
    assert.equal(r.done.ogg.length, 5);
    assert.deepEqual(r.plan.ogg_skip.map((x) => x.name), ['avereth_music_road_sunset_plains.ogg']);
    assert.equal(fs.readFileSync(target(w, 'music', 'avereth_music_road_sunset_plains.ogg'), 'utf8'), 'his own ogg');
    const rec = readRecord({ userDir: fs.realpathSync(w.user) });
    const oggs = Object.entries(rec.entries).filter(([, e]) => e.action === 'ogg');
    assert.equal(oggs.length, 5);
    for (const [k, e] of oggs) { assert.match(k, /\.ogg$/); assert.equal(e.sha256, sha(e.target)); }
    assert.ok(!rec.entries['assets/bgm/avereth_music_road_sunset_plains.ogg']);
    assert.ok(!fs.readdirSync(path.dirname(target(w, 'music', 'x'))).some((n) => n.endsWith('.avereth-part')), 'no temporary file left');
});

test('T11 OGG copies with the real ffmpeg (when it is installed): a playable OGG Vorbis file is written and recorded', { skip: !ffmpegAvailable() && 'ffmpeg not installed' }, () => {
    const w = world();
    // a valid 0.2 s silent WAV for the six large titles
    const wav = (() => { const n = 8820, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(44100, 24); b.writeUInt32LE(88200, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); return b; })();
    for (const f of w.manifest.files.filter((x) => x.ogg)) { fs.writeFileSync(path.join(w.src, ...w.manifest.source_dirs[f.kind].split('/'), f.name), wav); f.bytes = wav.length; }
    const r = install({ ...w.opts, execute: true, ogg: true });
    assert.equal(r.done.ogg.length, 6, JSON.stringify(r.done.failed));
    const t = target(w, 'ambient', 'avereth_ambient_forest_bavarian_forest.ogg');
    assert.equal(fs.readFileSync(t).subarray(0, 4).toString(), 'OggS');
    assert.equal(readRecord({ userDir: fs.realpathSync(w.user) }).entries['assets/ambient/avereth_ambient_forest_bavarian_forest.ogg'].sha256, sha(t));
});

test('T11 remove: preview deletes nothing; only recorded unchanged files go; changed, skipped and foreign files stay; no record: nothing', () => {
    const w = world();
    const same = w.manifest.files.find((f) => f.name === 'avereth_ashbridge.png');
    fs.mkdirSync(path.dirname(target(w, 'background', 'x')), { recursive: true });
    fs.writeFileSync(target(w, 'background', same.name), body(same)); // was there: skipped, not the installer's
    fs.writeFileSync(target(w, 'background', 'his_own.png'), 'mine');  // foreign file, not in the manifest
    assert.equal(remove(w.opts).note, 'Kein Installationsnachweis: es wird nichts entfernt (kein Löschen nach Namen).');
    install({ ...w.opts, execute: true, ogg: true, convert: fakeOgg });
    fs.appendFileSync(target(w, 'music', 'avereth_music_night_rising_moon.mp3'), 'edited by him');
    const before = tree(w.st);
    const preview = remove(w.opts);
    assert.deepEqual(tree(w.st), before, 'the preview removes nothing');
    assert.equal(preview.removable.length, 122 + 6 - 1);
    assert.deepEqual(preview.kept.map((k) => k.key), ['assets/bgm/avereth_music_night_rising_moon.mp3']);
    const r = remove({ ...w.opts, confirm: true });
    assert.equal(r.removed.length, 127);
    assert.ok(fs.existsSync(target(w, 'background', same.name)), 'the identical file that was there before stays');
    assert.ok(fs.existsSync(target(w, 'background', 'his_own.png')), 'a foreign file stays');
    assert.ok(fs.existsSync(target(w, 'music', 'avereth_music_night_rising_moon.mp3')), 'a changed file of the installer stays');
    assert.ok(!fs.existsSync(target(w, 'background', 'avereth_glassmere.png')));
    const rec = readRecord({ userDir: fs.realpathSync(w.user) });
    assert.deepEqual(Object.keys(rec.entries), ['assets/bgm/avereth_music_night_rising_moon.mp3']);
    // a deleted record: nothing is removed by name
    fs.unlinkSync(path.join(w.user, RECORD_NAME));
    const left = tree(w.st);
    remove({ ...w.opts, confirm: true });
    assert.deepEqual(tree(w.st), left);
});

test('T11 wrong user, wrong path, a link out of the user folder, a foreign record, unsafe manifest names: refused, nothing written', () => {
    const w = world();
    assert.throws(() => install({ ...w.opts, user: 'nobody' }), /nicht gefunden/);
    assert.throws(() => install({ ...w.opts, user: '../default-user' }), /ungültiger Benutzername/);
    assert.throws(() => install({ ...w.opts, sillytavern: w.src }), /keine SillyTavern-Installation/);
    assert.throws(() => install({ ...w.opts, source: path.join(w.root, 'none') }), /nicht gefunden/);
    assert.throws(() => install({ ...w.opts, source: path.join(w.st, 'data') }), InstallError);
    const bad = structuredClone(w.manifest); bad.files[0].name = '../evil.png';
    assert.throws(() => install({ ...w.opts, manifest: bad }), /unzulässiger Dateiname/);
    // assets\bgm as a link to a folder outside SillyTavern: nothing is written through it
    const outside = path.join(w.root, 'outside');
    fs.mkdirSync(outside);
    fs.mkdirSync(path.join(w.user, 'assets'));
    fs.symlinkSync(outside, path.join(w.user, 'assets', 'bgm'), 'dir');
    assert.throws(() => install({ ...w.opts, execute: true }), /Verknüpfung/);
    assert.deepEqual(fs.readdirSync(outside), []);
    assert.ok(!fs.existsSync(path.join(w.user, 'backgrounds')), 'nothing was copied before the refusal');
    fs.unlinkSync(path.join(w.user, 'assets', 'bgm'));
    // a record of another target is never used
    fs.writeFileSync(path.join(w.user, RECORD_NAME), JSON.stringify({ schema: 'avereth-media-install-1', user_dir: '/elsewhere', entries: {}, history: [] }));
    assert.throws(() => install({ ...w.opts, execute: true }), /gehört zu \/elsewhere/);
    assert.throws(() => remove({ ...w.opts, confirm: true }), /gehört zu \/elsewhere/);
});

test('T11 CLI: preview by default; after an installation the report (with the SHA256 written) in the pack folder; the PowerShell entry passes the planned parameters', () => {
    const w = world();
    const log = console.log; const out = [];
    console.log = (x) => out.push(String(x));
    let preview, installed;
    const m = { manifest: w.manifest };
    try {
        assert.throws(() => main(['--source', w.src, '--sillytavern', w.st, '--ogg'], m), /nur mit --execute/);
        assert.throws(() => main(['--sillytavern', w.st, '--confirm'], m), /nur mit --remove/);
        assert.throws(() => main(['--sillytavern', w.st, '--execute', '--remove'], m), /schließen einander aus/);
        preview = main(['--source', w.src, '--sillytavern', w.st], m);
        assert.ok(!fs.existsSync(path.join(w.src, REPORT_NAME)) && !fs.existsSync(path.join(w.user, RECORD_NAME)), 'the preview writes no report and no record');
        installed = main(['--source', w.src, '--sillytavern', w.st, '--execute'], m);
    } finally { console.log = log; }
    assert.equal(preview, 0);
    assert.equal(installed, 0);
    assert.match(out.join('\n'), /Vorschau: nichts geändert/);
    const report = fs.readFileSync(path.join(w.src, REPORT_NAME), 'utf8');
    assert.match(report, /background: vorhanden 97\/97, fehlt 0/);
    assert.match(report, /music: vorhanden 15\/15/);
    assert.match(report, /ambient: vorhanden 11\/11/);
    const e = readRecord({ userDir: fs.realpathSync(w.user) }).entries['backgrounds/avereth_ashbridge.png'];
    assert.ok(report.includes(`${e.sha256}  backgrounds/avereth_ashbridge.png  (copied)`));
    const ps = fs.readFileSync(new URL('../../tools/media/Install-AverethMedia.ps1', import.meta.url), 'utf8');
    assert.equal(ps.charCodeAt(0), 0xfeff, 'UTF-8 with BOM (Windows PowerShell 5.1 reads the umlauts right)');
    for (const p of ['Quelle', 'SillyTavern', 'Benutzer', 'Ausfuehren', 'OggKopien', 'NurPruefen', 'Entfernen', 'Ersetzen', 'Sicherung']) assert.match(ps, new RegExp(`\\$${p}\\b`), p);
    assert.match(ps, /install_media\.mjs/);
    assert.match(ps, /--remove --confirm/);
    assert.match(ps, /-cne 'JA'/, 'removal only after an explicit JA');
});

// ---------------------------------------------------------------------------------------- .283 rest patch K2 (GPT-283-R4/R5)
const quiet = (f) => { const log = console.log; console.log = () => {}; try { return f(); } finally { console.log = log; } };

test('R4 a file that only looks like the installer\'s temporary file (OGG work file, record work file) is never written, moved or removed', () => {
    const w = world();
    const dir = path.dirname(target(w, 'music', 'x'));
    fs.mkdirSync(dir, { recursive: true });
    const foreignPart = target(w, 'music', 'avereth_music_road_exploration.ogg.avereth-part');
    fs.writeFileSync(foreignPart, 'his own half file');
    const foreignTmp = path.join(w.user, `${RECORD_NAME}.tmp`);
    fs.writeFileSync(foreignTmp, 'his own notes');
    const r = install({ ...w.opts, execute: true, ogg: true, convert: fakeOgg });
    assert.equal(fs.readFileSync(foreignPart, 'utf8'), 'his own half file', 'the foreign work file is untouched');
    assert.equal(fs.readFileSync(foreignTmp, 'utf8'), 'his own notes', 'the foreign record work file is untouched');
    assert.equal(r.done.ogg.length, 6, JSON.stringify(r.done.failed));
    assert.equal(readRecord({ userDir: fs.realpathSync(w.user) }).entries['assets/bgm/avereth_music_road_exploration.ogg'].action, 'ogg');
    // no work file of the installer is left anywhere
    const left = [...fs.readdirSync(dir), ...fs.readdirSync(w.user)].filter((n) => /avereth-tmp|\.avereth-part$/.test(n) && !n.endsWith('exploration.ogg.avereth-part'));
    assert.deepEqual(left, []);
});

test('R4 a conversion that fails, or whose target appears meanwhile: only the installer\'s own work file is taken away; foreign and source files stay', () => {
    const w = world();
    const srcBefore = tree(w.src);
    const half = (from, to) => { fs.writeFileSync(to, 'half'); throw new Error('encoder stopped'); };
    const r = install({ ...w.opts, execute: true, ogg: true, convert: half });
    assert.equal(r.done.ogg.length, 0);
    assert.equal(r.done.failed.filter((f) => f.key.endsWith('.ogg')).length, 6);
    const dir = path.dirname(target(w, 'music', 'x'));
    assert.deepEqual(fs.readdirSync(dir).filter((n) => !/^avereth_music_[a-z0-9_]+\.(wav|mp3|flac)$/.test(n)), [], 'no OGG, no work file left');
    // the target appears while converting (another program): it stays, nothing is recorded for it
    const w2 = world();
    const race = (from, to) => { fs.writeFileSync(to, 'OggS-test'); const t = to.replace(/\.[0-9a-f]+\.avereth-tmp$/, ''); if (t !== to && t.endsWith('.ogg') && !fs.existsSync(t)) fs.writeFileSync(t, 'his own ogg'); };
    const r2 = install({ ...w2.opts, execute: true, ogg: true, convert: race });
    assert.equal(r2.done.ogg.length, 0);
    for (const f of w2.manifest.files.filter((x) => x.ogg)) assert.equal(fs.readFileSync(target(w2, f.kind, f.ogg), 'utf8'), 'his own ogg');
    const rec = readRecord({ userDir: fs.realpathSync(w2.user) });
    const copies = new Set(w2.manifest.files.filter((x) => x.ogg).map((x) => x.ogg));
    assert.ok(!Object.keys(rec.entries).some((k) => copies.has(k.split('/').pop())), 'no OGG copy is claimed');
    assert.deepEqual(tree(w.src), srcBefore, 'the pack is unchanged');
});

test('R4 user names "." and ".." and anything not directly under data/ are refused', () => {
    const w = world();
    assert.throws(() => install({ ...w.opts, user: '.' }), /Benutzer/);
    assert.throws(() => install({ ...w.opts, user: '..' }), /Benutzer/);
    assert.throws(() => check({ ...w.opts, user: '.' }), /Benutzer/);
    assert.throws(() => remove({ ...w.opts, user: '.', confirm: true }), /Benutzer/);
    // a user folder that is a link to another folder of data/ is refused as well
    fs.mkdirSync(path.join(w.st, 'data', 'other-user'));
    fs.symlinkSync(path.join(w.st, 'data', 'other-user'), path.join(w.st, 'data', 'linked-user'), 'dir');
    assert.throws(() => install({ ...w.opts, user: 'linked-user' }), /Benutzer|Verknüpfung|nicht gefunden/);
    assert.ok(!fs.existsSync(path.join(w.st, 'data', 'avereth_media_install.json')));
});

test('R5 exit codes: an incomplete installation or a wrong target is not 0; a correct target without its source file is fine; OGG stays optional; the preview writes nothing', () => {
    const w = world();
    const m = { manifest: w.manifest };
    // a source file missing and not at the target: preview and installation report it (1); nothing written by the preview
    fs.unlinkSync(path.join(w.src, 'audio', 'music', 'avereth_music_boss_determined_pursuit.wav'));
    assert.equal(quiet(() => main(['--source', w.src, '--sillytavern', w.st], m)), 1, 'preview: the plan cannot complete');
    assert.ok(!fs.existsSync(path.join(w.user, RECORD_NAME)) && !fs.existsSync(path.join(w.src, REPORT_NAME)), 'the preview writes nothing');
    assert.equal(quiet(() => main(['--source', w.src, '--sillytavern', w.st, '--execute'], m)), 1, 'incomplete installation');
    // the file arrives at the target by hand: complete, even without its source file
    const boss = w.manifest.files.find((f) => f.name === 'avereth_music_boss_determined_pursuit.wav');
    fs.writeFileSync(target(w, 'music', boss.name), body(boss));
    assert.equal(quiet(() => main(['--source', w.src, '--sillytavern', w.st, '--execute'], m)), 0);
    assert.equal(quiet(() => main(['--sillytavern', w.st, '--check-only'], m)), 0, 'no OGG copies: still complete');
    // a target of the wrong size: the check is not 0
    fs.appendFileSync(target(w, 'ambient', 'avereth_ambient_water_ammer.wav'), 'changed');
    assert.equal(quiet(() => main(['--sillytavern', w.st, '--check-only'], m)), 1);
    // a folder where a picture belongs: the installation is not 0
    const w2 = world();
    fs.mkdirSync(target(w2, 'background', 'avereth_ashbridge.png'), { recursive: true });
    assert.equal(quiet(() => main(['--source', w2.src, '--sillytavern', w2.st, '--execute'], { manifest: w2.manifest })), 1);
    // a requested OGG copy that fails is reported, the required files are complete: 0
    const w3 = world();
    const r = install({ ...w3.opts, execute: true, ogg: true, convert: () => { throw new Error('no encoder'); } });
    assert.equal(r.problems.length, 0);
    assert.equal(r.done.failed.length, 6);
});

// GPT-283-R7 (review §6.4): an own required file changed afterwards to other content of the same size, its source file
// gone: the record's SHA256 shows the change; preview and installation said complete (0), only --check-only saw it.
test('R7 an own required file changed to other content of the same size, its source file gone: preview, installation and --check-only are not 0; unchanged it is complete; the optional OGG keeps its handling', () => {
    const w = world();
    const m = { manifest: w.manifest };
    const args = ['--source', w.src, '--sillytavern', w.st];
    assert.equal(quiet(() => main([...args, '--execute'], m)), 0);
    const pic = w.manifest.files.find((f) => f.kind === 'background');
    const key = `${w.manifest.target_dirs.background}/${pic.name}`;
    const src = path.join(w.src, ...w.manifest.source_dirs.background.split('/'), pic.name), dest = target(w, 'background', pic.name);
    const recorded = readRecord({ userDir: fs.realpathSync(w.user) }).entries[key];
    assert.equal(recorded.sha256, sha(dest), 'the installer recorded what it wrote');
    fs.unlinkSync(src);
    // unchanged, without its source file: complete in all three
    assert.equal(quiet(() => main(args, m)), 0, 'preview: unchanged own file without source');
    assert.equal(quiet(() => main([...args, '--execute'], m)), 0, 'installation: unchanged own file without source');
    assert.equal(quiet(() => main(['--sillytavern', w.st, '--check-only'], m)), 0, 'check: unchanged own file without source');
    // changed afterwards, same size
    const changed = Buffer.alloc(fs.statSync(dest).size, 0x42);
    fs.writeFileSync(dest, changed);
    const before = tree(w.st);
    assert.equal(quiet(() => main(args, m)), 1, 'preview: the changed own file is not complete');
    assert.deepEqual(tree(w.st), before, 'the preview writes nothing');
    assert.equal(quiet(() => main([...args, '--execute'], m)), 1, 'installation: the changed own file is not complete');
    assert.equal(quiet(() => main(['--sillytavern', w.st, '--check-only'], m)), 1, 'check: as before');
    // the same reason in all three, named; the file and its record stay as they are (nothing replaced, nothing claimed)
    const preview = install({ ...w.opts }), done = install({ ...w.opts, execute: true }), checked = check({ sillytavern: w.st, manifest: w.manifest });
    for (const [what, r] of [['preview', preview], ['installation', done], ['check', checked]]) {
        assert.deepEqual(r.problems.map((x) => x.key), [key], `${what}: exactly this file`);
        assert.match(r.problems[0].why, /verändert/, `${what}: named as changed`);
    }
    assert.deepEqual(fs.readFileSync(dest), changed, 'the changed file is kept');
    assert.equal(readRecord({ userDir: fs.realpathSync(w.user) }).entries[key].sha256, recorded.sha256, 'its record is unchanged');
    // with the source file back the existing rules hold: different from the pack → a conflict, not replaced without request
    fs.writeFileSync(src, body(pic));
    const back = install({ ...w.opts, execute: true });
    assert.deepEqual(back.plan.conflict.map((x) => x.key), [key]);
    assert.deepEqual(fs.readFileSync(dest), changed);
    assert.equal(quiet(() => main([...args, '--execute'], m)), 1);

    // a file the installer did not write (no record), of the right size and without its source: cannot be verified, complete
    const w2 = world();
    const pic2 = w2.manifest.files.find((f) => f.kind === 'background');
    fs.mkdirSync(path.dirname(target(w2, 'background', pic2.name)), { recursive: true });
    fs.writeFileSync(target(w2, 'background', pic2.name), Buffer.alloc(pic2.bytes, 0x43));
    fs.unlinkSync(path.join(w2.src, ...w2.manifest.source_dirs.background.split('/'), pic2.name));
    assert.equal(quiet(() => main(['--source', w2.src, '--sillytavern', w2.st, '--execute'], { manifest: w2.manifest })), 0, 'not recorded: not claimed, not judged by a hash');
    assert.ok(!readRecord({ userDir: fs.realpathSync(w2.user) }).entries[`${w2.manifest.target_dirs.background}/${pic2.name}`]);

    // the optional OGG copies: an own OGG changed afterwards is reported by the check, never a reason for 1
    const w3 = world();
    assert.equal(install({ ...w3.opts, execute: true, ogg: true, convert: fakeOgg }).done.ogg.length, 6);
    const ogg = w3.manifest.files.find((f) => f.ogg);
    const oggPath = target(w3, ogg.kind, ogg.ogg);
    fs.writeFileSync(oggPath, Buffer.alloc(fs.statSync(oggPath).size, 0x44));
    const args3 = ['--source', w3.src, '--sillytavern', w3.st];
    assert.equal(quiet(() => main(args3, { manifest: w3.manifest })), 0, 'preview: OGG optional');
    assert.equal(quiet(() => main([...args3, '--execute'], { manifest: w3.manifest })), 0, 'installation: OGG optional');
    assert.equal(quiet(() => main(['--sillytavern', w3.st, '--check-only'], { manifest: w3.manifest })), 0, 'check: OGG optional');
    const c3 = check({ sillytavern: w3.st, manifest: w3.manifest });
    assert.deepEqual(c3.changed.map((x) => x.key), [`${w3.manifest.target_dirs[ogg.kind]}/${ogg.ogg}`], 'the changed OGG is named in the check');
    assert.equal(c3.problems.length, 0);
});
