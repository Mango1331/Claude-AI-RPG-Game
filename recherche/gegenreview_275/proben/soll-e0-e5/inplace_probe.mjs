// Reviewer probe (read-only): the documented limit of the projection's validity check (projection.js header): an event
// object changed IN PLACE under the same record and list. GPR4 asks that real record changes invalidate.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
const [root] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat, rec } = await mod('src/host.js');
const { createProjection } = await mod('src/ui/projection.js');
const { actionPrefix } = await mod('src/action_input.js');
const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const out = {};
for (const mode of ['default', 'verify']) {
    const chat = structuredClone(SC.s01_stadt.chat), p = createProjection({ verify: mode === 'verify' });
    p.current(chat); const rev0 = p.revision(chat);
    const mid = chat.findIndex((m, i) => i > 40 && rec(m)?.events?.some((e) => e.t === 'time.advanced'));
    const e = rec(chat[mid]).events.find((x) => x.t === 'time.advanced');
    e.d.minutes += 7; // in place: same record object, same events array, same event object
    const head = p.current(chat), full = foldChat(chat);
    out[mode] = { changedMessage: mid, headEqualsFullFold: same(head.state, full.state), clockCached: head.state.clock.minute, clockFull: full.state.clock.minute,
        revisionStale: p.revision(chat) === rev0 && actionPrefix(chat) !== rev0, verifyCall: p.verify(chat).same, mismatchesRecorded: p.stats().mismatches.length };
}
console.log(JSON.stringify(out, null, 1));
