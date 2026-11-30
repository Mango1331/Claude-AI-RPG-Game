// How often does the archive show a takeable ground object at a place whose keeper (entity.at === place, a trader by
// traderHere or with offers) is not in the scene list? Fixtures only (10 real campaigns).
import { load, scenarios, user20, root } from './lib.mjs';
const E = await load('p275');
const panes = await import(`${root('p275')}/src/ui/model/panes.js`);
const planner = await import(`${root('p275')}/src/v4/planner.js`);
const SC = scenarios();
const chats = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), user20: user20().chat };
let states = 0, withGround = 0, hits = 0;
for (const [name, chat] of Object.entries(chats)) {
    let last = '';
    for (let i = 1; i <= chat.length; i++) {
        if (chat[i - 1].is_user) continue;
        const s = E.foldChat(chat, i).state;
        if (!s.scene?.at || !s.entities.pc?.sheet || s.mode !== 'story') continue;
        states++;
        const g = panes.presentModel(s, E.content).ground.filter((x) => x.take);
        if (!g.length) continue;
        withGround++;
        const keepers = Object.values(s.entities).filter((e) => e.kind === 'npc' && e.status !== 'dead' && e.at === s.scene.at && !s.scene.present.includes(e.id));
        const offers = Object.values(s.offers).filter((o) => o.at === s.scene.at && o.seller !== 'pc' && !o.bid);
        const key = `${s.scene.at}|${g.map((x) => x.id)}|${keepers.map((k) => k.id)}`;
        if ((keepers.length || offers.length) && key !== last) {
            hits++;
            console.log(`${name}@${i} at=${s.scene.at} present=${JSON.stringify(s.scene.present)} takeable=${JSON.stringify(g.map((x) => `${x.name}×${x.qty}`))} absentKeepers=${JSON.stringify(keepers.map((k) => `${k.id}${planner.traderHere(s, k.id) ? '(trader)' : ''}`))} offersHere=${offers.map((o) => `${o.id}:${o.status}`)}`);
        }
        last = key;
    }
}
console.log({ states, withGround, hits });
