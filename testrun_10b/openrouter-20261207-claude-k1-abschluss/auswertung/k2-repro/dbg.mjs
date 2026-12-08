import { loadChat, playTurn } from '../helpers/movement_chain.js';
const chat = loadChat(process.argv[2]);
const users = chat.map((m, i) => m.is_user ? i : -1).filter((i) => i >= 0);
const u = users[11];
console.log(u, chat[u].mes.slice(0,60), chat[u+1].is_user, chat.length);
const r = await playTurn(chat.slice(0, u), chat[u], chat[u + 1]);
console.log(r.x, r.chat.length, Object.keys(r.chat[r.x].extra||{}), Object.keys(r.chat[r.u].extra||{}));
