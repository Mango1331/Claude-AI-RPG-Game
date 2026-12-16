import fs from 'node:fs';
import { performance } from 'node:perf_hooks';
const E='/home/user/a0/avereth-engine/';
const H = await import(E+'src/host.js');
const { activeMessage } = await import(E+'src/v4/revisions.js');
const { actionInputHash, actionInputOf } = await import(E+'src/action_input.js');
const { hash32 } = await import(E+'src/util.js');
const { loadProductContent } = await import(E+'tests/helpers.js');
const content = await loadProductContent();
const chat = fs.readFileSync(process.argv[2],'utf8').split('\n').slice(1).filter(Boolean).map(l=>JSON.parse(l));
function historyKey(chat, end) { return hash32(JSON.stringify(chat.slice(0, end).filter(m => activeMessage(m) && !m.avereth_unplayed).map((m) => [!!m.is_user, !!m.is_system, m.mes, H.messageEvents(m), H.rec(m)?.extraction?.status, actionInputHash(actionInputOf(m))]))); }
const end = chat.length - 1;
const t = []; for (let i = 0; i < 15; i++) { const a = performance.now(); historyKey(chat, end); t.push(performance.now() - a); }
t.sort((a,b)=>a-b);
const ev = chat.reduce((n,m)=>n+H.messageEvents(m).length,0);
console.log('messages', chat.length, 'events', ev, 'historyKey median ms', t[7].toFixed(1), 'min', t[0].toFixed(1), 'max', t.at(-1).toFixed(1));
const f = []; for (let i = 0; i < 7; i++) { const a = performance.now(); try { H.foldChat(chat, end); } catch (e) { console.log('fold err', e.message); break; } f.push(performance.now() - a); }
f.sort((a,b)=>a-b); if (f.length) console.log('foldChat median ms', f[Math.floor(f.length/2)].toFixed(1), 'min', f[0].toFixed(1));
