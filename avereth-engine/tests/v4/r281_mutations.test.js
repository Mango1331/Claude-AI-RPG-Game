// .281 Etappe 1 – F4a Prüfstufe 2 (Fachplan F §7.2–7.4, §10.3 F4a; Beleg 07 §4–6 M3′, M4′, M5, M6; ENT-328, ENT-340,
// ENT-367). Small and fast, on the User22 fixture (63 messages): (1) every class of double booking is found by the Prüfer
// (tools/replay/mechanical_invariants.mjs), records without dice by their key alone; (2) the revision metamorphoses
// through the product's own handlers (onEditedV4, onSwipedV4 with ST's copy of extra, refreshRevisionDisplay →
// reconcileRevisions after a deletion in mid-chat, regenerate): each leaves either a whole fold that passes the Prüfer or
// a blocked fold – never a whole fold on a broken state that the next turn would book on (one named class stays open:
// OPEN_M6). "until .280" marks a case red on 502b4c76 (there 4 of 61 deletion points left such a state).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Prüfer from '../../tools/replay/mechanical_invariants.mjs';
import { foldChat, foldBlock, messageEvents, rec } from '../../src/host.js';
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded as validateState } from '../helpers/area_model.js';
import { onEditedV4, onSwipedV4, refreshRevisionDisplay, prepareGenerationAsync } from '../../src/v4/runtime.js';
import { hash32 } from '../../src/util.js';

const content = await loadProductContent();
const E = await engineAt();
const { checkEvents } = Prüfer;
// a whole chat passes the Prüfer; in a build without the linear Prüfer its validateState at the end stands in
const checkChat = Prüfer.checkChat || ((_, chat, label) => { assert.deepEqual(validateState(foldChat(chat).state, content), [], label); return {}; });
const u22 = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const json = (s) => JSON.stringify(s);
const ORIGINAL = json(foldChat(u22).state);
const event = (i, t, pick = () => true) => structuredClone(messageEvents(u22[i]).find((e) => e.t === t && pick(e)));
/** A copy of the chat with these events added to the record of message i. */
function plus(i, ...events) {
    const chat = structuredClone(u22);
    rec(chat[i]).events.push(...events);
    return chat;
}
/** A player message of its own with a record (S8: its text and its input hash agree). */
const player = (mes, events) => ({ is_user: true, mes, extra: { avereth: { v: 4, input_hash: hash32(mes), events } } });

test('F4a Stufe 2: every class of double booking is found, also in records without dice', () => {
    checkChat(E, u22, 'user22');
    const LATE = 59; // a later, plain player turn of User22
    const cases = [
        ['contract created twice', plus(LATE, event(13, 'quest.created')), /contract quest\.\w+ created twice \(first at user22#13\)/],
        ['Guild payout twice', plus(LATE, event(53, 'transaction.completed', (e) => e.d.from === 'guild')), /Guild payout for quest\.clear_mossback_warrens_level_1 twice/],
        ['quest XP twice', plus(LATE, event(53, 'xp.changed', (e) => e.d.id === 'npc.dole')), /quest XP for quest\.clear_mossback_warrens_level_1 to npc\.dole twice/],
        ['encounter ended twice', plus(31, event(29, 'encounter.ended')), /encounter enc\.t12 ended twice/],
        ['loot twice', plus(31, event(29, 'entity.updated', (e) => e.d.set?.looted)), /looted twice \(first at user22#29\)/],
        ['career source twice', plus(31, event(29, 'career.recorded')), /career source fight:enc\.t12 recorded twice/],
        ['party claim paid beyond its amount', plus(LATE, { t: 'party.claim', d: { ...event(53, 'party.claim', (e) => e.d.paid === 80).d, paid: 95, previous: 2 } }), /party claim quest\.clear_mossback_warrens_level_1\/npc\.dole paid 95 of 80 gold/],
    ];
    // a record copied whole into a new message (no dice in it: only its keys can tell)
    const copy = structuredClone(u22);
    assert.ok(messageEvents(u22[13]).every((e) => e.rng_to == null));
    copy.push(player('*i look at the questboard again*', structuredClone(rec(u22[13]).events)));
    cases.push(['record copied without dice', copy, /contract quest\.\w+ created twice \(first at user22#13\)/]);
    // S8: a played player text changed without the engine's edit handler (the extension off) keeps its old booking
    const unhandled = structuredClone(u22);
    unhandled[17].mes = '*i walk away from dole*';
    cases.push(['player text edited without its handler', unhandled, /user22#17: the player's text is no longer the one its record was booked for/]);
    for (const [what, chat, message] of cases) assert.throws(() => checkChat(E, chat, 'user22'), message, `until .280: ${what} not found`);

    // a gift booked again after more than six later credits: the state's credit window no longer knows it (src/v4/domain.js
    // keeps six), the log does
    const gifts = structuredClone(u22);
    let coin = foldChat(u22).state.entities.pc.sheet.gold;
    const credit = (gold, d = {}) => [{ t: 'coin.changed', d: { id: 'pc', value: (coin += gold), delta: gold, why: 'test' } }, { t: 'transaction.completed', d: { to: 'pc', from: 'npc.dole', gold, at: 'loc.ashbridge', ...d } }];
    const gift = { id: 'gift.t40.0badc0de', said: '5 gold for the road', why: 'thanks' };
    gifts.push(player('*i take the coins dole offers*', credit(5, { gift })));
    for (let n = 0; n < 7; n++) gifts.push(player(`*i sell a pelt ${n}*`, credit(1, { for: `pelt ${n}` })));
    assert.ok(!foldChat(gifts).state.credits.some((c) => c.gift?.id === gift.id), 'the credit window has forgotten the gift');
    checkChat(E, gifts, 'user22');
    gifts.push(player('*i take the coins dole offers*', credit(5, { gift })));
    assert.throws(() => checkChat(E, gifts, 'user22'), /gift gift\.t40\.0badc0de booked twice \(first at user22#63\)/);

    // the same keys against the state before one record (the replay's per-record form)
    const s = foldChat(u22).state;
    for (const [e, message] of [
        [event(29, 'entity.updated', (x) => x.d.set?.looted), /looted twice/],
        [event(29, 'encounter.ended'), /encounter ended twice or not running/],
        [event(29, 'career.recorded'), /career source recorded twice/],
        [{ t: 'party.claim', d: { ...event(53, 'party.claim', (x) => x.d.paid === 80).d, paid: 95, previous: 2 } }, /party claim paid beyond what it is owed/],
    ]) assert.throws(() => checkEvents(E, s, [e], 'mutated'), message);
});

// M6 on User22 at .281: the deletion of a fight's start (M25, M43: encounter.updated of a fight that is not running) or of
// a level-up (M53: points assigned that the sheet does not have) is now blocked like T6's money and XP (src/host.js
// absoluteMismatch). One class stays open and is named here so that it cannot grow unseen: a deleted record of resource
// changes outside a fight (M37) leaves a later fight's snapshot apart from the sheet. No single recorded value tells
// this, only the state after the record; a fold stop on that state check would be a general stop on a diagnosis
// (ENT-340/341), so it belongs to the revision binding of every record (Fachplan F §4 F1, package F12-3), not to F4a.
const OPEN_M6 = { 37: 'PC sheet resources differ from encounter snapshot' };

test('F4a Stufe 2 (M6): a message deleted in mid-chat leaves a whole fold that passes the Prüfer or a blocked one, never a broken whole fold', async () => {
    const broken = [], open = [];
    let blocked = 0, whole = 0, first = null;
    for (let i = 1; i < u22.length - 1; i++) {
        const chat = structuredClone(u22);
        chat.splice(i, u22[i].is_user ? 2 : 1); // ST deletes the message (and a player message's reply); index.js refreshes
        refreshRevisionDisplay(chat);
        if (foldBlock(foldChat(chat))) { blocked++; first ??= chat; continue; }
        try { checkChat(E, chat, `deleted ${i}`); whole++; } catch (err) {
            if (OPEN_M6[i] && String(err.message).includes(OPEN_M6[i])) { open.push(i); continue; }
            broken.push(`${i}: ${String(err.message).split('\n').filter((l) => l.startsWith('+  ')).join(' ').slice(0, 160)}`);
        }
    }
    assert.deepEqual(broken, [], `until .280: a whole fold on a broken state (fight start or level-up deleted)`);
    assert.deepEqual(open, Object.keys(OPEN_M6).map(Number), 'the open class is still open (remove it here once F12-3 closes it)');
    assert.ok(blocked > 0 && whole > 0, `${blocked} blocked, ${whole} whole`);
    // a blocked history books nothing and asks no model on the next turn (Architecture patch A)
    first.push({ is_user: true, mes: 'I wait.', extra: {} });
    let calls = 0;
    const r = await prepareGenerationAsync(first, content, { settings: { planner: true }, llm: async () => { calls++; return '{}'; } });
    assert.equal(r.action, 'fold_blocked');
    assert.equal(calls, 0);
});

test('F4a Stufe 2 (M4′, M3′, M5): edits, swipes of earlier replies and regenerate through the product handlers', async () => {
    let edited = 0, swiped = 0;
    for (let i = 1; i < u22.length - 1; i++) {
        if (!messageEvents(u22[i]).length) continue;
        if (u22[i].is_user) {
            // M4′: an edit through onEditedV4 leaves the message unplayed and its later branch inactive (or blocks a booked
            // decision); restoring the exact text restores the exact state
            const chat = structuredClone(u22), text = chat[i].mes;
            chat[i].mes = `${text} (changed)`;
            onEditedV4(chat, i, content, {});
            if (!foldBlock(foldChat(chat))) checkChat(E, chat, `edited ${i}`);
            chat[i].mes = text;
            onEditedV4(chat, i, content, {});
            assert.equal(json(foldChat(chat).state), ORIGINAL, `edit and restore of ${i}`);
            edited++;
        } else if (i + 1 < u22.length) {
            // M3′: a new swipe of an earlier reply carries ST's copy of its extra: the stale copy books nothing, the later
            // branch goes inactive; swiping back restores the exact state, also after a reload (reconcileRevisions)
            const chat = structuredClone(u22), m = chat[i];
            m.swipes = [m.mes]; m.swipe_info = [{ extra: structuredClone(m.extra) }]; m.swipe_id = 0;
            refreshRevisionDisplay(chat);
            const original = { mes: m.mes, extra: structuredClone(m.extra) };
            m.swipes.push('Another reply.'); m.swipe_info.push({ extra: structuredClone(m.extra) });
            m.swipe_id = 1; m.mes = 'Another reply.';
            onSwipedV4(chat, i);
            assert.deepEqual(messageEvents(m), [], `${i}: ST's copy of extra is stale under another text`);
            assert.ok(chat.slice(i + 1).every((x) => x.avereth_inactive), `${i}: the later branch is inactive`);
            checkChat(E, chat, `swiped ${i}`);
            const loaded = JSON.parse(JSON.stringify(chat));
            refreshRevisionDisplay(loaded);
            Object.assign(loaded[i], { swipe_id: 0, mes: original.mes, extra: original.extra });
            onSwipedV4(loaded, i);
            assert.equal(json(foldChat(loaded).state), ORIGINAL, `swipe back to ${i}`);
            swiped++;
        }
    }
    assert.ok(edited >= 25 && swiped >= 20, `${edited} edits, ${swiped} swipes`);
    // M5: after an edit and its exact restoration, regenerating that (middle) player message reuses its booked record:
    // no model is asked, nothing is booked again
    const k = 35, chat = structuredClone(u22.slice(0, k + 1)), text = chat[k].mes, booked = json(rec(u22[k]));
    chat[k].mes = 'ill wait here'; onEditedV4(chat, k, content, {});
    chat[k].mes = text; onEditedV4(chat, k, content, {});
    const before = json(foldChat(chat).state);
    let calls = 0;
    await prepareGenerationAsync(chat, content, { type: 'regenerate', settings: { planner: true }, llm: async () => { calls++; return '{}'; } });
    assert.equal(calls, 0);
    assert.equal(json(rec(chat[k])), booked);
    assert.equal(json(foldChat(chat).state), before);
});
