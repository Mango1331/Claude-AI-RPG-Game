// Player intent: combat gate (Core #23), PC action scope, sole-hostile default, ambiguity, creation, commands.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadContent, Game } from '../helpers.js';
import { authorization, parseIntent, takesQuest, turnsInQuest } from '../../src/intent.js';

const content = await loadContent();

function scene(extra = []) {
    const g = new Game(content).ranger();
    g.reply({ new: [{ ref: 'wolf', kind: 'creature', species: 'wolf', band: 'MEDIUM' }, ...extra] });
    return g;
}

test('danger alone does not start combat: tracking, watching, aiming, readying a bow stay narrative (Core #23)', () => {
    const g = scene();
    for (const t of ['*i get my bow ready and track the sound*', 'I aim at the wolf and wait', 'I watch the wolf carefully',
        'I draw my bow', 'I follow its tracks into the brush', 'I take a look at the wolf', 'I hit the road again',
        'what does Power Shot do?', 'I strike a bargain with the merchant']) {
        const i = parseIntent(t, g.state, content);
        assert.ok(['narrative', 'stealth'].includes(i.kind), `${t} -> ${i.kind}`);
    }
});

test('declared attacks are recognised, with the named Skill or the class Basic Attack', () => {
    const g = scene();
    const cases = {
        '*i aim the bow and i Power Shot at him*': 'ranger.power_shot',
        'I loose an arrow at the wolf': 'ranger.basic_attack',
        'Aimed Shot on the wolf!': 'ranger.aimed_shot',
        'I shoot it': 'ranger.basic_attack',
        'I let an arrow fly': 'ranger.basic_attack',
    };
    for (const [t, skill] of Object.entries(cases)) {
        const i = parseIntent(t, g.state, content);
        assert.equal(i.kind, 'attack', t);
        assert.equal(i.skill, skill, t);
        assert.equal(i.target, 'mon.wolf', t);
    }
});

test('one valid target is chosen automatically; two require the player to choose (no cost, no roll)', () => {
    const g = scene([{ ref: 'second wolf', kind: 'creature', species: 'wolf', desc: ['grey wolf'], band: 'SHORT' }]);
    const i = parseIntent('I shoot at it', g.state, content);
    assert.equal(i.kind, 'ambiguous_target');
    assert.equal(i.candidates.length, 2);
    const t = g.input('I shoot at it');
    assert.equal(t.outcome.kind, 'note');
    assert.equal(g.state.mode, 'story');
    assert.equal(g.state.entities.pc.sheet.inventory.standard_arrow, 20);
});

test('unknown Skills and missing targets are reported, never resolved', () => {
    const g = new Game(content).ranger();
    assert.equal(parseIntent('I use Twin Shot on the tree', g.state, content).kind, 'unknown_skill');
    assert.equal(parseIntent('I attack!', g.state, content).kind, 'no_target');
});

test('character creation accepts only valid choices; commands start with #', () => {
    const g = new Game(content);
    assert.deepEqual(parseIntent('Ranger', g.state, content), { kind: 'creation.class', class: 'ranger' });
    assert.equal(parseIntent('I look around', g.state, content).kind, 'creation.invalid');
    assert.equal(parseIntent('Warrior or Mage?', g.state, content).kind, 'creation.invalid');
    g.turn('Ranger');
    assert.deepEqual(parseIntent('Aimed Shot + Power Shot', g.state, content).skills, ['ranger.aimed_shot', 'ranger.power_shot']);
    const bad = g.input('Aimed Shot, Power Shot and Twin Shot');
    assert.equal(bad.outcome.kind, 'creation.invalid');
    assert.equal(parseIntent('  #skill Power Shot', g.state, content).kind, 'command');
    assert.equal(parseIntent('I scratch #1 into the wall', g.state, content).kind, 'creation.invalid');
});

test('declared stealth is resolved by an opposed check (or automatically with nobody around)', () => {
    const g = new Game(content).ranger();
    const alone = g.input('I sneak along the hedge');
    assert.equal(alone.outcome.check.automatic, true);
    assert.ok(g.state.scene.concealed.includes('pc'));
    g.reply({ concealed: [], new: [{ ref: 'guard', kind: 'npc', desc: ['guard'], band: 'MEDIUM' }] });
    const t = g.input('I creep past the guard');
    assert.equal(t.outcome.kind, 'check');
    assert.match(t.outcome.check.label, /Stealth \(AGI 6\) vs Detection .* \(PER/);
    assert.equal(g.state.scene.concealed.includes('pc'), t.outcome.check.success);
});

test('player authorization: voluntary PC changes are licensed by what the player declares or says, not by questions', () => {
    const yes = (t, k) => assert.equal(authorization(t)[k], true, `${k}: ${t}`);
    const no = (t, k) => assert.equal(authorization(t)[k], false, `${k}: ${t}`);
    yes('I take the coast road.', 'travel');
    yes('I take the coast road.', 'move');
    no('I look at the notice board.', 'travel');
    no('Where does the north road lead?', 'travel');
    yes('"Here, 30 gold for the room."', 'pay');
    yes('I buy a loaf of bread.', 'pay');
    no('Would you sell me a room?', 'pay');
    no('How much is a room?', 'pay');
    yes('"Deal, I\'ll do it."', 'accept');
    yes('I take the caravan job.', 'accept');
    no('What does the job pay?', 'accept');
    yes('I hand her the letter.', 'give');
    no('I read the letter.', 'give');
    yes('I duck behind the barrels.', 'conceal');
    no('I watch the barrels.', 'conceal');
    yes('I rest by the fire until dawn.', 'rest');
});

test('"the nearest one" picks the closest Range Band; equally close targets stay the player\'s choice (Core #23)', () => {
    const g = new Game(content).ranger();
    g.input('I look around.');
    g.reply({ new: [{ ref: 'grey wolf', kind: 'creature', species: 'wolf', band: 'SHORT' }, { ref: 'black wolf', kind: 'creature', species: 'wolf', band: 'MEDIUM' }] });
    const i = parseIntent('I shoot the nearest wolf', g.state, content);
    assert.deepEqual([i.kind, i.target, i.target_how], ['attack', 'mon.grey_wolf', 'nearest']);
    g.reply({ position: [{ who: 'black wolf', band: 'SHORT' }] });
    assert.deepEqual(parseIntent('I shoot the closest wolf', g.state, content).candidates.sort(), ['mon.black_wolf', 'mon.grey_wolf']);
    // in a fight "the nearest one" means the nearest hostile
    g.reply({ new: [{ ref: 'Mara', name: 'Mara', kind: 'npc', desc: ['guide'], band: 'ENGAGED' }], position: [{ who: 'black wolf', band: 'MEDIUM' }] });
    g.input('I shoot the grey wolf');
    const f = parseIntent('I shoot the nearest one', g.state, content);
    assert.deepEqual([f.kind, f.target], ['attack', g.state.encounter.combatants['mon.grey_wolf'].current.defeated ? 'mon.black_wolf' : 'mon.grey_wolf']);
});

test('taking a quest by name (Testrun 4); a look, a question or a single shared word takes nothing', () => {
    const vermin = 'Vermin in the Malthouse Cellar';
    assert.ok(takesQuest('*I take the Vermin in the Malthouse Cellar Quest and register it with by the desk*', vermin));
    assert.ok(takesQuest("I'll pick the malthouse vermin bill", vermin));
    assert.ok(authorization('I take the Vermin in the Malthouse Cellar Quest').accept, 'a long title between "take the" and "quest"');
    for (const t of ['I take a look at the malthouse cellar', 'Should I take the vermin in the malthouse cellar job?',
        'I take the cellar stairs down', '*i get the corpse and go back to the guild to turn the quest in*']) assert.ok(!takesQuest(t, vermin), t);
    assert.ok(!takesQuest('I take the Vermin in the Malthouse Cellar Quest', 'Wolves Near the Ashbridge Ford'));
});

test('handing over money is paying ("*i give her 10 gold*", Test 5 run); handing over a thing is not', () => {
    for (const t of ['*i give her 10 gold and say* the registration for now', 'I hand him 2 gold', 'I put 10 gold on the counter', 'I count out 5 gold']) assert.ok(authorization(t).pay, t);
    for (const t of ['I give her the letter', 'I hand him my sword']) assert.ok(!authorization(t).pay && authorization(t).give, t);
    // Paket 1C (Testrun 3, turn 4 in gold): the coin word is no move ("go\w*" read "gold"); going still is one
    for (const t of ['*i give him 10 gold waiting for my change back*', 'golden light on the wall']) assert.equal(authorization(t).move, false, t);
    assert.ok(authorization('I go to the gate').move);
});

test('a step back with the attack is the Turn\'s one-band move away (Core #12/#24)', () => {
    const g = scene();
    for (const t of ['*i kite backwards and Power Shot again at it*', 'I jump back and shoot the wolf', 'I step back and loose an arrow at the wolf']) {
        assert.equal(parseIntent(t, g.state, content).move, 'away', t);
    }
    assert.equal(parseIntent('I Power Shot the wolf', g.state, content).move, null);
});

test('creeping or sneaking up with the attack is the Turn\'s one-band move closer: a Warrior\'s melee Ambush from SHORT lands', () => {
    const g = new Game(content);
    g.turn('Warrior');
    g.turn('Power Strike + Guard');
    g.reply({ new: [{ ref: 'rat', kind: 'creature', species: 'rat', desc: ['big rat'], band: 'SHORT' }], aware: [{ who: 'rat', level: 'unaware' }] });
    for (const t of ['*I creep up and Power Strike the rat.*', 'I sneak closer and Power Strike the rat', 'I edge closer and strike the rat', 'I get closer and attack the rat']) {
        assert.equal(parseIntent(t, g.state, content).move, 'closer', t);
    }
    for (const t of ['I get up and attack the rat', 'I get in position and strike the rat']) assert.equal(parseIntent(t, g.state, content).move, null, t);
    g.input('*I sneak closer and Power Strike the rat.*');
    const opening = g.state.last.outcome.records.find((r) => r.actor === 'pc');
    assert.equal(opening.opening, true);
    assert.equal(opening.strikes[0].crit.multiplier, 1.5, 'the true Ambush crit (Core #24)');
});

test('a target the player tells apart ("the second one") is never the sole-hostile default: nothing spent, nothing rolled', () => {
    const g = scene();
    for (const t of ['I shoot the second one', 'I Power Shot the other one', 'I shoot at another one', 'I aim at the left one and shoot']) {
        const i = parseIntent(t, g.state, content);
        assert.equal(i.kind, 'no_target', t);
        assert.match(i.ref, /^the (?:second|other|left) one$|^another one$/, t);
    }
    // pronouns, no target words, "the last one" and a second arrow still take the only valid target
    for (const t of ['I shoot it', 'I Power Shot', 'I shoot the last one', 'I nock another one and shoot']) assert.equal(parseIntent(t, g.state, content).target, 'mon.wolf', t);
    // in a running fight (Testrun 4, turn 13): Alaric keeps his Turn, STA and arrows (a Basic Attack, 16-19 damage,
    // leaves the 23-HP wolf standing now that every legal shot lands)
    g.input('I shoot the wolf');
    g.reply({});
    const [sta, arrows] = [g.state.entities.pc.sheet.sta, g.state.entities.pc.sheet.inventory.standard_arrow];
    // since the live run of 25.09.: the engine answers it alone, a System panel with the targets, no story turn
    const before = g.state;
    const t = g.input('fuck *i curse and jump backwards as i aimed shot at the second one*');
    assert.deepEqual([t.events, t.command.llm], [[], null]);
    assert.match(t.command.panels[0], /^\[SYSTEM \/\/ COMBAT — TARGET NEEDED\]\nAlaric's Aimed Shot: "the second one" is not a target in this fight\. Nothing was spent or rolled\.\nCOMBAT TARGETS — Wolf A \[\w+\]/);
    assert.deepEqual(g.state, before, 'nothing resolved, rolled or spent');
    assert.deepEqual([g.state.encounter.current, g.state.entities.pc.sheet.sta, g.state.entities.pc.sheet.inventory.standard_arrow], ['pc', sta, arrows]);
});


test('"the creature", "the beast": a word for any creature names the creatures present, never the people standing by (live run 27.09. 02:30)', () => {
    const g = new Game(content).ranger();
    g.input('I look around.');
    g.reply({ new: [{ ref: 'bren', kind: 'npc', name: 'Bren', desc: ['cellarman'], band: 'ENGAGED' }, { ref: 'barkeep', kind: 'npc', name: 'Blue Ox barkeep', desc: ['barkeep'], band: 'SHORT' },
        { ref: 'cellarbeast', kind: 'creature', name: 'Cellar Gnawer', species: 'giant rat', desc: ['oversized rat-like beast'], band: 'MEDIUM' }] });
    for (const t of ['*i lower my sword and dash forward with a Basic Attack at the creature*', 'I shoot the beast', 'I Power Shot the animal', 'I attack the monster']) {
        const i = parseIntent(t, g.state, content);
        assert.deepEqual([i.kind, i.target], ['attack', 'mon.cellar_gnawer'], t);
    }
    // a person named is that person; a pronoun alone leaves everyone present to the player (Core #23)
    assert.equal(parseIntent('I shoot Bren', g.state, content).target, 'npc.bren');
    assert.deepEqual(parseIntent('I shoot at it', g.state, content).candidates, ['npc.bren', 'npc.blue_ox_barkeep', 'mon.cellar_gnawer']);
    // two creatures: the choice is between them
    g.reply({ new: [{ ref: 'rat', kind: 'creature', species: 'rat', desc: ['fat rat'], band: 'SHORT' }] });
    assert.deepEqual(parseIntent('I shoot the creature', g.state, content).candidates, ['mon.cellar_gnawer', 'mon.rat']);
    // in a fight against a man and a wolf, "the beast" is the wolf
    const f = new Game(content);
    f.turn('Warrior');
    f.turn('Quick Slash + Charge');
    f.input('I walk into the yard.');
    f.reply({ new: [{ ref: 'thug', kind: 'npc', desc: ['thug'], band: 'SHORT' }, { ref: 'wolf', kind: 'creature', species: 'wolf', band: 'SHORT' }], combat: [{ by: 'thug' }, { by: 'wolf' }] });
    assert.ok(f.state.encounter);
    assert.deepEqual([parseIntent('I Quick Slash the beast', f.state, content).target, parseIntent('I Quick Slash him', f.state, content).kind], ['mon.wolf', 'ambiguous_target']);
});

test('turning a quest in is the player\'s act: by its name, or as "the quest"; returning, killing and a reeve\'s word turn nothing in (review of 3.1.5)', () => {
    const wolf = 'Wolf Problem — Millbrook Hamlet';
    for (const t of ['I turn in the Wolf Problem quest.', 'I hand in Wolf Problem.', 'I report the completed Wolf Problem at the Guild.',
        "*I walk back to the guild in Alderwatch and turn in the Wolf Problem quest at the front desk with the reeve's sealed paper*"]) assert.ok(turnsInQuest(t, wolf), t);
    // no name: any quest the reply completes (the runs of 24.09. and 27.09.: "turn the Quest in")
    for (const t of ['I return to the Guild and turn the quest in.', '*i make my way back to the guilds front desk and turn in the signature slip and the Quest overall*',
        '*I then walk back to the guild to turn the Quest in*', 'I turn it in at the desk.']) {
        assert.ok(!turnsInQuest(t, wolf) && authorization(t).turnIn, t);
    }
    for (const t of ['I killed the wolves.', 'I return to Alderwatch.', 'I show Aldous the heads.', 'The reeve says the job is done.', '*I walk back to Alderwatch*',
        'I turn around in the doorway and think about the Wolf Problem quest.', 'I turned in for the night after the Wolf Problem job.', 'Should I turn in the Wolf Problem quest?',
        '*I stamp on the last rat and look around the cellar*']) {
        assert.ok(!turnsInQuest(t, wolf) && !authorization(t).turnIn, t);
    }
    assert.ok(!turnsInQuest('I turn in the Herb Run quest.', wolf));
});
