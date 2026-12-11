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

test('CMD-01 N2-W-42001-T1 #27: "#passives accept" shows the list and says that nothing was booked and how he takes it', async () => {
    const t = await replayTurn(E, RUN, 27, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.deepEqual(t.events, [], 'the command books nothing');
    const panel = E.host.rec(t.chat[t.index]).command.panels.join('\n');
    assert.match(panel, /POSSIBLE PASSIVE — Boar-Grounded Resolve/);
    assert.match(panel, /NOTHING BOOKED — #passives only shows them\. To take an offered Passive, say it in his own words/);
    assert.deepEqual(t.after.pending?.decisions ?? null, t.before.pending?.decisions ?? null, 'the offer stays as it was');
});

test('CMD-01 guard: the list commands without an answer word are unchanged; "decline" names the way to decline', async () => {
    const t = await replayTurn(E, RUN, 27, { reply: false });
    const plain = runCommands(t.before, E.content, '#passives');
    assert.doesNotMatch(plain.panels.join('\n'), /NOTHING BOOKED/);
    const no = runCommands(t.before, E.content, '#passives decline');
    assert.match(no.panels.join('\n'), /To decline an offered Passive, say it in his own words/);
    assert.deepEqual(no.events, []);
    assert.doesNotMatch(runCommands(t.before, E.content, '#skills').panels.join('\n'), /NOTHING BOOKED/);
    assert.match(runCommands(t.before, E.content, '#skills accept').panels.join('\n'), /#skills only shows them/);
});
