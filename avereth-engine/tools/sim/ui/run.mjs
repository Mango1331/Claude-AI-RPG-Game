// Separate process so cancellation also interrupts synchronous jobs and their worker threads.
import fs from 'node:fs';
import path from 'node:path';
import { run } from '../core/runner.mjs';

const out = process.argv[2];
const partial = path.join(out, 'partial.jsonl');
const config = JSON.parse(fs.readFileSync(path.join(out, 'config.json'), 'utf8'));
let done = 0;
try {
  const { summary } = await run(config, { out, onRow(row) {
    fs.appendFileSync(partial, JSON.stringify(row) + '\n');
    process.send({ done: ++done });
  } });
  fs.unlinkSync(partial);
  process.send({ result: summary.runner });
} catch (e) {
  process.send({ error: e.message }, () => process.exit(1));
}
