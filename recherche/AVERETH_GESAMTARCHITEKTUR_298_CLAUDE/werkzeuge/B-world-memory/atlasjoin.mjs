import fs from 'node:fs';
import { fixedAddress, surroundings, atlasPlaces } from '/home/user/a0/avereth-engine/src/v4/geography.js';
const s = JSON.parse(fs.readFileSync('/tmp/claude-0/s/736343001774/scratchpad/B-world-memory/state288.json', 'utf8'));
let ok = 0, miss = [];
for (const p of Object.values(s.places)) {
  const a = fixedAddress(s, p.id);
  if (p.by === 'content' && ['realm', 'settlement'].includes(p.kind) || p.dungeon?.real) { if (a) ok++; else miss.push(p.id); }
}
console.log('content realms/settlements/dungeons joined by name:', ok, 'missing:', miss);
const sur = Object.values(s.places).map(p => [p.id, surroundings(s, p.id)?.id || null]);
console.log('places with an atlas surrounding:', sur.filter(x => x[1]).length, '/', sur.length);
// how many atlas cities have a content location?
const lore = JSON.parse(fs.readFileSync('/home/user/a0/avereth-engine/content/lore.json', 'utf8'));
const cities = [...atlasPlaces.values()].filter(r => r.type === 'city');
console.log('atlas cities', cities.length, 'of which in lore.json', cities.filter(r => lore.locations.some(l => l.name === r.name)).length);
