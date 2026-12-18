// Naturtest .307 N1: the being a contract is about is its subject, never its worker. A3-magier-r3: Alaric invited the sick
// gatherer of "Before the fever rises" (BRING him alive to the Guild hall) with the person card's "Einladen"; the standard
// agreement made him a party member, the arrival recorded him as party work, and at the turn-in he took 67 of the 135 gold
// and half of the Quest XP. Fixture: the original chat up to the turn-in (tests/v4/fixtures/n1_bring_ward_307k.json.gz).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { completeContract } from '../../src/v4/guild.js';
import { contractWards, recordWork } from '../../src/party_rewards.js';
import { content } from './chain_lib.js';

const chat = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/n1_bring_ward_307k.json.gz', import.meta.url))));
const QID = 'quest.before_the_fever_rises_green_pennon';
const WARD = 'npc.quest.before_the_fever_rises_green_pennon.bring.site';
const at = (t, pick) => chat.findIndex((m) => (m.extra?.avereth?.events || []).some((e) => e.t === t && pick(e.d)));

test('An invited ward is a party member but no worker of its own contract', () => {
    const i = at('quest.party_work', (d) => d.id === QID);
    const { state: s, errors } = foldChat(chat, i);
    assert.deepEqual(errors, []);
    const q = s.quests[QID];
    assert.equal(s.party.members[WARD].mode, 'follow');
    assert.equal(s.party.members[WARD].duty, undefined);
    assert.deepEqual([...contractWards(s, q)], [WARD]);
    const out = [];
    recordWork(s, (e) => out.push(e), q, 'bring:test', ['pc', WARD]);
    assert.deepEqual(out.map((e) => e.d.members), [['pc']]);
    out.length = 0;
    recordWork(s, (e) => out.push(e), q, 'bring:only', [WARD]);
    assert.deepEqual(out, []);
});

test('The turn-in pays Alaric the full payout and XP, also where an older save recorded the ward as worker', () => {
    const i = at('quest.status', (d) => d.id === QID && d.to === 'completed');
    const { state: s } = foldChat(chat, i);
    const q = s.quests[QID];
    assert.ok(Object.values(q.party_work).flat().includes(WARD));
    const gold = s.entities.pc.sheet.gold;
    const out = [];
    const r = completeContract(s, content, q, (e) => { out.push(e); applyEvent(s, e); }, { step: 1 });
    assert.equal(r.ok, true);
    assert.equal(r.pay, 135);
    assert.deepEqual(r.transfers, []);
    assert.equal(s.entities.pc.sheet.gold, gold + 135);
    assert.equal(out.some((e) => e.t === 'party.claim' || e.t === 'xp.changed' && e.d.id === WARD), false);
    assert.equal(out.filter((e) => e.t === 'xp.changed' && e.d.id === 'pc').reduce((n, e) => n + e.d.amount, 0), r.xp);
});
