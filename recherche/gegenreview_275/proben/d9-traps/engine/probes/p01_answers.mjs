import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../tests/v4/fixtures/user20_270.json.gz', import.meta.url))));
for (const k of ['48', '49', '50', '51', '52']) for (const a of FX.answers[k]) { console.log('=== ANSWER', k, a.purpose); console.log(a.content); }
console.log('=== MES 49'); console.log(FX.chat[49].mes);
console.log('=== MES 50'); console.log(FX.chat[50].mes);
console.log('=== REC 49 events'); for (const e of FX.chat[49].extra.avereth.events) console.log(JSON.stringify(e).slice(0, 2500));
