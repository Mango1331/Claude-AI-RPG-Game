// D4: is the new "#go" set (travelById over travelOptions) a superset of what "#go" accepted on .270 (knownRoutes)?
// known_routes.js is byte-identical in .270 and .275 (git diff --stat), so knownRoutes here IS the .270 check set.
import { content, FX, SC, foldChat } from './lib.mjs';
import { knownRoutes } from '../engine/src/v4/known_routes.js';
import { travelById, travelOptions } from '../engine/src/v4/travel_options.js';
let states = 0, oldIds = 0, lost = [], blockedStates = 0;
function check(name, chat) {
    for (let n = 1; n <= chat.length; n++) {
        const m = chat[n - 1];
        if (m.is_user || m.is_system) continue; // states after a reply
        let s; try { s = foldChat(chat, n).state; } catch { continue; }
        if (!s?.scene?.at || s.mode !== 'story') continue;
        states++;
        const t = travelOptions(s, content);
        if (t.blocked) blockedStates++;
        for (const id of knownRoutes(s)) {
            oldIds++;
            if (!travelById(s, content, id)) lost.push(`${name}#${n - 1} at=${s.scene.at} lost=${id} (${t.blocked || t.options.filter((o) => o.to === id).map((o) => o.disabled || 'open').join('|') || 'not offered'})`);
        }
    }
}
check('user20', FX.chat);
for (const [id, sc] of Object.entries(SC)) check(id, sc.chat);
console.log(`states ${states} (travel blocked in ${blockedStates}), ids accepted by .270 "#go": ${oldIds}, of them not accepted by .275: ${lost.length}`);
for (const l of lost.slice(0, 40)) console.log('  ', l);
