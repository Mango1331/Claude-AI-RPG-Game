// Mechanik-Naturtest 10.12.2026, BUY-01 (M4-F-31010 #10, Phase-4 counter-probe, Rogue, K14): the pelt trader Joren named
// "Fourteen gold the lot"; Alaric put fourteen gold in his palm and nodded for him to wrap the lot. The planner read the
// purchase as a sale ("CANNOT SELL — he does not hold that"), nothing was paid, and the reply's own report called the
// purchase unbooked ("Alaric buys the lot of pelts and tusks from the trader for fourteen gold, unbooked", not applied).
// The same report made the wrapped bundle in Joren's hands and moved it to Alaric, and the engine booked that move as a
// gift: goods without payment (gold 50, the bundle in his bag at #11). From someone's hands, a thing of a purchase the
// reply itself calls unbooked is that purchase's ware, no gift; gifts beside a booked purchase or beside another
// overreach are handed over as before.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const F10 = 'tests/replay/fixtures/mechnt/M4-F-31010.json.gz';
const W57 = 'tests/replay/fixtures/mechnt/M3-W-32057.json.gz';
const E = await engineAt(root);
const BUNDLE = 'obj.t20.wrapped_bundle_of_pelts_and_tusks';
const t10 = await replayTurn(E, F10, 10, {});

test('BUY-01 M4-F-31010 #10: the bundle of the purchase the reply calls unbooked stays with the trader; no gold, no goods', () => {
    assert.deepEqual(t10.errors, []);
    assert.ok(t10.replyEvents.some((e) => e.t === 'overreach.noted' && e.d.kind === 'purchase'));
    assert.deepEqual(t10.replyEvents.filter((e) => e.t === 'object.moved' && e.d.id === BUNDLE), [], 'until BUY-01: moved to him as a gift');
    assert.deepEqual(t10.replyEvents.filter((e) => e.t === 'delta.rejected' && e.d.rule === 'purchase_unbooked').map((e) => e.d.item.type), ['object.move']);
    assert.deepEqual(t10.after.objects[BUNDLE].holder, { entity: 'npc.pelt_trader' });
    assert.equal(t10.after.entities.pc.sheet.gold, 50);
});

test('BUY-01 guard M3-W-32057 #34: Marwen\'s keepsake, a gift beside the bought bottle, is still his', async () => {
    const r = await replayTurn(E, W57, 34, {});
    assert.deepEqual(r.errors, []);
    assert.ok([...r.events, ...r.replyEvents].some((e) => e.t === 'transaction.completed'));
    assert.deepEqual(r.replyEvents.filter((e) => e.t === 'object.moved' && e.d.id === 'obj.t68.clay_stopper_keepsake').map((e) => e.d.to), [{ entity: 'pc' }]);
});

test('BUY-01 guard M3-W-32057 #28: the clerk\'s scrap of shirt, a gift beside an overreach of travel, is still his', async () => {
    const r = await replayTurn(E, W57, 28, {});
    assert.deepEqual(r.errors, []);
    assert.ok(r.replyEvents.some((e) => e.t === 'overreach.noted' && e.d.kind === 'travel'));
    assert.deepEqual(r.replyEvents.filter((e) => e.t === 'object.moved' && e.d.id === 'obj.t56.scrap_of_his_former_shirt').map((e) => e.d.to), [{ entity: 'pc' }]);
});
