// P9: the PULSE pause block (pulse.js:438: a second pause at the same place in the very next turn draws nothing) and a
// system action between two rests (s07_kampf@25: the market stall, inside). Free text for comparison.
import { content, SC, clone, system, planned, foldChat, pulseText, minutes } from './lib2.mjs';
import { inventoryModel } from '../src/ui/model/panes.js';
const base = () => clone(SC.s07_kampf.chat.slice(0, 25));
const s0 = foldChat(base()).state;
const food = inventoryModel(s0, content).groups.flatMap((g) => g.items).find((x) => x.useAs === 'system');
console.log(`s07@25: ${s0.scene.at}; food ${food?.id}`);
let n = 0; const rest = (c) => system(c, `#rest ${60 + n++}`);
const seq = async (label, steps) => { const c = base(); const out = []; for (const st of steps) { const r = await st(c); out.push(`${r.action}:${pulseText(r.events)}`); if (r.action === 'context') c.push({ mes: 'He rests.', is_user: false, is_system: false, extra: {} }); } console.log(`${label.padEnd(44)} ${out.join(' | ')}`); };
await seq('#rest 60, #rest 60', [rest, rest]);
if (food) await seq('#rest 60, #use food (system), #rest 60', [rest, (c) => system(c, `#use ${food.id}`), rest]);
if (food) await seq('#rest 60, eat (free text), #rest 60', [rest, (c) => planned(c, { type: 'use', object: food.id, qty: 1 }, 'I eat something.'), rest]);
