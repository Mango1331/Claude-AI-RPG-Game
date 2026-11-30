// Inspect the User20 fixture: messages 44..52, the archived answers, the trap, the places and the path.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../tests/helpers.js';
import { rec, foldChat } from '../src/host.js';
import { wayBetween, trapsOnWay } from '../src/v4/dungeon.js';
const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../tests/v4/fixtures/user20_270.json.gz', import.meta.url))));
console.log('messages', FX.chat.length, 'answers keys', Object.keys(FX.answers));
for (let i = 44; i < FX.chat.length; i++) {
  const m = FX.chat[i];
  console.log(i, m.is_user ? 'USER' : 'AI', JSON.stringify(m.mes.slice(0, 300)));
}
const s = foldChat(FX.chat.slice(0, 49)).state;
console.log('scene.at', s.scene.at, 'turn', s.turn, 'minute', s.clock.minute, 'ruleset', s.meta?.ruleset, 'seed', s.meta?.seed);
console.log('features', JSON.stringify(s.features, null, 1));
const w = wayBetween(s, s.scene.at, 'loc.alderwatch.guild_hall');
console.log('path', w.path, 'ways', w.ways.map(l => [l.id, l.a, l.b, l.feature, l.both, l.hidden]));
console.log('traps', trapsOnWay(s, w.path, w.ways));
for (const id of [...w.path, 'loc.alderwatch']) console.log(id, JSON.stringify({ ...s.places[id], dungeon: s.places[id]?.dungeon ? '…' : undefined }));
console.log('places of alderwatch', Object.values(s.places).filter(p => p.parent === 'loc.alderwatch' || p.id === 'loc.alderwatch').map(p => [p.id, p.kind, p.name, p.parent, p.realm]));
console.log('realms', Object.values(s.places).filter(p => ['realm','region','wilderness'].includes(p.kind)).map(p => [p.id, p.kind, p.name, p.parent]));
console.log('links', Object.values(s.links || {}).map(l => [l.id, l.a, l.b, l.feature, l.hidden]));
console.log('party', JSON.stringify(s.party?.members || {}));
console.log('hp', s.entities.pc.sheet.hp, 'coins', s.entities.pc.sheet.coins ?? s.entities.pc.sheet.cp);
for (const k of Object.keys(FX.answers)) console.log('ANSWER', k, FX.answers[k].map(a => [a.purpose, a.content.slice(0, 1500)]));
