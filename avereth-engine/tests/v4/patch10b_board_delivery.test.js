import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { contractReady } from '../../src/v4/guild.js';
import { applyEvent } from '../../src/state.js';
import { deliveryStatus } from '../../src/v4/delivery.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)

const content = await loadProductContent();
const base = (await campaign(content)).state();
const original = JSON.parse(fs.readFileSync(new URL('./fixtures/run10_satchel.json', import.meta.url)));
const need = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, have: [], day: 1, c: true };
const obj = (verb, what, qty, where) => ({ verb, what, qty, unit: null, where });
const listing = (title, objectives, more = {}) => ({ title, client: 'local residents', task: null, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, desired_end_state: title, objectives, proof: [], ...more });
const hunt = (name, qty = 1) => listing(name, [obj('DEFEAT', 'feral wolf', qty, 'the west pasture')]);
const delivery = name => listing(name, [obj('DELIVER', 'sealed medicine parcel', 1, 'Gretha at Thornhollow')]);
const dungeon = () => listing('Clear Old Crown Catacombs', [obj('DEFEAT', 'restless skeletons', null, 'Old Crown Catacombs, level 1')], { task: 'Clear level 1 of Old Crown Catacombs. Danger: groups of foes; solo entry is risky.' });
const board = () => [hunt('Wolf at pasture'), hunt('Beasts near mill', 2), delivery('Medicines'), delivery('Ledger'), dungeon()];
const parse = (listings, s = base, n = need) => parseBoard(JSON.stringify({ listings }), content, n, s);

function delivered() {
    const s = structuredClone(base), f = structuredClone(original);
    Object.assign(s.places, f.places); s.scene = f.scene;
    s.entities[f.recipient.id] = f.recipient; s.objects[f.object.id] = f.object; s.quests[f.quest.id] = f.quest;
    return s;
}
test('delivery: Run 10 original recorded handover satisfies its redundant DELIVER/GIVE, including at the Guild', () => {
    const s = delivered(), q = s.quests[original.quest.id];
    assert.equal(deliveryStatus(q, s), null);
    s.scene.at = 'loc.alderwatch.guild_hall'; s.scene.present = ['pc'];
    assert.equal(contractReady(s, content, q, { c: true }).ok, true);
    const events = [], emit = e => { events.push(e); applyEvent(s, e); };
    resolveCommands(s, content, [{ seq: 1, type: 'quest.turn_in', quest: q.id, quote: 'I turn in the completed delivery.' }], emit, { c: true, msg: 900 });
    const money = s.entities.pc.sheet.gold;
    resolveCommands(s, content, [{ seq: 1, type: 'quest.turn_in', quest: q.id, quote: 'I turn it in again.' }], emit, { c: true, msg: 901 });
    assert.equal(s.entities.pc.sheet.gold, money);
    assert.equal(q.deliveries.length, 1, 'no duplicate receipt or capacity credit');
    assert.equal(events.filter(e => e.t === 'transaction.completed').length, 1);
});
test('delivery: receipt aliasing never covers another good, recipient, quantity, place or repeated DELIVER', () => {
    for (const change of [
        o => o.what = 'sealed surgical tools', o => o.where = 'Brenna at Other Camp',
        o => o.qty = 2, o => o.where = 'Gretha at Other Camp', o => o.verb = 'DELIVER',
    ]) {
        const s = delivered(), q = s.quests[original.quest.id]; change(q.objectives[1]);
        assert.equal(contractReady(s, content, q, { c: true }).ok, false);
    }
});
test('delivery: original receipt remains sufficient after JSON reload and event replay', () => {
    const s = delivered(), q = s.quests[original.quest.id]; const loaded = JSON.parse(JSON.stringify(s));
    assert.equal(contractReady(loaded, content, loaded.quests[q.id], { c: true }).ok, true);
    const receipt = q.deliveries[0]; delete q.deliveries;
    const e = { t: 'quest.delivered', d: { id: q.id, receipt } };
    applyEvent(s, e); applyEvent(s, JSON.parse(JSON.stringify(e)));
    assert.equal(q.deliveries.length, 1); assert.equal(contractReady(s, content, q, { c: true }).ok, true);
});
test('delivery: a new real handover proves both legacy descriptions but returning the unit gives no extra credit', () => {
    const s = delivered(), q = s.quests[original.quest.id], x = s.objects[original.object.id];
    q.deliveries = []; x.holder = { entity: 'pc' };
    assert.equal(contractReady(s, content, q, { c: true }).ok, false);
    const command = { seq: 1, type: 'give', object: x.id, qty: 1, to: 'npc.gretha', quote: 'I give Gretha the satchel.' };
    const give = () => resolveCommands(s, content, [command], e => applyEvent(s, e), { c: true, msg: 900 });
    give(); assert.equal(contractReady(s, content, q, { c: true }).ok, true);
    applyEvent(s, { t: 'object.moved', d: { id: x.id, to: { entity: 'pc' } } });
    give(); assert.equal(q.deliveries.length, 1); assert.equal(q.deliveries[0].qty, 1);
});
