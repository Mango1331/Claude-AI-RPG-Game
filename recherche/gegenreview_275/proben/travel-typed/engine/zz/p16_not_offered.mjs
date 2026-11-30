// Q2 (D4, GPR3): known places the GO handler would accept that are in no option (so "#go <id>" refuses them).
import { content, SC, U20, foldChat } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
import { travelOptions, travelById } from '../src/v4/travel_options.js';
import { previewCommand } from '../src/v4/commands.js';
import { knownPlace } from '../src/v4/place_book.js';
import { dungeonOf, trueDungeonOf, isRoom, roomKnown, wayBetween } from '../src/v4/dungeon.js';
import { realmOf, settlementOf } from '../src/v4/domain.js';
import { rulesetOf } from '../src/content.js';
const sources = [...CHATS.map((c) => [c, loadChat(c)]), ...Object.entries(SC).map(([k, v]) => ['SC:' + k, v.chat]), ['U20', U20.chat]];
const agg = {}, ex = {};
let states = 0;
for (const [name, chat] of sources) {
    const idx = chat.map((m, i) => i).filter((i) => !chat[i].is_user);
    for (const i of idx.filter((_, k) => k % 5 === 4 || k === idx.length - 1)) {
        const s = foldChat(chat.slice(0, i + 1)).state;
        if (!s?.entities?.pc?.sheet || s.mode !== 'story' || rulesetOf(s) < 2 || s.entities.pc.status === 'dead') continue;
        const t = travelOptions(s, content);
        if (t.blocked) continue;
        states++;
        const offered = new Set(t.options.filter((o) => typeof o.to === 'string').map((o) => o.to));
        for (const p of Object.values(s.places)) {
            if (p.id === s.scene.at || p.kind === 'realm' || !knownPlace(s, p.id) || offered.has(p.id)) continue;
            const r = previewCommand(s, content, { type: 'go', to: p.id, quote: '#go ' + p.id });
            if (r.status !== 'authorized') continue;
            const room = isRoom(s, p.id);
            const cat = room ? (dungeonOf(s, p.id) === dungeonOf(s, s.scene.at) ? `known room of the Dungeon he is ${t.situation.kind === 'gate' ? 'at the gate of' : 'in'} (not adjacent)` : 'room of another Dungeon (handler: gate first)')
                : realmOf(s, p.id) !== realmOf(s, s.scene.at) ? `place of another realm (${p.known === 'reported' ? 'reported' : 'visited/known'}, ${p.kind})` : `same realm, ${t.situation.kind}: ${p.kind}`;
            agg[cat] = (agg[cat] || 0) + 1;
            ex[cat] ||= `${name}@${i} at=${s.scene.at} -> ${p.id} "${p.name}": ${String(r.line).slice(0, 150)}`;
        }
    }
}
console.log({ states });
for (const k of Object.keys(agg).sort()) console.log(String(agg[k]).padStart(6), k, '\n       e.g.', ex[k]);
