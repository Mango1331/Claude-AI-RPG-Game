import { loadChat } from '../helpers/movement_chain.js';
import { foldChat } from '../../src/host.js';
const chat = loadChat(process.argv[2]);
const s = foldChat(chat.slice(0, Number(process.argv[3]))).state;
for (const p of Object.values(s.places)) if (/verge|willow|kiln/.test(p.id)) console.log(p.id, '|', p.name, '|', p.kind, '|', p.parent, '|', p.known, p.population ? JSON.stringify(p.population) : '');
