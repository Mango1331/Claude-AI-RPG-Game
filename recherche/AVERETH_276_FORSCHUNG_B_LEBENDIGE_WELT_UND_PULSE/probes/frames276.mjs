// Forschung B (.276): which PULSE exposure, frame and exclusion the real engine gives to typical play situations.
// Read-only probe against a .276 worktree: ENG=<worktree>/avereth-engine node frames276.mjs
// No model call: the planner answers are scripted, narrator replies are one-line stand-ins (as in tests/v4/patch8_lib.js).
const ENG = process.env.ENG;
if (!ENG) throw new Error('set ENG to the avereth-engine folder of the .276 worktree');
const imp = (p) => import(`${ENG}/${p}`);
const { loadProductContent } = await imp('tests/helpers.js');
const L = await imp('tests/v4/patch8_lib.js');
const { applyEvent } = await imp('src/state.js');
const content = await loadProductContent();
const out = [];
const pulseOf = (g) => L.outcomeOf(g)?.auth?.pulse || null;
function row(label, g) {
    const p = pulseOf(g);
    const s = g.state();
    const place = s.places[s.scene.at];
    out.push({ label, at: s.scene.at, kind: place?.kind, clock: s.clock.minute % 1440,
        exposure: p?.exposure ?? null, rolled: p?.rolled ?? null, reason: p?.reason ?? null, frame: p?.frame ?? null,
        phase: p?.phase ?? null, p: p?.p ?? null, open: p?.open ?? null, safety: p?.safety ?? null });
}
async function step(g, label, text, cmds, reply = 'He does so.', expected = {}) {
    await L.say(g, text, ...cmds);
    row(label, g);
    await g.reply(reply, { expected, deltas: [] });
}
const LOOK = (q) => ({ type: 'other', what: 'look around', quote: q });
const REST = (minutes, q) => ({ type: 'activity', kind: 'rest', what: null, minutes, until: null, quote: q });
const g = await L.campaign(content);
L.hero(g);
await step(g, 'start verge: look around', '*I look around the verge*', [LOOK('I look around the verge')]);
await step(g, 'rest on the verge 60 min', '*I rest on the verge for an hour*', [REST(60, 'I rest on the verge for an hour')]);
await L.walk(g, 'loc.alderwatch', { text: '*I walk into Alderwatch*', prose: 'He walks in through the gate.' });
row('GO verge -> Alderwatch (city node)', g);
await step(g, 'city street: look around', '*I look around the street*', [LOOK('I look around the street')]);
await L.walk(g, L.CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
row('GO town -> Catacombs (gate)', g);
await step(g, 'gate: look around', '*I look around the chapel*', [LOOK('I look around the chapel')]);
await step(g, 'gate: rest 120 min', '*I rest by the chapel*', [REST(120, 'I rest by the chapel')]);
const d = await L.delve(g, 'First Burial Gallery');
row('gate -> first section (DUNGEON AHEAD)', g);
await L.fightAll(g);
await step(g, 'inside dungeon: look around', '*I look around the gallery*', [LOOK('I look around the gallery')]);
await step(g, 'inside dungeon: rest 60', '*I rest against the wall*', [REST(60, 'I rest against the wall')]);
await L.say(g, '*I go back to the Guild hall in Alderwatch*', L.GO('loc.alderwatch.guild_hall', 'I go back to the Guild hall in Alderwatch'));
row('combined return: dungeon section -> guild hall (F1)', g);
await g.reply('He climbs out and walks back to the hall.', { expected: { 1: { arrived: true, at: 'loc.alderwatch.guild_hall', with: null } }, deltas: [] });
await step(g, 'guild hall: look around', '*I look around the hall*', [LOOK('I look around the hall')]);
await step(g, 'guild hall: rest 480', '*I sleep in the hall*', [REST(480, 'I sleep in the hall')]);
// a second dungeon trip, this time straight from town into the first section in one message
await L.say(g, '*I go to the Old Crown Catacombs and down into it*', L.GO(L.CATA, 'I go to the Old Crown Catacombs and down into it'));
row('town -> Catacombs, words: and down into it', g);
console.log(JSON.stringify(out, null, 1));
