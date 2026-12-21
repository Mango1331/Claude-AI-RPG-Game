// Nutzertest Phase 1 (11.12.2026), N1-TX-41004-T1 #18 (Rogue, comparison player, Stand N1 a4f346c6): "I creep the last
// few paces soft and slow, and strike for the sleeping wolf's throat with my dagger." The story planner answered
// {"commands":[]} and gave its reason: "The rules say 'Attacks, sneaking and # commands are handled elsewhere: no command.'"
// That rule of the command vocabulary (content/commands.json) is the old interpreter's (Runtime V4-A: the fight's reader
// took attacks there); in the planner's story prompt the same text stands beside "Actions with skills" (use_skill, 3: "I
// strike the rat"), which takes attacks before a fight too (T3, K14-R). NOTHING TO BOOK, no fight, no word to the player.
// Across all archived runs of this lab (1 599 planner calls) the rule was cited 23 times: right for # commands and a HUD
// binding, wrong for two clear attacks of a Rogue (also M3-R-32061 #37 "I strike at the nearest wolf … Wolf A").
// Fix: in the planner's story prompt of Ruleset 2 the rule says what it means there: # commands are handled elsewhere;
// an attack made now is use_skill, also outside a fight and after sneaking up; readying, a threat or an attack for later
// is none. Probe with the model and route of the runs (probes/elsewhere, recorded requests, only this line changed):
// A2 old 1/3 → new 3/3, A1 3/3; # commands, a threat, a readied spell, waiting and an approach stay without an attack
// (v2 words 21/21). The vocabulary and the interpreter's system text keep the old rule; a fight's prompt has no such rule.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { plannerSystem } from '../../src/v4/planner.js';
import { interpreterSystem } from '../../src/v4/interpret.js';

const content = await loadProductContent();
const vocab = content.commandVocab;
const OLD = 'Attacks, sneaking and # commands are handled elsewhere: no command.';

test('N2 planner story prompt (Ruleset 2): # commands handled elsewhere, an attack made now is use_skill also outside a fight', () => {
    for (const sys of [plannerSystem(vocab), plannerSystem(vocab, { fieldWork: true })]) {
        assert.ok(!sys.includes(OLD), 'the old interpreter\'s rule is not in the planner\'s story prompt');
        assert.match(sys, /\n- # commands \(#assign, #skills, #quests and the like\) are handled elsewhere: no command for them\./);
        assert.match(sys, /an attack he makes now on a creature or person is use_skill, also right after he sneaks up; readying a weapon or spell, a threat or an attack for later is no command\./);
        // the rules it points to are there
        assert.match(sys, /Actions with skills, in fights and on things/);
        assert.match(sys, /3\. An attack that names no skill and hints at none/);
    }
});

test('N2 protection: the interpreter text and a fight keep their prompts', () => {
    assert.ok(interpreterSystem(vocab).includes(`- ${OLD}`), 'the interpreter system text keeps the vocabulary rule');
    for (const fight of [plannerSystem(vocab, { fight: true })]) {
        assert.ok(!fight.includes(OLD) && !fight.includes('# commands (#assign'), 'a fight\'s prompt has neither');
    }
    assert.ok(vocab.rules.includes(OLD), 'the vocabulary itself is unchanged');
});

test('The planner advertises current commands once and leaves story-only actions out of combat', () => {
    const story = plannerSystem(vocab);
    const fight = plannerSystem(vocab, {fight:true});
    for (const sys of [story,fight]) {
        assert.match(sys, /Other actors’ deeds/);
        for (const name of ['party','use','use_skill','activity','move','clarify'])
            assert.equal(sys.split('\n').filter(line => line.startsWith('- '+name+' {')).length, 1, name);
        assert.doesNotMatch(sys, /offer\.accept|passive\.accept|passive\.decline|smoked fish/);
        assert.match(sys, /act help/);
    }
    assert.ok(vocab.commands.find(c=>c.type==='party').args.act.enum.includes('help'));
    assert.match(story, /- development\.accept/);
    assert.match(story, /- go \{to, relation, mark, after, guide, alone\}/);
    assert.doesNotMatch(fight, /- (?:go|trade|quest\.accept|stealth) \{|book sleep|quest\.turn_in/);
});
