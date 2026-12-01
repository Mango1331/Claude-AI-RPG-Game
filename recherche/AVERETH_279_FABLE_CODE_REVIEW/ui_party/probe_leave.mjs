import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const P = process.env.AVERETH_ENGINE; if (!P) { console.error('AVERETH_ENGINE muss auf avereth-engine eines Checkouts von 646f13ad zeigen.'); process.exit(2); }
const { loadProductContent } = await import(P + '/tests/helpers.js');
const { foldChat } = await import(P + '/src/host.js');
const { applyEvent } = await import(P + '/src/state.js');
const { completeContract, contractReady } = await import(P + '/src/v4/guild.js');
const { partyDecision } = await import(P + '/src/party.js');
const { partyControl } = await import(P + '/src/v4/party_actions.js');
const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(P + '/tests/v4/fixtures/user21_276.jsonl.gz')).toString().split('\n').slice(1).map((l) => JSON.parse(l));
const Q = 'quest.clear_glimmerdeep_grotto_level_1', DORAN = 'npc.doran';
const base = foldChat(chat, 43).state;
console.log('ready:', contractReady(base, content, base.quests[Q], { c: true }).ok, 'pc name', base.entities.pc.name, 'doran', base.entities[DORAN].name);
// Doran: fee agreement (half) for Q, moved to quest_agreements by a later, current non-quest agreement
function setup(current) {
    const s = structuredClone(base);
    const a = Object.values(s.party.agreements).find((x) => x.who === DORAN);
    a.terms.half = true;
    if (!current) {
        const other = { ...structuredClone(a), id: 'party.npc.doran.later', terms: { quest: null, combat: true, text: 'fight together' }, revision: 1 };
        s.party.agreements[other.id] = other;
        s.party.members[DORAN].quest_agreements = { [Q]: a.id };
        s.party.members[DORAN].agreement = other.id;
    }
    return s;
}
const claimsOf = (s) => Object.values(s.party.claims || {}).filter(r => r.source === Q && r.who === DORAN).map(r => `${r.amount}/${r.paid}`);
for (const current of [true, false]) {
    console.log(current ? '--- fee agreement is the CURRENT agreement' : '--- fee agreement kept in quest_agreements (a later agreement is current)');
    // path A: panel "Entfernen"
    const A = await partyControl(setup(current), content, { act: 'remove', ref: DORAN, source: '#party remove npc.doran', revision: 'x' }, async () => ({}));
    console.log(' panel remove: claim events', A.events.filter(e => e.t === 'party.claim').map(e => [e.d.who, e.d.amount]));
    // path B: narrated leave
    const s = setup(current); const ev = [];
    const src = 'I part ways with Doran.';
    const r = partyDecision(s, content, { type: 'party', act: 'leave', who: DORAN, quote: src, seq: 1 }, src, 'pc', (e) => { applyEvent(s, e); ev.push(e); }, contractReady);
    console.log(' narrated leave:', r.status, r.reason || '', '| claim events', ev.filter(e => e.t === 'party.claim').map(e => [e.d.who, e.d.amount]), '| mode', s.party.members[DORAN].mode);
    // then the turn-in
    const coin = s.entities.pc.sheet.coin_cp;
    completeContract(s, content, s.quests[Q], (e) => applyEvent(s, e), { c: true });
    console.log('   after turn-in: Doran claims', claimsOf(s), 'pc keeps', s.entities.pc.sheet.coin_cp - coin);
}
