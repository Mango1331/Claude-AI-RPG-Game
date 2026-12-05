// Dump the replayed output of chosen cases of the four quick runs (for a ref vs candidate comparison).
//   cd <engine root> && CASES=a#1,b#2 node quick_dump.mjs > out.json
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const R = await import(pathToFileURL(path.join(process.cwd(), 'tools/replay/replay.mjs')).href);
const ids = process.env.CASES.split(',');
const labels = [...new Set(ids.map((i) => i.split('#')[0]))];
const result = await R.replayCorpus(undefined, undefined, { labels });
console.log(JSON.stringify(Object.fromEntries(ids.map((id) => [id, result.runs[id.split('#')[0]].cases[id]]))));
