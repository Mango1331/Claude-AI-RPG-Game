import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../engine/tests/v4/fixtures/user20_270.json.gz', import.meta.url))));
console.log('answers keys', Object.keys(FX.answers));
for (const k of ['49','50']) for (const a of FX.answers[k]) { console.log('---', k, a.purpose); console.log(a.content.slice(0, 6000)); }
console.log('M48', JSON.stringify(FX.chat[48].mes).slice(0,400));
console.log('M49', JSON.stringify(FX.chat[49].mes).slice(0,600));
console.log('M50', JSON.stringify(FX.chat[50].mes).slice(0,3000));
