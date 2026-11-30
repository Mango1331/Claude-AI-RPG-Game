// Probe 2 (GPR5 "Zeit und PULSE"): what the turn counter a system action advances does to turn-keyed rules.
import { content, SC, U20, rec, foldChat, system, planned, scripted, events, types, outcome, out, prepareGenerationAsync, processReplyAny, runExtraction } from './lib.mjs';
import { paymentsModel } from '../engine/src/ui/model/panes.js';

const MARKET = SC.s07_kampf.chat, RATION = 'obj.t23.trail_ration';
// (c) an open payment card, then a system action
async function withCard() {
    const chat = structuredClone(MARKET.slice(0, 25)), s = foldChat(chat).state;
    const seller = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id]?.name);
    const name = s.entities[seller].name, m = `I leave five copper on the counter for ${name}.`;
    await planned(chat, { type: 'pay', to: seller, amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: name }, m);
    chat.push({ mes: `${name} looks at the coins.`, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    if (processReplyAny(chat, i, content, {})?.extract) await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) }]));
    return chat;
}
{
    const chat = await withCard();
    const before = paymentsModel(foldChat(chat).state, content);
    out('\n(c) payment cards open before the system action', before.map((p) => [p.id, p.amount]));
    const id = before[0].id, coin = foldChat(chat).state.entities.pc.sheet.coin_cp;
    for (const cmd of [`#use ${RATION}`]) {
        const c = structuredClone(chat);
        const { r } = await system(c, cmd);
        out(`  after ${cmd}: event types`, types(c));
        out('  cards open after', paymentsModel(foldChat(c).state, content).length);
        out('  decision state', (foldChat(c).state.decisions || []).filter((d) => d.kind === 'payment').map((d) => [d.id, d.state, d.turn]));
        const { r: r2 } = await system(c, `#pay ${id}`);
        out('  #pay afterwards', [(r2.panels || []).join(' | ').slice(0, 200), foldChat(c).state.entities.pc.sheet.coin_cp === coin ? 'coin unchanged' : 'paid']);
    }
    // the same on the base product behaviour of #equip (existing system action): take the staff off and on again is not possible in one; use #unequip
    const c2 = structuredClone(chat);
    await system(c2, '#unequip weapon');
    out('  after #unequip weapon: cards open', paymentsModel(foldChat(c2).state, content).length);
}
// (b) the pause block of consecutive rests: rest, rest  vs  rest, #use, rest
{
    const base = structuredClone(SC.s01_stadt.chat.slice(0, 71));
    const a = structuredClone(base);
    await system(a, '#rest 30'); const a1 = types(a).filter((t) => /pulse/.test(t));
    const oa1 = outcome(a)?.auth?.pulse;
    await system(a, '#rest 30'); const a2 = types(a).filter((t) => /pulse/.test(t));
    const oa2 = outcome(a)?.auth?.pulse;
    out('\n(b) rest,rest: pulse events 1st/2nd', [a1, a2]);
    out('    pulse of 1st', oa1 && { rolled: oa1.rolled, reason: oa1.reason, open: oa1.open });
    out('    pulse of 2nd', oa2 && { rolled: oa2.rolled, reason: oa2.reason, open: oa2.open });
    const b = structuredClone(base);
    await system(b, '#rest 30');
    const inv = foldChat(b).state; const item = Object.values(inv.objects).find((o) => o.holder?.entity === 'pc' && !o.for_quests?.length);
    out('    item used in between', item?.id);
    const mid = await system(b, `#drop ${item.id}`);
    out('    mid panel', (mid.r.panels || []).join(' | ').slice(0, 120));
    await system(b, '#rest 30'); const b3 = types(b).filter((t) => /pulse/.test(t));
    const ob = outcome(b)?.auth?.pulse;
    out('  rest,#drop,rest: pulse events of the 2nd rest', b3);
    out('    pulse of 2nd rest', ob && { rolled: ob.rolled, reason: ob.reason, open: ob.open });
}
