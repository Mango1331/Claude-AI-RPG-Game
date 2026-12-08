import { loadChat, playTurn, archivedAnswers, recordOf } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
const chat = loadChat(process.argv[2]);
const u = Number(process.argv[3]);
const r = recordOf(chat[u]);
const plan = [...archivedAnswers(chat[u])];
// the planner answer comes first, then the board's (a board refusal's repair is a second board answer)
const board = (r.board?.answers || []).map((content) => ({ purpose: 'board', content }));
let out;
try { out = await playTurn(chat.slice(0, u), chat[u], chat[u + 1], { plan: [...plan, ...board] }); } catch (e) { console.log('replay stops', e.message.slice(0, 300)); process.exit(1); }
const s = foldChat(out.chat).state;
for (const p of Object.values(s.places)) if (p.population || /verge/.test(p.id)) console.log(p.id, '|', p.name, '|', p.parent, p.population ? JSON.stringify(p.population) : '');
for (const q of Object.values(s.quests)) console.log(q.id, q.status, q.hunt ? JSON.stringify(q.hunt) : '');
console.log('asked', JSON.stringify(out.asked));
