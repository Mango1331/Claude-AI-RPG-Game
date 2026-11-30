import fs from 'node:fs'; import path from 'node:path'; import { gunzipSync } from 'node:zlib';
const engine = process.argv[2];
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const chat = SC.s07_kampf.chat.slice(0, 25);
chat.forEach((m, i) => { for (const e of m.extra?.avereth?.events || []) if (JSON.stringify(e).includes('trail_ration')) console.log(i, m.is_user ? 'U' : 'A', e.t, JSON.stringify(e.d).slice(0, 500)); });
console.log('last msgs:', chat.slice(-3).map((m) => `${m.is_user ? 'U' : m.is_system ? 'S' : 'A'}:${String(m.mes).slice(0, 80).replace(/\n/g, ' ')}`));
