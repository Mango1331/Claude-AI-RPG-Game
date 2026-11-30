import { foldChat, content, SC, FX, AI } from './lib.mjs';
const chats = [['user20', FX.chat], ...Object.entries(SC).map(([k, v]) => [k, v.chat])];
const by = {};
for (const [name, chat] of chats) for (let n = 1; n < chat.length; n++) {
    if (chat[n].is_user || chat[n].is_system) continue;
    const s = foldChat(chat.slice(0, n + 1)).state;
    if (!s?.entities?.pc?.sheet || s.encounter || s.mode !== 'story') continue;
    const a = AI.availableActions(s, content); const attacks = a.actions.filter((x) => x.kind === 'attack');
    if (!(a.targets.length && attacks.length)) continue;
    const ok = a.targets.some((t) => attacks.some((act) => AI.validateActionSelection({ id: 'x', kind: 'attack', skill: act.skill, target: t.id, approach: false }, s, content).ok));
    const party = Object.keys(s.party?.members || {}).length > 0;
    const k = `${party ? 'with companion' : 'alone'} / ${ok ? 'attackable' : 'NOT attackable'}`; by[k] = (by[k] || 0) + 1;
}
console.log(JSON.stringify(by));
