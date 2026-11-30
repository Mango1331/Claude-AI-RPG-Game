// Q3: tampered trade selections through the authoritative path (the stored action input is changed after the draft).
// Usage: node q3_trade_tamper.mjs <root>
import { load, scenarios } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const K = SC.s07_kampf.chat, H = SC.s08_handel.chat;
async function tampered(name, base, spec, change, { mode = 'hud_roleplay' } = {}) {
    const chat = structuredClone(base), s = T.state(chat);
    const d = E.ti.tradeDraft(s, E.content, spec);
    if (!d.ok) { console.log(`${name}: (the honest draft is refused: ${d.reason})`); return; }
    const selection = change(structuredClone(d.selection));
    const input = T.typedMessage(chat, selection, { text: d.label, label: d.label, mode });
    const r = await T.run(chat);
    const a = T.state(chat);
    console.log(`${name}: ${r.action || r.thrown}${r.notice ? ' / ' + r.notice : ''} | coin ${s.entities.pc.sheet.coin_cp}->${a.entities.pc.sheet.coin_cp} | events ${T.brief(chat, ['transaction.completed', 'coin.changed', 'object.created', 'object.moved']).map((x) => x.slice(0, 100)).join(' | ') || '(none)'}`);
}
const stallBuy = { kind: 'trade.accept', party: 'npc.npcstallholder', offer: 'offer.t22.3', rows: [{ id: 'l1', units: 1 }] };
const base = H.slice(0, 23);
await tampered('honest ration ×1', base, stallBuy, (x) => x);
await tampered('units 2 (lot is 1)', base, stallBuy, (x) => ({ ...x, rows: [{ id: 'l1', units: 2 }] }));
await tampered('units 2 with terms and total rewritten to match', base, stallBuy, (x) => ({ ...x, rows: [{ id: 'l1', units: 2 }], total_cp: 4, terms: [{ ...x.terms[0], units: 2, cp: 4 }] }));
await tampered('units 1.5', base, stallBuy, (x) => ({ ...x, rows: [{ id: 'l1', units: 1.5 }] }));
await tampered('units -1', base, stallBuy, (x) => ({ ...x, rows: [{ id: 'l1', units: -1 }] }));
await tampered('units "1" (string)', base, stallBuy, (x) => ({ ...x, rows: [{ id: 'l1', units: '1' }] }));
await tampered('total lowered to 1 cp', base, stallBuy, (x) => ({ ...x, total_cp: 1 }));
await tampered('total 0 and term price 0', base, stallBuy, (x) => ({ ...x, total_cp: 0, terms: [{ ...x.terms[0], cp: 0 }] }));
await tampered('party swapped to the companion', base, stallBuy, (x) => ({ ...x, party: 'npc.ossen' }));
await tampered('direction turned to sell', base, stallBuy, (x) => ({ ...x, direction: 'sell' }));
await tampered('the same row twice', base, stallBuy, (x) => ({ ...x, rows: [{ id: 'l1', units: 1 }, { id: 'l1', units: 1 }] }));
await tampered('an extra field (max_cp) in the selection', base, stallBuy, (x) => ({ ...x, max_cp: 1 }));
await tampered('mode hud_free', base, stallBuy, (x) => x, { mode: 'hud_free' });
await tampered('another place in "at"', base, stallBuy, (x) => ({ ...x, at: 'loc.alderwatch.guild_hall' }));
// the Guild's manuals (stock without a limit): many units, what the purse allows
const hall = K.slice(0, 31), clerk = 'npc.npcguild_clerk_a', manuals = 'offer.manuals.localderwatchguild_hall';
await tampered('15 primers honestly (1200 cp of 1228)', hall, { kind: 'trade.accept', party: clerk, offer: manuals, rows: [{ id: 'strike', units: 15 }] }, (x) => x);
await tampered('16 primers (1280 cp of 1228)', hall, { kind: 'trade.accept', party: clerk, offer: manuals, rows: [{ id: 'strike', units: 16 }] }, (x) => x);
await tampered('15 primers, total rewritten to 80', hall, { kind: 'trade.accept', party: clerk, offer: manuals, rows: [{ id: 'strike', units: 15 }] }, (x) => ({ ...x, total_cp: 80 }));
// the offer of another person under the outfitter's name
await tampered('the outfitter\'s staff, offer id swapped to the manuals', hall, { kind: 'trade.accept', party: 'npc.npcoutfitter', offer: 'offer.t30.4', rows: [{ id: 'l1', units: 1 }] }, (x) => ({ ...x, offer: manuals }));
