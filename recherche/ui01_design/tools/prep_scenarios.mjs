// UI-01: synthetic screenshot states from archived model-series chats (main testrun_10b). Each scenario is the chat
// prefix up to a reply; S5 re-applies its recorded raw extraction on the given engine (.270: the G2 road stop).
// Usage: node prep_scenarios.mjs <engine root> <testrun_10b> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import os from 'node:os';
import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url';
const [root, runs, out] = process.argv.slice(2);
const { engineAt } = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const { host, runtime, content } = await engineAt(root);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ui01-'));
function load(src) {
    const [file, member] = src.split('::');
    let text;
    if (!member) text = file.endsWith('.gz') ? zlib.gunzipSync(fs.readFileSync(path.join(runs, file))).toString() : fs.readFileSync(path.join(runs, file), 'utf8');
    else { const d = path.join(tmp, file.replace(/\W+/g, '_')); if (!fs.existsSync(d)) { fs.mkdirSync(d); execFileSync('tar', ['xzf', path.join(runs, file), '-C', d]); } text = fs.readFileSync(path.join(d, member), 'utf8'); }
    const lines = text.split('\n').filter(Boolean).map((l) => JSON.parse(l));
    return { meta: lines.find((m) => !('mes' in m)) || null, msgs: lines.filter((m) => m && 'mes' in m) };
}
const S = [
    ['s01_stadt', 'openrouter-20261128-narrator-ab-265/ACase03.tar.gz::chat.jsonl', 110],
    ['s02_gildenbrett', 'openrouter-20261128-user18-ab-268/BStory.tar.gz::chat.jsonl', 14],
    ['s05_pulse_halt', 'openrouter-20261128-narrator-ab-265/BCase07.tar.gz::chat.jsonl', 24, true],
    ['s06_dungeon', 'openrouter-20261128-narrator-ab-265/BRepeat04.tar.gz::chat.jsonl', 26],
    ['s07_kampf', 'openrouter-20261128-e-rank-263/Mastery/chat.jsonl.gz', 80],
    ['s08_handel', 'openrouter-20261128-e-rank-263/Sale/chat.jsonl.gz', 54],
    ['s09_party', 'openrouter-20261128-user18-ab-268/BStory.tar.gz::chat.jsonl', 40],
    ['s10_charakter', 'openrouter-20261128-e-rank-263/Mastery/chat.jsonl.gz', 88],
];
for (const [id, src, index, reextract] of S) {
    const { msgs } = load(src);
    let chat = structuredClone(msgs.slice(0, index + 1));
    if (reextract) {
        const raw = chat[index].extra.avereth.extraction.raw;
        delete chat[index].extra.avereth;
        runtime.processReplyAny(chat, index, content, {});
        await runtime.runExtraction(chat, index, content, async () => JSON.stringify(raw));
    }
    const fold = host.foldChat(chat);
    const s = fold.state;
    fs.writeFileSync(path.join(out, id + '.json'), JSON.stringify({ id, source: 'main:testrun_10b/' + src, index, chat }));
    console.log(id, 'msgs', chat.length, 'fold errors', fold.errors.length, 'at', s.scene.at, 'encounter', !!s.encounter, 'present', s.scene.present.length, 'party', Object.keys(s.party?.members || {}).length);
}
fs.rmSync(tmp, { recursive: true, force: true });
