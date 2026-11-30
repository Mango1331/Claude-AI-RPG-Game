import { load, scenarios, user20 } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec } = await load(root);
const U = user20(root);
console.log('keys', Object.keys(U), 'answers type', Array.isArray(U.answers) ? 'array ' + U.answers.length : typeof U.answers);
const a = U.answers;
if (Array.isArray(a)) for (const [i, x] of a.entries()) console.log(i, JSON.stringify(x).slice(0, 260));
else for (const [k, v] of Object.entries(a)) console.log(k, JSON.stringify(v).slice(0, 260));
for (const [i, m] of U.chat.entries()) { const r = rec(m); if (r?.board) console.log('board record at', i, JSON.stringify(r.board).slice(0, 600)); }
