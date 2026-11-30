import { content, FX, S4, S3, S2, HALL, TOWN, upTo, player, reply, plan, extract, summary } from './lib.mjs';
const MES = 'I leave the dungeon and make my way back to the guild hall';
for (const arrived of [true, false, null]) {
    const chat = upTo(50);
    await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
    await reply(chat, 50, 'He went up and out, and down the road into Alderwatch by the lower gate.', extract({ expected: { 1: arrived === null ? { arrived: true } : { arrived, at: TOWN, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: TOWN, with: null, forced_by: null }] }));
    const s = summary(chat, 50);
    console.log(`expected.arrived=${arrived} → at=${s.at} ${s.features} rejected=${JSON.stringify(s.rejected.map((r) => r.slice(0, 60)))}`);
}
