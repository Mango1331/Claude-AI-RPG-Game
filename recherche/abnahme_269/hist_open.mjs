// Writes {id: fingerprint} of the historical replay records that differ beyond the accepted chain (engine at root).
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, out] = process.argv.slice(2);
const R = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const baseline = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, 'tests/replay/baseline.json.gz'))).toString('utf8'));
const chain = R.readAccepted(path.join(root, 'tests/replay/accepted_user18_267.json'));
const result = await R.replayCorpus(root);
const {diffs} = R.compareToBaseline(baseline, result);
const {open} = R.acceptedDiffs(diffs, chain.cases, result);
const rows = Object.fromEntries(open.map(d => [d.id, {fingerprint: R.recordFingerprint(result.runs[d.id.split('#')[0]].cases[d.id]), previous: chain.cases[d.id]?.fingerprint ?? null, event: d.now ?? null}]));
fs.writeFileSync(out, JSON.stringify(rows, null, 1));
console.log(Object.keys(rows).length, 'open');
