// Probe 14: state.last after a system action (#audit reads it).
import { content, SC, U20, system, fold, clone } from './lib.mjs';
const post = (chat, r) => { if (r.action !== 'panels') return; chat[r.index].is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: 'p', extra: { avereth_panel: true } }); };
// a state whose last narrated turn had rejected reports or a check
let pick = null;
for (const [k, chat] of [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['U20', U20]]) {
    for (let i = 3; i < chat.length && !pick; i++) {
        if (!chat[i]?.is_user) continue;
        const s = fold(chat, i).state;
        if (s.mode === 'story' && !s.encounter && !s.pending_combat?.length && (s.last?.rejected?.length || s.last?.check)) pick = { k, i, chat };
    }
}
console.log('state:', pick.k, '@' + pick.i);
const a = clone(pick.chat.slice(0, pick.i)), b = clone(pick.chat.slice(0, pick.i));
const ra = await system(a, '#audit');
console.log('--- #audit directly:\n' + ra.panels.join('\n').split('\n').slice(0, 9).map((l) => '   ' + l.slice(0, 200)).join('\n'));
const s = fold(b).state; const slot = Object.keys(s.entities.pc.sheet.equipment).find((k) => s.entities.pc.sheet.equipment[k]);
const r1 = await system(b, `#unequip ${slot}`); post(b, r1);
const rb = await system(b, '#audit');
console.log(`--- #audit after "#unequip ${slot}":\n` + rb.panels.join('\n').split('\n').slice(0, 9).map((l) => '   ' + l.slice(0, 200)).join('\n'));
