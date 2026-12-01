// Suspicion: coinEvidence().cp refuses "half", but .sums (what moneyLiteral/priceEvidence read) does not -> "half a silver" = 10 cp.
import { hall, TAM, PLATES, ENC40, content, economy, fin, world, brief, clone, applyWorld, turn } from './lib.mjs';
console.log('--- pure readers');
for (const t of ['half a silver', 'Half a gold', 'a silver and a half', '1,200 copper', '2.5 silver', 'one thousand copper', 'three quarters of a silver']) {
    const ev = economy.coinEvidence(t, content);
    const lit = fin.moneyLiteral(`He says: ${t}.`, t, { content });
    console.log(JSON.stringify(t), '| coinFromWords:', ev.cp, '| sums:', ev.sums.map(x => x.cp), '| moneyLiteral:', lit.state, lit.cp, lit.reason);
}
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
console.log('--- A: NPC offer "Half a silver for the loaf" (extractor reports the right 5 cp)');
{
    const prose = 'Tam holds up a loaf. "Half a silver for the loaf, fresh this morning."';
    const r = world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [{ what: 'loaf of bread', kind: 'goods', service: null, qty: 1, price_cp: 5, said: 'Half a silver for the loaf', phase: 'firm', condition: null, pricing: TOTAL('Half a silver'), equipment: false }] }], prose);
    console.log(brief(r.events).join('\n'));
}
console.log('--- B: smith bid "half a gold for all fourteen" (extractor reports the right 50 cp), Alaric agreed in advance to sell for >= 50');
{
    const prose = 'The smith weighs a plate. "Half a gold for all fourteen."';
    const s = clone(PLATES.state), raw = clone(PLATES.raw);
    const bid = raw.deltas.find((d) => d.type === 'bid');
    Object.assign(bid, { lines: [{ object: ENC40, qty: 14 }], price_cp: 50, said: prose, phase: 'firm', condition: null, pricing: TOTAL('Half a gold') });
    raw.deltas = [bid]; raw.expected = {};
    s.decisions.push({ id: 'dec.test.sale', kind: 'sale', turn: s.turn, at: s.scene.at, seller: bid.buyer, object: ENC40, qty: 14, min_cp: 50, seq: 1 });
    const before = s.entities.pc.sheet.coin_cp;
    const r = applyWorld(s, content, raw, { msg: 116, prose });
    console.log(brief(r.events).join('\n'));
    console.log('purse', before, '->', r.state.entities.pc.sheet.coin_cp);
}
console.log('--- C: gift "presses half a silver into his hand" (reported 5 cp)');
{
    const prose = 'Tam presses half a silver into his hand. "For the nest."';
    const r = world(hall(), [{ seq: 1, type: 'coin.gift', from: TAM, cp: 5, why: 'thanks', said: 'Tam presses half a silver into his hand.', repeat_of: null, phase: 'transferred', relation: 'independent', money: { quote: 'half a silver', currency_quote: null } }], prose);
    console.log(brief(r.events).join('\n'));
}
console.log('--- D: gift "counts out 1,200 copper" (reported 1200 cp)');
{
    const prose = 'Tam counts out 1,200 copper into his hands.';
    const r = world(hall(), [{ seq: 1, type: 'coin.gift', from: TAM, cp: 1200, why: 'thanks', said: prose, repeat_of: null, phase: 'transferred', relation: 'independent', money: { quote: '1,200 copper', currency_quote: null } }], prose);
    console.log(brief(r.events).join('\n'));
}
console.log('--- E: player payment card "I pay Tam half a silver" (planner amount 5)');
{
    const s = hall();
    const m = 'I pay Tam half a silver.';
    const r = turn(s, m, [{ seq: 1, type: 'pay', to: TAM, amount_cp: 5, for: null, quote: m, money: { quote: 'half a silver', currency_quote: null }, recipient_quote: null }]);
    console.log(r.ctx.actions.join('\n')); console.log(brief(r.events).join('\n'));
    const s2 = hall();
    const r2 = turn(s2, m, [{ seq: 1, type: 'pay', to: TAM, amount_cp: 10, for: null, quote: m, money: { quote: 'half a silver', currency_quote: null }, recipient_quote: null }]);
    console.log('planner amount 10:', r2.ctx.actions.join('\n'));
}
