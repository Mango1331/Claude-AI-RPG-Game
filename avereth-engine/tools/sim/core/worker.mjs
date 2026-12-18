// A worker thread of the runner: runs its share of jobs and posts each row back with its index.
import { parentPort, workerData } from 'node:worker_threads';
import { jobsOf, runJob } from './runner.mjs';

const { config, jobs } = workerData;
const { cases, variants } = jobsOf(config);
for (const j of jobs) parentPort.postMessage({ i: j.i, row: await runJob(config, cases, variants, j) });
