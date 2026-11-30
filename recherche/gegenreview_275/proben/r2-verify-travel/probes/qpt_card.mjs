// quest-pay-travel F2: the turn card says "Reise unterbrochen: X nicht erreicht (jetzt in <part of X>)" when he arrived
// inside X. .275 only (the card model is new). run: ENGINE=<p275 root> node probes/qpt_card.mjs
import { content, chatOf, foldChat, rec, travel, runTyped, runPlanned, reply, selectionOf, outcome, turnChanges, load } from './lib.mjs';
const { playerFacingLines } = await load('src/host.js').catch(() => ({}));
const card = (chat, u) => turnChanges(foldChat(chat, u).state, foldChat(chat).state, rec(chat[u]), rec(chat[u + 1]), content).items.map((i) => i.text);
const goals = (s, place) => Object.values(s.intents || {}).filter((i) => !place || i.place === place).map((i) => `${i.goal}:${i.status}`);
const sysLines = (chat, i) => (rec(chat[i])?.events || []).filter((e) => e.t === 'outcome.recorded').flatMap((e) => e.d.outcome?.actions || []).filter((l) => /ENTERED|ARRIV/.test(l));
const CATA = 'loc.old_crown_catacombs';
// A: free text from the Alderwatch hall into the Catacombs in one step (.270 meaning of free text, kept on .275)
{
    const c = chatOf('s02_gildenbrett');
    await runPlanned(c, 'I enter the Old Crown Catacombs.', [{ seq: 1, type: 'go', to: CATA, quote: 'I enter the Old Crown Catacombs' }]);
    const u = c.length - 1; const g = outcome(c).auth.gos[0];
    const at = { new: { name: 'first burial gallery', kind: 'interior', parent: CATA } };
    await reply(c, 'Alaric walks out to the ruined chapel, goes down the stair past the wardens and into the first burial gallery.', { scene: 'here', expected: { 1: { arrived: true, at, with: null } }, deltas: [{ seq: 1, type: 'arrive', at, with: null, forced_by: null }], memory: null });
    const s = foldChat(c).state;
    const panel = (rec(c[u + 1])?.events || []).filter((e) => e.t === 'dungeon.entered' || e.t === 'scene.moved').map((e) => `${e.t}:${e.d.at || e.d.dungeon || ''}`);
    console.log(`A free text "I enter the Old Crown Catacombs" from the hall: go.to=${g.to} section=${g.section?.id || '-'} -> at=${s.scene.at} (${s.places[s.scene.at]?.name})\n   card: ${JSON.stringify(card(c, u))}\n   reply events: ${JSON.stringify(panel)}`);
}
// B: contrast, typed "Eintreten" at the gate (s10_charakter stands at the Catacombs' gate)
{
    const c = chatOf('s10_charakter');
    const o = travel.travelOptions(foldChat(c).state, content).options.find((x) => x.enter);
    await runTyped(c, selectionOf(o)); const u = c.length - 1; const g = outcome(c).auth.gos[0];
    const at = g.section?.id || g.to;
    await reply(c, 'He goes down the stair into the first gallery.', { scene: 'here', expected: { 1: { arrived: true, at, with: null } }, deltas: [{ seq: 1, type: 'arrive', at, with: null, forced_by: null }], memory: null });
    const s = foldChat(c).state;
    console.log(`B typed "${o.label}" at the gate: -> at=${s.scene.at}\n   card: ${JSON.stringify(card(c, u))}`);
}
// C: on the road west of Alderwatch with the goal "reach Alderwatch" (s05_pulse_halt); the reply arrives at the town's
// known verge (a part of the town: the engine's goal containment marks the goal reached)
{
    const c = chatOf('s05_pulse_halt');
    const TOWN = 'loc.alderwatch';
    await runPlanned(c, 'I walk on to Alderwatch.', [{ seq: 1, type: 'go', to: TOWN, quote: 'I walk on to Alderwatch' }]);
    const u = c.length - 1;
    console.log(`C before: goals ${JSON.stringify(goals(foldChat(c, u).state, TOWN))}`);
    await reply(c, 'He walks the last mile of the ford road and stops on the public roadside verge outside Alderwatch, under the town wall.', { scene: 'here', expected: { 1: { arrived: true, at: 'loc.alderwatch.verge', with: null } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.alderwatch.verge', with: null, forced_by: null }], memory: null });
    const s = foldChat(c).state;
    console.log(`C free text "I walk on to Alderwatch", arrival at the verge: at=${s.scene.at} (${s.places[s.scene.at]?.name}); engine goals ${JSON.stringify(goals(s, TOWN))}\n   card: ${JSON.stringify(card(c, u))}`);
}
