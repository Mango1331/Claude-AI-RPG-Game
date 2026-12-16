// AP-09 Engine-Preise vor dem Gespräch (Abschließende Problemliste .298; II-B Linn L14): sein Gang zum Schmied innerhalb
// des Ortes ("I walk up to the smith in the market and look over the daggers") ist ein Ausrüstungshandel dieses Zuges; der
// Erzähler bekommt die Engine-Preise (GEAR MARKET aus items.js, derselbe Markt, der die Angebote bepreist) schon vor dem
// ersten Angebot. Ein Ort ohne Händler bleibt ohne Liste. Node-Hostpfad mit Mock-Planer, ohne Modell.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk } from './patch8_lib.js';
import { turnBlock } from '../../src/host.js';
import { gearRetailPrice, gearOfferProfile } from '../../src/v4/items.js';

const content = await loadProductContent();
const lastInput = (g) => g.chat.findLastIndex((m) => m.is_user);
const contextOf = (g) => turnBlock(g.chat, lastInput(g), content, {}).context.text;

async function inTown() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await walk(g, 'loc.alderwatch', { text: '*i walk into town*', at: 'loc.alderwatch', deltas: [], prose: 'He reaches the town.' });
    return g;
}

test('AP-09 L14: a step to the smith inside the town brings the engine\'s prices before any offer; they are the prices an offer gets', async () => {
    const g = await inTown();
    await say(g, 'I walk up to the smith in the market and look over the daggers for sale.',
        { type: 'go', to: { scene: 'the smith in the market' }, within: null, quote: 'I walk up to the smith in the market' });
    const r = g.chat.at(-1).extra.avereth.events.find((e) => e.t === 'cmd.resolved' && e.d.type === 'go');
    assert.equal(r.d.reason, 'within the place', 'the L14 shape: a step within the place, no place of its own');
    assert.equal(Object.values(g.state().offers || {}).length, 0, 'no offer yet');
    const t = contextOf(g);
    assert.match(t, /GEAR MARKET/);
    const price = (quality) => gearRetailPrice(content, gearOfferProfile(content, { base: 'dagger', quality }));
    assert.equal(price('common'), 80);
    assert.equal(price('fine'), 140);
    assert.match(t, new RegExp(`dagger[^;]*\\b${price('crude')}/${price('common')}/${price('fine')}\\b`), 'the dagger schedule as the engine prices it');
});

test('AP-09 counterexamples: a step to a well, or gear words without a seller or shop, bring no price list', async () => {
    const g = await inTown();
    await say(g, 'I walk over to the old well in the market and check my staff.',
        { type: 'go', to: { scene: 'the old well in the market' }, within: null, quote: 'I walk over to the old well in the market' });
    assert.doesNotMatch(contextOf(g), /GEAR MARKET/);
    await g.reply('He checks his staff by the well.', { expected: {}, deltas: [] });
    await say(g, 'I look around the square.', { type: 'go', to: { scene: 'the square' }, within: null, quote: 'I look around the square' });
    assert.doesNotMatch(contextOf(g), /GEAR MARKET/);
});
