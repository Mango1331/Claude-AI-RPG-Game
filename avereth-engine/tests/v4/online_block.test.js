// Online-Lauf 19.12.2026 (BERICHT.md 5.7): what the narrator is told, in the words of the engine block. The first run
// of the standalone host against a real model showed four places where the block itself misled the story:
//   E3 the fight's snapshot of his maximum HP from before a level-up at its end (STATE NOW 72/85 under a head of 72/95)
//   E4 the look of one without a name cut mid-word with a doubled article ("the the biggest of them, heavy-shouldered, i")
//   E5 "Go to Glassmere" from its own Guild hall told as a way to Glassmere; the story kept him in the hall
//   E6 the Guild's listed notices with no word against the story's own payouts and fresh notices
// Real path: the planner campaign of chain_lib (Mock-Planer, Mock-Extractor, SYNTHETIC answers), no model, no network.
import test from 'node:test';
import assert from 'node:assert/strict';
import { registered, listed, content, act, answer, foes, CREATURE, HALL, stepLines } from './chain_lib.js';
import { GO } from './patch8_lib.js';
import { deriveCharacter } from '../../src/derived.js';
import { settlementOf } from '../../src/v4/domain.js';
import { entityLabel } from '../../src/knowledge.js';

const lineOf = (text, re) => String(text).split('\n').find((l) => re.test(l)) || '';

/** Registered in the Alderwatch hall, the introductory hunt taken, its animal found (with this look) and killed. */
async function hunted(desc) {
    const { g } = await registered();
    const hunt = listed(g).find((q) => q.hunt && q.level === 1);
    await act(g, 'I take the single-animal hunt.', { type: 'quest.accept', quest: hunt.id, quote: 'I take the single-animal hunt' });
    await answer(g, 'Maren logs the contract and hands him the slip.');
    const area = hunt.hunt.at;
    const name = g.state().places[area].name;
    await act(g, `I walk out to ${name}.`, GO(area, `I walk out to ${name}`));
    const { species, anchor } = hunt.hunt;
    await answer(g, `Alaric reaches ${name}; a ${species} bares its teeth.`, CREATURE({ ref: species, species, anchor, desc: desc ? [desc] : [species] }));
    assert.equal(foes(g).length, 1, 'the animal of his hunt is here');
    let last = null;
    for (let i = 0; i < 14 && foes(g).length; i++) {
        last = await act(g, 'I cast Flame Lance at it.', { type: 'use_skill', skill: 'mage.flame_lance', target: foes(g)[0] });
        await answer(g, 'The lance strikes.');
    }
    assert.deepEqual(foes(g), [], 'the fight is over');
    return { g, last };
}

test('E3 a fight that ends with a level-up: STATE NOW gives his maximum HP of now, the one of his head line', async () => {
    const { g, last } = await hunted();
    const text = last.context.text;
    assert.match(text, /LEVEL UP -> Level 2/, 'the fight ends with a level-up');
    const sheet = g.state().entities.pc.sheet;
    const max = deriveCharacter(sheet, content).maxHp;
    assert.match(lineOf(text, /^Alaric — Level 2 /), new RegExp(` \\| HP ${sheet.hp}/${max} `), 'the head line');
    // before: the board's snapshot from before the level-up ("Alaric 80/80 HP" under "HP 80/85")
    assert.match(lineOf(text, /^STATE NOW — BINDING/), new RegExp(`· Alaric ${sheet.hp}/${max} HP · fight OVER\\.$`));
});

test('E4 a fact of one without a name: its look without a doubled article, cut at a whole clause, not mid-word', async () => {
    // the record of the run (mon.lm_bull): descriptor cut at 40 characters with its own article, the whole look in traits
    const look = 'the biggest of them, heavy-shouldered, its lanterns burning brighter than the rest, dozing stretched on the warm stone';
    const { g } = await hunted(look);
    const s = g.state();
    const id = Object.values(s.entities).find((e) => e.kind === 'creature' && e.traits === look)?.id;
    assert.ok(id, 'the animal keeps its whole look');
    assert.equal(s.entities[id].descriptors[0], 'the biggest of them, heavy-shouldered, i', 'its descriptor is the stored cut, as in the run');
    const r = await act(g, 'I look at what is left of it.');
    const text = r.context.text;
    const fact = lineOf(text, /status dead \(since /);
    assert.match(fact, /^- the biggest of them, heavy-shouldered status dead \(since /, fact);
    assert.doesNotMatch(text, /\bthe the\b/);
    assert.doesNotMatch(text, /heavy-shouldered, i\b/);
});

test('E4 the looks of the run as labels: one article; a cut descriptor ends at a whole word, or its last whole clause', () => {
    const one = (d, traits) => entityLabel({ entities: { x: { id: 'x', kind: 'creature', name: null, descriptors: [d], traits } } }, 'x');
    // run1 calls 15–43 and run2 calls 59–78, as the records hold them (descriptor cut at 40 characters, traits whole)
    assert.equal(one('the biggest of them, heavy-shouldered, i', 'the biggest of them, heavy-shouldered, its lanterns burning brighter than the rest'), 'the biggest of them, heavy-shouldered');
    assert.equal(one('long rat-like mice with loose dark fur a', 'long rat-like mice with loose dark fur and rows of glowing lantern beads along their flanks'), 'the long rat-like mice with loose dark fur');
    assert.equal(one('rat-shaped, two hand-spans long, wide ea', 'rat-shaped, two hand-spans long, wide ears, thick thumb-wide tail, plain hedge-brown fur'), 'the rat-shaped, two hand-spans long');
    // a look of its own article and a short look are kept as they are
    assert.equal(one('a lantern mouse', ''), 'the lantern mouse');
    assert.equal(one('guild clerk', 'guild clerk, tall and ink-fingered'), 'the guild clerk');
});

test('E5 "go to" the town he is in, from its Guild hall: out of the hall into its streets, and the arrival stays booked', async () => {
    const { g } = await registered();
    const town = settlementOf(g.state(), g.state().scene.at);
    assert.equal(g.state().scene.at, HALL);
    assert.equal(town, 'loc.alderwatch');
    const r = await act(g, 'I head out into the town.', GO(town, 'I head out into the town'));
    // before: "GOES — to Alderwatch: he arrives there", the bare crumb of the town as its destination
    assert.match(stepLines(r).join('\n'), /^1\. GOES — out of Adventurers' Guild hall into the streets of Alderwatch: he is out in them unless the story shows something stop him on the way\./m);
    const text = r.context.text;
    assert.match(lineOf(text, /^TRAVEL THIS TURN — /), /^TRAVEL THIS TURN — GOES — out of Adventurers' Guild hall into the streets of Alderwatch: /);
    assert.match(lineOf(text, /^Authorized destination · /), /^Authorized destination · the streets of Alderwatch outside Adventurers' Guild hall, in the town he is in · /);
    assert.doesNotMatch(text, /GOES — to Alderwatch\b/);
    // wording only: the town is still the destination, and the arrival is booked as before
    await answer(g, 'Alaric steps out of the hall into the busy street.');
    assert.equal(g.state().scene.at, town);
});

test('E6 the listed notices carry their rule; with the board read today in this hall, each one\'s reward of the engine', async () => {
    const OFFERS = /OFFICIAL GUILD OFFERS \(engine listing[^\n]*\n((?:- [^\n]*\n|These [^\n]*\n?)*)/;
    const RULE = /^These \[listed\] notices are today's, as the engine has them: none is new, fresh or just posted\. State or compare no payout, client, deadline or goal of theirs but the engine's/m;
    const { g } = await registered();
    const notices = listed(g);
    assert.ok(notices.length > 1 && notices.every((q) => q.shown), 'he read the board in this hall today');
    // in the hall, the board read today (the run's calls 0024, 0044, 0048: "The capture pays best", "Four new ones went up")
    const here = OFFERS.exec((await act(g, 'I ask the clerk whether there is other work for someone like me.')).context.text)?.[1] || '';
    for (const q of notices) assert.match(here, new RegExp(`^- ${q.id}: .* \\[listed\\] — reward ${q.payout_gold} gold$`, 'm'), q.id);
    assert.match(here, RULE);
    assert.match(here, / \(each reward as listed here\)\.$/m);
    await answer(g, 'Maren points at the board.');
    // out in the streets: the titles are listed (he speaks of the contracts), not read here today: the rule, no reward
    await act(g, 'I head out into the town.', GO('loc.alderwatch', 'I head out into the town'));
    await answer(g, 'Alaric steps out of the hall into the street.');
    assert.equal(g.state().scene.at, 'loc.alderwatch');
    const out = OFFERS.exec((await act(g, 'I think over the contracts on the board.')).context.text)?.[1] || '';
    for (const q of notices) assert.match(out, new RegExp(`^- ${q.id}: .* \\[listed\\]$`, 'm'), q.id);
    assert.doesNotMatch(out, /— reward/);
    assert.match(out, RULE);
    assert.doesNotMatch(out, /each reward as listed here/);
});
