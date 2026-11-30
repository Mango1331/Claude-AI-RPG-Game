import { SC, U20, foldChat, content, clockStr } from './lib.mjs';
const sh = await import('../engine/src/v4/scene_handles.js');
const pulseMod = await import('../engine/src/v4/pulse.js');
const all = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), u20: U20.chat };
for (const [id, chat] of Object.entries(all)) {
    for (let n = 1; n <= chat.length; n++) {
        const s = foldChat(chat, n).state;
        if (s.mode === 'creation') continue;
        const foes = sh.tacticalHere(s, { friendly: false });
        const held = pulseMod.heldThreats(s);
        const pend = (s.pending_combat || []).length;
        const tags = [];
        if (pend) tags.push(`pending_combat=${pend}`);
        if (!s.encounter && !pend && foes.length) tags.push(`foes-at-hand(no fight)=${foes.join(',')}`);
        if (!s.encounter && !pend && held.length && !foes.length) tags.push(`held-not-tactical=${held.join(',')}`);
        if (s.journey || s.scene.approaching) tags.push(`journey/approaching=${s.scene.approaching || ''}`);
        if (tags.length) console.log(id, 'after', n - 1, chat[n - 1].is_user ? 'U' : 'R', clockStr(s.clock.minute), s.scene.at, tags.join(' | '));
    }
}
