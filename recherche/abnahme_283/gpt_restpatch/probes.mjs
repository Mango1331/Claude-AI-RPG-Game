import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const engine = path.resolve(process.argv[2]);
const load = (file) => import(pathToFileURL(path.join(engine, file)).href);
const { rig, town, flush } = await load('tests/ui/atmosphere_rig.js');
const { MEDIA_CATALOG: C } = await load('src/ui/model/media_catalog.js');
const { loadManifest, main } = await load('tools/media/install_media.mjs');
const result = {};
const R = rig();
try {
    await R.go(town);
    await R.clock.advance(3000);
    const first = R.s().music.track;
    const element = R.audios.find(e => e.src.endsWith(encodeURIComponent(R.s().music.file)));
    element.duration = 3;
    element.currentTime = 3;
    element.onended();
    await flush();
    await R.clock.advance(3000);
    const advanced = R.s().music.track;
    assert.notEqual(advanced, first);
    await R.go(town);
    const afterRefresh = R.s().music;
    const expectedTrack = Object.entries(C.tracks).find(([, t]) => t.files.includes(afterRefresh.file))?.[0];
    R.a.toggleLock('music');
    await flush();
    result.titleAfterAutomaticEnd = { first, advanced, actualFile: afterRefresh.file,
        displayedAfterRefresh: afterRefresh.track, expectedTrack, lock: R.s().music.lock,
        pass: afterRefresh.track === expectedTrack && R.s().music.lock === advanced };
} finally { R.a.destroy(); }
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'avereth-gpt-imm-review-'));
try {
    const st = path.join(root, 'st'), source = path.join(root, 'pack');
    fs.mkdirSync(path.join(st, 'data/default-user'), { recursive: true });
    fs.mkdirSync(path.join(source, 'backgrounds'), { recursive: true });
    fs.writeFileSync(path.join(st, 'server.js'), '// test\n');
    const manifest = structuredClone(loadManifest());
    const file = manifest.files.find(f => f.kind === 'background');
    manifest.files = [{ ...file, bytes: 4 }];
    const src = path.join(source, manifest.source_dirs[file.kind], file.name);
    const dest = path.join(st, 'data/default-user', manifest.target_dirs[file.kind], file.name);
    fs.writeFileSync(src, 'AAAA');
    const quiet = args => { const old = console.log; console.log = () => {}; try { return main(args, { manifest }); } finally { console.log = old; } };
    const args = ['--source', source, '--sillytavern', st];
    assert.equal(quiet([...args, '--execute']), 0);
    fs.unlinkSync(src);
    const unchangedWithoutSource = quiet([...args, '--execute']);
    assert.equal(unchangedWithoutSource, 0);
    fs.writeFileSync(dest, 'BBBB');
    const preview = quiet(args);
    const install = quiet([...args, '--execute']);
    const check = quiet(['--sillytavern', st, '--check-only']);
    result.modifiedOwnedFileWithoutSource = { unchangedWithoutSource, preview, install, check,
        expected: 1, preserved: fs.readFileSync(dest, 'utf8') === 'BBBB', pass: preview === 1 && install === 1 && check === 1 };
} finally { fs.rmSync(root, { recursive: true, force: true }); }
console.log(JSON.stringify(result, null, 2));
