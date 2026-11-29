// Dumps now/baseline outputs of historical replay cases to files for a field diff.
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, outDir, ...ids] = process.argv.slice(2);
const R = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const baseline = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, 'tests/replay/baseline.json.gz'))).toString('utf8'));
const result = await R.replayCorpus(root, undefined, {labels: [...new Set(ids.map(id => id.split('#')[0]))]});
for (const id of ids) {
  const label = id.split('#')[0];
  fs.writeFileSync(path.join(outDir, id.replace('#', '_') + '.now.json'), JSON.stringify(result.runs[label].cases[id], null, 1));
  fs.writeFileSync(path.join(outDir, id.replace('#', '_') + '.was.json'), JSON.stringify(baseline.runs[label].cases[id], null, 1));
}
