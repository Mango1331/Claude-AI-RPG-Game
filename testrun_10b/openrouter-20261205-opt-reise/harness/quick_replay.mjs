// The four quick replay runs of the product test suite against the active reference (as tests/replay/replay.test.js),
// listing the open differences.  cd <engine root> && node quick_replay.mjs
import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const root = process.cwd();
const R = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const reference = JSON.parse(zlib.gunzipSync(fs.readFileSync(R.DEFAULT_BASELINE)).toString('utf8'));
const ACCEPTED = JSON.parse(fs.readFileSync(R.DEFAULT_ACCEPTED, 'utf8'));
const QUICK = ['b16-rogue-sale', 'b18-mage', 'b19-mage', 'b19-rogue'];
const SUB = { ...reference, runs: Object.fromEntries(QUICK.map((l) => [l, reference.runs[l]])) };
const result = await R.replayCorpus(undefined, undefined, { labels: QUICK });
const { diffs } = R.compareToBaseline(SUB, result);
const { open } = R.acceptedDiffs(diffs, ACCEPTED.cases, result);
console.log(JSON.stringify(open.map((d) => d.id || d)).slice(0, 400)); if (process.env.DETAIL) for (const d of open) console.log(JSON.stringify(d).slice(0, 700));
if (process.env.CASE) for (const id of process.env.CASE.split(',')) {
    const label = id.split('#')[0];
    const base = SUB.runs[label].cases[id], now = result.runs[label].cases[id];
    const b = JSON.stringify(base?.events?.slice(0, 3)), n = JSON.stringify(now?.events?.slice(0, 3));
    console.log('CASE', id, '\n  BASE:', String(b).slice(0, 900), '\n  NOW :', String(n).slice(0, 900));
}
