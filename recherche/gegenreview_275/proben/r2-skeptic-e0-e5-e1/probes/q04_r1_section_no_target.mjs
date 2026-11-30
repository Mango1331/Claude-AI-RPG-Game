// Fachplan §4.1 (R1): "Kampf beginnen" exists outside a fight only when there is an attackable target ("Ohne angreifbares
// Ziel gibt es ihn nicht"). The composer shows it when availableActions has a target and an attack (action_composer.js:333).
// Count calm archived states where the section would be shown but NO (target, attack skill) pair passes the selection check.
import { foldChat, content, SC, FX, AI } from './lib.mjs';
const chats = [['user20', FX.chat], ...Object.entries(SC).map(([k, v]) => [k, v.chat])];
let shown = 0, noneOk = 0, someRefused = 0; const ex = [];
for (const [name, chat] of chats) {
    for (let n = 1; n < chat.length; n++) {
        if (chat[n].is_user || chat[n].is_system) continue;
        const s = foldChat(chat.slice(0, n + 1)).state;
        if (!s?.entities?.pc?.sheet || s.encounter || s.mode !== 'story') continue;
        const a = AI.availableActions(s, content);
        const attacks = a.actions.filter((x) => x.kind === 'attack');
        if (!(a.targets.length && attacks.length)) continue; // the section is not drawn
        shown++;
        const res = [];
        for (const t of a.targets) for (const act of attacks) {
            const v = AI.validateActionSelection({ id: 'x', kind: 'attack', skill: act.skill, target: t.id, approach: false }, s, content);
            res.push({ t: t.id, hostile: t.hostile, skill: act.skill, ok: v.ok, why: v.ok ? '' : v.reason });
        }
        const okPairs = res.filter((r) => r.ok);
        if (!okPairs.length) { noneOk++; if (ex.length < 6) ex.push(`${name}#${n} at ${s.scene.at}: targets=${a.targets.map((t) => t.label + (t.hostile ? '(hostile)' : '')).join(', ')} | reasons=${[...new Set(res.map((r) => r.why))].join(' / ')}`); }
        else if (okPairs.length < res.length) someRefused++;
    }
}
console.log(`calm states with the section drawn: ${shown}; no pair attackable at all: ${noneOk}; some pairs refused: ${someRefused}`);
for (const e of ex) console.log('  ' + e);
