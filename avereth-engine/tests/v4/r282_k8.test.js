// .282 K8 – Reisechronologie, Dungeon-Roster und Ankunftskette (Patchplan .282 §4 K8; GPT-281-E2-01/02/03/04, E3-04,
// E8-04, E13-01/02). "until .281" marks a case red on 8d49ec3a.
//   (1) E13-01/02: the settlement line and the arrival card read the ordered chain of his reachable steps: a continued
//       journey to Blackgate is an arrival there; a refused later step keeps Blackgate; a halt before it gives none.
//   (2) E8-04: ENCOUNTER STANDING HERE names only the individuals standing at this place (not the dead, not those elsewhere).
//   (3) E2-02: an unproven claim of force is no way past the road halt (tests/v4/k279_gpt278.test.js plays the host path).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { characterOccasion } from '../../src/v4/settlement.js';
import * as Living from '../../src/v4/living.js';

const content = await loadProductContent();
const BLACKGATE = 'loc.blackgate';

test('(1) E13-01/02: the settlement line reads the ordered chain of reachable steps', async () => {
    const g = await campaign(content);
    const s = g.state();
    s.turn = s.creation?.turn != null ? s.creation.turn + 5 : 9; // not the first story turn
    const out = (resolutions, gos, pulse = null) => ({ kind: 'v4', resolutions, auth: { gos, ...(pulse ? { pulse } : {}) } });
    // the journey taken up again to Blackgate (journey.continue): an arrival there
    const cont = characterOccasion(s, content, out([{ seq: 1, type: 'journey.continue', status: 'authorized' }], [{ seq: 1, to: BLACKGATE, name: 'Blackgate' }]));
    assert.equal(cont?.town, BLACKGATE, 'until .281: no line for a continued journey (only a GO counted)');
    // GO to Blackgate, then a refused step: Blackgate stands
    const refused = characterOccasion(s, content, out([{ seq: 1, type: 'go', status: 'authorized' }, { seq: 2, type: 'go', status: 'refused' }], [{ seq: 1, to: BLACKGATE, name: 'Blackgate' }]));
    assert.equal(refused?.town, BLACKGATE, 'until .281: the refused last step took the line away');
    // a halt on the leg to Blackgate: none; a halt on a later leg after Blackgate: Blackgate
    assert.equal(characterOccasion(s, content, out([{ seq: 1, type: 'go', status: 'authorized' }], [{ seq: 1, to: BLACKGATE, name: 'Blackgate' }], { halt: true, leg: 1 })), null);
    const after = characterOccasion(s, content, out([{ seq: 1, type: 'go', status: 'authorized' }, { seq: 2, type: 'go', status: 'authorized' }],
        [{ seq: 1, to: BLACKGATE, name: 'Blackgate' }, { seq: 2, to: 'loc.alderwatch', name: 'Alderwatch', halt: 'road' }], { halt: true, leg: 2 }));
    assert.equal(after?.town, BLACKGATE, 'until .281: any halt of the message took the line away');
});

test('(2) E8-04: ENCOUNTER STANDING HERE names only the individuals standing at this place', () => {
    const s = { entities: { a: { name: 'Rat A', status: 'alive', profile: { hp: 12 } }, b: { name: 'Rat B', status: 'alive', profile: { hp: 7 }, left: { at: 'loc.other' } }, c: { name: 'Rat C', status: 'dead' } }, encounter: null };
    const slot = { entities: ['a', 'b', 'c'] };
    const all = Living.encounterRoster(s, slot);
    assert.match(all, /Rat B/);
    const here = Living.encounterRoster(s, slot, ['a']);
    assert.match(here, /Rat A/);
    assert.doesNotMatch(here, /Rat B|Rat C/, 'until .281: the whole slot (B elsewhere, C dead) was named as standing here');
});
