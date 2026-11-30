import { foldChat, upTo, content, ENGINE } from './lib.mjs';
const s = foldChat(upTo(48)).state;
console.log(ENGINE, s.scene.at, Object.keys(s.features), Object.keys(s.places).length);
console.log(Object.values(s.places).map(p => `${p.id} [${p.kind}] parent=${p.parent} known=${p.known} dungeon=${JSON.stringify(p.dungeon||null)}`).join('\n'));
console.log('intents', JSON.stringify(s.intents));
console.log('approaching', s.scene.approaching, s.scene.approaching_at);
