// shared helpers for the typed-actions probes (private copy only)
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
export const load = async (root) => {
    const { loadProductContent } = await import(`${root}/tests/helpers.js`);
    const runtime = await import(`${root}/src/v4/runtime.js`);
    const host = await import(`${root}/src/host.js`);
    const ai = await import(`${root}/src/action_input.js`);
    const content = await loadProductContent();
    return { content, ...runtime, ...host, ai };
};
export const scenarios = (root) => JSON.parse(gunzipSync(fs.readFileSync(`${root}/tests/ui/fixtures/scenarios.json.gz`))).scenarios;
export const user20 = (root) => JSON.parse(gunzipSync(fs.readFileSync(`${root}/tests/v4/fixtures/user20_270.json.gz`)));
export function scripted(queue, calls = [], { strict = true } = {}) {
    return async ({ purpose, messages }) => {
        calls.push(purpose);
        const next = queue.shift();
        if (strict) assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`);
        if (!next) throw new Error(`unexpected ${purpose} call`);
        return typeof next.content === 'function' ? next.content(messages) : next.content;
    };
}
export const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded'];
