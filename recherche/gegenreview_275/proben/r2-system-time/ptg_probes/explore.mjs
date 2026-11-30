import { SC, U20, foldChat, content, clockStr } from './lib.mjs';
const here = (s) => {
    const at = s.scene.at, p = s.places[at];
    const ground = Object.values(s.objects || {}).filter((o) => o.holder?.loc === at).map((o) => `${o.id}${o.qty > 1 ? 'x' + o.qty : ''}`);
    const held = Object.values(s.objects || {}).filter((o) => o.holder?.entity === 'pc').map((o) => `${o.id}${o.qty > 1 ? 'x' + o.qty : ''}`);
    const sh = s.entities.pc?.sheet;
    return { at, name: p?.name, mode: s.mode, enc: !!s.encounter, pend: (s.pending_combat || []).length, turn: s.turn, clock: clockStr(s.clock.minute), hp: sh?.hp, mp: sh?.mp, sta: sh?.sta, present: s.scene.present, threats: s.scene.threats, ground, held: held.slice(0, 12), inv: Object.keys(sh?.inventory || {}), journey: s.journey ? JSON.stringify(s.journey).slice(0, 120) : null, approaching: s.scene.approaching || null };
};
for (const [id, sc] of Object.entries(SC)) {
    console.log('=====', id, 'source', sc.source, 'index', sc.index, 'len', sc.chat.length);
    const s = foldChat(sc.chat).state;
    console.log(JSON.stringify(here(s)));
}
console.log('===== U20 len', U20.chat.length, 'answers', Object.keys(U20.answers).length);
console.log(JSON.stringify(here(foldChat(U20.chat).state)));
