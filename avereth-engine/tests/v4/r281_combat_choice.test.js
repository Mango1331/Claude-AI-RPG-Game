// .281 Etappe 4 Teil B – the choice of an area attack and the tactical lead per companion (GPT-Diffreview .280 GPT-280-05,
// GPT-280-06; Kanon §5 "Kein First Strike" FV4/ENT-308 and "Kampflinie und Taktik im Aktionsentwurf" FV2/ENT-306).
// GPT-280-05: a band he chose binds his single area attack too, not only one with a minor action: when its anchor foe moves
// before his turn, nothing is booked and he chooses anew; a foe he chose stays his target; the draft never turns a chosen
// foe into the band chosen before it, and its label says "Ziel …" or "Band …".
// GPT-280-06: the lead is each companion's own: with A within an agreed lead and B without, an instruction to A costs no
// turn (the draft stays), a request to B is his turn and B's own decision; a kept draft takes the world after the
// instruction as its base only once exactly that instruction is booked within the lead on the draft's own revision.
// Fixtures: the User21 and User22 originals. "until .280" marks a case red on 502b4c76.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { playerTurn } from '../../src/engine.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { validateActionSelection, actionBands, hudCommands, actionPrefix } from '../../src/action_input.js';
import * as PA from '../../src/v4/party_actions.js';
import * as TA from '../../src/ui/model/tactic_ask.js';

const content = await loadProductContent();
const AA = await import('../../src/ui/model/area_aim.js').catch(() => ({})); // new in .281
const gz = (name) => gunzipSync(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const full21 = gz('user21_276_full.jsonl.gz'), u22 = gz('user22_277.jsonl.gz');
const GHOUL = 'mon.creaturegrave_ghoul_1', CHIEF = 'mon.mossback_warrens_c1_l1_e3', DOLE = 'npc.dole';
const LOST = /Angriffsband ist vor dem eigenen Zug nicht mehr erreichbar/;
const noModel = async () => { throw new Error('no model'); };

// his HUD input of message `i` replaced by `sel` (mode as given), played once; the PC's records and the refusal
async function play(source, i, sel, mode = 'hud_roleplay', llm = noModel) {
    const c = structuredClone(source.slice(0, i + 1));
    delete c[i].extra.avereth;
    Object.assign(c[i].extra.avereth_action_input, { selection: sel, mode });
    await prepareGenerationAsync(c, content, { type: 'normal', settings: { planner: true }, llm }).catch(() => null);
    const r = rec(c[i]), o = (r?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    return { error: r?.action_error, illegal: o?.illegal, pc: (o?.records || []).filter((x) => x.actor === 'pc' && x.kind === 'attack') };
}
const wave = (aim, more = {}) => ({ id: 'w1', kind: 'attack', skill: 'mage.arcane_wave', approach: false, target: GHOUL, band: 'MEDIUM', ...(aim ? { aim } : {}), ...more });

// ------------------------------------------------------------------------------------------------ GPT-280-05
test('GPT-280-05: a band he chose binds his single wave without a minor action; a foe he chose stays his target (HUD, planned turn, combination)', async () => {
    const s0 = foldChat(full21, 57).state;
    assert.equal(s0.encounter, null, 'the wave opens the fight; the ghoul (MEDIUM) may act before him');
    // the selection: the band is bound only when he chose the band (or an older draft without aim)
    const byBand = validateActionSelection(wave('band'), s0, content), byFoe = validateActionSelection(wave('target'), s0, content);
    assert.equal(byBand.mapped.intent.expected_band, 'MEDIUM', 'until .280: no band in the single intent');
    assert.equal(validateActionSelection(wave(), s0, content).mapped.intent.expected_band, 'MEDIUM');
    assert.equal(byFoe.mapped.intent.expected_band, undefined);
    assert.deepEqual(byBand.preview.ahead, [GHOUL]);
    // the ghoul closes in before his turn (.282 K9: a sprint to ENGAGED): the band is not turned to where it stands, nothing is booked for him
    for (const aim of ['band', undefined]) {
        const r = await play(full21, 57, wave(aim));
        assert.match(r.illegal || '', LOST, `until .280: struck SHORT (${JSON.stringify(r.pc.map((x) => x.area_band))})`);
        assert.deepEqual(r.pc, []);
    }
    const foe = await play(full21, 57, wave('target'));
    assert.ok(!foe.illegal, foe.illegal);
    // .282 K9 (S2): out of reach after one step, the ghoul sprints in to ENGAGED before his turn (until .282 one step, SHORT)
    assert.deepEqual(foe.pc.map((x) => [x.area_band, x.strikes.map((k) => k.target)]), [['ENGAGED', [GHOUL]]], 'the chosen foe where it now stands');
    // the same in a planned turn (text and selection planned together): the planner names no band, the host keeps it
    const planned = (sel) => async () => JSON.stringify({ commands: hudCommands(sel), hud_binding: { id: sel.id, decision: 'use', seqs: [1] } });
    const free = await play(full21, 57, wave('band'), 'hud_free', planned(wave('band')));
    assert.equal(free.error, undefined, 'the band is no change of the planned action');
    assert.match(free.illegal || '', LOST, 'until .280: struck SHORT');
    const freeFoe = await play(full21, 57, wave('target'), 'hud_free', planned(wave('target')));
    assert.deepEqual(freeFoe.pc.map((x) => x.area_band), ['ENGAGED']);
    // with a minor action the same rule as before (r280_party F17)
    const phase = (aim) => ({ id: 'w1', kind: 'phase', steps: [wave(aim), { kind: 'move', id: 'w2', dir: 'away', target: null }] });
    assert.match((await play(full21, 57, phase('band'))).illegal || '', LOST);
    assert.ok(!(await play(full21, 57, phase('target'))).illegal);
});

test('GPT-280-05: in a running fight a band that still holds is struck; one his foe has left is refused before anything is booked', async () => {
    // User22 M45: his turn, the Palisade Chief at SHORT; the wave at the band SHORT, no minor action
    const sel = { id: 'w1', kind: 'attack', skill: 'mage.arcane_wave', approach: false, target: CHIEF, band: 'SHORT', aim: 'band' };
    const s = foldChat(u22, 44).state;
    assert.equal(validateActionSelection(sel, s, content).mapped.intent.expected_band, 'SHORT');
    const legal = await play(u22, 45, sel);
    assert.ok(!legal.illegal, legal.illegal);
    assert.deepEqual(legal.pc.map((x) => [x.area_band, x.strikes.map((k) => k.target)]), [['SHORT', [CHIEF]]]);
    // the band he chose is no longer the Chief's (as when it moved before his turn): refused, no MP spent, no roll
    const intent = { kind: 'attack', skill: 'mage.arcane_wave', target: CHIEF, target_how: 'hud', move: null, move_target: null, expected_band: 'MEDIUM' };
    const r = playerTurn(s, content, 'Arcane Wave', { msg: 45, intent, c: true });
    assert.match(r.outcome?.illegal || '', LOST, `until .280: struck SHORT (${JSON.stringify(r.outcome?.records?.filter((x) => x.actor === 'pc').map((x) => x.area_band))})`);
    assert.equal(r.state.encounter.combatants.pc.current.mp, s.encounter.combatants.pc.current.mp);
    assert.ok(!(r.outcome.records || []).some((x) => x.actor === 'pc'));
});

test('GPT-280-05: the draft aims at the foe or the band he chose last, never the one in place of the other; the label says which', () => {
    const s0 = foldChat(full21, 57).state;
    const rows = actionBands({ id: 'x', kind: 'attack', skill: 'mage.arcane_wave', approach: false }, s0, content);
    assert.deepEqual(rows.map((r) => [r.band, r.target]), [['MEDIUM', GHOUL]]);
    const { areaAim, aimLabel } = AA;
    assert.equal(typeof areaAim, 'function', 'until .280: decided inline in the composer (action_composer.js selectChoice)');
    // a foe chosen after a band: the foe, in the band it stands in
    assert.deepEqual(areaAim(rows, { aim: 'target', target: GHOUL, band: 'LONG' }), { aim: 'target', target: GHOUL, band: 'MEDIUM' });
    // a chosen foe no band of this attack reaches: said so, never the band clicked before it (until .280: the band)
    assert.deepEqual(areaAim(rows, { aim: 'target', target: 'mon.gone', band: 'MEDIUM' }), { missing: 'target' });
    assert.deepEqual(areaAim(rows, { aim: 'band', target: GHOUL, band: 'MEDIUM' }), { aim: 'band', target: GHOUL, band: 'MEDIUM' });
    assert.deepEqual(areaAim(rows, { aim: 'band', band: 'SHORT' }), { missing: 'band' });
    const name = () => 'Grave Ghoul';
    assert.equal(aimLabel({ target: GHOUL, band: 'MEDIUM', aim: 'target' }, name), ' → Ziel Grave Ghoul', 'until .280: " → MEDIUM" for a chosen foe');
    assert.equal(aimLabel({ target: GHOUL, band: 'MEDIUM', aim: 'band' }, name), ' → Band MEDIUM');
    assert.equal(aimLabel({ target: GHOUL }, name), ' → Grave Ghoul');
    // the composer takes both from here (model and view apart, ENT-316)
    const src = fs.readFileSync(new URL('../../src/action_composer.js', import.meta.url), 'utf8');
    assert.match(src, /areaAim\(available,choice\)/);
    assert.doesNotMatch(src, /byFoe \|\| available\.find/, 'until .280: the band chosen before stood in for a foe no band reaches');
});

// ------------------------------------------------------------------------------------------------ GPT-280-06
const WREN = 'npc.wren';
// User22 M44 (his turn in a line fight) with a second companion, Wren, on the same terms as Dole but without the lead;
// Dole's agreement gives Alaric the tactical lead
function mixed() {
    const s = structuredClone(foldChat(u22, 44).state);
    const own = s.party.agreements[s.party.members[DOLE].agreement];
    s.party.agreements['party.wren'] = { ...structuredClone(own), id: 'party.wren', who: WREN };
    own.terms.tactics = true;
    s.entities[WREN] = { ...structuredClone(s.entities[DOLE]), id: WREN, name: 'Wren' };
    s.scene.present.push(WREN);
    s.party.members[WREN] = { ...structuredClone(s.party.members[DOLE]), who: WREN, agreement: 'party.wren' };
    s.encounter.combatants[WREN] = { ...structuredClone(s.encounter.combatants[DOLE]), id: WREN, name: 'Wren', label: 'Wren' };
    s.encounter.participation[WREN] = {from:s.encounter.pending_xp};
    s.encounter.line.x[WREN] = s.encounter.line.x[DOLE];
    return s;
}
test('GPT-280-06: Dole within the lead, Wren without: an instruction to Dole costs no turn and keeps the draft; a request to Wren is his turn and Wren\'s decision', async () => {
    const s = mixed();
    const ask = TA.tacticAsk(s, content, { draft: true });
    const dole = ask.options.find((o) => o.value === `${DOLE} protect pc`), wren = ask.options.find((o) => o.value === `${WREN} protect pc`);
    assert.ok(dole && wren);
    assert.equal(dole.lead, true, 'until .280: the lead only when every companion agreed to it (asked.every)');
    assert.equal(wren.lead, false);
    assert.notEqual(ask.lead, true, 'not an instruction for everyone');
    assert.equal(dole.button, 'Anweisen');
    assert.match(dole.note, /^Führung vereinbart: Die Anweisung gilt sofort und kostet keinen Zug; die gewählte Aktion bleibt und wird danach gesendet\. Dole handelt in der eigenen Initiative\./);
    assert.equal(wren.button, 'Statt der Aktion fragen');
    assert.match(wren.note, /^Fragen ist Alarics Zug: Er wartet ab, die gewählte Aktion wird nicht ausgeführt\. Ob Wren zustimmt, entscheidet Wren selbst;/);
    assert.ok(ask.options.every((o) => o.lead === (o.value.split(' ')[0] === DOLE)));
    // the engine decides per companion as well (party_actions.js partyControl)
    let asked = 0;
    const answer = async (messages) => {
        asked += 1;
        const p = JSON.parse(messages.at(-1).content);
        return { content: JSON.stringify({ invitation: p.invitation, who: p.who, decision: 'accept' }), call: {} };
    };
    const a = await PA.partyControl(s, content, { act: 'tactic', ref: `${DOLE} protect pc`, source: `#party tactic ${DOLE} protect pc`, revision: 'r' }, answer);
    assert.equal(asked, 0);
    assert.equal(a.combatRequest, undefined, 'no turn of his');
    assert.equal(a.events[0].d.source.decision, 'lead');
    assert.equal(a.events[0].d.source.request, PA.tacticRequest?.('r', `${DOLE} protect pc`));
    const b = await PA.partyControl(s, content, { act: 'tactic', ref: `${WREN} protect pc`, source: `#party tactic ${WREN} protect pc`, revision: 'r' }, answer);
    assert.equal(asked, 1, 'Wren decides');
    assert.equal(b.combatRequest, 'Wren agreed to protect Alaric (strike whoever attacks them; no intercepting blows)', 'his turn (hold)');
    // uniform parties keep their texts: both within the lead, or neither
    const both = mixed(); both.party.agreements['party.wren'].terms.tactics = true;
    const all = TA.tacticAsk(both, content, { draft: true });
    assert.equal(all.lead, true); assert.equal(all.button, 'Anweisen'); assert.equal(all.mixed, undefined);
    assert.match(all.note, /Jede Person handelt in der eigenen Initiative/);
    const none = mixed(); delete none.party.agreements[none.party.members[DOLE].agreement].terms.tactics;
    const no = TA.tacticAsk(none, content, { draft: false });
    assert.equal(no.lead, undefined); assert.equal(no.button, 'Fragen und Zug abwarten'); assert.equal(no.summary, 'Taktik anfragen …');
    // the composer decides by the chosen option, not by the whole party
    const src = fs.readFileSync(new URL('../../src/action_composer.js', import.meta.url), 'utf8');
    assert.match(src, /if\(draft\(\) && !option\.lead\)/);
    assert.doesNotMatch(src, /!ask\.lead|ask\.lead \?/, 'until .280: the draft was dropped for an instruction to Dole too');
});

test('GPT-280-06: a kept draft is rebased only after exactly the sent instruction is booked within the lead on its revision', async () => {
    assert.equal(typeof TA.leadBooked, 'function', 'until .280: rebased on any change while the selection held (action_composer.js rebaseKept)');
    // User22 M44 with the lead agreed (Dole's accepted agreement carries terms.tactics)
    const base = structuredClone(u22.slice(0, 45));
    for (const m of base) for (const e of rec(m)?.events || []) if (e.t === 'party.agreement' && e.d.who === DOLE && e.d.phase === 'accepted') e.d.terms.tactics = true;
    // what the composer does: the draft's base is the revision the instruction is sent on; index.js turns the command
    // into a System line and answers with a System panel
    const send = async (chat, value, llm = noModel) => {
        const sent = TA.leadInstruction(actionPrefix(chat), value);
        chat.push({ is_user: true, mes: `#party tactic ${value}`, extra: {} });
        const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm });
        if (r.action === 'panels') { chat.at(-1).is_system = true; chat.push({ is_user: false, is_system: true, mes: r.panels.join('\n\n'), extra: { avereth_panel: true } }); }
        return sent;
    };
    const booked = (chat, sent) => TA.leadBooked(chat, foldChat(chat, chat.length).state, sent);
    const chat = structuredClone(base);
    const sent = await send(chat, `${DOLE} protect pc`);
    assert.equal(booked(chat, sent), true, 'the instruction is booked: the draft may follow it');
    assert.equal(rec(chat[45]).events[0].d.source.request, sent.request, 'the same request id as the engine books');
    // a foreign edit or a swipe before it, another input after it
    const edited = structuredClone(chat); edited[43].mes += ' Now.';
    assert.equal(booked(edited, sent), false, 'edit');
    const swiped = structuredClone(chat); swiped[44].swipe_id = 1;
    assert.equal(booked(swiped, sent), false, 'swipe');
    const later = structuredClone(chat); later.push({ is_user: true, mes: 'I wait.', extra: {} });
    assert.equal(booked(later, sent), false, 'another input since');
    // another instruction than the one sent (the same companion, the same revision)
    assert.equal(booked(chat, TA.leadInstruction(sent.revision, `${DOLE} independent`)), false);
    // a failed send: the record books nothing
    const failed = structuredClone(base);
    const lost = await send(failed, `${DOLE} protect ${CHIEF}`);
    assert.equal(rec(failed[45])?.events?.length ?? 0, 0);
    assert.equal(booked(failed, lost), false, 'failed send');
    // a request outside the lead (the companion's own acceptance, his turn) is no instruction within it
    const outside = structuredClone(u22.slice(0, 45));
    const accept = async (req) => {
        const p = JSON.parse(req.messages.at(-1).content);
        return JSON.stringify({ invitation: p.invitation, who: p.who, decision: 'accept' });
    };
    const request = await send(outside, `${DOLE} protect pc`, accept);
    assert.deepEqual((rec(outside[45])?.events || []).filter((e) => e.t === 'party.member').map((e) => e.d.source.decision), ['accept'], 'Dole\'s own decision, booked with his hold');
    assert.equal(booked(outside, request), false, 'request outside the lead');
    // the record is in the message but the fold does not hold it (a state without the instruction)
    assert.equal(TA.leadBooked(chat, foldChat(chat, 45).state, sent), false, 'not in the fold');
    // its member event applies on the state before it (a whole, consistent record)
    const s = structuredClone(foldChat(chat, 45).state);
    for (const e of rec(chat[45]).events) applyEvent(s, e);
    assert.deepEqual(s.party.members[DOLE].priority, { kind: 'protect', target: 'pc' });
});
