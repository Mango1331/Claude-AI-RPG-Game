// TEMPORÄRE GEGENPROBE (Claude-Fachplan, kein Produktcode): arrivalFloor zwischen Orten verschiedener Gebiete.
import fs from 'node:fs';
const R = process.env.ROOT;
const { foldChat } = await import(R + '/src/host.js');
const { loadProductContent } = await import(R + '/tests/helpers.js');
const { arrivalFloor } = await import(R + '/src/v4/arrival.js');
const { habitatOf } = await import(R + '/src/v4/population.js');
const { settlementOf } = await import(R + '/src/v4/domain.js');
const content = await loadProductContent();
const chat = fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l => JSON.parse(l)).slice(1);
const s = foldChat(chat, chat.length).state;
const places = Object.values(s.places || s.world?.places || {}).filter(p => p && p.id);
const rows = places.map(p => ({id:p.id, set:settlementOf(s,p.id)||'-', hab:habitatOf(s,p.id)||'-'})).filter(r => r.set==='-' );
for (const r of rows) console.log('PLACE', r.id, '| habitat', r.hab);
const out = rows.filter(r=>r.hab!=='-');
let n=0;
for (const a of out) for (const b of out) if (a.id<b.id && a.hab!==b.hab && n++<12) console.log('DIFF-HABITAT', a.id, '→', b.id, '=', arrivalFloor(s, content, a.id, b.id), 'min');
