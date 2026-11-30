import { content, u20, SC, foldChat, rec, runTyped, selectionOf, outcome } from './lib.mjs';
import { gateState, gateCheck, livingOf } from '../src/v4/living.js';
import { travelOptions } from '../src/v4/travel_options.js';
for (const id of ['loc.mossback_warrens', 'loc.old_crown_catacombs', 'loc.glimmerdeep_grotto']) console.log(id, 'content gate:', JSON.stringify(content.dungeons?.get(id)?.living?.gate), 'capacity', content.dungeons?.get(id)?.living?.capacity);
const show = (name, s) => { for (const id of ['loc.mossback_warrens', 'loc.old_crown_catacombs']) console.log(' ', name, id, 'living=', !!livingOf(s, id), 'gateState=', JSON.stringify(gateState(s, content, id, { group: 1 })), 'membership=', JSON.stringify(s.guild?.membership || null)); };
show('U20 M48', foldChat(u20(48)).state);
show('U20 M12', foldChat(u20(12)).state);
for (const k of Object.keys(SC)) show(k, foldChat(SC[k].chat).state);
