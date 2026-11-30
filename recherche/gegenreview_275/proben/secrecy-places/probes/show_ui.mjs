// prints what the UI derives for one state: node probes/show_ui.mjs <u20:N | sc:NAME[:N] | file:PATH[:N]> [keys...]
import { foldChat, fixtures, uiSnapshot, content } from './lib_ui.mjs';
import { loadChat } from './lib_chats.mjs';
const [spec, ...keys] = process.argv.slice(2);
const FX = fixtures();
let chat, n;
const [kind, a, b] = spec.split(':');
if (kind === 'u20') { chat = FX.U20.chat; n = a ? Number(a) + 1 : chat.length; }
else if (kind === 'sc') { chat = FX.SC[a].chat; n = b ? Number(b) : chat.length; }
else { chat = loadChat(a); n = b ? Number(b) : chat.length; }
const s = foldChat(chat, n).state;
const u = uiSnapshot(s);
console.log('at', s.scene.at, '| situation', u.travel?.situation?.kind);
for (const k of keys.length ? keys : ['travel']) {
    if (k === 'travel') {
        for (const g of u.travel.groups) { console.log(`[${g.label}]`); for (const o of g.options) console.log(`   ${o.more ? '(Mehr) ' : ''}${o.label} | sub: ${o.sub} | tags: ${o.tags.join(',')} | ${o.disabled ? 'GESPERRT: ' + o.disabled : 'offen'} | key ${o.key} | scope ${o.scope} | rank ${o.rank}`); }
        console.log('party', JSON.stringify(u.travel.party));
    } else console.log(k, typeof u[k] === 'string' ? u[k] : JSON.stringify(u[k], null, 1));
}
