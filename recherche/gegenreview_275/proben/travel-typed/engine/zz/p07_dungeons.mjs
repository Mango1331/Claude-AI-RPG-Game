import { content, SC, U20, foldChat } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
import { livingOf } from '../src/v4/living.js';
const sources = [...CHATS.map((c) => [c, loadChat(c)]), ...Object.entries(SC).map(([k, v]) => ['SC:' + k, v.chat]), ['U20', U20.chat]];
for (const [name, chat] of sources) {
    const s = foldChat(chat).state;
    const d = Object.values(s.places).filter((p) => p.dungeon?.real || p.rooms);
    console.log(name, '->', d.map((p) => `${p.id}"${p.name}" real=${!!p.dungeon?.real} rooms=${!!p.rooms} living=${!!livingOf(s, p.id)} near=${p.near || '-'} realm=${p.realm || '-'} gate=${JSON.stringify(s.dungeons?.[p.id]?.gate || null).slice(0, 140)}`).join(' || '));
    console.log('    intents:', Object.values(s.intents || {}).map((i) => `${i.id}:${i.status}:${i.place}`).join(', '), '| approaching:', s.scene.approaching || '-');
}
console.log(Object.keys(content.lore || {}));
console.log((content.lore?.dungeons || content.dungeons || []).map?.((d) => d.id || d.name));
