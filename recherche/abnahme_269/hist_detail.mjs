// Prints, for the named historical replay cases, the delta.rejected rules and the event types that differ from the baseline.
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, ...ids] = process.argv.slice(2);
const R = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const baseline = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, 'tests/replay/baseline.json.gz'))).toString('utf8'));
const labels = [...new Set(ids.map(id => id.split('#')[0]))];
const result = await R.replayCorpus(root, undefined, {labels});
for (const id of ids) {
  const label = id.split('#')[0], now = result.runs[label].cases[id], was = baseline.runs[label].cases[id];
  const ev = (c) => (c?.events || c?.output?.events || []);
  const rej = (c) => ev(c).filter(e => e.t === 'delta.rejected').map(e => `${e.d?.item?.type}:${e.d?.rule}`);
  const types = (c) => ev(c).map(e => e.t);
  console.log(id, '| now rej', JSON.stringify(rej(now)), '| was rej', JSON.stringify(rej(was)), '| only now', JSON.stringify(types(now).filter(t => !types(was).includes(t))), '| only was', JSON.stringify(types(was).filter(t => !types(now).includes(t))));
}
