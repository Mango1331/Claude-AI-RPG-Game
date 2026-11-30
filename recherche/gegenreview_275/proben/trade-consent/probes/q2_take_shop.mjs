// Q2 (take): a ware lying in a shop whose keeper is not in the scene after he comes back. Usage: node q2_take_shop.mjs <root>
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const { processReplyAny, runExtraction } = E.runtime;
const SHOP = 'loc.alderwatch.deylmeres_readings_requisites', STONE = 'obj.t42.e_rank_frost_ward_skill_stone_grey_with_a_pale_blue_thread';
const trade = await import(`${root(rootName)}/src/v4/trade.js`);
async function reply(chat, text, report) {
    chat.push({ mes: text, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1; const p = processReplyAny(chat, i, E.content, {});
    if (p?.extract) await runExtraction(chat, i, E.content, T.scripted([{ purpose: 'extract', content: JSON.stringify(report) }]));
    return E.rec(chat[i])?.extraction;
}
const chat = structuredClone(SC.s07_kampf.chat.slice(0, 49));
let s = T.state(chat);
console.log('start at', s.scene.at, 'stone', JSON.stringify(s.objects[STONE]?.holder), 'deylmere.at', s.entities['npc.deylmere']?.at, 'offers of deylmere', Object.values(s.offers).filter(o => o.seller === 'npc.deylmere').map(o => `${o.id}:${o.status}:${o.lines.map(l => l.what + (l.object ? '#' + l.object : '')).join(',')}`));
console.log('wareOnSale(stone):', JSON.stringify(trade.wareOnSale(s, s.objects[STONE]) && { offer: trade.wareOnSale(s, s.objects[STONE]).offer.id, open: trade.wareOnSale(s, s.objects[STONE]).open }));
// he walks back to the shop: a planned GO, the reply arrives
const text = "I walk back to Deylmere's shop.";
const { r } = await T.planned(chat, [{ seq: 1, type: 'go', to: SHOP, quote: text }], text);
console.log('go ->', r.action, JSON.stringify((T.outcome(chat)?.resolutions || []).map(x => [x.type, x.status, x.reason])));
for (const [label, deltas] of [['arrive only (the keeper not shown)', [{ seq: 1, type: 'arrive', at: SHOP, evidence: null, after: null, forced_by: null, with: ['npc.ossen'] }]]]) {
    const c = structuredClone(chat);
    const ex = await reply(c, 'He crosses the lane and steps back into the narrow shop. The shelves stand as before.', { scene: 'here', expected: {}, deltas, memory: null });
    s = T.state(c);
    console.log(`\n[${label}] extraction ${ex?.status} at ${s.scene.at} present ${JSON.stringify(s.scene.present)}`);
    if (rootName !== 'p270') {
        const panes = await import(`${root(rootName)}/src/ui/model/panes.js`);
        const na = await import(`${root(rootName)}/src/v4/native_actions.js`);
        console.log('   ground:', JSON.stringify(panes.presentModel(s, E.content).ground), 'takeBlocked:', na.takeBlocked(s, s.objects[STONE]));
    }
    const before = T.ledger(s);
    const t = await T.system(c, `#take ${STONE}`, async ({ purpose }) => { console.log('   (model asked:', purpose + ')'); return JSON.stringify({ commands: [{ seq: 1, type: 'take', object: STONE, quote: `#take ${STONE}` }] }); });
    const after = T.state(c);
    console.log('   #take ->', t.action || t.thrown, '|', (T.record(c)?.command?.panels || []).join(' ').replace(/\n/g, ' ⏎ ').slice(0, 220), '| stone holder', JSON.stringify(after.objects[STONE].holder), '| coin', before.coin.pc, '->', after.entities.pc.sheet.coin_cp, '| events', T.brief(c, ['object.moved', 'time.advanced', 'pulse.rolled']).join(' | ').slice(0, 200));
}
