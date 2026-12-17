// Handel Stufe 1 (Fachplan Handel 11 §3.1, §3.2, §7.2; HF1-A, HF2-A; GPT-Korrekturen 1 und 4):
// Preisautorität der Engine, eine offene Zeile je Händler und Warenschlüssel, der erzählte andere Betrag als told,
// Z3 (eine Zusage auf eine Zeile, deren Preis die letzte Antwort anders nannte, bucht nicht: Preisschild mit Knopf).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { campaign, say, walk, inject, outcomeOf } from './patch8_lib.js';

const content = await loadProductContent();
const coin = (g) => g.state().entities.pc.sheet.gold;
const idOf = (g, name) => Object.keys(g.state().entities).find((id) => g.state().entities[id].name === name);
const openLines = (g, seller) => Object.values(g.state().offers).filter((o) => o.status === 'open' && !o.bid && o.seller === seller)
    .flatMap((o) => o.lines.map((l) => ({ offer: o.id, ...l })));
const steps = (g) => (outcomeOf(g)?.actions || []).join('\n');
const daggers = (g) => Object.values(g.state().objects).filter((o) => o.holder?.entity === 'pc' && /dagger/i.test(o.name));
function reloaded(g) {
    const again = foldChat(structuredClone(g.chat)).state;
    assert.deepEqual(again, g.state());
    assert.deepEqual(validateState(again, content), []);
}
/** §3.1 Regel 4: kein Händler hat zwei offene Zeilen mit demselben Schlüssel. */
function oneLinePerKey(g) {
    const seen = new Map();
    for (const o of Object.values(g.state().offers).filter((x) => x.status === 'open' && !x.bid)) {
        for (const l of o.lines.filter((x) => x.key)) {
            const k = `${o.seller}|${l.key}`;
            assert.ok(!seen.has(k), `two open lines for ${k}: ${seen.get(k)} and ${o.id}/${l.id}`);
            seen.set(k, `${o.id}/${l.id}`);
        }
    }
}
const PERSON = (ref, name, role) => ({ seq: 1, type: 'person.new', ref, name, role, desc: [role], present: true, relevant: true, threat: false, at: null, band: 'SHORT' });
const GEAR = (what, price_gold, said, base, quality) => ({ what, kind: 'goods', service: null, qty: 1, price_gold, said, effect: null, teaches: null, equipment: true, base, quality,
    phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } });

async function smithy() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    inject(g, [{ t: 'coin.changed', d: { id: 'pc', value: 500, delta: 500 - coin(g), why: 'test precondition' } }]);
    await walk(g, 'loc.alderwatch', { text: '*i walk to the smithy*', at: { new: { name: "Brann's Forge", kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [PERSON('smith', 'Brann', 'blacksmith'), { seq: 2, type: 'offer', seller: 'smith', lines: [GEAR('fine dagger', 15, 'Fine dagger, 15 gold', 'dagger', 'fine')] }],
        prose: 'Brann lays a dagger on the anvil. "Fine dagger, 15 gold."' });
    const smith = idOf(g, 'Brann');
    const line = openLines(g, smith).find((l) => /dagger/.test(l.what));
    return { g, smith, line };
}

test('Handel 1.2: the narrated 15 gold for an engine ware is told, the line keeps the engine price and the price tag says so', async () => {
    const { g, smith, line } = await smithy();
    assert.ok(line && line.price_gold > 15, `engine price, not the narrated 15 (${line?.price_gold})`);
    assert.equal(line.src, 'engine');
    assert.match(line.key, /^gear:.*:f:fine$/);
    const told = g.state().last.rejected.filter((r) => r.rule === 'price_told');
    assert.equal(told.length, 1, JSON.stringify(g.state().last.rejected));
    assert.deepEqual([told[0].item.seller, told[0].item.key, told[0].item.told_gold, told[0].item.price_gold], [smith, line.key, 15, line.price_gold]);
    oneLinePerKey(g);
    reloaded(g);
});

test('Handel 1.9 / L14 F1: "I buy the dagger" after a reply that named another price shows the price tag with its button; #pay books once at the engine price', async () => {
    const { g, smith, line } = await smithy();
    const before = coin(g);
    await say(g, 'I buy the fine dagger.', { type: 'offer.accept', offer: line.offer, lines: [line.id], qty: null, quote: 'I buy the fine dagger.' });
    assert.match(steps(g), /NOT TRADED YET — the last reply named 15 gold for/);
    assert.equal(coin(g), before, 'no booking on a price the reply contradicted');
    assert.deepEqual(daggers(g), []);
    const card = g.state().decisions.find((d) => d.kind === 'payment' && d.route === 'offer' && d.status !== 'closed');
    assert.equal(card?.amount_gold, line.price_gold);
    await g.reply('Brann waits, the dagger between them.', { expected: { 1: {} }, deltas: [] });
    await say(g, `#pay ${card.id}`);
    assert.equal(coin(g), before - line.price_gold);
    assert.equal(daggers(g).length, 1, 'bought once');
    oneLinePerKey(g);
    reloaded(g);
});

// Handel Stufe 3: told gilt nur für die nächste Zustimmung (kein Z3 mehr); der Preis war ihm aber nie genannt (Z2): das
// Preisschild, und sein Ja im nächsten Zug bucht einmal zum Preis der Engine
test('Handel 1.9: told holds for the next acceptance only; a later plain acceptance gets the price tag, his yes books at the engine price', async () => {
    const { g, line } = await smithy();
    const before = coin(g);
    await say(g, 'I look at the blade.');
    await g.reply('The dagger is plain and keen.', { expected: { 1: {} }, deltas: [] });
    await say(g, 'I buy the fine dagger.', { type: 'offer.accept', offer: line.offer, lines: [line.id], qty: null, quote: 'I buy the fine dagger.' });
    assert.equal(g.state().told, undefined, 'the reply before this turn named no other price');
    assert.match(steps(g), /NOT TRADED YET — the price of fine F-Rank dagger was not named to him before/);
    assert.equal(coin(g), before);
    await g.reply('Brann waits.', { expected: { 1: {} }, deltas: [] });
    await say(g, 'Yes, the dagger.', { type: 'offer.accept', offer: line.offer, lines: [line.id], qty: null, quote: 'Yes, the dagger.' });
    assert.equal(coin(g), before - line.price_gold, steps(g));
    assert.equal(daggers(g).length, 1);
    reloaded(g);
});

test('Handel 1.2 / HF2-A: a later reply haggling the dagger down makes no second line and no new price', async () => {
    const { g, smith, line } = await smithy();
    await say(g, 'Ten gold?');
    await g.reply('Brann shrugs. "Fine dagger, 10 gold, for you."', { expected: { 1: {} },
        deltas: [{ seq: 1, type: 'offer', seller: smith, lines: [GEAR('fine dagger', 10, 'Fine dagger, 10 gold', 'dagger', 'fine')] }] });
    const now = openLines(g, smith).filter((l) => l.key === line.key);
    assert.deepEqual(now.map((l) => [l.offer, l.id, l.price_gold]), [[line.offer, line.id, line.price_gold]]);
    const told = g.state().last.rejected.filter((r) => r.rule === 'price_told');
    assert.deepEqual(told.map((r) => [r.item.offer, r.item.line, r.item.told_gold]), [[line.offer, line.id, 10]]);
    oneLinePerKey(g);
    reloaded(g);
});

test('Handel 1.9 / Z6: naming the engine price himself after the told reply is consent; it books at once', async () => {
    const { g, line } = await smithy();
    const before = coin(g);
    const quote = `I buy the fine dagger for ${line.price_gold} gold.`;
    await say(g, quote, { type: 'offer.accept', offer: line.offer, lines: [line.id], qty: null, agreed_gold: line.price_gold,
        price_evidence: { basis: 'total', quote: `${line.price_gold} gold` }, quote });
    assert.equal(coin(g), before - line.price_gold, steps(g));
    assert.equal(daggers(g).length, 1);
    reloaded(g);
});

test('Handel 1.9 / Z6: the narrated 15 gold as his own amount stays refused, never booked at 15', async () => {
    const { g, line } = await smithy();
    const before = coin(g);
    await say(g, 'I buy the fine dagger for 15 gold.', { type: 'offer.accept', offer: line.offer, lines: [line.id], qty: null, agreed_gold: 15,
        price_evidence: { basis: 'total', quote: '15 gold' }, quote: 'I buy the fine dagger for 15 gold.' });
    assert.equal(coin(g), before);
    assert.deepEqual(daggers(g), []);
});
