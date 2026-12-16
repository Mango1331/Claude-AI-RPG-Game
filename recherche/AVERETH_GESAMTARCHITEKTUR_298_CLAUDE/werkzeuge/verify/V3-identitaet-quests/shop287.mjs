import fs from 'node:fs';
import { foldChat } from '/home/user/a0/avereth-engine/src/host.js';
const f = process.argv[2];
const chat = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map(l => JSON.parse(l));
const { state: s } = foldChat(chat);
for (const id of ['loc.glassmere.market_district', 'loc.glassmere.skill_stone_shop']) console.log(id, JSON.stringify(s.places[id])?.slice(0, 300));
for (const id of ['npc.skillstone_shopkeeper', 'npc.skill_stone_shopkeeper']) { const e = s.entities[id]; console.log(id, JSON.stringify({ created: e.created, src: e.source, home: e.home, at: e.at, d: e.descriptors })); }
