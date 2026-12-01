// .281 Etappe 1 – integrity base (Fachplan F §10.3 F0 and the supplement "F0/F4a – gezielter Integritätsschutz";
// ENT-328, ENT-330, ENT-340, ENT-367). T6: a booking of money stores its absolute purse (coin.changed value, beside its
// delta); an earlier booking the player deletes in the middle of the chat (SillyTavern's MESSAGE_DELETED: the rows go,
// index.js refreshRevisionDisplay, no revision link marks it) left the later absolute value in force – the deleted
// purchase's coin came back silently and the next turn booked on top of it. "until .280" marks a case red on 502b4c76.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk } from './patch8_lib.js';
import * as Host from '../../src/host.js';
import { refreshRevisionDisplay, onEditedV4 } from '../../src/v4/runtime.js';
const { foldChat, foldBlock, rec } = Host;
const absoluteMismatch = Host.absoluteMismatch || (() => 'not in this build');

const content = await loadProductContent();
const KEEPER = { seq: 1, type: 'person.new', ref: 'keeper', name: 'Odo', role: 'shopkeeper', desc: ['lean shopkeeper'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const LINE = (what, price_cp, said) => ({ what, kind: 'goods', service: null, qty: 1, price_cp, said, effect: null, teaches: null, equipment: false,
    phase: 'firm', condition: null, pricing: { basis: 'total', quote: said, currency_quote: null } });
const coin = (g) => g.state().entities.pc.sheet.coin_cp;
const ACCEPT = (offer, line, cp, words, quote) => ({ type: 'offer.accept', offer, lines: [line], qty: null, party_words: null, agreed_cp: cp, quote,
    price_evidence: { basis: 'total', quote: words, currency_quote: null } });


/** A new campaign at Odo's shop; two purchases, each a player message with its reply (both offered on his arrival). */
async function twoPurchases() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const torch = LINE('a torch', 2, 'two copper'), rope = LINE('a coil of rope', 5, 'five copper');
    await walk(g, 'loc.alderwatch', { text: '*i walk into town to the shop*', at: { new: { name: "Odo's Sundries", kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [KEEPER, { seq: 2, type: 'offer', seller: 'keeper', lines: [torch] }, { seq: 3, type: 'offer', seller: 'keeper', lines: [rope] }],
        prose: 'He goes in. Odo looks up. "A torch, two copper." He taps a coil on the shelf. "A coil of rope, five copper."' });
    const [forTorch, forRope] = Object.values(g.state().offers).filter((o) => o.status === 'open').map((o) => o.id);
    const start = coin(g);
    const first = g.chat.length;
    await say(g, 'I buy the torch for two copper.', ACCEPT(forTorch, 'l1', 2, 'two copper', 'I buy the torch for two copper.'));
    await g.reply('Odo hands him the torch.');
    assert.equal(coin(g), start - 2);
    await say(g, 'I buy the rope for five copper.', ACCEPT(forRope, 'l1', 5, 'five copper', 'I buy the rope for five copper.'));
    await g.reply('Odo coils the rope onto the counter.');
    assert.equal(coin(g), start - 7);
    assert.equal(foldBlock(foldChat(g.chat)), null, 'the whole chat folds');
    return { g, start, first };
}

test('T6: an earlier purchase deleted in mid-chat is a broken record before the next booking, never a silent refund', async () => {
    const { g, start, first } = await twoPurchases();
    // SillyTavern deletes the first purchase's player message and its reply; index.js then only refreshes the revision view
    g.chat.splice(first, 2);
    refreshRevisionDisplay(g.chat);
    const fold = foldChat(g.chat);
    const block = foldBlock(fold);
    assert.ok(block, `until .280: the fold took the later absolute purse (${fold.state.entities.pc.sheet.coin_cp} cp: the deleted torch's 2 cp still spent, without the torch) and stayed whole`);
    assert.equal(block.type, 'coin.changed');
    assert.equal(block.index, first, 'the rope purchase (now in the deleted one\'s place) is the first record that no longer applies');
    assert.match(block.notice, /^BLOCKED — .*coin\.changed.*Nothing was booked, saved or sent to a model/);
    assert.equal(foldBlock(foldChat(JSON.parse(JSON.stringify(g.chat))))?.index, first, 'the same after a reload');
    // the next player turn books nothing on the broken history (Architecture patch A: no planner call, no record)
    const r = await say(g, 'I wait by the counter.');
    assert.equal(r.action, 'fold_blocked');
    assert.equal(g.plans.length, 1, 'the planner was not asked');
    assert.equal(rec(g.chat.at(-1))?.events?.length ?? 0, 0, 'no record on the new message');
    // a history the player deliberately rebuilds (the later purchase deleted too) folds and plays again
    g.chat.splice(first, 3);
    refreshRevisionDisplay(g.chat);
    assert.equal(foldBlock(foldChat(g.chat)), null);
    assert.equal(coin(g), start);

    // protection: the revision paths with links stay whole – an edit of the earlier purchase (onEditedV4) leaves it
    // unplayed and the later purchase on an inactive branch: the purse is the one before both, nothing blocks
    const e = await twoPurchases();
    e.g.chat[e.first].mes = 'I buy nothing after all.';
    onEditedV4(e.g.chat, e.first, content, {});
    assert.equal(foldBlock(foldChat(e.g.chat)), null);
    assert.equal(coin(e.g), e.start);
    // the same check holds an XP booking against the XP before it (xp.changed keeps its total beside its amount);
    // records without both numbers (older forms) are read as before
    const s = e.g.state();
    const xp = s.entities.pc.sheet.xp;
    assert.equal(absoluteMismatch(s, { t: 'xp.changed', d: { id: 'pc', xp: xp + 30, amount: 30 } }), null);
    assert.match(absoluteMismatch(s, { t: 'xp.changed', d: { id: 'pc', xp: xp + 50, amount: 30 } }), /an earlier booking is missing/);
    assert.equal(absoluteMismatch(s, { t: 'coin.changed', d: { id: 'pc', value: 999 } }), null);
});
