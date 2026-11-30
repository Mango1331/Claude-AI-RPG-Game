// d9-traps F4 = quest-pay-travel F4: journey.continue from inside a Dungeon toward a goal outside rolls no hidden trap.
// Turn A: User20 M49 replaced by one GO part 4 -> hall; the reply ends in part 3, short of the trap room (feat.1 in
// part 2 stays hidden and active; the goal "reach the hall" stays active). Turn B: "I continue on my way and turn the
// contract in." read (a) as journey.continue + turn-in (planner contract: JOURNEY READY), (b) as GO + turn-in. The trap
// roll of turn B is forced to FAIL. Then a reply that tells the walk to the hall.
// run: ENGINE=<root> node probes/d9_continue.mjs
import { BUILD, S4, S3, S2, S1, HALL, QUEST, NEVER, upTo, player, reply, plan, extract, outcomeOf, summary, foldChat, scores, arr, time, springs, lines, rec, content, load } from './d9lib.mjs';
const MES = 'I leave the dungeon and make my way back to the guild hall';
const turnA = async () => {
    const chat = upTo(50);
    await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
    await reply(chat, 50, 'He climbs back through the dark to part 3 of the level and stops to listen.', extract({ expected: { 1: { arrived: false, at: S3, with: null } }, deltas: [arr(S3)] }));
    chat.length = 51;
    return chat;
};
console.log(`=== build ${BUILD}`);
{
    const chat = await turnA();
    const s = foldChat(chat).state;
    console.log(`after turn A: at ${s.scene.at.split('.').at(-1)}, feat.1 ${s.features['feat.1'].hidden ? 'hidden' : 'found'}/${s.features['feat.1'].status}, goals ${JSON.stringify(Object.values(s.intents).map((i) => `${i.goal}:${i.status}`))}, quest ${s.quests[QUEST].status}`);
    try { const { buildCatalog } = await load('src/v4/catalog.js'); const cat = buildCatalog(s, content, { c: true }); console.log('   planner catalog JOURNEY READY:', JSON.stringify(cat.journey_ready)); } catch (e) { console.log('   catalog n/a', e.message.slice(0, 80)); }
}
const B = 'I continue on my way and turn the contract in.';
const variants = {
    'journey.continue': [{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }],
    'go': [{ seq: 1, type: 'go', to: HALL, quote: 'I continue on my way' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }],
};
await scores({ moderate: NEVER }, async () => {
    for (const [name, commands] of Object.entries(variants)) {
        const chat = await turnA();
        const before = foldChat(chat).state;
        await player(chat, 51, B, plan(commands));
        const o = outcomeOf(chat, 51);
        console.log(`turn B read as ${name}: ${o.resolutions.map((x) => `${x.seq}:${x.type}:${x.status}${x.reason ? `(${x.reason})` : ''}`).join(' ')} | springs ${JSON.stringify(springs(o).map((k) => `${k.feature}@${k.at}:${k.success ? 'pass' : 'FAIL'}`))} | stop ${o.auth.gos[0]?.stop?.split('.').at(-1) || '-'}`);
        for (const l of lines(o).filter((l) => /CONTINUES|GOES|ROAD|WAY|HIDDEN|TURNS IN/.test(l))) console.log('     · ' + l.slice(0, 200));
        await reply(chat, 52, 'He went on up through the second gallery and part 1, out the entry stair and down the road to Alderwatch, pushed open the Guild hall door and handed the clerk the contract.',
            extract({ expected: { 1: { arrived: true, at: HALL, with: null }, 2: { handled_by: 'npc.counter_woman' } }, deltas: [time(1, 70, 'down the road to Alderwatch'), arr(HALL, 2)] }));
        const s = summary(chat, 52);
        console.log(`   reply tells the walk to the hall: at=${s.at.split('.').at(-1)} hp ${before.entities.pc.sheet.hp}->${s.hp} ${s.features} coin=${JSON.stringify(s.coin)} quest=${s.quest} rejected=${JSON.stringify(s.rejected.map((r) => r.slice(0, 60)))}`);
    }
});
