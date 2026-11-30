// shared by the probes: the archived chats and a default scripted model
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';

export const R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275';
export const COPY = path.join(R, 'agents/host-hub/engine'); // the reviewer's private copy of d853050e (fixtures are read from it)
export const ENGINE = process.env.AV_ENGINE || COPY;       // the build under the probe
export const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(COPY, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
export const U20 = JSON.parse(gunzipSync(fs.readFileSync(path.join(COPY, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
export const NOOP = JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null });
/** A model that plans nothing and reads nothing from the story unless a probe scripts it. */
export const quietLlm = (script = {}) => async ({ purpose }) => {
    if (script[purpose]) return typeof script[purpose] === 'function' ? script[purpose]() : script[purpose];
    if (purpose === 'plan') return JSON.stringify({ commands: [] });
    if (purpose === 'extract') return NOOP;
    return '{}';
};
export const out = (label, value) => console.log(`${label}: ${typeof value === 'string' ? value : JSON.stringify(value)}`);
let failed = 0;
export const check = (label, ok, detail = '') => { if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? `  [${detail}]` : ''}`); return ok; };
export const done = () => { console.log(failed ? `\n${failed} check(s) FAILED` : '\nall checks passed'); };
