// .282 K12 – hint slot, PULSE motifs, start city (Patchplan .282 §4 K12; A-klein E10-04 and E3-C mandatory; Nr. 8/9/10/12/15,
// one die, chance/kind/PULSE distribution, no mandatory slot, no extra call, switch hintSlot kept).
// - E10-04: a population known only from dead (historical) individuals gives a neutral motif, never "harmless … do not
//   attack" (no statement about how new ones behave).
// - E10-05: motifOf counts what the reply makes happen: an ordinary arrival (its place, the people met there) and an
//   unchanged re-booking of a thread are no incident: no motif.
// - E10-06: the motif line steps back only for the hint actually chosen (a diagnostic anchor beside another hint is not it).
// - E10-01/E11-04 rest: an occasion's version is its content: an unchanged update or an identical note stays locked.
// - E11-05: a locked planned person gives way to a free one.
// - E3-C (ENT-380): the start city once, compactly (specialty, landmark, custom), no first visit, no new visit count.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { anchorFor, motifLine, HINT_SOURCES, hintLocked, hintIdentity } from '../../src/v4/hint_slot.js';
import { motifOf } from '../../src/v4/pulse.js';
import { characterLine, characterOccasion } from '../../src/v4/settlement.js';
import { clone } from '../../src/util.js';

const content = await loadProductContent();
const REALM = 'realm.valedorn_crown';
const WOOD = 'loc.r282_wood', GLADE = 'loc.r282_wood.glade';
// ADAPTED (Arch-P3, area model): the population hangs on its area (populations) and is named by its key (area#species);
// a creature is of it by its habitat and species
const BOARS = `${WOOD}#wild boar`;
function wood(s) {
    s.places[WOOD] = { id: WOOD, name: 'Hartwood', kind: 'wilderness', parent: REALM, realm: REALM, tags: [], populations: [{ species: 'wild boar', anchor: 'boar', levels: [4, 7] }] };
    s.places[GLADE] = { id: GLADE, name: 'Oak glade', kind: 'site', parent: WOOD, realm: REALM, tags: [] };
    s.scene.at = GLADE;
    return s;
}
const boar = (id, status, threat = false) => ({ id, kind: 'creature', name: null, species: 'wild boar', descriptors: ['wild boar'], status, threat, habitat: WOOD, life_stage: 'adult', created: { turn: 1, minute: 0 } });
/** The population labels an open window of this kind offers, over every roll. */
function populationLabels(s, kind) {
    const out = new Set();
    for (let r = 0; r < 1; r += 0.01) {
        const a = anchorFor(s, { open: true, kind, frame: 'wild', at: GLADE, exposure: 'scene', roll: r });
        if (a?.type === 'population') out.add(a.label);
    }
    return [...out];
}

test('E10-04 (A-klein): one dead boar that was harmless is no "harmless … do not attack": a neutral motif; a living harmless one keeps it', async () => {
    const s = wood(clone((await campaign(content)).state()));
    s.entities['mon.r282_boar'] = boar('mon.r282_boar', 'dead');
    const dead = populationLabels(s, 'meeting');
    assert.ok(dead.length, 'the population stays a candidate');
    assert.ok(dead.every((l) => !/harmless|do not attack/.test(l)), `until .282: "the harmless wild boar of Hartwood (they do not attack)": ${dead}`);
    assert.match(dead[0], /^the wild boar known around Hartwood/);
    // protection: a living one the record shows harmless
    s.entities['mon.r282_boar2'] = boar('mon.r282_boar2', 'alive');
    assert.ok(populationLabels(s, 'meeting').some((l) => /harmless wild boar of Hartwood \(they do not attack\)/.test(l)));
    // a hostile one known: never in a meeting
    const h = wood(clone((await campaign(content)).state()));
    h.entities['mon.r282_boar3'] = boar('mon.r282_boar3', 'alive', true);
    assert.deepEqual(populationLabels(h, 'meeting'), []);
});

test('E10-05: an ordinary arrival (Market Square, a carter there) and an unchanged thread are no incident; a new matter is', async () => {
    const s = clone((await campaign(content)).state());
    const arrival = [
        { t: 'scene.moved', d: { at: 'loc.r282_market', location: 'loc.alderwatch', place: 'Market Square' } },
        { t: 'place.created', d: { place: { id: 'loc.r282_market', name: 'Market Square', kind: 'site', parent: 'loc.alderwatch' } } },
        { t: 'entity.created', d: { entity: { id: 'npc.r282_carter', kind: 'npc', descriptors: ['carter'], name: null } } },
    ];
    assert.equal(motifOf(s, arrival, s), null, 'until .282: "Market Square"');
    const old = { id: 'thread.t1.1', kind: 'mystery', text: 'Lights over the moor', status: 'open' };
    const before = { ...s, threads: { 'thread.t1.1': old } };
    assert.equal(motifOf(s, [{ t: 'thread.set', d: { thread: { ...old, updated: { turn: 9 } } } }], before), null, 'until .282: an unchanged re-booking was the motif');
    assert.deepEqual(motifOf(s, [{ t: 'thread.set', d: { thread: { ...old, text: 'Lights over the moor, and a bell' } } }], before), { text: 'Lights over the moor, and a bell', ref: 'thread:thread.t1.1' });
    // protection: a creature that turns up on the way is an incident, arrival or not
    const wolf = { t: 'entity.created', d: { entity: { id: 'mon.r282_wolf', kind: 'creature', species: 'grey wolf', descriptors: ['grey wolf'] } } };
    assert.equal(motifOf(s, [...arrival, wolf], s)?.text, 'grey wolf');
});

test('E10-06: the motif line steps back for the hint actually chosen, not for a diagnostic anchor beside another hint', async () => {
    const s = wood(clone((await campaign(content)).state()));
    s.pulse = { v: 1, misses: 0, recent: [{ turn: s.turn - 2, frame: 'wild', kind: 'trace', motif: 'wild boar', motif_ref: `population:${BOARS}` }] };
    const w = { open: true, kind: 'trace', frame: 'wild', exposure: 'scene', anchor: { type: 'population', ref: BOARS } };
    assert.equal(motifLine(s, w), null, 'the window\'s own evidence: the same matter');
    assert.equal(motifLine(s, w, { type: 'anchor', id: BOARS }), null, 'its hint is that evidence');
    assert.match(motifLine(s, w, { type: 'thread', id: 'thread.t7.1' }) || '', /wild boar/, 'until .282: null although the hint chosen is another matter');
});

test('E10-01/E11-04: an unchanged update of a matter and an identical note keep the version (locked once offered); new words are a new one', async () => {
    const s = wood(clone((await campaign(content)).state()));
    const t = { id: 'thread.t1.1', kind: 'mystery', text: 'Snapped snares along the brook', status: 'open', since: { turn: 1, minute: 0 }, updated: { turn: 1, minute: 0 }, at: GLADE };
    s.threads = { 'thread.t1.1': t };
    const q = { window: { open: true, kind: 'trace', frame: 'wild', roll: 0.01 }, exposure: 'scene', presentIds: [], place: GLADE, to: null };
    const key = () => HINT_SOURCES.B[1](s, content, q)[0].key;
    const k1 = key();
    s.hint_recent = { [hintIdentity(k1)]: { key: k1 } };
    s.threads['thread.t1.1'] = { ...t, updated: { turn: 12, minute: 900 } };
    assert.equal(key(), k1, 'until .282: "@12", offered again');
    assert.ok(hintLocked(s, key()));
    s.threads['thread.t1.1'] = { ...t, text: 'Snapped snares; the trapper went upstream', updated: { turn: 13, minute: 950 } };
    assert.notEqual(key(), k1, 'new words: a new version');
});

test('E11-05: a planned person whose occasion is locked gives way to a free one (Maren locked, Dole offered)', async () => {
    const s = clone((await campaign(content)).state());
    const town = s.scene.location, here = s.scene.at;
    const mk = (id, name) => { s.entities[id] = { id, kind: 'npc', name, descriptors: ['miller'], traits: '', status: 'alive', created: { turn: 1, minute: 0 }, template: 'commoner', card: {}, at: town }; };
    mk('npc.r282_maren', 'Maren'); mk('npc.r282_dole', 'Dole');
    for (const id of ['npc.r282_maren', 'npc.r282_dole']) s.memories.push({ id: `m.${id}`, text: `{pc} and ${id} shared a hard moment`, who: ['pc', id], importance: 7, turn: 1, minute: 10 });
    const day = Math.floor(s.clock.minute / 1440) * 1440;
    s.threads = { 'thread.t3.1': { id: 'thread.t3.1', kind: 'plan', text: 'Maren means to be at the verge this evening', status: 'open', who: ['npc.r282_maren'], at: here, recall_at: here,
        window: { day: 1, part: 'evening', from: day + 18 * 60, to: day + 22 * 60 }, mode: 'concrete', since: { turn: 1, minute: 0 }, updated: { turn: 1, minute: 0 } } };
    const q = { window: { open: true, kind: 'meeting', frame: 'street', roll: 1 }, exposure: 'scene', presentIds: [], place: here, to: null, minute: day + 19 * 60 };
    const free = HINT_SOURCES.B[2](s, content, q);
    assert.deepEqual(free.map((h) => h.id), ['npc.r282_maren'], 'the plan prefers Maren while she is free');
    s.hint_recent = { [hintIdentity(free[0].key)]: { key: free[0].key } };
    // once she is locked, Dole is offered (until .282: Maren again, removed as locked afterwards: nothing)
    const after = HINT_SOURCES.B[2](s, content, q).filter((h) => !hintLocked(s, h.key));
    assert.deepEqual(after.map((h) => h.id), ['npc.r282_dole']);
});

test('E3-C (ENT-380): the start city once, compactly in the first story turn; later arrivals the short form; first visits elsewhere unchanged', async () => {
    const g = await campaign(content);
    const s = g.state();
    const town = s.scene.location;
    const ch = content.locations.get(town)?.character;
    assert.ok(ch, 'Alderwatch has a character');
    const occ = { town, first: false, why: 'start', intro: true };
    assert.equal(characterLine(s, content, occ), `SETTLEMENT — ${s.places[town].name}, where his story begins: known for ${ch.specialty}. Landmark: ${ch.landmark}. Custom: ${ch.custom}. Use where the story has not already shown otherwise.`);
    assert.doesNotMatch(characterLine(s, content, occ), /first visit|Often pressing|Adventurers are/);
    assert.equal(characterLine(s, content, { town, first: false, why: 'arrival' }), `SETTLEMENT — ${s.places[town].name}. Landmark: ${ch.landmark}. Custom: ${ch.custom}. Use where the story has not already shown otherwise.`, 'the short form on a later arrival');
    // the occasion of the first story turn carries the intro; nothing is booked for it (no visit count)
    const first = { ...clone(s), turn: (s.creation?.turn ?? 0) + 1 };
    assert.deepEqual(characterOccasion(first, content, { resolutions: [], auth: {} }), { town, first: false, why: 'start', intro: true });
    assert.equal(JSON.stringify(first.places[town]), JSON.stringify(s.places[town]));
});
