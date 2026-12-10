// Mechanik-Naturtest 10.12.2026, PARTY-01 (M3-W-32057 #75–#82, Warrior, K9): Alaric asked the starving wolf pup at the
// quarry to come along (#75: "come along, if you'll have me"); the planner sent party invite for mon.c_quarry_pup, a
// creature. The party only takes people, and the answer was "Select one identified companion or current offer." for the
// invitation and the four tries after it, so the player could not tell why nothing happened. A present creature named
// in a party request is now refused with its reason; a person is handled as before, and an unknown name keeps the old
// answer.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { partyControl } from '../../src/v4/party_actions.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const W57 = 'tests/replay/fixtures/mechnt/M3-W-32057.json.gz';
const E = await engineAt(root);
const PUP = 'mon.c_quarry_pup';
const t75 = await replayTurn(E, W57, 75, { reply: false });
const t65 = await replayTurn(E, W57, 65, { reply: false });
const panels = (r) => E.host.rec(r.chat[r.index])?.command?.panels || [];
const noCall = async () => { throw new Error('no model call expected'); };

test('PARTY-01 M3-W-32057 #75: the invitation of the wolf pup says that only people join the party, and changes nothing', () => {
    assert.deepEqual(t75.errors, []);
    assert.equal(t75.action, 'panels');
    assert.deepEqual(panels(t75), ['[SYSTEM // PARTY]\nThe half-grown starving wolf pup of the pine is a creature, not a person: only people join the party. Nothing changed.']);
    assert.deepEqual(t75.events.filter((e) => /^party\./.test(e.t)), []);
    assert.deepEqual(t75.after.party || {}, t75.before.party || {});
    assert.equal(t75.after.entities.pc.sheet.gold, t75.before.entities.pc.sheet.gold);
});

test('PARTY-01 guard: an unknown name keeps the old answer; the creature is named by its id or its label alike', async () => {
    const say = async (ref) => (await partyControl(t75.before, E.content, { act: 'invite', ref, source: 'come along', revision: 1 }, noCall)).command.panels;
    assert.deepEqual(await say('npc.nobody_here'), ['[SYSTEM // PARTY]\nSelect one identified companion or current offer.']);
    assert.match((await say(PUP))[0], /wolf pup of the pine is a creature, not a person/);
    assert.match((await say('the half-grown starving wolf pup of the pine'))[0], /is a creature, not a person/);
});

test('PARTY-01 guard M3-W-32057 #65: a present person is still invited (the partner is asked), not refused as a creature', async () => {
    let asked = 0;
    const ask = async () => { asked += 1; return '{"decision":"decline"}'; };
    const out = await partyControl(t65.before, E.content, { act: 'invite', ref: 'npc.exchange_broker', source: 'come with me', revision: 1 }, ask);
    assert.equal(asked, 1);
    assert.doesNotMatch(out.command.panels.join('\n'), /creature, not a person|Select one identified companion/);
});
