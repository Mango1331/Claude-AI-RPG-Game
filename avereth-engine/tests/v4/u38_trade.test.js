// U38-05 and the trade/quest observations of U38 (.321). On the original states: a city's general trader and smith
// shelve their everyday supplies in larger lots (rules.settlements.supply_lots; a village keeps 3 rations and 10 arrows,
// tests/v4/mv317_trade_quests.test.js), chosen in one purchase at the same price per piece and booked once; special
// ammunition keeps its small lots. The procurement contract says what it is (own stock or bought, handed over at the
// desk, gross pay). The baker's "Six gold the wrapped dozen" (i30) binds as the total of the twelve. No model call.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { counterOffers, tradeDraft } from '../../src/trade_input.js';
import { validateActionSelection } from '../../src/action_input.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { priceEvidence } from '../../src/v4/finance_evidence.js';
import { goalText } from '../../src/v4/guild.js';
import { settlementSize } from '../../src/v4/settlement.js';
import { u38At, U38 } from './u38_lib.js';

const c = await loadProductContent();
const shelf = (s, party) => counterOffers(s, c, party).filter((o) => !o.bid).flatMap((o) => o.lines.map((l) => ({ offer: o.id, ...l })));

test('U38-05 original Ashbridge (a city): 25 travel rations and 60 standard arrows a lot at 1 gold each; special arrows keep their lots', () => {
    const goods = u38At(34);
    assert.equal(settlementSize(goods, c), 'city');
    const rations = shelf(goods, 'npc.goodsclerk').find((l) => l.what === 'Travel Rations');
    assert.deepEqual([rations.qty, rations.price_gold], [25, 25]);
    const smith = u38At(54);
    const lines = shelf(smith, 'npc.shop_85d8bd68_smith');
    const plain = lines.find((l) => l.what === 'Standard Arrow');
    assert.deepEqual([plain.qty, plain.price_gold], [60, 60]);
    assert.deepEqual(lines.filter((l) => /F-Rank .*Arrow/.test(l.what)).map((l) => l.qty), [10, 10, 5], 'fine, superior, exceptional: as before');
    assert.deepEqual(c.rules.settlements.supply_lots.arrows, { village: 10, town: 30, city: 60 });
});

test('U38-05: he takes 40 of the 60 arrows in one purchase – 40 gold, 40 arrows, booked once', () => {
    const s = structuredClone(u38At(54));
    s.entities.pc.sheet.gold = 200;
    const row = shelf(s, 'npc.shop_85d8bd68_smith').find((l) => l.what === 'Standard Arrow');
    const draft = tradeDraft(s, c, { kind: 'trade.accept', party: 'npc.shop_85d8bd68_smith', offer: row.offer, rows: [{ id: row.id, units: 40 }] });
    assert.ok(draft.ok, draft.reason);
    const v = validateActionSelection({ id: 'buy', ...draft.selection }, s, c);
    assert.ok(v.ok, v.reason);
    const before = Object.values(s.objects).filter((o) => o.holder?.entity === 'pc' && /Standard Arrow/.test(o.name)).reduce((n, o) => n + (o.qty ?? 1), 0);
    const t = playerTurnV4(s, c, 'I buy forty arrows.', { c: true, commands: v.mapped.commands });
    assert.equal(t.state.entities.pc.sheet.gold, 160);
    const after = Object.values(t.state.objects).filter((o) => o.holder?.entity === 'pc' && /Standard Arrow/.test(o.name)).reduce((n, o) => n + (o.qty ?? 1), 0);
    assert.equal(after - before, 40);
    assert.equal(t.events.filter((e) => e.t === 'transaction.completed').length, 1);
});

test('U38 supply clarity: the procurement contract says own stock or bought, handed over at the Guild desk, the pay gross', () => {
    const s = u38At(26);
    const q = s.quests['quest.supply_the_caravan'];
    const text = goalText(s, c, q, { board: true });
    assert.match(text, /SUPPLY 3 × rations — counts: any ready-to-eat food that keeps/);
    assert.match(text, /procure them \(own stock or bought\) and hand them over at the Guild desk; the pay is gross, the cost of buying them is not refunded/);
});

test('U38 i30: "Six gold the wrapped dozen" is the total of the twelve; a collective of another count stays a price per unit', () => {
    const reply = String(U38[30].mes);
    const quote = 'Six gold the wrapped dozen';
    const at = reply.indexOf(quote);
    assert.ok(at > 0);
    const line = U38[30].extra.avereth.extraction.raw.deltas[0].lines.find((l) => /hardtack/.test(l.what));
    assert.deepEqual([line.qty, line.price_gold, line.pricing.basis], [12, 6, 'total']);
    const ev = (units, source = reply, q = quote, goods = [line.what]) => priceEvidence({ basis: 'total', quote: q }, { source, units, goods, within: { start: source.indexOf(q), end: source.indexOf(q) + q.length } });
    assert.deepEqual([ev(12).state, ev(12).gold], ['verified', 6], 'the original: was unit_price_as_total');
    assert.equal(ev(24).reason, 'unit_price_as_total', 'a dozen of 24 is a rate');
    const eggs = '"Two gold the dozen," she said.';
    assert.equal(ev(36, eggs, 'Two gold the dozen', ['eggs']).reason, 'unit_price_as_total', 'was read as a total of 2 for 36');
    const boots = '"Ten gold the pair," she said.';
    assert.equal(ev(2, boots, 'Ten gold the pair', ['boots']).gold, 10);
    const pelt = '"Four gold the pelt," she said.';
    assert.equal(ev(3, pelt, 'Four gold the pelt', ['wolf pelt']).reason, 'unit_price_as_total', 'unchanged: a price per pelt');
});
