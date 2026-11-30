// F3 (travel-typed): "Hinaus und weiter" to ANOTHER true Dungeon has no gate form; can it end inside without "Eintreten"?
// Compared with free text from inside (both builds) and with "Zum Tor" from outside (.275).
// run: ENGINE=<root> node probes/f3_out_other.mjs [other dungeon id]
import { BUILD, content, u20, foldChat, rec, travel, runTyped, runGo, runPlanned, reply, selectionOf, outcome, load } from './lib.mjs';
const B = process.argv[2] || 'loc.mossback_warrens';
const { firstSection } = await load('src/v4/movement.js');
const withIntent = () => { const c = u20(48); rec(c[48]).events.push({ t: 'intent.set', d: { intent: { id: 'intent.9', goal: 'reach ' + B, place: B, status: 'active', since: { turn: 20, minute: 700 }, updated: { turn: 20, minute: 700 }, quote: null, why: 'his decision' } } }); return c; };
const s0 = foldChat(withIntent()).state;
const sec = firstSection(s0, B);
console.log(`=== build ${BUILD}: at ${s0.scene.at}; other Dungeon ${B} (first section ${sec}); coin ${s0.entities.pc.coin ?? s0.entities.pc.sheet?.coin}`);
const walkIn = async (chat) => {
    await reply(chat, `Alaric climbs out of the catacombs, crosses the land and walks in through the mouth of ${s0.places[B].name} into its first passage.`,
        { scene: 'here', expected: { 1: { arrived: true, at: sec, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: sec, with: null, forced_by: null }], memory: null });
    const s2 = foldChat(chat).state;
    const evs = rec(chat.at(-1)).events || [];
    const rej = evs.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}: ${String(e.d.reason || e.d.why || '').slice(0, 140)}`);
    return `now at=${s2.scene.at} (${s2.places[s2.scene.at]?.name}); rejected=${JSON.stringify(rej)}; coin events=${evs.filter((e) => e.t === 'coin.changed').length}`;
};
const goLine = (chat) => { const o = outcome(chat); const g = o?.auth?.gos?.[0]; return g ? `go={to:${g.to}, mode:${g.mode}, way_in:${!!g.way_in}, enter.gate:${g.enter?.gate}} line: ${o.actions[0].slice(0, 150)}` : `no go; ${JSON.stringify(o?.resolutions?.map((r) => [r.type, r.status, r.reason]))}`; };
if (BUILD === '275') {
    const o = travel.travelOptions(s0, content).options.find((x) => x.to === B);
    console.log(`option: ${JSON.stringify(o && { label: o.label, group: o.group, gate: o.gate, scope: o.scope })}; command: ${JSON.stringify(travel.travelCommands(o))}`);
    for (const [name, run] of [['typed "Hinaus und weiter"', (c) => runTyped(c, selectionOf(o))], ['#go', (c) => runGo(c, B)]]) {
        const chat = withIntent(); await run(chat);
        console.log(`${name}: ${goLine(chat)}\n   reply walks him in: ${await walkIn(chat)}`);
    }
}
{
    const chat = withIntent();
    await runPlanned(chat, `I leave the catacombs and head for ${s0.places[B].name}.`, [{ seq: 1, type: 'go', to: B, quote: `I leave the catacombs and head for ${s0.places[B].name}` }]);
    console.log(`free text from inside: ${goLine(chat)}\n   reply walks him in: ${await walkIn(chat)}`);
}
if (BUILD === '275') {
    // contrast: the same Dungeon from outside (the Catacombs' gate, U20 after the walk out is not in the fixture: use the town)
    const c = withIntent();
    // move him to the guild hall of Alderwatch by a plain scene event the way the suite builds states
    rec(c[48]).events.push({ t: 'scene.moved', d: { at: 'loc.alderwatch.guild_hall', reset_present: true } });
    const s1 = foldChat(c).state;
    const o = travel.travelOptions(s1, content).options.find((x) => x.to === B);
    console.log(`from outside (at ${s1.scene.at}): option ${JSON.stringify(o && { label: o.label, group: o.group, gate: o.gate })}`);
    await runTyped(c, selectionOf(o));
    console.log(`typed "Zum Tor": ${goLine(c)}\n   reply walks him in: ${await walkIn(c)}`);
}
