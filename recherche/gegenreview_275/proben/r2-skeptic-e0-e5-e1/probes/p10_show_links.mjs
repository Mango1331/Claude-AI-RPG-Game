import { foldChat, upTo } from './lib.mjs';
const s = foldChat(upTo(48)).state;
console.log(JSON.stringify(Object.values(s.links), null, 0));
console.log(JSON.stringify(s.features));
console.log('history', JSON.stringify(s.scene.history));
console.log('party', JSON.stringify(s.party || null).slice(0, 300));
