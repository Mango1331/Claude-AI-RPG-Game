// Does a refusal inside the handler (not the native pre-check) book a turn? (#equip of a non-gear object)
import { U20, foldChat, clone, send, outcomeOf } from './vlib.mjs';
const c = clone(U20.slice(0, 25));
const before = foldChat(c).state.turn;
const t = await send(c, '#equip obj.guild_plate');
const o = outcomeOf(t.events);
console.log(`#equip obj.guild_plate -> ${t.r.action}; turn ${before} -> ${foldChat(c).state.turn}; events ${t.events.map((e) => e.t).join(',')}; resolution ${JSON.stringify(o?.resolutions?.[0] || null).slice(0, 200)}`);
console.log((t.r.panels || []).join(' / ').replace(/\n/g, ' | ').slice(0, 300));
