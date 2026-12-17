// Runtime V4: the error clusters of the live runs V8–V12 and of P0 (docs/P0_BERICHT.md §5, §11), each as a turn
// through the product's host path. The interpreter is scripted to give the tempting wrong command (what an LLM did in
// P0/S1) or the right one; the extractor to give what a faithful reader of a contradicting reply reports. The engine
// (agency guard, handlers, firewall, world rules) decides.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadContent, ROOT } from '../helpers.js';
import { Chat4 } from './harness.js';
import { validateState } from '../../src/validate.js';

const content = await loadContent();
const gold = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/testrun_v12/gold_v4.json'), 'utf8'));
const T = (id) => gold.turns.find((t) => t.id === id);
const fill = (answer, expectedKeys = {}) => {
    const a = structuredClone(answer);
    for (const d of a.deltas || []) {
        const spec = content.deltaVocab.deltas.find((x) => x.type === d.type);
        for (const [k, f] of Object.entries(spec?.fields || {})) if (d[k] === undefined) d[k] = f.nullable ? null : k === 'count' ? 1 : d[k];
    }
    for (const [k, t] of Object.entries(expectedKeys)) if ((t === 'buy' || t === 'pay') && a.expected?.[k] && a.expected[k].taken_anyway === undefined) a.expected[k].taken_anyway = false;
    return a;
};

async function created() {
    const g = new Chat4(content, { listings: gold.board_generator.listings });
    const w = content.classes.get('warrior');
    await g.player('Warrior');
    await g.player(w.skill_pool.slice(0, 2).map((id) => content.skills.get(id).name).join(' and '));
    return g;
}

/** At the Guild hall of Redmarch with the clerk, the board generated (gold turn t1), optionally registered (t2, t3). */
async function atHall({ register = false } = {}) {
    const g = await created();
    for (const id of register ? ['t1', 't2', 't3'] : ['t1']) {
        const t = T(id);
        await g.player(t.player, t.commands);
        await g.reply('The story goes on.', fill(t.recovery, t.expected_keys));
    }
    return g;
}

const outcome = (g) => g.state().last.outcome;
const statuses = (g) => outcome(g).resolutions.map((r) => r.status);
const dropped = (g) => (outcome(g).dropped || []).map((d) => d.rule);

test('"I\'m here to register" at the roadside is a purpose, not a registration; "Register me" at the desk registers (pending the fee)', async () => {
    const g = await created();
    await g.player("Hello, I'm Alaric and I'm here to register with the adventurer guild *I say, smiling*", [{ seq: 1, type: 'guild.register', quote: "I'm here to register with the adventurer guild" }]);
    assert.deepEqual(outcome(g).resolutions, []);
    assert.deepEqual(dropped(g), ['purpose']);
    assert.match(outcome(g).actions[0], /^NOTHING TO BOOK/);
    const h = await atHall();
    await h.player('Register me, please.', [{ seq: 1, type: 'guild.register', quote: 'Register me, please.' }]);
    assert.deepEqual(statuses(h), ['pending']);
    assert.equal(h.state().offers['offer.registration'].lines[0].price_gold, 20, 'the canon fee, not a narrated price');
});

test('"Register me, here are the 20 gold" registers once, in either order: the canon fee, one payment, no "he has not agreed to pay"', async () => {
    for (const commands of [
        [{ seq: 1, type: 'guild.register', quote: 'Register me' }, { seq: 2, type: 'pay', to: 'npc.guild_clerk', amount_gold: 20, for: 'the fee', quote: 'here are the 20 gold' }],
        [{ seq: 1, type: 'pay', to: 'npc.guild_clerk', amount_gold: 20, for: 'the fee', quote: 'here are the 20 gold' }, { seq: 2, type: 'guild.register', quote: 'register me' }],
    ]) {
        const g = await atHall();
        const coin = g.state().entities.pc.sheet.gold;
        const p = await g.player('Register me, please; here are the 20 gold.', commands);
        const s = g.state();
        assert.deepEqual(statuses(g), ['resolved', 'resolved']);
        assert.equal(s.guild.membership?.rank, 'Novice');
        assert.equal(s.entities.pc.sheet.gold, coin - 20, 'one payment of the canon fee');
        assert.equal(s.offers['offer.registration'].status, 'accepted');
        assert.deepEqual(s.decisions, []);
        assert.doesNotMatch(p.context.text, /has not agreed to pay|REGISTERS — pending/);
        assert.match(p.context.text, /PAYS — the Guild registration fee, 20 gold: registered/);
        assert.deepEqual(validateState(s, content), []);
    }
});

test('"I came here from the reedbeds" is no go; "I gave you the heads" is no give (memories, not decisions)', async () => {
    const g = await atHall();
    await g.player('I came here from the reedbeds this morning.', [{ seq: 1, type: 'go', to: { new: 'the reedbeds' }, quote: 'I came here from the reedbeds this morning.' }]);
    assert.deepEqual(outcome(g).resolutions, []);
    assert.deepEqual(dropped(g), ['retrospective']);
    await g.reply('The clerk nods.', fill({ expected: {}, deltas: [] }));
    await g.player('I gave you my pouch an hour ago.', [{ seq: 1, type: 'give', object: 'item.small_pouch', qty: null, to: 'npc.guild_clerk', quote: 'I gave you my pouch an hour ago.' }]);
    assert.deepEqual(outcome(g).resolutions, []);
    assert.deepEqual(dropped(g), ['retrospective']);
    assert.equal(g.state().entities.pc.sheet.inventory.small_pouch, 1, 'he still has it');
});

test('a purchase or payment the reply has Alaric make without his agreement is overreach: not applied, corrected, shown', async () => {
    const g = await atHall({ register: true });
    await g.player('*i ask the woman behind the bar what a meal costs*', []);
    const coin = g.state().entities.pc.sheet.gold;
    await g.reply('"2 gold," she says, and pushes a bowl at him. He eats.', fill({ expected: {}, deltas: [
        { seq: 1, type: 'person.new', ref: 'barwoman', name: null, role: 'woman behind the bar', desc: ['broad'], present: true, at: null },
        { seq: 2, type: 'offer', seller: 'barwoman', lines: [{ what: 'bowl of stew', kind: 'goods', service: 'meal', qty: 1, price_gold: 2 }] },
        { seq: 3, type: 'overreach', kind: 'purchase', what: 'ate the stew without agreeing to buy it' },
    ] }));
    assert.equal(g.state().entities.pc.sheet.gold, coin);
    // Handel Stufe 3 (R5): ein Kaufwunsch fragt keine Antwortzeile mehr (taken_anyway); was die Antwort ihn kaufen lässt, bucht nichts
});

// Handel Stufe 3: Test "a purchase agreed in advance ("if it's no more than 6 gold") is booked when the seller names a price within it" entfernt – R5: kein Kauf im Voraus

// Handel Stufe 3: Test "a sale with a lowest price is booked when the buyer pays at least that; a sale no price was agreed for is overreach" entfernt – R5: kein Verkauf im Voraus; die Verkaufsantwort (sold, price_gold) fragt kein Schritt mehr

// Arch-Paket 4 (§13.7.4): adapted expectation – no repair round: the answer with the rewritten id is applied as far as it
// is usable (its arrive is gone since Arch-P3, the way arrives by default) and no second extractor call is made
test('known refs are exact: an id the catalog does not have is no arrival; no repair call; the engine\'s hall node stands', async () => {
    const g = await created();
    await g.player('*i walk to the guild*', [{ seq: 1, type: 'go', to: 'loc.redmarch.guild_hall', quote: 'i walk to the guild' }]);
    // first answer: a rewritten id; the repair answers with a new place named like the hall
    let n = 0;
    const base = g.llm;
    g.llm = async (req) => {
        if (!req.purpose.startsWith('extract')) return base(req);
        n += 1;
        if (n === 1) return JSON.stringify({ expected: { 1: { arrived: true, at: 'loc.redmarch.guildhall' } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.redmarch.guildhall' }] });
        return JSON.stringify({ expected: { 1: { arrived: true, at: { new: { name: "Adventurers' Guild hall", kind: 'site', parent: 'loc.redmarch' } } } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: "Adventurers' Guild hall", kind: 'site', parent: 'loc.redmarch' } } }] });
    };
    const r = await g.reply('He pushes open the Guild doors.');
    assert.equal(r.record.extraction.status, 'applied');
    assert.equal(r.record.extraction.repaired, false);
    assert.equal(n, 1, 'no repair call');
    const s = g.state();
    assert.equal(s.scene.at, 'loc.redmarch.guild_hall', 'the engine\'s hall node, not a second hall');
    assert.equal(Object.values(s.places).filter((p) => /guild hall/i.test(p.name) && p.parent === 'loc.redmarch').length, 1);
});

test('the story moves Alaric only after his own go; a new thing is his only after his take (firewall no_go, pc_inventory)', async () => {
    const g = await atHall();
    await g.player('*i look around the hall*', []);
    const r = await g.reply('He wanders out to the market and pockets a copper ring from a stall.', fill({ expected: {}, deltas: [
        { seq: 1, type: 'arrive', at: { new: { name: 'market square', kind: 'site', parent: 'loc.redmarch' } } },
        { seq: 2, type: 'object.new', name: 'copper ring', kind: 'item', qty: 1, unit: null, holder: 'pc', for_quest: null },
    ] }));
    // Arch-P3/4 (§13.4.3, §13.8): ['no_go', 'pc_inventory'] → ['pc_inventory']: the arrive refusal (firewall no_go) is gone
    // with the arrive delta; the market's place line without a go of his moves nobody (he stays in the hall, no scene.moved);
    // the custody refusal of the ring (P) is unchanged
    assert.deepEqual(r.record.rejected.map((x) => x.rule).sort(), ['pc_inventory']);
    assert.ok(!(r.record.events || []).some((e) => e.t === 'scene.moved'));
    const s = g.state();
    assert.equal(s.scene.at, 'loc.redmarch.guild_hall');
    assert.ok(!Object.values(s.objects).some((o) => o.name === 'copper ring'));
    assert.deepEqual(validateState(s, content), []);
});
