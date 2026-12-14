// N9-02 (Abschlusskorrektur N9, P3-W-43001-N8 #79): "Näher gehen" with a combat skill on an aware foe before a fight.
// The HUD's selection opened the fight; the wolf had the initiative and backed off first, so the opening's trial already
// held records and the opening became the real fight's first round. In that round state.encounter was not yet set, and
// src/combat.js approachInstead dropped his declared step: the turn was refused with "no movement was declared". The
// guard now asks for the fight being resolved (ctx.enc, not the trial), not for the state's: his chosen step is made,
// the attack follows only in reach; nothing unchosen moves, range, resources and initiative are unchanged.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
import { NUTZER_CASES, seedChat, withFightBand, selectionOf, wordsOf, planOf, observe, judge, turnsOf } from '../../tools/st_live/hud_matrix_cases.mjs';
import { validateActionSelection, actionPrefix, hudCommands } from '../../src/action_input.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const { content } = E;
const { foldChat, rec } = E.host;
const RUN = 'tests/replay/fixtures/nutzertest/P3-W-43001-N8.json.gz', WOLF = 'mon.monwolves_trail_pair_2';

const pcRecords = (o) => (o.records || []).filter((x) => x.actor === 'pc');

test('N9-02 #79 (P3-W-43001-N8): the HUD\'s step with Heavy Slash at the backing wolf is made, the attack said not made', async () => {
    const r = await replayTurn(E, RUN, 79, { reply: false });
    const o = r.events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome || {};
    assert.equal(o.illegal || null, null, `not refused: ${o.illegal}`);
    const mine = pcRecords(o);
    assert.equal(mine[0]?.kind, 'move', JSON.stringify(mine));
    assert.deepEqual([mine[0].from,mine[0].to],[0,1]);
    assert.match(mine[0].attack_not_made, /MEDIUM.*SHORT/);
    assert.ok(mine.some((x) => x.attack_not_made), 'the attack is not made (one more band to close)');
    assert.ok(!mine.some((x) => x.kind === 'attack'), 'no attack out of reach');
    // the wolf acted first (its initiative, its backing off): unchanged
    const wolf = (o.records || []).filter((x) => x.actor === WOLF);
    assert.ok(wolf.length > 0, 'the wolf acts in the order');
});

/** One turn as SillyTavern plays it (tests/replay/naturtest_hud_matrix.test.js play()). */
async function play(chat, c, sub) {
    const before = foldChat(chat).state;
    const sel = selectionOf(sub), words = wordsOf(sub);
    if (c.way !== 'free') {
        const v = validateActionSelection(sel, before, content);
        if (!v.ok) return observe(before, before, null, { sent: false, reason: v.reason });
    }
    const i = chat.length;
    const text = c.way === 'hud' ? 'Matrix-Auswahl' : words;
    chat.push({ mes: text, is_user: true, name: 'You', extra: c.way === 'free' ? {} : { avereth_action_input: { v: 1, id: `in-${i}`, revision: 1, mode: c.way === 'hud' ? 'hud_roleplay' : 'hud_free', base_revision: actionPrefix(chat, i), selection: sel, text } } });
    const llm = async ({ purpose }) => {
        if (purpose !== 'plan') throw new Error(`asked ${purpose}`);
        if (c.way === 'free') return JSON.stringify(planOf(sub));
        const commands = hudCommands(sel).map((x) => ({ ...x, quote: words }));
        return JSON.stringify({ commands, hud_binding: { id: sel.id, decision: 'use', seqs: commands.map((x) => x.seq) } });
    };
    await E.runtime.prepareGenerationAsync(chat, content, { settings: { planner: true }, llm });
    const o = observe(before, foldChat(chat).state, rec(chat[i]));
    chat.push({ mes: 'The moment passes.', is_user: false, name: 'Avereth', extra: {} });
    if (E.runtime.processReplyAny(chat, i + 1, content).extract) await E.runtime.runExtraction(chat, i + 1, content, async () => toJsonLines('{"scene":"here","expected":{},"deltas":[]}'));
    return o;
}

test('N9-02 the user test\'s situation through the HUD matrix rule (HUD and free text): the step is his, the fight opens, the rule holds', async () => {
    const sigs = [];
    for (const c of NUTZER_CASES) {
        const { chat } = seedChat(c);
        withFightBand(chat, foldChat(chat).state, c);
        for (const sub of turnsOf(c)) {
            const o = await play(chat, c, sub);
            assert.equal(o.sent, true, `${c.id}: sent (${o.reason})`);
            assert.equal(judge(sub, o), null, `${c.id}: ${JSON.stringify(judge(sub, o))}`);
            assert.equal(o.illegal, null, `${c.id}: ${o.illegal}`);
            sigs.push([o.pc.join('/'), o.notMade, o.opened]);
        }
    }
    assert.equal(new Set(sigs.map((s) => JSON.stringify(s))).size, 1, `HUD and free text agree: ${JSON.stringify(sigs)}`);
});

test('N9-02 guard: without his chosen step nothing moves him; the attack out of reach is refused whole (HUD before sending, free text in its turn)', async () => {
    for (const way of ['hud', 'free']) {
        const c = { ...NUTZER_CASES[0], act: 'attack', way, id: `n9-guard-attack-${way}` };
        const { chat } = seedChat(c);
        withFightBand(chat, foldChat(chat).state, c);
        const o = await play(chat, c, c);
        assert.equal(judge(c, o), null, `${c.id}: ${JSON.stringify(judge(c, o))}`);
        assert.equal(o.stepped, false, `${c.id}: no step he did not choose`);
        assert.ok(!o.pc.includes('attack'), `${c.id}: no attack out of reach`);
        if (way === 'free') assert.match(o.illegal || '', /no movement was declared/);
        else assert.equal(o.sent, false);
    }
});
