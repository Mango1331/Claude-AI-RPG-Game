// .277 K1.4 (User21 R2-04): one count of who goes through a Dungeon gate with him (entryGroup) for the gate card, the
// look at the gate, its fee offer, the travel options, the entry check and the arrival. Fixture: the archived avereth
// records of testrun_10b/user-20261130-143042-276 (M22: at the gate of Glimmerdeep Grotto with four companions).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { gateCard, gateState, gateCheck, gateOfferEvents, entryGroup, entryCompany, livingOf } from '../../src/v4/living.js';
import { travelOptions } from '../../src/v4/travel_options.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).map((l) => JSON.parse(l));
const atGate = structuredClone(foldChat(chat, 23).state);
const ROOT = 'loc.glimmerdeep_grotto';
const company = (s, size) => { const x = s.dungeons[ROOT]; x.parties = [...(x.parties || []), { id: 'probe.co', size }]; x.inside = { ...(x.inside || {}), 'probe.co': { floor: 1, until: s.clock.minute + 600 } }; return s; };
const status = (s) => gateCard(s, content, ROOT)[1];
const enter = (s) => travelOptions(s, content).options.find((o) => o.enter);

test('R2-04 User21 M22: the card counts Alaric and his four companions', () => {
    assert.equal(atGate.scene.at, ROOT);
    assert.equal(livingOf(atGate, ROOT).capacity, 6);
    assert.equal(entryGroup(atGate), 5);
    assert.match(status(atGate), /^Status: OPEN · Inside: 0\/6 · His party: 5 \(Alaric \+ 4\) · /);
});

test('capacity 6: another company of 1 lets the five in, of 2 does not, and every view says so', () => {
    const one = company(structuredClone(atGate), 1);
    assert.equal(gateCheck(one, content, ROOT, { group: entryGroup(one) }), null);
    assert.match(status(one), /^Status: OPEN · Inside: 1\/6 · His party: 5/);
    assert.equal(enter(one).disabled ?? null, null);
    const two = company(structuredClone(atGate), 2);
    assert.ok(gateState(two, content, ROOT, { group: entryGroup(two) }).full);
    assert.match(status(two), /^Status: FULL · Inside: 2\/6 · His party: 5/);
    assert.match(gateCard(two, content, ROOT).at(-1), /^ENTRY REFUSED — Glimmerdeep Grotto is full/);
    assert.match(enter(two).disabled, /voll/);
});

test('waiting and dead companions do not go in; a charge travelling along does; nobody is counted twice', () => {
    const wait = structuredClone(atGate);
    wait.party.members['npc.tam'].mode = 'wait';
    assert.equal(entryGroup(wait), 4);
    const dead = structuredClone(atGate);
    dead.entities['npc.tam'].status = 'dead';
    assert.equal(entryGroup(dead), 4);
    const escort = structuredClone(atGate);
    escort.entities['npc.charge'] = { id: 'npc.charge', kind: 'npc', name: 'Charge', descriptors: ['traveller'], status: 'alive' };
    escort.scene.present.push('npc.charge');
    assert.equal(entryGroup(escort, { extra: ['npc.charge', 'npc.doran'] }), 6, 'the charge counts once, Doran is already one of them');
    assert.equal(entryGroup(wait, { extra: ['npc.tam'] }), 4, 'a member waiting here is not taken along by a step');
    assert.deepEqual(entryCompany(atGate).sort(), ['npc.brenna', 'npc.doran', 'npc.sera', 'npc.tam']);
});

test('a gate with a fee offers it only to a group it would let in', () => {
    const fee = structuredClone(atGate);
    fee.dungeons[ROOT].gate.fee_cp = 10;
    fee.quests['quest.clear_glimmerdeep_grotto_level_1'].status = 'completed'; // no contract waives it
    assert.equal(gateOfferEvents(fee, content, ROOT).find((e) => e.t === 'offer.created')?.d.offer.lines[0].price_cp, 10);
    company(fee, 2);
    assert.deepEqual(gateOfferEvents(fee, content, ROOT), [], 'the five would be turned back: no fee is asked');
});
