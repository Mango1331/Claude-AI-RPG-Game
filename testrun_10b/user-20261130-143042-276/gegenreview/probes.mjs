// Offline counter-probes User21 (R2-01..R2-04) on the .276 product code. No provider, no SillyTavern, nothing written
// except probes_out.txt next to this script. Run against a checkout of d2a4ba58 (product .276):
//   ENGINE=/path/to/checkout/avereth-engine node probes.mjs
// The chat is the archived original export (../originals/chat.jsonl).
import fs from 'node:fs';
const E = process.env.ENGINE;
if (!E) throw new Error('set ENGINE to the avereth-engine directory of a d2a4ba58 checkout');
const { loadProductContent, scriptedDice } = await import(E + '/tests/helpers.js');
const { foldChat } = await import(E + '/src/host.js');
const { applyEvent } = await import(E + '/src/state.js');
const { settleQuest, workAgreement, questFee } = await import(E + '/src/party_rewards.js');
const { following } = await import(E + '/src/party.js');
const { pcIdentityFor, knows } = await import(E + '/src/knowledge.js');
const { reportToEvents } = await import(E + '/src/delta.js');
const { selfIntro } = await import(E + '/src/engine.js');
const { stealthEvents } = await import(E + '/src/checks.js');
const { gateCard, gateState, livingOf } = await import(E + '/src/v4/living.js');
const content = await loadProductContent();
const R = new URL('../originals/', import.meta.url).pathname;
const chat = fs.readFileSync(R + 'chat.jsonl', 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)).slice(1);
const clone = x => structuredClone(x);
const at = end => { const f = foldChat(chat, end); if (f.failures.length) throw new Error('fold failures ' + JSON.stringify(f.failures)); return f.state; };
const out = [];
const log = (...a) => { const s = a.join(' '); out.push(s); console.log(s); };
const ok = (name, cond, detail = '') => log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''));
const Q = 'quest.clear_glimmerdeep_grotto_level_1';
const runSettle = (s) => { const ev = []; s.entities.pc.sheet.coin_cp += s.quests[Q].payout_cp; /* completeContract books the payout before settleQuest */ settleQuest(s, e => { applyEvent(s, e); ev.push(e); }, s.quests[Q]); return ev; };
const paidOf = (s) => Object.fromEntries(['npc.doran', 'npc.brenna', 'npc.sera', 'npc.tam'].map(id => [id, Object.values(s.party.claims).filter(r => r.source === Q && r.who === id).reduce((n, r) => n + r.paid, 0)]));

// ---------------------------------------------------------------- R2-01
log('== R2-01 settlement (state before M43, i.e. after M42)');
{
    const base = at(43);
    const q = base.quests[Q];
    const a = workAgreement(base, 'npc.doran', Q);
    log('Doran agreement', a.id, JSON.stringify(a.terms), 'questFee=', questFee(q, a.terms));
    log('party_work', JSON.stringify(q.party_work), 'standard_workers', JSON.stringify(q.standard_workers));
    const s = clone(base); const coin0 = s.entities.pc.sheet.coin_cp; runSettle(s);
    const p = paidOf(s);
    log('as played: paid', JSON.stringify(p), 'pc keeps', s.entities.pc.sheet.coin_cp - coin0, 'of 50');
    ok('R2-01 reproduced: Doran 0, Brenna 13, Sera 12, Tam 12', p['npc.doran'] === 0 && p['npc.brenna'] === 13 && p['npc.sera'] === 12 && p['npc.tam'] === 12);
    // replayed against recorded M43 claims
    const rec = (chat[43].extra.avereth.events || []).filter(e => e.t === 'party.claim' && e.d.paid > 0).map(e => e.d.who + ':' + e.d.paid).join(' ');
    log('recorded M43 payments:', rec);
    // counterfactual 1: Doran as an ordinary worker (what M14/M24 said: an even split), recorded as standard at work time
    const s1 = clone(base); s1.party.agreements[a.id].terms.quest = null; s1.quests[Q].standard_workers.push('npc.doran'); runSettle(s1);
    const p1 = paidOf(s1);
    ok('counterfactual ordinary share: 10 each', Object.values(p1).every(v => v === 10), JSON.stringify(p1));
    // counterfactual 2: only the agreement made ordinary, standard_workers as recorded -> still excluded
    const s2 = clone(base); s2.party.agreements[a.id].terms.quest = null; runSettle(s2);
    ok('fix at settlement alone is not enough while standard_workers is frozen without Doran', paidOf(s2)['npc.doran'] === 0, JSON.stringify(paidOf(s2)));
    // explicit special fees stay intact
    const s3 = clone(base); s3.party.agreements[a.id].terms.half = true; runSettle(s3);
    ok('explicit half fee path: Doran 25, rest split 25 by pc+3', paidOf(s3)['npc.doran'] === 25, JSON.stringify(paidOf(s3)));
    const s4 = clone(base); s4.party.agreements[a.id].terms.cp = 10; runSettle(s4);
    ok('explicit fixed fee path: Doran 10, rest split 40 by pc+3', paidOf(s4)['npc.doran'] === 10, JSON.stringify(paidOf(s4)));
    // duplicate entries in quest.party_work.standard (M25 has 9 entries) do not reach the fold
    const raw = (chat[25].extra.avereth.events || []).find(e => e.t === 'quest.party_work');
    ok('duplicated standard list in the M25 event is deduplicated by the fold', raw.d.standard.length === 9 && base.quests[Q].standard_workers.length === 3, `event ${raw.d.standard.length}, folded ${base.quests[Q].standard_workers.length}`);
}

// ---------------------------------------------------------------- R2-02
log('== R2-02 name knowledge');
{
    const end = at(chat.length);
    for (const id of ['npc.clerk', 'npc.doran', 'npc.brenna', 'npc.sera', 'npc.tam']) log(id, JSON.stringify(pcIdentityFor(end, id)), 'knows f.pc.name', knows(end, id, 'f.pc.name'));
    ok('no companion knows his name at the end', ['npc.doran', 'npc.brenna', 'npc.sera', 'npc.tam'].every(id => pcIdentityFor(end, id).level === 'seen'));
    log('f.pc.name =', JSON.stringify(end.facts['f.pc.name'].o), '| f.pc.given_full_name =', JSON.stringify(end.facts['f.pc.given_full_name']?.o));
    // what an extractor learn could have done at M14 (Doran says "Red, was it?")
    const s14 = at(15);
    for (const o of ['Red', 'Alaric', 'Alaric Red']) {
        const r = reportToEvents({ learn: [{ who: 'npc.doran', s: 'pc', p: 'name', o, how: 'witnessed' }] }, clone(s14), content, { msg: 14, prose: chat[14].mes });
        const gained = r.events.filter(e => e.t === 'knowledge.gained').map(e => e.d.about);
        log(`learn o="${o}" ->`, gained.length ? 'gained ' + gained.join(',') : 'rejected: ' + (r.rejected[0]?.reason || 'nothing'));
    }
    // the player's own introduction path in front of the whole group (state after M18)
    const s18 = clone(at(19));
    s18.last = { ...(s18.last || {}), input: '*i smile at them* I\'m Alaric, by the way.' };
    const ev = []; selfIntro(s18, e => { applyEvent(s18, e); ev.push(e); }, content.start?.pc?.full_name);
    log('self-introduction to the group (after M18) ->', ev.filter(e => e.t === 'knowledge.gained').map(e => e.d.who + ':' + e.d.about).join(' ') || 'nobody');
}

// ---------------------------------------------------------------- R2-03
log('== R2-03 stealth observers');
{
    // state at the moment of the arrival check in M36: fold to 36, then apply M36 events before the stealth booking
    const s = at(36);
    for (const e of chat[36].extra.avereth.events) { if (e.t === 'scene.concealed') break; applyEvent(s, e); }
    log('present at the check:', s.scene.present.join(', '));
    const r = stealthEvents(clone(s), content, scriptedDice({ d100: [81] }));
    log('as played:', r.check.label, 'chance', r.check.chance, 'roll', r.check.roll, r.check.success ? 'SUCCESS' : 'FAILURE', '|', r.events.filter(e => e.t === 'scene.awareness').map(e => e.d.id + '=' + e.d.level).join(' '));
    ok('R2-03 reproduced: observer is the companion Sera', /Detection of Sera/.test(r.check.label));
    const party = new Set(following(s).map(m => m.who));
    const t = clone(s); t.scene.present = t.scene.present.filter(id => !party.has(id));
    for (const roll of [81, 40]) {
        const r2 = stealthEvents(clone(t), content, scriptedDice({ d100: [roll] }));
        log(`companions excluded, roll ${roll}:`, r2.check.label, 'chance', r2.check.chance, r2.check.success ? 'SUCCESS' : 'FAILURE', '|', r2.events.filter(e => e.t === 'scene.awareness').map(e => e.d.id + '=' + e.d.level).join(' '));
    }
    const won = stealthEvents(clone(s), content, scriptedDice({ d100: [10] }));
    log('as coded, a success sets the companions to:', won.events.filter(e => e.t === 'scene.awareness' && party.has(e.d.id)).map(e => e.d.id + '=' + e.d.level).join(' '));
}

// ---------------------------------------------------------------- R2-04
log('== R2-04 gate card and capacity');
{
    const s = at(23); // after M22: at the gate of Glimmerdeep with four companions
    const root = s.scene.at; const x = livingOf(s, root);
    const n = following(s).length;
    log('at', root, 'capacity', x?.capacity, 'following', n);
    const card = gateCard(s, content, root);
    log('card as shown (no group):', card[1]);
    ok('R2-04 reproduced: card says His party: 1', /His party: 1 /.test(card[1]));
    log('card with the entry group:', gateCard(s, content, root, { group: 1 + n })[1]);
    for (const g of [5, 6, 7]) { const st = gateState(s, content, root, { group: g }); log(`gateState group ${g}:`, st.refuse ? 'REFUSED ' + st.refuse.slice(0, 60) : 'open'); }
    // another company of one inside: 5 + 1 fits, 5 + 2 does not
    for (const size of [1, 2]) {
        const t = clone(s); const lx = t.dungeons[root];
        lx.parties = [...(lx.parties || []), { id: 'probe.co', size }]; lx.inside = { ...(lx.inside || {}), 'probe.co': { floor: 1, until: t.clock.minute + 600 } };
        const st = gateState(t, content, root, { group: 1 + following(t).length });
        log(`another company of ${size} inside, party 5:`, st.refuse ? 'REFUSED' : 'open', '| card shows', gateCard(t, content, root)[1].split(' · ').slice(0, 3).join(' · '));
    }
    // waiting, dead and absent companions
    const w = clone(s); w.party.members['npc.tam'].mode = 'wait';
    log('Tam waiting at the gate -> following', following(w).length, '-> group', 1 + following(w).length);
    const d = clone(s); d.entities['npc.tam'].status = 'dead';
    log('Tam dead -> following', following(d).length);
    log('absent companions already inside are counted by occupancy() as waiting places (living.js L444-450), not re-tested here');
}
fs.writeFileSync(new URL('./probes_out.txt', import.meta.url), out.join('\n') + '\n');
