// States of the fixture campaigns where the Anwesende pane offers "Aufheben" (take:true): who is there, whose place it is.
import { load, scenarios, user20, root } from './lib.mjs';
const E = await load('p275');
const panes = await import(`${root('p275')}/src/ui/model/panes.js`);
const SC = scenarios();
const chats = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), user20: user20().chat };
const seen = new Set();
for (const [name, chat] of Object.entries(chats)) {
    for (let i = 1; i <= chat.length; i++) {
        if (chat[i - 1].is_user) continue;
        const s = E.foldChat(chat, i).state;
        if (!s.scene?.at || !s.entities.pc?.sheet || s.mode !== 'story') continue;
        const g = panes.presentModel(s, E.content).ground;
        if (!g.length) continue;
        const npcs = s.scene.present.filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id].status !== 'dead' && !(s.party?.members?.[id] && s.party.members[id].mode !== 'left'));
        const keepersAll = Object.values(s.entities).filter((e) => e.kind === 'npc' && e.status !== 'dead' && e.at === s.scene.at).map((e) => e.id);
        const key = `${s.scene.at}|${g.map((x) => x.id + x.take)}|${npcs}|${keepersAll}`;
        if (seen.has(key)) continue; seen.add(key);
        console.log(`${name}@${i} at=${s.scene.at.split('.').slice(-1)} ground=${JSON.stringify(g.map((x) => `${x.name}:${x.take ? 'TAKE' : (x.why || (x.sale ? 'sale' : 'no'))}`))} otherPeopleHere=${JSON.stringify(npcs)} placeKeepers=${JSON.stringify(keepersAll)} enc=${!!s.encounter}`.slice(0, 420));
    }
}
