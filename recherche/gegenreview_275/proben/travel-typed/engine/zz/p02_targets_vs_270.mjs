// Q2: is every '#go' target of .270 (knownRoutes, unchanged file src/v4/known_routes.js) still accepted in .275 (travelById)?
import { content, SC, U20, foldChat } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
import { knownRoutes } from '../src/v4/known_routes.js';
import { travelById, travelOptions } from '../src/v4/travel_options.js';
import { rulesetOf } from '../src/content.js';
import { dungeonOf, trueDungeonOf, isRoom, roomKnown } from '../src/v4/dungeon.js';
import { settlementOf } from '../src/v4/domain.js';
const sources = [...CHATS.map((c) => [c, loadChat(c)]), ...Object.entries(SC).map(([k, v]) => ['SC:' + k, v.chat]), ['U20', U20.chat]];
let states = 0, ids = 0, lost = 0;
const kinds = {};
for (const [name, chat] of sources) {
    let n = 0, l = 0;
    for (let i = 0; i < chat.length; i++) {
        if (chat[i].is_user) continue; // a state after a reply (or the first message): where a player message would be sent
        const s = foldChat(chat.slice(0, i + 1)).state;
        if (!s?.entities?.pc?.sheet || s.mode !== 'story' || rulesetOf(s) < 2 || s.entities.pc.status === 'dead') continue;
        states++;
        for (const id of knownRoutes(s)) {
            ids++; n++;
            if (travelById(s, content, id)) continue;
            lost++; l++;
            const o = travelOptions(s, content).options.filter((x) => x.to === id);
            const why = o.length ? `offered but disabled: ${o.map((x) => x.disabled).join('|')}` : `not offered (room=${isRoom(s, id)} roomKnown=${roomKnown(s, id)} dungeonOf=${dungeonOf(s, id)} true=${trueDungeonOf(s, id)} kind=${s.places[id].kind} known=${s.places[id].known} town(here)=${settlementOf(s, s.scene.at)} town(id)=${settlementOf(s, id)})`;
            const key = why.replace(/dungeonOf=\S+|true=\S+|town\(\w+\)=\S+/g, '').slice(0, 80);
            kinds[key] = (kinds[key] || 0) + 1;
            if (l <= 6) console.log(`LOST ${name} @${i}: at=${s.scene.at} #go ${id} (${s.places[id].name}) -> ${why}`);
        }
    }
    console.log(`${name}: .270 targets checked ${n}, not accepted in .275: ${l}`);
}
console.log(`\nTOTAL states ${states}, .270 #go targets ${ids}, lost in .275 ${lost}`);
console.log(kinds);
