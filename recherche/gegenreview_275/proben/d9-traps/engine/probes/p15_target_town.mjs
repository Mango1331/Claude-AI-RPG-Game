// The symmetric case: the authorized target is the TOWN ("Hinaus und weiter: Alderwatch"), the reply arrives at a place
// inside it (its Guild hall, its verge, a new place of it): allowed arrivals that are no node of the authorized path.
import { content, FX, S4, S3, S2, HALL, TOWN, VERGE, upTo, player, reply, plan, extract, summary, outcomeOf, springs, prepareGenerationAsync, scripted, foldChat } from './lib.mjs';
for (const [name, at] of [['the town itself', TOWN], ['its Guild hall', HALL], ['its verge', VERGE], ['a new place of the town', { new: { name: 'Alderwatch lower gate', kind: 'site', parent: TOWN } }]]) {
    const chat = upTo(48);
    chat.push({ mes: '#go ' + TOWN, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
    const o = outcomeOf(chat, 49);
    chat.push({ mes: 'He went up and out past the spitting bowl in the second gallery, and down the road into Alderwatch.', is_user: false, is_system: false, extra: {} });
    await reply(chat, 50, null, extract({ expected: { 1: { arrived: true, at, with: null } }, deltas: [{ seq: 1, type: 'arrive', at, with: null, forced_by: null }] }));
    const s = summary(chat, 50);
    console.log(`#go town, arrival at ${name.padEnd(24)} → at=${s.at.padEnd(30)} ${s.features} ${/hidden/.test(s.features) && s.at !== S4 ? '<< CONTRADICTION' : ''} rejected=${JSON.stringify(s.rejected.map((r) => r.slice(0, 50)))}  [path ${springs(o)[0].path.at(-1)}]`);
}
