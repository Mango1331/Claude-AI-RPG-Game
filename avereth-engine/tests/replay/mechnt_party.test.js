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

// PARTY-02 (M3-R-32061 #32, Rogue, K12): the adventurer at the Mill Road (npc.mudcoat_woman, no name of her own) joined
// his party and the panel said "null joined the party."; every party line now names a nameless person by the label the
// story gives them, as the rest of the engine does (knowledge.js anyLabel). The fixture leaves out the run's last call, the
// takeover retry of turn 45, whose message was never sent (HUD-11).
const R61 = 'tests/replay/fixtures/mechnt/M3-R-32061.json.gz';
const t32 = await replayTurn(E, R61, 32, { reply: false });
const WOMAN = 'npc.mudcoat_woman';
const answer = (decision) => async (messages) => ({ content: JSON.stringify({ invitation: JSON.parse(messages[1].content).invitation, who: WOMAN, decision }), call: null });

test('PARTY-02 M3-R-32061 #32: the nameless adventurer joins as "The adventurer", not "null"; she declines the same way', async () => {
    assert.equal(t32.before.entities[WOMAN].name, null);
    const yes = await partyControl(t32.before, E.content, { act: 'invite', ref: WOMAN, source: 'come along', revision: 1 }, answer('accept'));
    assert.deepEqual(yes.command.panels, ['[SYSTEM // PARTY]\nThe adventurer joined the party.']);
    assert.ok(yes.events.some((e) => e.t === 'party.member' && e.d.who === WOMAN));
    const no = await partyControl(t32.before, E.content, { act: 'invite', ref: WOMAN, source: 'come along', revision: 1 }, answer('decline'));
    assert.deepEqual(no.command.panels, ['[SYSTEM // PARTY]\nThe adventurer declined the invitation.']);
});

test('PARTY-02 M3-W-32057 #65: the nameless broker declines as "The broker …", not "null"', async () => {
    const ask = async (messages) => ({ content: JSON.stringify({ invitation: JSON.parse(messages[1].content).invitation, who: 'npc.exchange_broker', decision: 'decline' }), call: null });
    assert.equal(t65.before.entities['npc.exchange_broker'].name, null);
    const out = await partyControl(t65.before, E.content, { act: 'invite', ref: 'npc.exchange_broker', source: 'come with me', revision: 1 }, ask);
    assert.match(out.command.panels[0], /^\[SYSTEM \/\/ PARTY\]\nThe broker[^\n]* declined the invitation\.$/);
});

test('PARTY-02 guard: a person with a name keeps it (M3-R-32061 #32, Marga the Guild clerk declines as Marga)', async () => {
    const ask = async (messages) => ({ content: JSON.stringify({ invitation: JSON.parse(messages[1].content).invitation, who: 'npc.p_clerk', decision: 'decline' }), call: null });
    const out = await partyControl(t32.before, E.content, { act: 'invite', ref: 'npc.p_clerk', source: 'come along', revision: 1 }, ask);
    assert.deepEqual(out.command.panels, ['[SYSTEM // PARTY]\nMarga declined the invitation.']);
});
