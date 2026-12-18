// Handel Stufe 1.3 (Fachplan Handel 11 §7.2, Leser; HF2-A): the narrator sees the merchant in focus – the partner of
// this turn's trade step (outcome.auth.trade, by the step's own reference, no word reading) – and only his lines; an
// engine line says that its price is fixed, and where only engine lines are open there the engine's price sentence
// replaces the total rule (which stays for captured lines). Without a trade step every seller here is shown, as before.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { ENGINE_PRICES, ENGINE_FIXED } from '../../src/context.js';
import { campaign, say, walk, inject, outcomeOf } from './patch8_lib.js';

const content = await loadProductContent();
const coin = (g) => g.state().entities.pc.sheet.gold;
const idOf = (g, name) => Object.keys(g.state().entities).find((id) => g.state().entities[id].name === name);
const PERSON = (seq, ref, name, role) => ({ seq, type: 'person.new', ref, name, role, desc: [role], present: true, relevant: true, threat: false, at: null, band: 'SHORT' });
const LINE = (what, price_gold, said, more = {}) => ({ what, kind: 'goods', service: null, qty: 1, price_gold, said, effect: null, teaches: null, equipment: false, base: null, quality: null,
    phase: 'firm', condition: null, pricing: { basis: 'total', quote: said }, ...more });
const section = (text, head) => (text.split('\n\n').find((b) => b.startsWith(head)) || '');

async function market() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    inject(g, [{ t: 'coin.changed', d: { id: 'pc', value: 500, delta: 500 - coin(g), why: 'test precondition' } }]);
    await walk(g, 'loc.alderwatch', { text: '*i walk to the market square*', at: { new: { name: 'Alderwatch Market', kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [PERSON(1, 'smith', 'Brann', 'blacksmith'), PERSON(2, 'oil', 'Odo', 'lamp seller'),
            { seq: 3, type: 'offer', seller: 'smith', lines: [LINE('fine dagger', 15, 'Fine dagger, 15 gold', { equipment: true, base: 'dagger', quality: 'fine' })] },
            { seq: 4, type: 'offer', seller: 'oil', lines: [LINE('flask of lamp oil', 3, 'Lamp oil, three gold the flask')] }],
        prose: 'Brann lays a dagger on his anvil. "Fine dagger, 15 gold." Beside him Odo calls: "Lamp oil, three gold the flask."' });
    const brann = idOf(g, 'Brann');
    const dagger = Object.values(g.state().offers).filter((o) => o.status === 'open' && !o.bid && o.seller === brann)
        .flatMap((o) => o.lines.map((l) => ({ ...l, offer: o.id }))).find((l) => /dagger/.test(l.what));
    return { g, brann, odo: idOf(g, 'Odo'), dagger };
}

test('Handel 1.3: a trade step with Brann puts Brann in focus: only his lines, each an engine price, and the engine price sentence', async () => {
    const { g, brann, dagger } = await market();
    assert.equal(dagger.src, 'engine');
    const r = await say(g, 'I buy the fine dagger.', { type: 'offer.accept', offer: dagger.offer, lines: [dagger.id], qty: null, quote: 'I buy the fine dagger.' });
    assert.equal(r.action, 'context');
    assert.deepEqual(outcomeOf(g).auth.trade, [brann]);
    const here = section(r.context.text, 'TRADE HERE NOW');
    assert.match(here, /fine F-Rank dagger: .* · 1 for \d+ gold \(engine price, fixed\)/);
    assert.match(here, /offered by Brann/);
    assert.doesNotMatch(here, /lamp oil|Odo/, 'the other seller is not in focus');
    assert.ok(r.context.text.includes(ENGINE_PRICES));
    assert.doesNotMatch(r.context.text, /PRICES — a price binds only as ONE total/);
});

test('Handel 1.3: a turn without a trade step shows every seller here, and the total rule stays for the captured lamp oil', async () => {
    const { g } = await market();
    const r = await say(g, 'I look around the market.');
    assert.equal(r.action, 'context');
    assert.equal(outcomeOf(g).auth.trade, undefined);
    const here = section(r.context.text, 'TRADE HERE NOW');
    assert.match(here, /fine F-Rank dagger: .* for \d+ gold \(engine price, fixed\) — offered by Brann/);
    assert.match(here, /flask of lamp oil: .* · 1 for 3 gold — offered by Odo/);
    assert.doesNotMatch(here, /lamp oil[^\n]*engine price/);
    assert.match(r.context.text, /PRICES — a price binds only as ONE total/);
    assert.ok(!r.context.text.includes(ENGINE_PRICES));
});

// GPT-HU-02: no price of the narrator's own for an engine line – neither where only engine lines are open nor beside
// captured lines (there the total rule carries the same sentence for the lines marked fixed)
test('GPT-HU-02: the narrator names no other price, discount or haggled number for an engine line, also beside captured lines', async () => {
    const { g, dagger } = await market();
    const only = await say(g, 'Ten gold for the fine dagger?', { type: 'offer.accept', offer: dagger.offer, lines: [dagger.id], qty: null, quote: 'Ten gold for the fine dagger?' });
    assert.match(only.context.text, /Name no other price, discount or haggled number for them; haggling is answered in words and the price stays\./);
    const mixed = await say(g, 'I look around the market.');
    assert.match(mixed.context.text, /PRICES — a price binds only as ONE total/);
    assert.ok(mixed.context.text.includes(ENGINE_FIXED), 'the engine sentence beside the total rule');
});

// Handel Stufe 1.3, Nachtrag vor dem Vergleich §8 V2: a shopkeeper he speaks with is in focus without a trade step; the
// narrator reads her book with the counter's engine lines (shelf and Ankauf, counter.js counterQuotes), each fixed. The
// turn's situation profile is unchanged; a Guild desk's Ankauf comes only with a trade step
test('Handel 1.3: speaking with a shopkeeper, the narrator reads her counter: shelf and Ankauf as engine prices, the engine price sentence', async () => {
    const { shopChat, party } = await import('./counter_fixture.js');
    const { foldChat, rec } = await import('../../src/host.js');
    const { buildContext } = await import('../../src/context.js');
    const chat = shopChat(content);
    const s = foldChat(chat).state;
    const { offerCard } = await import('../../src/v4/items.js');
    const { counterOffers } = await import('../../src/trade_input.js');
    const offer=counterOffers(s,content,party)[0];
    const card=offerCard(s,content,offer);
    assert.match(card[0], /Healing Potion · 5 for 120 gold · 13 HP/);
    assert.match(card[1], /25 MP/);
    assert.match(card[2], /30 STA/);
    const shelf = section(buildContext(s, content, { input: 'What do you have for healing, and what does each cost?' }).text, 'TRADE HERE NOW');
    assert.match(shelf, /RECORDED GOODS: Healing Potion: 13 HP per use · 5 for \d+ gold \(engine price, fixed\).* — offered by Maren \[npc\.counter\]/);
    const at = s.scene.at;
    rec(chat.at(-1)).events.push({ t: 'entity.created', d: { entity: { id: 'npc.buyer', name: 'Brann', kind: 'npc', status: 'alive', descriptors: ['merchant'], location: 'loc.ashbridge', at, template: 'commoner' } } },
        { t: 'scene.entered', d: { id: 'npc.buyer', band: 'SHORT' } },
        { t: 'fact.asserted', d: { fact: { id: 'f.buyer', s: 'npc.buyer', p: 'occupation', o: 'hide buyer', visibility: 'public', since: { turn: 3, minute: 540 } } } });
    const both = foldChat(chat).state;
    const c = buildContext(both, content, { input: 'Brann, what would you pay me for my wolf pelts?' });
    const bid = section(c.text, 'TRADE HERE NOW');
    assert.match(bid, /BID FOR HIS THINGS: .*8 Wolf Pelt \d+ gold \(engine price, fixed\).* — bid by Brann \[npc\.buyer\]/);
    assert.ok(!bid.includes('offered by Maren'), 'only the merchant he speaks with');
    assert.ok(c.text.includes(ENGINE_PRICES));
    // nobody addressed among two: no focus, no counter lines (as before)
    assert.ok(!buildContext(both, content, { input: 'I look around.' }).text.includes('TRADE HERE NOW'));
});
