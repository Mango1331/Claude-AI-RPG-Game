// LOC-01 (Mechanik-Naturtest 10.12.2026, Phase 3; M3-M-32051 on K4, Mage): "I take the wolf cull notice to the clerk and
// ask her to mark it to me" (#6) – the reply let the Guild door out, through the west gate and onto the verge. The report's
// place line put him there (alaric_here); with no way of his this turn it snapped back to the Guild hall (§13.7.3, right),
// but silently: the verge is a site of the town as the hall is, and only a place of another settlement or area raised the
// overreach notice. Story and state stayed apart for four inputs (#7–#9 booked "within Adventurers' Guild hall", a stealth
// roll against the clerk at the stream), until his own way out in #10. Now a place outside the one he stands at, in his
// settlement or area too, is a place the reply took him to: the notice he sees ("OVERREACH … it was not applied") and the
// narrator's correction of the next turn, as for a place elsewhere. A place inside the one he stands at (a room of the
// hall, a house of the town he is in) is no change, as before; nothing is booked either way.
// Natural cases (the original answers, replayed): M3-M-32051 #6 (verge), M3-M-32045 #38 and #39 (the Academy, after "heading
// for the academy" was a noted goal), M3-W-32041 #28 (out of the Guild hall to the gate fork, after accepting a contract).
// Corpus (13 snapped place lines in 652 replies of Phases 1 and 3 and the first two counter-probes): before, 8 were silent; now 3 (each a
// place inside the one he stood at). "until K10" marks a red case.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const fx = (id) => `tests/replay/fixtures/mechnt/${id}.json.gz`;
const noted = (r) => r.replyEvents.filter((e) => e.t === 'overreach.noted').map((e) => e.d);
const snaps = (r) => r.replyEvents.filter((e) => e.t === 'extract.applied').flatMap((e) => e.d.snaps || []).filter((x) => x.type === 'place.reported');
const shown = (r) => r.chat.at(-1).extra?.display_text || '';

test('LOC-01 M3-M-32051 #6: the reply walked him out of the Guild hall to the verge; not applied, and now said so', async () => {
    const r = await replayTurn(E, fx('M3-M-32051'), 6, { reply: true });
    assert.deepEqual(r.errors, []);
    assert.equal(r.after.scene.at, 'loc.alderwatch.guild_hall', 'he stays where he is (§13.7.3)');
    assert.equal(snaps(r).length, 1);
    // until K10: no notice (the verge is a site of Alderwatch as the hall is)
    assert.deepEqual(noted(r), [{ kind: 'travel', what: 'the reply took Alaric to public roadside verge outside Alderwatch without a step of his' }]);
    assert.match(shown(r), /OVERREACH — the reply decided for Alaric what he had not decided \(the reply took Alaric to public roadside verge outside Alderwatch without a step of his\); it was not applied/);
});

test('LOC-01 M3-M-32045 #38/#39 and M3-W-32041 #28: the Academy and the gate fork, places of the same town, are said', async () => {
    for (const [id, t, place] of [['M3-M-32045', 38, 'Academy of the Second Foundation'], ['M3-M-32045', 39, 'Academy of the Second Foundation'],
        ['M3-W-32041', 28, 'the Ashgate (gate towers and west arch out of Ashbridge)']]) {
        const r = await replayTurn(E, fx(id), t, { reply: true });
        assert.deepEqual(r.errors, [], `${id} #${t}`);
        assert.equal(r.after.scene.at, r.before.scene.at, `${id} #${t}: nothing booked`);
        assert.deepEqual(noted(r).map((d) => d.what), [`the reply took Alaric to ${place} without a step of his`], `${id} #${t}`);
    }
});

test('LOC-01 guard: a place inside the one he stands at is no change (M1-A-31001 #5: a tavern of Glassmere while he is in Glassmere)', async () => {
    const r = await replayTurn(E, fx('M1-A-31001'), 5, { reply: true });
    assert.deepEqual(r.errors, []);
    assert.equal(snaps(r).length, 1, 'the line still snaps');
    assert.deepEqual(noted(r), []);
});

test('LOC-01 guard: his own way to a place of the town is booked, no notice (M3-M-32051 #10); the reply\'s own overreach line stays the only one (M3-W-32041 #10)', async () => {
    let r = await replayTurn(E, fx('M3-M-32051'), 10, { reply: true });
    assert.equal(r.before.scene.at, 'loc.alderwatch.guild_hall');
    assert.equal(r.after.scene.at, 'loc.alderwatch.verge');
    assert.deepEqual(noted(r), []);
    r = await replayTurn(E, fx('M3-W-32041'), 10, { reply: true });
    assert.equal(noted(r).length, 1);
    assert.match(noted(r)[0].what, /^the reply has Alaric set off from the Guild hall and walk to the Fletcher Weir smithy/);
});
