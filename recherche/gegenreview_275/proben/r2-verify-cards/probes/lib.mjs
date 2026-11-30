// Shared loader: run a probe against a chosen engine root (p270 / p275 / private copy)
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
export const R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275';
export const ROOTS = { p270: `${R}/agents/r2-verify-cards/engine270`, p275: `${R}/agents/r2-verify-cards/engine`, mine: `${R}/agents/r2-verify-cards/engine` };
export function root(name) { return ROOTS[name] || name; }
export async function mod(rootName, rel) { return import(pathToFileURL(path.join(root(rootName), rel)).href); }
export function scenarios() { return JSON.parse(gunzipSync(fs.readFileSync(`${ROOTS.p275}/tests/ui/fixtures/scenarios.json.gz`))).scenarios; }
export function user20() { return JSON.parse(gunzipSync(fs.readFileSync(`${ROOTS.p275}/tests/v4/fixtures/user20_270.json.gz`))); }
export async function load(rootName) {
    const helpers = await mod(rootName, 'tests/helpers.js');
    const content = await helpers.loadProductContent();
    const host = await mod(rootName, 'src/host.js');
    const runtime = await mod(rootName, 'src/v4/runtime.js');
    const ai = await mod(rootName, 'src/action_input.js');
    const ti = await mod(rootName, 'src/trade_input.js');
    const trade = await mod(rootName, 'src/v4/trade.js');
    return { content, ...host, host, runtime, ai, ti, trade };
}
