import fs from 'node:fs';
import { foldChat } from '/home/user/a0/avereth-engine/src/host.js';
import { clone } from '/home/user/a0/avereth-engine/src/util.js';
const chat = fs.readFileSync(process.argv[2], 'utf8').split('\n').filter(Boolean).slice(1).map(l => JSON.parse(l));
const med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const T = [], C = [];
for (let i = 0; i < 9; i++) { const t0 = performance.now(); const r = foldChat(chat); T.push(performance.now() - t0); const t1 = performance.now(); clone(r.state); C.push(performance.now() - t1); }
console.log('fold ms runs', T.map(x => x.toFixed(1)).join(' '), 'median', med(T).toFixed(1), '| clone(state) median', med(C).toFixed(2));
