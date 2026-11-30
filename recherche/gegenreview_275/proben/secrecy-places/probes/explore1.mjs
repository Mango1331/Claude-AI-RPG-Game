// exploration: what the User20 state holds (places, links, features, dungeon run)
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import path from 'node:path';
const ENGINE = process.env.ENGINE || new URL('../engine/', import.meta.url).pathname;
const { foldChat } = await import(path.join(ENGINE, 'src/host.js'));
const { loadProductContent } = await import(path.join(ENGINE, 'tests/helpers.js'));
const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/user20_270.json.gz'))));
const n = Number(process.argv[2] || FX.chat.length);
const s = foldChat(FX.chat.slice(0, n)).state;
console.log('msgs', FX.chat.length, 'at', s.scene.at, 'history', s.scene.history);
console.log('places:');
for (const p of Object.values(s.places)) console.log(' ', p.id, '|', p.name, '|', p.kind, '| parent', p.parent, '| by', p.by, '| known', p.known, '| visited', !!p.visited, '| level', p.level, 'section', p.section, p.dungeon ? '| dungeon ' + JSON.stringify(p.dungeon) : '', p.rooms ? '| rooms' : '', p.tags?.length ? '| tags ' + p.tags : '', p.near ? '| near ' + p.near : '', p.realm ? '| realm ' + p.realm : '');
console.log('links:', JSON.stringify(Object.values(s.links || {}), null, 0));
console.log('features:', JSON.stringify(Object.values(s.features || {}), null, 0));
for (const [id, x] of Object.entries(s.dungeons || {})) {
  console.log('dungeon', id, Object.keys(x));
  console.log('  floors', JSON.stringify(x.floors));
  console.log('  run', JSON.stringify(x.run));
  console.log('  parties', JSON.stringify(x.parties), 'inside', JSON.stringify(x.inside), 'capacity', x.capacity, 'gate', JSON.stringify(x.gate), 'ahead', JSON.stringify(x.ahead));
}
console.log('intents', JSON.stringify(s.intents));
console.log('quests', Object.values(s.quests).map(q => [q.id, q.status, q.kind, JSON.stringify(q.hunt), JSON.stringify(q.clear), JSON.stringify(q.source)]));
console.log('approaching', s.scene.approaching, s.scene.approaching_at, 'present', s.scene.present);
