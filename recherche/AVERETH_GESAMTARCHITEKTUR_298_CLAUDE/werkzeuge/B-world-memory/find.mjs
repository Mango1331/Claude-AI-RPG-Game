import fs from 'node:fs';
import { messageEvents } from '/home/user/a0/avereth-engine/src/host.js';
const [f, pat] = process.argv.slice(2);
const chat = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map(l => JSON.parse(l));
chat.forEach((m, i) => { for (const e of messageEvents(m)) { const j = JSON.stringify(e); if (j.includes(pat) && /created|entity\.updated|place\.created/.test(e.t)) console.log(i, e.t, j.slice(0, 600)); } });
