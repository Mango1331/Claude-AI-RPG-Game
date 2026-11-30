import { FX, rec } from './lib.mjs';
const r = rec(FX.chat[50]);
console.log(Object.keys(r));
for (const k of Object.keys(r)) if (k !== 'events') console.log(k, JSON.stringify(r[k]).slice(0, 400));
console.log(r.events.map((e) => e.t).join(' '));
const ex = r.events.find((e) => e.t === 'extract.applied');
console.log(JSON.stringify(ex).slice(0, 1500));
