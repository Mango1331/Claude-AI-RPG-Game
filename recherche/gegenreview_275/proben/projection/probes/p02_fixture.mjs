import { U20, rec } from './lib.mjs';
const fx = U20();
console.log('answers keys', Object.keys(fx.answers).join(','));
for (const [k, v] of Object.entries(fx.answers)) console.log(k, v.map((a) => a.purpose + ':' + String(a.content).length).join(' '));
for (let i = 0; i < fx.chat.length; i++) { const m = fx.chat[i], r = rec(m);
    console.log(i, m.is_user ? 'U' : m.is_system ? 'S' : 'A', m.is_system ? 'sys' : '', 'sw', m.swipe_id ?? '-', r ? Object.keys(r).join(',') : '-', r?.events?.length ?? '', r?.extraction?.status || '', m.extra?.avereth_action_input ? 'INPUT:' + m.extra.avereth_action_input.selection.kind + ':' + m.extra.avereth_action_input.mode : '', JSON.stringify(m.mes.slice(0, 50))); }
