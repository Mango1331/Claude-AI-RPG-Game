// Shared helpers of the projection review probes. Product code is imported from the private copy (engine/) by default,
// or from another checkout through AV_ROOT (read-only use).
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = process.env.AV_ROOT || path.join(HERE, '..', 'engine');
export const REPO = '/home/user/Claude-AI-RPG-Game';
export const mod = (p) => import(pathToFileURL(path.join(ROOT, p)).href);

export const host = await mod('src/host.js');
export const { foldChat, rec, setRec, foldBlock } = host;
export const { createProjection } = await mod('src/ui/projection.js');
export const { actionPrefix, actionInputHash, actionInputOf, validateActionSelection, availableActions } = await mod('src/action_input.js');
export const util = await mod('src/util.js');
const contentMod = await mod('src/content.js');
export const content = await contentMod.loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(ROOT, 'content', n), 'utf8')));

const gz = (p) => JSON.parse(zlib.gunzipSync(fs.readFileSync(p)));
export function loadJsonl(file) {
    const text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8');
    return text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);
}
export const U20 = () => gz(path.join(ROOT, 'tests/v4/fixtures/user20_270.json.gz'));
export const SCENARIOS = () => gz(path.join(ROOT, 'tests/ui/fixtures/scenarios.json.gz')).scenarios;
export const LONG843 = () => loadJsonl(path.join(REPO, 'testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz'));
export const MAGE353 = () => loadJsonl(path.join(REPO, 'testrun_10b/archiv/batch-20261103-171839Z/originals/002-guild-mage.chat.jsonl.gz'));

export const same = (a, b) => isDeepStrictEqual(a, b);
/** projection head against a plain full fold: state, errors, failures (deep strict). */
export function compare(p, chat) {
    const head = p.current(chat), full = foldChat(chat);
    const out = [];
    if (!same(head.state, full.state)) out.push('state');
    if (!same(head.errors, full.errors)) out.push('errors');
    if (!same(head.failures, full.failures)) out.push('failures');
    return out;
}
/** First differing JSON path of two values (for a readable report). */
export function firstDiff(a, b, p = '$') {
    if (same(a, b)) return null;
    if (a && b && typeof a === 'object' && typeof b === 'object' && Array.isArray(a) === Array.isArray(b)) {
        for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
            const d = firstDiff(a[k], b[k], `${p}.${k}`);
            if (d) return d;
        }
    }
    return `${p}: ${JSON.stringify(a)?.slice(0, 120)} != ${JSON.stringify(b)?.slice(0, 120)}`;
}
export const ms = (x) => Math.round(x * 100) / 100;
export function median(xs) { const s = [...xs].sort((a, b) => a - b); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; }
export function timed(fn, { warm = 3, runs = 9 } = {}) {
    for (let i = 0; i < warm; i++) fn();
    const t = [];
    for (let i = 0; i < runs; i++) { const a = performance.now(); fn(); t.push(performance.now() - a); }
    return { median: ms(median(t)), min: ms(Math.min(...t)), max: ms(Math.max(...t)) };
}
