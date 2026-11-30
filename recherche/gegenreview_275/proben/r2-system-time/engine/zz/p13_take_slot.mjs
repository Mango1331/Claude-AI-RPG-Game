// P13 (Q4): #take in a Living Dungeon room while the level still has a free wandering minion (not at hand): system take
// against the planned take; which PULSE window (forced open, kind as drawn) could the planned take bring?
import { content, U20, SC, clone, system, planned, foldChat, pulseText, outcomeOf, rec } from './lib2.mjs';
import { wanderSlot, floorAt } from '../src/v4/living.js';
import { trueDungeonOf } from '../src/v4/dungeon.js';
import { tacticalHere } from '../src/v4/scene_handles.js';
const SWORD = 'obj.t20.rusted_old_sword';
for (const n of [25, 27, 29]) {
    const base = () => clone(U20.slice(0, n));
    const s0 = foldChat(base()).state;
    if (!s0.objects[SWORD] || s0.objects[SWORD].holder?.loc !== s0.scene.at) continue;
    const root = trueDungeonOf(s0, s0.scene.at);
    const slot = wanderSlot(s0, root, Math.max(1, floorAt(s0, s0.scene.at)));
    console.log(`U20@${n}: ${s0.scene.at}; foes at hand ${tacticalHere(s0, { friendly: false }).length}; free wandering minion slot ${slot ? slot.id : 'none'}; pulse misses ${s0.pulse?.misses}`);
    const a = base(); const ra = await system(a, `#take ${SWORD}`);
    const b = base(); const rb = await planned(b, { type: 'take', object: SWORD }, 'I pick up the old sword.');
    console.log(`   system #take: ${ra.action}, PULSE ${pulseText(ra.events)} | planned take: ${rb.action}, PULSE ${pulseText(rb.events)}`);
    content.rules.pulse.force = { open: true, kind: 'danger' };
    const c = base(); const rc = await planned(c, { type: 'take', object: SWORD }, 'I pick up the old sword.');
    content.rules.pulse.force = null;
    const o = outcomeOf(rc.events);
    console.log(`   planned take with the window forced open as danger: ${pulseText(rc.events)}; reservation ${JSON.stringify((rc.events.find((e) => e.t === 'dungeon.ahead') || {}).d?.ahead || null)}; line: ${(o.extra || []).find((x) => /PULSE/.test(x))?.slice(0, 160)}`);
    break;
}
