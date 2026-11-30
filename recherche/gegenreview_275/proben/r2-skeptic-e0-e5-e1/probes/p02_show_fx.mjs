import { FX } from './lib.mjs';
console.log(Object.keys(FX.answers));
for (const k of ['49', '50']) for (const a of FX.answers[k]) { console.log('=== answers', k, a.purpose); console.log(a.content); }
console.log('M49 text:', FX.chat[49].mes);
console.log('M50 text:', FX.chat[50].mes.slice(0, 3000));
