import { readFileSync } from 'node:fs';
const { foldChat } = await import('/home/user/a0/avereth-engine/src/host.js');
const file = process.argv[2];
const lines = readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const chat = lines.slice(1);
const evs = chat.reduce((a, m) => a + ((m.extra?.avereth?.events || []).length), 0);
const times = [];
let res;
for (let i = 0; i < 15; i++) { const t0 = performance.now(); res = foldChat(chat); times.push(performance.now() - t0); }
times.sort((a, b) => a - b);
const st = JSON.stringify(res.state);
console.log(JSON.stringify({ messages: chat.length, events: evs, failures: res.failures.length, median_ms: +times[7].toFixed(1), min_ms: +times[0].toFixed(1), max_ms: +times[14].toFixed(1), state_bytes: st.length, file_bytes: readFileSync(file).length }));
