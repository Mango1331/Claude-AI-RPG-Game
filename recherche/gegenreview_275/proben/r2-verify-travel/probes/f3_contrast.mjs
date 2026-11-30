// F3 contrast: the same "walk in" report in the {new} form after (a) "Hinaus und weiter" from inside the Catacombs,
// (b) "Zum Tor" from the Alderwatch hall, (c) free text from the hall without a gate word.
import { BUILD, content, u20, foldChat, rec, travel, runTyped, runPlanned, reply, selectionOf, outcome } from './lib.mjs';
const B = process.argv[2] || 'loc.mossback_warrens';
const base = (outside) => { const c = u20(48); const ev = rec(c[48]).events; ev.push({ t: 'intent.set', d: { intent: { id: 'intent.9', goal: 'reach ' + B, place: B, status: 'active', since: { turn: 20, minute: 700 }, updated: { turn: 20, minute: 700 }, quote: null, why: 'his decision' } } }); if (outside) ev.push({ t: 'scene.moved', d: { at: 'loc.alderwatch.guild_hall', reset_present: true } }); return c; };
const walkIn = async (chat) => {
    const at = { new: { name: 'first passage of the warrens', kind: 'interior', parent: B } };
    await reply(chat, 'Alaric walks the land to the warrens and goes in through the palisaded mouth into the first passage.', { scene: 'here', expected: { 1: { arrived: true, at, with: null } }, deltas: [{ seq: 1, type: 'arrive', at, with: null, forced_by: null }], memory: null });
    const s = foldChat(chat).state; const evs = rec(chat.at(-1)).events || [];
    return `at=${s.scene.at} (${s.places[s.scene.at]?.name}) rejected=${JSON.stringify(evs.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}: ${String(e.d.reason || '').slice(0, 100)}`))}`;
};
const g = (c) => { const x = outcome(c).auth.gos[0]; return `way_in:${!!x.way_in} enter.gate:${x.enter?.gate}`; };
console.log(`=== build ${BUILD}`);
if (BUILD === '275') {
    const c1 = base(false); const o1 = travel.travelOptions(foldChat(c1).state, content).options.find((x) => x.to === B);
    await runTyped(c1, selectionOf(o1)); console.log(`(a) typed "${o1.label}" from inside: ${g(c1)} -> ${await walkIn(c1)}`);
    const c2 = base(true); const o2 = travel.travelOptions(foldChat(c2).state, content).options.find((x) => x.to === B);
    await runTyped(c2, selectionOf(o2)); console.log(`(b) typed "${o2.label}" from the hall: ${g(c2)} -> ${await walkIn(c2)}`);
}
const c3 = base(true); await runPlanned(c3, 'I go to the Mossback Warrens.', [{ seq: 1, type: 'go', to: B, quote: 'I go to the Mossback Warrens' }]);
console.log(`(c) free text from the hall, no gate word: ${g(c3)} -> ${await walkIn(c3)}`);
const c4 = base(false); await runPlanned(c4, 'I leave the catacombs and go to the Mossback Warrens.', [{ seq: 1, type: 'go', to: B, quote: 'I leave the catacombs and go to the Mossback Warrens' }]);
console.log(`(d) free text from inside: ${g(c4)} -> ${await walkIn(c4)}`);
