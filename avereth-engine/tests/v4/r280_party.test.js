// .280 R3 – party shares, what is earned on leaving, the agreed tactical lead and the opening of a fight (Fable code
// review .279 F14, F15, F17–F19, V3, R7; FV1, FV2, FV4; ENT-305/306/308/315). A share is read only where the clause
// speaks of it, and a proposal naming both an equal and another share stays talk (F14); fifty-fifty planned as an offer
// is the ordinary invitation (R7); a narrated leave and the HUD's "remove" book the same claims, and one who left before
// the contract was ready keeps the ordinary share of the work done, never the special pay of a condition not met
// (F18/F19); within an agreed tactical lead an instruction holds at once, no model call and no turn; a request outside it
// is the companion's decision with the fight as it stands, and its narrator line is English (V3, F15); a foe he chose
// stays his target when it moves first, a band he chose stays his band, and the preview names who may act before him (F17).
// Fixtures: the User21 and User22 originals. "until .279" marks a case red on eddeb001.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { unsupportedShare, invitationShare, partyDecision } from '../../src/party.js';
import { completeContract, contractReady } from '../../src/v4/guild.js';
import { partyControl } from '../../src/v4/party_actions.js';
import { tacticAsk } from '../../src/ui/model/tactic_ask.js';
import { validateActionSelection } from '../../src/action_input.js';

const content = await loadProductContent();
const gz = (name) => gunzipSync(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const u21 = gz('user21_276.jsonl.gz'), u22 = gz('user22_277.jsonl.gz');
const DOLE = 'npc.dole', DORAN = 'npc.doran', Q21 = 'quest.clear_glimmerdeep_grotto_level_1';

// ------------------------------------------------------------------------------------------------ F14, R7
test('F14: "100 percent with you", "a quarter of an hour", "odds are 3:1", "around 6:30" are no share; the share in its clause is', () => {
    for (const words of ["I'm 100 percent with you. Half the pay and I fight with you", 'Give me a quarter of an hour to fetch my gear, then half the pay and I fight with you',
        'Ten copper and I fight with you; odds are 3:1 against us', 'Meet me around 6:30 at the gate', 'A quarter of the Warrens is flooded. Ten copper and I fight with you'])
        assert.equal(unsupportedShare(words), null, `until .279: a share (${words})`);
    // protection: a share the engine cannot book stays one
    for (const [words, odd] of [['Sixty-forty and we team up', 'Sixty-forty'], ['60:40 and we team up', '60:40'], ['I take 70 percent of the reward', '70 percent'], ['A third of the loot for me', 'A third of'], ['two-thirds for me', 'two-thirds']])
        assert.equal(unsupportedShare(words)?.toLowerCase(), odd.toLowerCase(), words);
});
test('F14: a proposal naming both the equal share and another is open talk, never the ordinary invitation without terms', () => {
    assert.deepEqual(invitationShare('Fifty-fifty, or sixty-forty if I carry the gear, and we team up', null), { odd: 'sixty-forty', mixed: true }, 'until .279: null (an ordinary invitation)');
    assert.deepEqual(invitationShare('Fifty-fifty and we team up', 'Sixty-forty? No. Fifty-fifty and we team up'), { equal: true }, 'his quote decides');
});

/** User22 M17 with his words and the planner's step; the partner accepts. */
async function invite(words, command) {
    const copy = u22.slice(0, 18).map((m) => structuredClone(m));
    delete copy[17].extra.avereth;
    copy[17].mes = `*i step back with dole and look at him* ${words}`;
    const calls = [];
    await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: async ({ purpose, messages }) => {
        calls.push(purpose);
        if (purpose.startsWith('plan')) return JSON.stringify({ commands: [{ seq: 1, type: 'party', who: DOLE, loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: null, combat: null, share: null, amount: null, money: null, quote: words, ...command }] });
        const { invitation, who } = JSON.parse(messages.at(-1).content);
        return JSON.stringify({ invitation, who, decision: 'accept' });
    } });
    const s = foldChat(copy, 18).state;
    return { calls, member: s.party?.members?.[DOLE] };
}
test('R7: fifty-fifty planned as an offer is the ordinary invitation the partner decides', async () => {
    const r = await invite('Fifty-fifty and we team up', { act: 'offer', combat: true });
    assert.equal(r.member?.mode, 'follow', 'until .279: refused ("The work and compensation must match the quoted terms")');
    assert.ok(r.calls.includes('party_decision'));
});

// ------------------------------------------------------------------------------------------------ F18, F19
const base21 = foldChat(u21, 43).state;
function feeState({ current = true, terms = { half: true } } = {}) {
    const s = structuredClone(base21);
    const a = Object.values(s.party.agreements).find((x) => x.who === DORAN);
    Object.assign(a.terms, terms);
    if (!current) {
        const other = { ...structuredClone(a), id: 'party.npc.doran.later', terms: { quest: null, combat: true, text: 'fight together' }, revision: 1 };
        s.party.agreements[other.id] = other;
        s.party.members[DORAN].quest_agreements = { [Q21]: a.id };
        s.party.members[DORAN].agreement = other.id;
    }
    return s;
}
const doranClaims = (s) => Object.values(s.party.claims || {}).filter((r) => r.source === Q21 && r.who === DORAN).map((r) => r.amount);
test('F19: a narrated leave books what the HUD\'s "remove" books, also when the fee agreement is not the current one', async () => {
    for (const current of [true, false]) {
        const hud = await partyControl(feeState({ current }), content, { act: 'remove', ref: DORAN, source: `#party remove ${DORAN}`, revision: 'x' }, async () => ({}));
        const s = feeState({ current });
        const src = 'I part ways with Doran.';
        partyDecision(s, content, { type: 'party', act: 'leave', who: DORAN, quote: src, seq: 1 }, src, 'pc', (e) => applyEvent(s, e), contractReady);
        assert.deepEqual(doranClaims(s), hud.events.filter((e) => e.t === 'party.claim' && e.d.who === DORAN).map((e) => e.d.amount), `until .279: none on the narrated leave (current ${current})`);
        assert.deepEqual(doranClaims(s), [25]);
    }
});
test('F18: one who left before the contract was ready keeps the ordinary share of the work, whatever the agreement; no special pay for a condition not met', () => {
    const turnIn = (edit) => {
        const s = structuredClone(base21); edit(s);
        completeContract(s, content, s.quests[Q21], (e) => applyEvent(s, e), { c: true });
        return doranClaims(s);
    };
    const leave = (s) => { s.party.members[DORAN].mode = 'left'; s.scene.present = s.scene.present.filter((id) => id !== DORAN); };
    const terms = (t) => (s) => Object.assign(Object.values(s.party.agreements).find((x) => x.who === DORAN).terms, t);
    assert.deepEqual(turnIn(leave), [10], 'ordinary: his share stays owed');
    assert.deepEqual(turnIn((s) => { terms({ half: true })(s); leave(s); }), [10], 'until .279: nothing (half agreement)');
    assert.deepEqual(turnIn((s) => { terms({ cp: 10 })(s); leave(s); }), [10], 'until .279: nothing (fixed fee)');
    // protection: present, the half is his; dead, his share is owed and never paid (canon)
    assert.deepEqual(turnIn(terms({ half: true })), [25]);
    const dead = structuredClone(base21); dead.entities[DORAN].status = 'dead';
    completeContract(dead, content, dead.quests[Q21], (e) => applyEvent(dead, e), { c: true });
    assert.equal(Object.values(dead.party.claims).filter((r) => r.who === DORAN && r.source === Q21).reduce((n, r) => n + r.paid, 0), 0);
});

// ------------------------------------------------------------------------------------------------ V3, F15, FV2
test('V3/FV2: within the agreed tactical lead an instruction holds at once: no model call, no turn; the draft offers it as an instruction', async () => {
    const s = structuredClone(foldChat(u22, 44).state);
    s.party.agreements[s.party.members[DOLE].agreement].terms.tactics = true;
    let asked = 0;
    const r = await partyControl(s, content, { act: 'tactic', ref: `${DOLE} protect pc`, source: `#party tactic ${DOLE} protect pc`, revision: 'r' }, async () => { asked += 1; return {}; });
    assert.equal(asked, 0, 'until .279: the helper model was asked');
    assert.equal(r.combatRequest, undefined, 'until .279: his turn (hold)');
    assert.match(r.line || JSON.stringify(r), /Dole follows Alaric's lead: protect Alaric/);
    const after = foldChat(u22, 44).state; for (const e of r.events) applyEvent(after, e);
    assert.deepEqual(after.party.members[DOLE].priority, { kind: 'protect', target: 'pc' });
    const ask = tacticAsk(s, content, { draft: true });
    assert.equal(ask.lead, true);
    assert.equal(ask.button, 'Anweisen');
    assert.match(ask.note, /kostet keinen Zug; die gewählte Aktion bleibt/);
});
test('V3/F15: a request outside the lead is the companion\'s decision, with the fight as it stands; the narrator\'s line is English', async () => {
    const s = structuredClone(foldChat(u22, 44).state);
    let payload = null;
    const r = await partyControl(s, content, { act: 'tactic', ref: `${DOLE} protect pc`, source: `#party tactic ${DOLE} protect pc`, revision: 'r' }, async (messages) => {
        payload = JSON.parse(messages.at(-1).content);
        return { content: JSON.stringify({ invitation: payload.invitation, who: payload.who, decision: 'accept' }), call: {} };
    });
    assert.ok(payload.situation?.hp, 'until .279: no situation');
    assert.equal(typeof payload.situation.target_struck_this_round, 'boolean');
    assert.equal(r.combatRequest, 'Dole agreed to protect Alaric (strike whoever attacks them; no intercepting blows)', 'until .279: "Dole agreed: Person schützen · Alaric (greift an …)"');
    assert.doesNotMatch(r.combatRequest, /Person schützen|greift/);
});
test('§6.2: the draft\'s tactic request only in a fight; the protection note once, not in every option', () => {
    const fight = structuredClone(foldChat(u22, 44).state);
    const ask = tacticAsk(fight, content, { draft: true });
    assert.ok(ask.options.every((o) => !/greift an/.test(o.label)), 'until .279: in every protect option');
    assert.match(ask.note, /„Person schützen“: greift an, wer diese Person trifft; fängt keine Angriffe ab\./);
    assert.equal(tacticAsk(structuredClone(foldChat(u22, 41).state), content), null, 'until .279: shown outside a fight');
});

// ------------------------------------------------------------------------------------------------ F17
const full21 = gz('user21_276_full.jsonl.gz');
const GHOUL = 'mon.creaturegrave_ghoul_1';
async function wave(aim) {
    const s0 = foldChat(full21, 57).state;
    const sel = { id: 'p1', kind: 'phase', steps: [{ id: 'p1', kind: 'attack', skill: 'mage.arcane_wave', approach: false, target: GHOUL, band: 'MEDIUM', ...(aim ? { aim } : {}) }, { kind: 'move', id: 'p2', dir: 'away', target: null }] };
    const v = validateActionSelection(sel, s0, content);
    const c = structuredClone(full21.slice(0, 58));
    delete c[57].extra.avereth;
    c[57].extra.avereth_action_input.selection = sel;
    await prepareGenerationAsync(c, content, { type: 'normal', llm: async () => { throw new Error('no model'); } }).catch(() => null);
    const o = (rec(c[57])?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    return { v, o };
}
test('F17: a foe he chose for his wave stays his target when it closes in before his turn; a band he chose stays his band; the preview says who may act first', async () => {
    const foe = await wave('target');
    assert.ok(!foe.o?.illegal, `until .279: refused (${foe.o?.illegal})`);
    assert.ok(foe.o.records.some((r) => r.actor === 'pc' && r.kind === 'attack' && (r.strikes || []).some((k) => k.target === GHOUL)), 'the wave hits the ghoul where it now stands');
    const band = await wave('band');
    assert.match(band.o?.illegal || '', /Angriffsband ist vor dem eigenen Zug nicht mehr erreichbar/, 'his band choice is not turned to another band');
    assert.deepEqual(foe.v.preview.ahead, [GHOUL], 'until .279: no hint');
});
