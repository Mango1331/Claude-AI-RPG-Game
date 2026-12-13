// Nutzertest Phase 2 CMD-01 (N2-W-42001-T1 #27, Warrior, user profile): after the fight the screen said "POSSIBLE PASSIVE
// — Boar-Grounded Resolve … not his yet: accept or decline it (#passives)". He typed "#passives accept": #passives only
// shows the list (src/commands.js), the word "accept" was passed over in silence, nothing was booked; he believed the
// Passive taken, the offer stayed open to the end of the run. An offered Passive or Skill is taken in his own words (the
// planner's development.accept / passive.accept).
// CMD-01: the hint says so ("accept or decline it in his own words (#passives shows it)"); an answer word after a list
// command is answered: NOTHING BOOKED, the command only shows, and the way to take or decline it. Nothing is booked by it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N2-W-42001-T1.json.gz';
const E = await engineAt(root);
const { runCommands } = await import(pathToFileURL(root + 'src/commands.js'));

// User29 P16 (E5, Fachplan §6 P16): "#passives accept" is now the answer itself, outside a fight, through the story's
// handler (src/v4/native_actions.js): with the one Passive offered, #27 books Boar-Grounded Resolve as he meant it, with
// no model call, no time and no PULSE. The list without an answer word and the list in a fight keep "NOTHING BOOKED".
test('CMD-01 / U29 P16 N2-W-42001-T1 #27: "#passives accept" with the one offered Passive books it at once, no time, no PULSE', async () => {
    const t = await replayTurn(E, RUN, 27, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.deepEqual(t.events.map((e) => e.t), ['turn.begun', 'cmd.interpreted', 'passive.defined', 'passive.gained', 'growth.decided', 'decision.closed', 'cmd.resolved', 'outcome.recorded']);
    const panel = E.host.rec(t.chat[t.index]).command.panels.join('\n');
    // User29 P30 (AP5): the panel speaks to the player; the record keeps the narrator's line
    assert.match(panel, /^\[SYSTEM \/\/ PASSIVE\]\nNeue Passive: Boar-Grounded Resolve \(Rare\) · in a fight at 50% HP or less, DEF \+4, physical damage taken -10% · Passiv-Plätze 1\/4$/);
    assert.match(t.events.at(-1).d.outcome.actions[0], /^1\. NEW PASSIVE — Boar-Grounded Resolve \(Rare\)/);
    assert.equal(t.after.clock.minute, t.before.clock.minute);
    assert.deepEqual(t.after.decisions.filter((d) => d.kind === 'passive'), []);
});

test('CMD-01 guard: the list commands without an answer word are unchanged; an answer word the list cannot take names the way', async () => {
    const t = await replayTurn(E, RUN, 27, { reply: false });
    const plain = runCommands(t.before, E.content, '#passives');
    assert.doesNotMatch(plain.panels.join('\n'), /NOTHING BOOKED/);
    const no = runCommands(t.before, E.content, '#passives decline');
    assert.match(no.panels.join('\n'), /NOTHING BOOKED — this list only shows them\. Outside a fight, answer an offered Passive with #passives accept <offer>.+#passives decline <offer>/);
    assert.deepEqual(no.events, []);
    assert.doesNotMatch(runCommands(t.before, E.content, '#skills').panels.join('\n'), /NOTHING BOOKED/);
    assert.match(runCommands(t.before, E.content, '#skills accept').panels.join('\n'), /#skills only shows them/);
});
