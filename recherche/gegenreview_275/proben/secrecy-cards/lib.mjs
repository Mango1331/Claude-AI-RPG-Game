// shared loader for the probes of the secrecy-cards review (read-only on archives)
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
export const R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275';
export const ENGINE = process.env.ENGINE || path.join(R, 'agents/secrecy-cards/engine');
export const mod = (p) => import(pathToFileURL(path.join(ENGINE, p)).href);
export const RUNS = '/home/user/Claude-AI-RPG-Game/testrun_10b';
export function loadJsonl(file) {
    const full = path.isAbsolute(file) ? file : path.join(RUNS, file);
    const text = /\.gz$/.test(full) ? zlib.gunzipSync(fs.readFileSync(full)).toString('utf8') : fs.readFileSync(full, 'utf8');
    return text.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && typeof m === 'object' && 'mes' in m);
}
export function fixture(rel) { return JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(ENGINE, rel)))); }
export async function content() { const h = await mod('tests/helpers.js'); return h.loadProductContent(); }
