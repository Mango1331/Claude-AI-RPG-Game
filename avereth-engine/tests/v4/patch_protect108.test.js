// Build .108 (review of .107): a forced relocation stands only on narration that moves ALARIC, to the place the
// arrival names; spoken words in single quotes, a memory introduced earlier in the sentence and contracted modals are
// no event; "'d" is "had" before a past participle and "would" otherwise.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)

const content = await loadProductContent();
const fixtures = JSON.parse(fs.readFileSync(new URL('./fixtures/batch2_trade_people.json', import.meta.url)));
// Blackwater Landing, no GO authorised this turn; the Ashbridge gate guard elsewhere
const base = () => structuredClone(fixtures['005_121'].state);
const world = (deltas, prose) => applyWorld(base(), content, { scene: 'here', expected: {}, deltas }, { prose, msg: 500 });
const moved = (r) => r.events.filter((e) => e.t === 'scene.moved').map((e) => e.d.at);
const GAP = 'loc.the_gap_in_the_rocks';
const FERRY = 'loc.corlin.the_ferrymans';
const arrive = (forced_by, at = GAP) => ({ seq: 1, type: 'arrive', at, with: null, forced_by });
// Arch-P3/4 (§13.4.3, §13.8): arrive.forced_by relocation and its language evidence check (narration_evidence
// forcedRelocation) are removed; the recorded arrive at a known place converts to no line (tools/extract_adapter.mjs). A
// move of Alaric the story tells without a step of his own is never booked, whatever the sentence says.
// old (stays): no move, the arrive refused (no_go) → new: no move, nothing to refuse (no arrive line)
const stays = (prose, quote, why, at = GAP) => test(`protect108: no relocation — ${why}`, () => {
    const r = world([arrive(quote, at)], prose);
    assert.deepEqual(moved(r), [], why);
    assert.deepEqual(r.rejected.map((x) => x.rule), []);
});
// old (goes): 'protect108: relocation stands — …' booked the forced move → new (renamed): the same story move is not
// booked, nothing refused
const goes = (prose, quote, why, at = GAP) => test(`protect108: a story relocation without his own step is not booked — ${why}`, () => {
    const r = world([arrive(quote, at)], prose);
    assert.deepEqual(moved(r), [], why);
    assert.deepEqual(r.rejected, []);
});

// the five reproduced gaps of .107
stays("The guard grabbed Alaric's sleeve but kept him at the doorway.", "The guard grabbed Alaric's sleeve but kept him at the doorway", 'a grab that keeps him where he is');
stays('He remembered the night, when the guards dragged him to the gap in the rocks.', 'when the guards dragged him to the gap in the rocks', 'a memory introduced before the comma');
stays("'I'll drag you to the gap in the rocks,' the guard threatened.", "I'll drag you to the gap in the rocks", 'a threat in straight single quotes');
stays('‘I’ll drag you to the gap in the rocks,’ the guard threatened.', 'I’ll drag you to the gap in the rocks', 'a threat in typographic single quotes');
stays('A portal shimmered in the corner of the landing.', 'A portal shimmered in the corner of the landing', 'a portal that moves nobody');
stays('The watch arrested him on the landing and questioned him there.', 'The watch arrested him on the landing', 'an arrest where he stands');
// contractions
stays('Corr nodded grimly. They’ll haul him to the gap in the rocks.', 'They’ll haul him to the gap in the rocks', "a contracted will ('ll) in narration");
stays('The smugglers grinned; they’d haul him to the gap in the rocks.', 'they’d haul him to the gap in the rocks', "'d as would");
goes('By the time he woke, they’d carried him to the gap in the rocks.', 'they’d carried him to the gap in the rocks', "'d as had before a past participle");
goes('By the time he woke, they’d already carried him to the gap in the rocks.', 'they’d already carried him to the gap in the rocks', "'d as had across an adverb");
// whose movement
stays('The flood swept the cart downstream to the gap in the rocks.', 'The flood swept the cart downstream to the gap in the rocks', 'a thing is moved, not Alaric');
stays('Two men dragged the merchant to the gap in the rocks while he watched.', 'Two men dragged the merchant to the gap in the rocks', 'another person is moved');
// where to
stays('Two men seized him and dragged him to the Ferryman’s.', 'Two men seized him and dragged him to the Ferryman’s', 'the narrated destination is another place than the arrival');
goes('Two men seized him and dragged him to the Ferryman’s.', 'Two men seized him and dragged him to the Ferryman’s', 'the narrated destination is the arrival', FERRY);
// controls that must not be lost
goes('A wall of brown water tore him from the landing and swept him downstream to the gap in the rocks.', 'swept him downstream to the gap in the rocks', 'a flood');
goes('Before he could react, two men seized him and dragged him through the reeds to the gap in the rocks.', 'two men seized him and dragged him through the reeds', 'an abduction after its own leading clause');
goes('The planks gave way under him and he tumbled into the gap in the rocks.', 'The planks gave way under him', 'a collapse whose fall the sentence goes on to tell');
goes('A portal opened beneath him and swallowed him.', 'A portal opened beneath him and swallowed him', 'a portal that takes him, no destination told');

test('protect108: an explicit known-person entry uses state even when its audit quote describes a future action', () => {
    const r = world([{ seq: 1, type: 'enter', who: 'npc.npcgate_guard', evidence: 'The gate guard’ll come down to the landing later' }], 'Corr shrugged. The gate guard’ll come down to the landing later.');
    assert.deepEqual(r.events.filter((e) => e.t === 'scene.entered').map((e) => e.d.id), ['npc.npcgate_guard']);
    assert.deepEqual(r.rejected.map((x) => x.rule), []);
});
