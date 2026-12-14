// Baut die Daten der interaktiven Prototypen (Forschung, kein Produkt). Schreibt nur in ../prototypen/engine/.
//
//   AVERETH_ENGINE=<checkout>/avereth-engine ESBUILD=<pfad>/esbuild node build_prototyp.mjs
//
// 1) avereth_engine_289.js: die unveränderte Engine (src/, content/) samt views.mjs als klassisches Skript
//    (IIFE, global AverethEngine). Damit laufen die Prototypen auch per file:// ohne Server.
// 2) chats.js: aufgezeichnete Spielverläufe als window.AVERETH_CHATS. Je Nachricht bleiben nur Name, Rolle, Text und
//    extra. Die Faltung wird gegen das Original geprüft.
//    - user30: der User30-Lauf (snapshot_03, M0–198) aus testrun_10b, auf main archiviert
//    - party, charakter: Engine-Testfixtures (tests/ui/fixtures/scenarios.json.gz s09_party, s10_charakter bis M83)
// Kein Netzwerk, kein Modellaufruf.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ENGINE = process.env.AVERETH_ENGINE;
const ESBUILD = process.env.ESBUILD || 'esbuild';
if (!ENGINE) throw new Error('AVERETH_ENGINE fehlt (Pfad zu avereth-engine)');
const REPO = path.resolve(HERE, '../../..');
const OUT = path.resolve(HERE, '../prototypen/engine');
fs.mkdirSync(OUT, { recursive: true });

const version = JSON.parse(fs.readFileSync(path.join(ENGINE, 'package.json'), 'utf8')).version;
const entry = path.join(HERE, '.engine_entry.mjs');
fs.writeFileSync(entry, fs.readFileSync(path.join(HERE, 'engine_entry.template.mjs'), 'utf8').replaceAll('@ENGINE@', ENGINE).replaceAll('@VERSION@', version));
try {
    execFileSync(ESBUILD, [entry, '--bundle', '--format=iife', '--global-name=AverethEngine', '--minify', '--target=es2022', '--legal-comments=none',
        `--outfile=${path.join(OUT, 'avereth_engine_289.js')}`, '--log-level=warning'], { stdio: 'inherit' });
} finally { fs.rmSync(entry, { force: true }); }

const { foldChat } = await import(path.join(ENGINE, 'src/host.js'));
// Ohne Anzeige-HTML (display_text, avereth.hud, avereth.panel) und Erzähl-Rohdaten (avereth.narration): Faltung, Chronik
// (turnChanges) und die Wiederholung gebuchter HUD-Züge bleiben damit identisch (geprüft in Phase 2, siehe Bericht §5).
const slim = (m) => {
    const extra = structuredClone(m.extra || {});
    delete extra.display_text;
    if (extra.avereth) for (const k of ['hud', 'narration', 'panel']) delete extra.avereth[k];
    return { name: m.name, is_user: !!m.is_user, is_system: !!m.is_system, mes: m.mes, extra, ...(Number.isInteger(m.swipe_id) ? { swipe_id: m.swipe_id, swipes: [m.mes] } : {}) };
};
const checked = (label, chat) => {
    const s = chat.map(slim);
    const a = JSON.stringify(foldChat(chat).state), b = JSON.stringify(foldChat(s).state);
    if (a !== b) throw new Error(`${label}: verschlankter Chat faltet anders`);
    return s;
};
const user30 = fs.readFileSync(path.join(REPO, 'testrun_10b/user-20261213-083903-288/snapshot_03/originals/chat.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l)).slice(1);
const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const chats = {
    meta: { engine: version, erzeugt_von: 'werkzeuge/build_prototyp.mjs',
        quellen: { user30: 'testrun_10b/user-20261213-083903-288/snapshot_03/originals/chat.jsonl', party: 'avereth-engine tests/ui/fixtures/scenarios.json.gz s09_party', charakter: 'avereth-engine tests/ui/fixtures/scenarios.json.gz s10_charakter (M0–82)' } },
    user30: checked('user30', user30),
    party: checked('party', SC.s09_party.chat),
    charakter: checked('charakter', SC.s10_charakter.chat.slice(0, 83)),
};
fs.writeFileSync(path.join(OUT, 'chats.js'), `// Erzeugt von werkzeuge/build_prototyp.mjs – nicht von Hand ändern.\nwindow.AVERETH_CHATS = ${JSON.stringify(chats)};\n`);
for (const f of ['avereth_engine_289.js', 'chats.js']) console.log(f, (fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0), 'KB');
