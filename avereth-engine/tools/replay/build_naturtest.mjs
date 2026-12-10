// Mechanikrunde nach dem Naturtest (Paket 0, ENT-426/427): build the offline corpus of natural OpenRouter originals that
// the round's red/green checks replay (tests/replay/naturtest/). Reads the main branch's archive
// testrun_10b/openrouter-20261210-architektur-naturtest/kampagnen (chat.jsonl.xz and chat-completions.jsonl.xz of each run,
// decompressed with the system's xz), keeps each message slim (text, roles, swipe, the action-input and Avereth records
// without HUD and panel, as tools/replay/build_modern.py does) and the recorded answers per chat index:
//   a player message (index 2·turn−1 of the completion log's turn): its planner calls (repairs included) and other calls
//   before the narrator (board, forge …); the narrator reply after it (index 2·turn): its extractor calls.
// No network, no provider call; the archive is only read. The original files and their SHA-256 are named per run.
//   node tools/replay/build_naturtest.mjs <archive kampagnen dir> [run-id …]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const out = path.join(root, 'tests/replay/naturtest');
export const RUNS = {
    'W-57-T1': 'phase2/P2-W-24057-T1', 'W-41': 'phase2/P2-W-24041', 'W-49': 'phase2/P2-W-24049', 'R-46': 'phase2/P2-R-24046',
    'R-53-T1': 'phase2/P2-R-24053-T1', 'M-51-T1': 'phase2/P2-M-24051-T1', 'M-59': 'phase2/P2-M-24059',
    'K13-W': 'gegenproben/P2-K13-W-24063', 'K13-R': 'gegenproben/P2-K13-R-24061', 'K14-M': 'gegenproben/P2-K14-M-24069',
    'X-D-31103': 'gegenproben/X-D-31103',
};
const xz = (file) => execFileSync('xz', ['-dc', file], { maxBuffer: 1 << 30 }).toString('utf8');
const rows = (text) => text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l));
function slim(m) {
    const r = m.extra?.avereth;
    const extra = Object.fromEntries(Object.entries(m.extra || {}).filter(([k]) => k.includes('action_input')));
    if (r) extra.avereth = Object.fromEntries(Object.entries(r).filter(([k]) => k !== 'hud' && k !== 'panel'));
    return { ...Object.fromEntries(['mes', 'is_user', 'is_system', 'swipe_id', 'name'].filter((k) => k in m).map((k) => [k, m[k]])), extra };
}
function answer(c) {
    const purpose = c.repair ? `${c.role}_repair` : c.role;
    const content = c.response?.choices?.[0]?.message?.content;
    if (typeof content === 'string' && content.length) return { purpose, content };
    return { purpose, error: { kind: 'provider' } };
}

export function buildRun(dir) {
    const runDir = fs.readdirSync(dir).map((n) => path.join(dir, n)).find((p) => fs.existsSync(path.join(p, 'chat-completions.jsonl.xz')));
    if (!runDir) throw new Error(`no chat-completions in ${dir}`);
    const files = ['chat.jsonl.xz', 'chat-completions.jsonl.xz'].map((n) => path.join(runDir, n));
    const sha = Object.fromEntries(files.map((f) => [path.basename(f), createHash('sha256').update(fs.readFileSync(f)).digest('hex')]));
    const chat = rows(xz(files[0])).filter((m) => 'mes' in m);
    const calls = rows(xz(files[1]));
    const answers = {};
    for (const c of calls) {
        const user = 2 * c.turn - 1;
        if (c.role === 'narrator') continue;
        const at = c.role === 'extract' ? user + 1 : user;
        if (!chat[at] || (at === user) !== !!chat[at].is_user) throw new Error(`call ${c.n}: turn ${c.turn} does not map to chat index ${at}`);
        (answers[at] ||= []).push(answer(c));
    }
    return { source: path.relative(path.dirname(dir), runDir), sha256: sha, messages: chat.map(slim), answers };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const [archive, ...ids] = process.argv.slice(2);
    if (!archive) { console.error('usage: node tools/replay/build_naturtest.mjs <archive kampagnen dir> [run-id …]'); process.exit(2); }
    fs.mkdirSync(out, { recursive: true });
    for (const id of ids.length ? ids : Object.keys(RUNS)) {
        const run = buildRun(path.join(archive, RUNS[id]));
        fs.writeFileSync(path.join(out, `${id}.json.gz`), gzipSync(JSON.stringify({ id, ...run })));
        console.log(id, run.source, run.messages.length, 'messages', Object.keys(run.answers).length, 'answered indices');
    }
}
