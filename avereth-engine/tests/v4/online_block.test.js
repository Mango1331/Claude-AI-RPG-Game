// Online-Lauf 19.12.2026 (BERICHT.md 5.7): what the narrator is told, in the words of the engine block. The first run
// of the standalone host against a real model showed four places where the block itself misled the story:
//   E3 the fight's snapshot of his maximum HP from before a level-up at its end (STATE NOW 72/85 under a head of 72/95)
//   E4 the look of one without a name cut mid-word with a doubled article ("the the biggest of them, heavy-shouldered, i")
//   E5 "Go to Glassmere" from its own Guild hall told as a way to Glassmere; the story kept him in the hall
//   E6 the Guild's listed notices with no word against the story's own payouts and fresh notices
// Real path: the planner campaign of chain_lib (Mock-Planer, Mock-Extractor, SYNTHETIC answers), no model, no network.
import test from 'node:test';
import assert from 'node:assert/strict';
import { registered, listed, content, act, answer, foes, CREATURE, HALL, stepLines, ACT, ANSWER } from './chain_lib.js';
import { GO, walk } from './patch8_lib.js';
import { deriveCharacter } from '../../src/derived.js';
import { settlementOf } from '../../src/v4/domain.js';
import { entityLabel, anyLabel, playerLabel } from '../../src/knowledge.js';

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
    // review: a look of exactly 40 characters that is the whole description is whole (no word of it dropped)
    assert.equal(one('a grey wolf with one torn ear and a limp', 'a grey wolf with one torn ear and a limp'), 'the grey wolf with one torn ear and a limp');
    // a shorter descriptor before a longer one of the same words is no cut one
    assert.equal(entityLabel({ entities: { x: { id: 'x', kind: 'creature', name: null, descriptors: ['grey wolf', 'grey wolf with a torn ear and a limp and big scarr'] } } }, 'x'), 'the grey wolf');
});

test('E4 review: the player\'s label of one whose name is not said ends where the entity label does; a cut letter lookOf drops is no whole word', () => {
    const s = { entities: { h: { id: 'h', kind: 'npc', name: 'Bran', known_name: '', descriptors: ['a hooded man with a crooked nose and a g'] } } };
    // before: "the hooded man with a crooked nose and a" (lookOf dropped the ref-like letter, so the look read as not cut)
    assert.equal(playerLabel(s, 'h'), 'the hooded man with a crooked nose');
    assert.equal(entityLabel({ entities: { h: { ...s.entities.h, name: null } } }, 'h'), 'the hooded man with a crooked nose');
});

test('E4 review: two creatures without a name whose looks read the same once cut keep their scene handles apart', async () => {
    const { g } = await registered();
    const s = structuredClone(g.state());
    const wolf = (id, d, traits) => ({ id, kind: 'creature', name: null, species: 'grey wolf', descriptors: [d], traits, status: 'dead', at: s.scene.at });
    s.entities['cr.w1'] = wolf('cr.w1', 'grey wolf, with a torn ear and a limping', 'grey wolf, with a torn ear and a limping gait');
    s.entities['cr.w2'] = wolf('cr.w2', 'grey wolf, with a white muzzle and scarr', 'grey wolf, with a white muzzle and scarred flank');
    // both looks end at "grey wolf" (their last whole clause): before, both read "the grey wolf" with no handle
    assert.equal(anyLabel(s, content, 'cr.w1'), 'the grey wolf (Grey Wolf A)');
    assert.equal(anyLabel(s, content, 'cr.w2'), 'the grey wolf (Grey Wolf B)');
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
    // its way time is the way out into the streets, no road (review)
    assert.match(lineOf(text, /^WAY TIME — /), /^WAY TIME — the engine books \d+ minutes for the way out into the streets: he is out in them at about /);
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

test('E5 review: coupled with a later step of his message, the way out of the hall is named as the way into the streets too', async () => {
    const { g, clerk } = await registered();
    assert.equal(g.state().scene.at, HALL);
    // a payment is a COUPLED_STEP: the way arrives before it (Arch-Paket 3); the clerk stays in the hall, so the payment
    // itself is refused there by its own check
    const r = await act(g, 'I head out into the town and tip the clerk a coin.', GO('loc.alderwatch', 'I head out into the town'), { type: 'pay', to: clerk, amount_gold: 1, for: 'a tip' });
    const lines = stepLines(r).join('\n');
    // before: "GOES — to Alderwatch: he arrives at Alderwatch (booked), then the steps there follow"
    assert.match(lines, /^1\. GOES — out of Adventurers' Guild hall into the streets of Alderwatch: he is out in them \(booked\), then the steps there follow \(step 2\)\./m);
    assert.doesNotMatch(r.context.text, /GOES — to Alderwatch\b/);
    assert.equal(g.state().scene.at, 'loc.alderwatch', 'the coupled way is booked before the story');
});

test('E6 review: read again on a later day in the hall, the listing carries the rewards again; yesterday\'s reading alone does not', async () => {
    const OFFERS = /OFFICIAL GUILD OFFERS \(engine listing[^\n]*\n((?:- [^\n]*\n|These [^\n]*\n?)*)/;
    const { g } = await registered();
    const notices = listed(g);
    await walk(g,'loc.alderwatch');
    const night = await act(g, 'I wait outside until morning.', ACT('wait', { until: 'morning', quote: 'I wait outside until morning' }));
    const minutes = Number(/(\d+) minutes pass/.exec(stepLines(night).join('\n'))?.[1]);
    await answer(g, 'Alaric waits outside through the night.', ANSWER(1, { minutes, done: true }));
    await walk(g,HALL);
    assert.equal(g.state().scene.at, HALL);
    const still = notices.filter((q) => g.state().quests[q.id].status === 'listed');
    assert.ok(still.length > 1, 'the notices of yesterday still hang');
    // read yesterday only: no reward of the engine is claimed for today
    const before = OFFERS.exec((await act(g, 'I ask the clerk whether there is work.')).context.text)?.[1] || '';
    assert.doesNotMatch(before, /— reward/);
    await answer(g, 'Maren nods at the board.');
    await act(g, 'I read the Guild board.', { type: 'board.read', rank: null });
    await answer(g, 'Alaric reads the notices on the board again.');
    // read today again: before, the first reading (yesterday) decided and the rewards never came back
    const after = OFFERS.exec((await act(g, 'I ask the clerk which one pays best.')).context.text)?.[1] || '';
    for (const q of still) assert.match(after, new RegExp(`^- ${q.id}: .* \\[listed\\] — reward ${g.state().quests[q.id].payout_gold} gold$`, 'm'), q.id);
});

test('E6 · another board in the same branch cannot supply a payout, even in a tight context', async () => {
    const {g} = await registered();
    const [other,here] = listed(g);
    const s = g.state();
    s.quests[other.id].source.board = 'loc.other_hall';
    const {turnContext} = await import('../../src/engine.js');
    const ctx = turnContext(s,content,{input:'I ask the clerk about contracts.',budget:800});
    const board = ctx.text.split('OFFICIAL GUILD OFFERS (engine listing').at(-1).split('\n\n')[0];
    assert.ok(!board.includes(other.id));
    assert.ok(board.includes(here.id) && board.includes('reward '+here.payout_gold+' gold'));
    assert.equal(ctx.diagnostics.overflow,0);
    assert.ok(ctx.sections.find(s=>s.name==='guild_authority').tokens<400);
});
