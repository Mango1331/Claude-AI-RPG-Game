// Shared loader for the backcompat probes. Read-only on the checkouts: modules are imported by file URL, chats are read.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';

export const R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275';
export const REPO = '/home/user/Claude-AI-RPG-Game';
export const ROOTS = { p270: `${R}/p270/avereth-engine`, p275: `${R}/p275/avereth-engine` };

export const mod = (root, p) => import(pathToFileURL(path.join(root, p)).href);

export async function productContent(root) {
    const c = await mod(root, 'src/content.js');
    return c.loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(root, 'content', n), 'utf8')));
}

const raw = (file) => {
    const b = fs.readFileSync(file);
    return file.endsWith('.gz') ? gunzipSync(b).toString('utf8') : b.toString('utf8');
};
/** A JSONL chat export (first line is the header). */
export const loadJsonl = (file) => raw(file).split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);

/** Every chat export under testrun_10b, sorted by path. */
export function allExports() {
    const out = [];
    const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/chat\.jsonl(\.gz)?$/.test(e.name)) out.push(p); } };
    walk(`${REPO}/testrun_10b`);
    return out.sort();
}

/** The fixtures that ship with .275 (read from the p275 checkout; data only, the same bytes feed both builds). */
export function fixtures() {
    const u20 = JSON.parse(raw(`${ROOTS.p275}/tests/v4/fixtures/user20_270.json.gz`));
    const sc = JSON.parse(raw(`${ROOTS.p275}/tests/ui/fixtures/scenarios.json.gz`));
    const out = { user20: { chat: u20.chat, answers: u20.answers } };
    for (const [k, v] of Object.entries(sc.scenarios)) out[k] = { chat: v.chat, source: v.source, index: v.index };
    return out;
}

/** Canonical JSON: sorted keys, undefined dropped (as JSON does). */
export const canonical = (x) => JSON.stringify(x, (_k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, v[k]])) : v));
export const sha = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

/** First paths where two JSON values differ (for explaining a difference). */
export function diffPaths(a, b, p = '', out = [], max = 40) {
    if (out.length >= max) return out;
    if (a === b) return out;
    const ta = a === null ? 'null' : Array.isArray(a) ? 'array' : typeof a, tb = b === null ? 'null' : Array.isArray(b) ? 'array' : typeof b;
    if (ta !== tb || (ta !== 'object' && ta !== 'array')) { out.push({ path: p || '/', a: short(a), b: short(b) }); return out; }
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of keys) { if (out.length >= max) break; diffPaths(a[k], b[k], `${p}/${k}`, out, max); }
    return out;
}
const short = (v) => { const s = JSON.stringify(v); return s === undefined ? 'undefined' : s.length > 160 ? s.slice(0, 160) + '…' : s; };
