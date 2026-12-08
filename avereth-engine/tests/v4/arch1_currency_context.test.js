// Architekturtransformation Paket 1E (Fachplan §13.2.3 "Währung als verbindliche Weltlore", ENT-417, GPT-W-03): gold is
// the one currency in the lore and in every regular model context, also without an economy trigger; copper and silver
// are metals. The lorebook keeps its keys, budget and scan depth; the detail lore stays trigger-dependent.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { V4_OUTPUT_LINE, buildContext } from '../../src/context.js';
import { foldChat } from '../../src/host.js';
import { Chat4 } from './harness.js';

const content = await loadProductContent();
const engineLore = JSON.parse(fs.readFileSync(new URL('../../content/lore.json', import.meta.url), 'utf8'));
const lorebook = JSON.parse(fs.readFileSync(new URL('../../lorebook/Avereth_World_Lore_v0.15.json', import.meta.url), 'utf8'));
const entry = (comment) => Object.values(lorebook.entries).find((e) => e.comment === comment);
// money in another coin: a ratio, an amount, a coin of copper or silver ("10 Copper = 1 Silver", "2 silver", "a silver piece")
const OLD_MONEY = /\b\d+\s*(?:copper|silver|cp|sp)\b|\b(?:copper|silver)\s*(?:=|coins?|pieces?|pennies)\b|\bwhole copper\b/i;

test('1E lorebook: "WORLD — Currency and everyday economy" says gold only, small sums too; keys and activation unchanged', () => {
    const e = entry('WORLD — Currency and everyday economy');
    assert.match(e.content, /Avereth has one currency: gold \(G\)\. Every sum of money, even a small everyday price, a wage, a fee or a reward, is a whole number of gold\./);
    assert.match(e.content, /copper and silver are metals and materials, never money/);
    assert.doesNotMatch(e.content, OLD_MONEY, 'until 1E: "10 Copper = 1 Silver; 10 Silver = 1 Gold"');
    assert.deepEqual([e.key, e.constant, e.order, e.depth], [['currency', 'coinage', 'exchange rate', 'prices', 'economy', 'haggle', 'haggling'], false, 210, 4]);
    // the contextual prices and the uneven wealth stay as they were
    assert.match(e.content, /Prices are intentionally contextual rather than globally fixed\./);
});

test('1E: no current lore entry or regular model text names money in another coin', () => {
    for (const e of Object.values(lorebook.entries)) assert.doesNotMatch(e.content, OLD_MONEY, e.comment);
    assert.match(entry("GUILD — Adventurers' Guild and rank systems").content, /standard one-time fee of 20 gold at every branch/, 'until 1E: 2 silver');
    for (const e of engineLore.entries) assert.doesNotMatch(e.text, OLD_MONEY, e.id);
    assert.match(engineLore.entries.find((e) => e.id === 'lore.currency').text, /Avereth has one currency: gold \(G\)/);
    for (const [id, t] of Object.entries(content.narrator.situational_rules)) assert.doesNotMatch(t, OLD_MONEY, id);
    assert.match(content.narrator.situational_rules.trade, /gold is the only coin; prices are whole gold/);
    for (const f of ['commands', 'deltas']) for (const r of JSON.parse(fs.readFileSync(new URL(`../../content/${f}.json`, import.meta.url), 'utf8')).rules) assert.doesNotMatch(r, OLD_MONEY, r.slice(0, 60));
});

test('1E: the one gold rule is in every V4 story turn, without a trade or economy trigger, and displaces nothing', () => {
    assert.match(V4_OUTPUT_LINE, /Every sum of money is whole gold, the only coin of Avereth, small sums too; copper and silver are metals, never money\.$/);
    const c = new Chat4(content);
    const s = foldChat(c.chat).state;
    s.mode = 'story';
    const ctx = buildContext(s, content, { input: 'I look at the sky.', outcome: { c: true } });
    assert.ok(!ctx.sections.some((x) => x.name === 'price_contract') && !/CURRENCY \/ EVERYDAY ECONOMY/.test(ctx.text), 'no trade turn, no currency lore picked');
    assert.equal(ctx.text.split('Every sum of money is whole gold').length, 2, 'exactly once');
    // the trade turn's price example speaks gold as well (until 1E: "Sixty copper it is")
    const trade = buildContext(s, content, { input: 'What does the loaf cost?', situations: ['trade'], outcome: { c: true } });
    assert.match(trade.text, /"Sixty gold it is, for all fourteen plates\."/);
    assert.doesNotMatch(trade.text, OLD_MONEY);
});
