// node d2-suchort.mjs /pfad/zur/avereth-engine (0f3ef322)
// Verwendet die archivierte U26-Kampagne und lokal vorgegebene Befehle/Antworten.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = pathToFileURL(resolve(process.argv[2] || '.') + '/');
const file = (path) => new URL(path, root);
const { content, playTurn, PLAN, EXTRACT } = await import(file('tests/helpers/movement_chain.js'));
const { foldChat } = await import(file('src/host.js'));
const { playerTurnV4 } = await import(file('src/v4/turn.js'));
const { searchSought } = await import(file('src/v4/pulse.js'));
const fixture = JSON.parse(gunzipSync(readFileSync(file('tests/v4/fixtures/user26_286_originals.json.gz'))));
const prefix = fixture.chat.slice(0, 23);
const start = foldChat(prefix).state;
const culvert = 'loc.ashbridge.verge.culvert_where_the_ditch_deepens';
const verge = 'loc.ashbridge.verge';
const hall = 'loc.ashbridge.guild_hall';
const species = 'ditch serpents';
assert.equal(start.scene.at, culvert);
assert.equal(JSON.parse(readFileSync(file('package.json'))).version, '4.3.0-c.6.6.287');

// Für die Gegenrichtung spielt jede Alternative denselben Rückweg zur Gilde.
// Die zweite gibt dort den Vertrag auf. Beide Zustände ergeben sich vollständig aus gebuchten Events.
const hunt = 'quest.thin_the_ditch_serpents_by_the_verge';
async function returnToHall(abandon) {
    const go = 'I go to the guild hall';
    const giveUp = 'I give up my ditch serpent contract at the desk';
    const evidence = 'Alaric walked back into the guild hall';
    const commands = [{ seq: 1, type: 'go', to: hall, quote: go }];
    if (abandon) commands.push({ seq: 2, type: 'quest.abandon', quest: hunt, quote: giveUp });
    const input = commands.map((c) => c.quote).join(' and ');
    const prose = evidence + (abandon ? ' and gave up the ditch serpent contract at the desk.' : '.');
    const t = await playTurn(prefix, input, prose, {
        plan: [PLAN(commands)],
        extract: [EXTRACT({ scene: hall, expected: { 1: { arrived: true } }, deltas: [
            { seq: 1, type: 'arrive', at: hall, evidence, open: true, forced_by: null, with: null, realizes: null, step: null },
        ] })],
    });
    const { state, errors } = foldChat(t.chat);
    assert.deepEqual(errors, []);
    assert.equal(state.scene.at, hall);
    assert.equal(state.quests[hunt].status, abandon ? 'abandoned' : 'active');
    return { state, next: t.chat.length };
}
const retained = await returnToHall(false);
const abandoned = await returnToHall(true);

function sample(name, state, destination, focus, msg) {
    const commands = [];
    if (destination) commands.push({ seq: 1, type: 'go', to: destination, quote: 'I walk to ' + state.places[destination].name });
    if (focus) commands.push({ seq: commands.length + 1, type: 'activity', kind: 'search', what: focus, quote: 'I search for ' + focus });
    const input = commands.map((c) => c.quote).join(' and ');
    const { outcome } = playerTurnV4(state, content, input, { c: true, msg, commands });
    const place = destination || state.scene.at;
    const pulse = outcome.auth.pulse;
    const check = outcome.search_checks[0];
    if (focus) {
        assert.equal(check.at, place);
        assert.equal(check.success, true);
        assert.equal(check.roll, 6);
        if (destination) assert.equal(outcome.conditionals.find((c) => c.kind === 'search').at, place);
    }
    return { name, from: state.scene.at, to: place, huntStatus: state.quests[hunt].status, roll: check?.roll ?? null,
        searchAt: check?.at ?? null, heldAt: outcome.conditionals.find((c) => c.kind === 'search')?.at ?? null,
        populationAtSearch: focus ? searchSought(state, content, focus, place).map((p) => p.population) : [],
        sought: (pulse.sought || []).map((p) => p.population), pulseRolled: pulse.rolled, reason: pulse.reason ?? null };
}
const rows = [
    sample('culvert_to_hall_search_serpents', start, hall, species, prefix.length),
    sample('culvert_to_hall_only', start, hall, null, prefix.length),
    sample('culvert_to_hall_search_slate', start, hall, 'loose slate', prefix.length),
    sample('culvert_search_here', start, null, species, prefix.length),
    sample('hall_to_culvert_active_hunt', retained.state, culvert, species, retained.next),
    sample('hall_to_culvert_abandoned_hunt', abandoned.state, culvert, species, abandoned.next),
];
assert.deepEqual(rows.map((r) => [r.populationAtSearch, r.sought, r.pulseRolled, r.reason]), [
    [[], [verge], false, 'sought'], [[], [], true, null], [[], [], true, null],
    [[verge], [verge], false, 'sought'], [[verge], [verge], false, 'sought'], [[verge], [], true, null],
]);
console.log(JSON.stringify({ product: '0f3ef322', prefix: 'U26 M0–M22', rows }, null, 2));
