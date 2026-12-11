// Nutzertest 11.12.2026 (§4): the user-oriented test player (players.mjs profileSystemPrompt, player_profiles/user_v1.json).
// What is checked: his prompt holds the profile and nothing of the conventions of the comparison player (PLAYER_MECHANICS,
// gear goals, the guide's focus); the profile carries no game knowledge (no price, fee, place, person or quest of the
// personal tests); his calls keep the first words the meter and the queue know; the comparison player is unchanged.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { llmPlayer, loadPlayerProfile, profileSystemPrompt, playerSystemPrompt, PLAYER_MECHANICS, PLAYER_PROFILES } from '../../tools/st_live/live/players.mjs';

const guide = {
    id: 'nutzer_profile_test', brief: 'Start a new Level-1 adventurer and play the game your way for about 80 inputs.', profile: 'user_v1',
    milestones: [{ id: 'creation_complete', goal: 'Create your character.' }, { id: 'open_run_duration', goal: 'Play on.' }],
    focus: ['registration fee consent at the Guild desk'], limits: { maxTurns: 82, maxMinutes: 300, sameFailure: 3 }, personas: [], openRun: { minTurns: 82 },
};
const view = { messages: [{ text: 'The clerk looks up from the ledger.', user: false }], hud: '', toasts: [] };
const queuePlayer = /You are a (?:human )?test player of "Avereth"/; // harness wafer-queue.mjs, budget_guard.mjs

// user_v2 (Phase 2 wave A): v1 after the profile fidelity of Phase 1 (eval/fidelity_N1.json), shorter inputs and controls
// "usually" pressed; everything else is v1's. user_v3 (Phase 2 wave B, Phase 3): v2 after the fidelity of the first long
// campaigns (wave A): shorter still, a control mostly without words, words never describe a control, three wordless control
// examples, length limit 160.
const PROFILES = ['user_v1', 'user_v2', 'user_v3'];

test('the profile loads and is checked (style, habits, setbacks, examples)', () => {
    for (const id of PROFILES) {
        const p = loadPlayerProfile(id);
        assert.equal(p.id, id);
        assert.ok(p.style.length && p.habits.length && p.setbacks.length && p.examples.length >= 10);
        assert.equal(p.maxChars, id === 'user_v3' ? 160 : 220);
        assert.deepEqual(p.provenance.holdout, ['User16', 'User24', 'User26']);
    }
    const [v1, v2, v3] = PROFILES.map((id) => loadPlayerProfile(id));
    assert.deepEqual(v2.examples, v1.examples);
    assert.deepEqual(v2.setbacks, v1.setbacks);
    assert.match(v2.style[0], /usually 4 to 10 words/);
    assert.ok(v2.habits.some((x) => /you usually press it instead of typing it out/.test(x)));
    // v3: v2's setbacks and commands; its examples are v2's plus three wordless controls, and no note names the control he presses
    assert.deepEqual(v3.setbacks, v2.setbacks);
    assert.equal(v3.commands, v2.commands);
    assert.match(v3.style[0], /usually 3 to 8 words/);
    assert.ok(v3.habits.some((x) => /most of the time you type nothing with it/.test(x) && /never describe a control/.test(x)));
    const wordless = v3.examples.filter((x) => !x.message);
    assert.equal(wordless.length, 4);
    assert.ok(v3.examples.every((x) => !/accept control/.test(x.note || '')));
    assert.deepEqual(v3.examples.filter((x) => x.message).map((x) => x.message), v2.examples.filter((x) => x.message).map((x) => x.message));
    const bad = path.join(PLAYER_PROFILES, '..', 'nonexistent_profile.json');
    assert.throws(() => loadPlayerProfile(bad), /no player profile/);
});

test('knowledge boundary: the profile names no price, fee, coin amount, place, person or quest of the personal tests', () => {
  for (const id of PROFILES) {
    const text = fs.readFileSync(path.join(PLAYER_PROFILES, `${id}.json`), 'utf8');
    const p = JSON.parse(text);
    const shown = JSON.stringify([p.style, p.habits, p.setbacks, p.commands, p.examples]);
    assert.doesNotMatch(shown, /\b\d+\s*(?:gold|silver|copper|gp|sp|cp)\b/i, 'no coin amount');
    assert.doesNotMatch(shown, /\b(?:one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty)\s+(?:gold|silver|copper)\b/i, 'no coin amount in words');
    assert.doesNotMatch(shown, /\b(?:silver|copper)\b/i, 'no coin kind of the old tests');
    for (const name of ['Alaric', 'Red', 'Mossback', 'Warrens', 'Catacombs', 'Glimmerdeep', 'Old Crown', 'Orchard', 'Verge', 'Paupers', 'Eel Weirs', 'Ossen', 'Dole', 'Doll', 'Mitre', 'Wasps', 'Goblin', 'Skeleton', 'Flame Lance', 'Arcane Wave'])
        assert.ok(!new RegExp(`\\b${name}\\b`, 'i').test(shown), `no ${name}`);
    // what the screen showed stands as a placeholder
    assert.ok(p.examples.some((x) => /<fee the clerk named>/.test(x.message)));
    assert.ok(p.examples.every((x) => !/registration fee is|costs? \d/i.test(x.situation)));
  }
});

test('his prompt: the profile, the brief and the screen rules; none of the comparison player\'s conventions or the guide\'s focus', () => {
    const p = loadPlayerProfile('user_v1');
    const sys = profileSystemPrompt(guide, p, { username: 'Kael', persona: 'Warrior: plain and quick.' });
    assert.match(sys, queuePlayer, 'the meter and the queue know his calls');
    assert.match(sys, /^You are a test player of "Avereth"/);
    for (const line of PLAYER_MECHANICS.split('\n')) assert.ok(!sys.includes(line), `no convention: ${line.slice(0, 60)}`);
    assert.doesNotMatch(sys, /GEAR|registration fee consent|WHAT THIS TEST LOOKS AT/);
    assert.match(sys, /Lowercase, also the word i\. No apostrophes/);
    assert.match(sys, /no prices, fees, places, people, quest solutions or enemies before the screen shows them/);
    assert.match(sys, /YOUR CHARACTER THIS GAME: Warrior: plain and quick\./);
    assert.ok(sys.includes(guide.brief));
    // Phase 1 (N1-G-41001-T1 #7): a press is a key in "hud", shown by its own example; the example parses as a decision
    assert.match(sys, /writing that you press something presses nothing/);
    const hudExample = JSON.parse(sys.split('\n').at(-1));
    assert.deepEqual(hudExample.hud, ['<key of the control as the screen lists it>']);
    assert.equal(hudExample.message, '');
    // the comparison player keeps its prompt
    const old = playerSystemPrompt({ ...guide, profile: undefined }, { username: 'Kael', persona: null });
    assert.ok(old.includes(PLAYER_MECHANICS));
});

test('the LLM player with a profile guide: profile prompt, its own next line and length rule; describe() names the profile', async () => {
    const bodies = [];
    const answers = ['{"message":"*i walk up to the counter and say* hello im kael and im here to register and i would like to know everything about the guild, its ranks, its contracts, the board, the halls in other cities, the history of the guild and who leads it and what the fee is and whether i can pay later and how long it takes","stop":false}',
        '{"message":"*i walk up to the counter and say* hello im kael and im here to register","milestone":"open_run_duration","stop":false}'];
    const player = llmPlayer({ guide, username: 'Kael', url: 'https://example.invalid/v1', model: 'mock',
        fetchImpl: async (_u, { body }) => { bodies.push(JSON.parse(body)); return Response.json({ choices: [{ message: { content: answers[bodies.length - 1] }, finish_reason: 'stop' }] }); } });
    assert.equal(player.describe().profile, 'user_v1');
    const d = await player.decide(view, { turn: 1, maxTurns: 82 });
    assert.equal(d.message, '*i walk up to the counter and say* hello im kael and im here to register');
    assert.equal(bodies.length, 2, 'a message over the profile\'s 220 characters is asked again once');
    assert.match(bodies[0].messages[0].content, queuePlayer);
    assert.match(bodies[0].messages[1].content, /NEXT: your next input\./);
    assert.doesNotMatch(bodies[0].messages[1].content, /GEAR/);
    assert.match(bodies[1].messages.at(-1).content, /You type short: one thing, usually under 15 words/);
});
