import { scenarios, user20 } from './lib.mjs';
const SC = scenarios();
for (const [name, sc] of Object.entries(SC)) sc.chat.forEach((m, i) => { const t = String(m.mes || ''); if (/SYSTEM \/\/ PARTY/.test(t) || /\bnull (joined|declined|left|waits|travels|agreed|received)/.test(t)) console.log(name, i, m.is_user ? 'U' : m.is_system ? 'S' : 'A', JSON.stringify(t.slice(0, 220))); });
