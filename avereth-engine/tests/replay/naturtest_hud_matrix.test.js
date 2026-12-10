// Mechanikrunde N10 B (ENT-426, Fachplan Naturtest-Mechanikverbesserungen §9.4 item 3, §12.6 package 6): the HUD matrix
// through the engine. Every case of tools/st_live/hud_matrix_cases.mjs (Warrior/Rogue/Mage × ENGAGED/SHORT/MEDIUM/LONG ×
// aware/unaware × before/in a fight × approach/sprint/attack/step/split × free text/HUD/mixed) from the natural test's
// own chats, played as SillyTavern plays it: the HUD way as the composer's input record (checked first by the same
// validateActionSelection that closes the composer's send button; no planner for a selection alone), the mixed way as
// the record with his words and the planner binding the selection, free text with the planner's plan. Each case meets the
// rule's expectation (judge), and the ways of one situation agree. The same cases run with real clicks in SillyTavern:
// tools/st_live/hud_matrix_smoke.mjs (npm run smoke:st:isolated -- --mode hud_matrix).
// The matrix found two places where the HUD refused what free text books under the same rule (N5 B, "HUD und Freitext
// sollen dieselbe Regel nutzen"): the step and the attack on one unaware of him before a fight (the concealed approach;
// the HUD asked for the attack alone), and in a fight the step with an attack still out of reach after it (the HUD
// refused the turn); both are the free text's lowering now (src/action_input.js validatePhase).
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
import { CASES, BANDS, BASES, seedChat, withFightBand, selectionOf, wordsOf, planOf, observe, judge, groupOf, turnsOf, signature, targetOf } from '../../tools/st_live/hud_matrix_cases.mjs';
import { validateActionSelection, actionPrefix, hudCommands } from '../../src/action_input.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const { content } = E;
const { foldChat, rec } = E.host;

/** One turn of a case the way SillyTavern plays it; then the reply, read by an empty report. */
async function play(chat, c, sub) {
    const before = foldChat(chat).state;
    const sel = selectionOf(sub), words = wordsOf(sub);
    if (c.way !== 'free') {
        const v = validateActionSelection(sel, before, content);
        if (!v.ok) return observe(before, before, null, { sent: false, reason: v.reason });
    }
    const i = chat.length;
    // the composer: no words → its label as the text, "Text ist nur Rollenspiel" (no planner); with words "Auch Handlungen im Text"
    const text = c.way === 'hud' ? 'Matrix-Auswahl' : words;
    chat.push({ mes: text, is_user: true, name: 'You', extra: c.way === 'free' ? {} : { avereth_action_input: { v: 1, id: `in-${i}`, revision: 1, mode: c.way === 'hud' ? 'hud_roleplay' : 'hud_free', base_revision: actionPrefix(chat, i), selection: sel, text } } });
    const asked = [];
    const llm = async ({ purpose }) => {
        asked.push(purpose);
        if (purpose !== 'plan') throw new Error(`asked ${purpose}`);
        if (c.way === 'free') return JSON.stringify(planOf(sub));
        const commands = hudCommands(sel).map((x) => ({ ...x, quote: words }));
        return JSON.stringify({ commands, hud_binding: { id: sel.id, decision: 'use', seqs: commands.map((x) => x.seq) } });
    };
    await E.runtime.prepareGenerationAsync(chat, content, { settings: { planner: true }, llm });
    const o = observe(before, foldChat(chat).state, rec(chat[i]));
    o.asked = asked;
    chat.push({ mes: 'The moment passes.', is_user: false, name: 'Avereth', extra: {} });
    if (E.runtime.processReplyAny(chat, i + 1, content).extract) await E.runtime.runExtraction(chat, i + 1, content, async () => toJsonLines('{"scene":"here","expected":{},"deltas":[]}'));
    return o;
}
async function runCase(c) {
    const { chat } = seedChat(c);
    withFightBand(chat, foldChat(chat).state, c);
    assert.deepEqual(foldChat(chat).errors || [], [], `${c.id}: the seed folds`);
    const out = [];
    for (const sub of turnsOf(c)) {
        const o = await play(chat, c, sub);
        out.push({ sub, o });
        if (!o.sent) break;
    }
    return out;
}

const results = new Map();
test('HUD matrix: 58 cases, each meets the rule (N5 B, Ambush, sprint, reach); the HUD asks no planner, words do', async () => {
    assert.equal(CASES.length, 58);
    const failed = [];
    for (const c of CASES) {
        const turns = await runCase(c);
        results.set(c.id, turns);
        turns.forEach(({ sub, o }, k) => {
            const why = judge(sub, o);
            if (why) failed.push(`${c.id}${turns.length > 1 ? ` turn ${k + 1}` : ''}: ${why.join('; ')}`);
            if (o.sent) {
                const plannerAsked = o.asked.filter((p) => p === 'plan').length;
                if ((c.way === 'hud') !== (plannerAsked === 0)) failed.push(`${c.id}: planner asked ${plannerAsked}× on the ${c.way} way`);
            }
        });
    }
    assert.deepEqual(failed, []);
});

test('HUD matrix: the ways of one situation agree (a HUD refused before sending = a free text turn that books nothing)', () => {
    const groups = new Map();
    for (const c of CASES) {
        if (c.act === 'sprint' && c.fight === 'pre') continue; // no sprint in the HUD before a fight: its step is the "step" case
        const turns = results.get(c.id);
        const sig = turns.map(({ o }) => (o.sent && o.pc.length + (o.stepped ? 1 : 0) + (o.opened ? 1 : 0) > 0 ? signature(o) : 'nothing')).join(' | ');
        groups.set(groupOf(c), [...(groups.get(groupOf(c)) || []), [c.way, sig]]);
    }
    const compared = [...groups].filter(([, l]) => l.length > 1);
    assert.ok(compared.length >= 10, `${compared.length} situations with more than one way`);
    for (const [g, l] of compared) assert.equal(new Set(l.map(([, s]) => s)).size, 1, `${g}: ${JSON.stringify(l)}`);
});

test('HUD matrix covers every class, band, awareness, fight stage, action and way; separate turns are their own cases', () => {
    const seen = (k) => new Set(CASES.map((c) => c[k]));
    assert.deepEqual([...seen('cls')].sort(), ['mage', 'rogue', 'warrior']);
    assert.deepEqual([...seen('band')].sort(), [...BANDS].sort());
    assert.deepEqual([...seen('aware')].sort(), [false, true]);
    assert.deepEqual([...seen('fight')].sort(), ['in', 'pre']);
    assert.deepEqual([...seen('act')].sort(), ['approach', 'attack', 'split', 'sprint', 'step']);
    assert.deepEqual([...seen('way')].sort(), ['free', 'hud', 'mixed']);
    for (const cls of Object.keys(BASES)) for (const fight of ['pre', 'in']) assert.ok(CASES.some((c) => c.cls === cls && c.fight === fight && c.way === 'hud'), `${cls} ${fight}`);
    // split: two turns, the step and then the attack alone (never one action)
    const split = results.get('mage-pre-LONG-unaware-split-hud');
    assert.deepEqual(split.map(({ sub, o }) => [sub.act, sub.band, o.pc.join('/'), o.bands(targetOf(sub)).join('→')]), [['step', 'LONG', '', 'LONG→MEDIUM'], ['attack', 'MEDIUM', 'attack', 'MEDIUM→MEDIUM']]);
});

test('N5 B in the HUD before a fight on one unaware of him: the step with the attack is the concealed approach (as free text); out of reach after it, the scene step', () => {
    const c = CASES.find((x) => x.id === 'warrior-pre-MEDIUM-unaware-approach-hud');
    const { chat } = seedChat(c);
    const s = foldChat(chat).state;
    const sel = selectionOf(c);
    const v = validateActionSelection(sel, s, content);
    assert.equal(v.ok, true, v.reason);
    assert.equal(v.preview.approach_only, true);
    assert.match(v.preview.attack_not_made, /his declared approach brings him to SHORT; Basic Attack reaches ENGAGED at most/);
    assert.deepEqual([v.mapped.intent.kind, v.mapped.intent.move, v.mapped.intent.move_target], ['attack', 'closer', targetOf(c)]);
    // in reach after the step: the concealed approach itself, with its cost for the composer's label
    const near = CASES.find((x) => x.id === 'warrior-pre-SHORT-unaware-approach-hud');
    const s2 = foldChat(seedChat(near).chat).state;
    const v2 = validateActionSelection(selectionOf(near), s2, content);
    assert.equal(v2.ok, true, v2.reason);
    assert.deepEqual(v2.preview.costs, [{ amount: 5, resource: 'sta' }]);
    // the attack before the step stays refused (Ambush: one opening action), and so does the attack alone from afar
    assert.equal(validateActionSelection({ ...sel, steps: [...sel.steps].reverse() }, s, content).ok, false);
    assert.equal(validateActionSelection(sel.steps[1], s, content).ok, false);
});

test('N5 B in the HUD in a fight: the step with an attack still out of reach after it is his Turn\'s step (as free text), not a refusal', () => {
    const c = CASES.find((x) => x.id === 'warrior-in-LONG-aware-approach-hud');
    const { chat } = seedChat(c);
    withFightBand(chat, foldChat(chat).state, c);
    const s = foldChat(chat).state;
    const v = validateActionSelection(selectionOf(c), s, content);
    assert.equal(v.ok, true, v.reason);
    assert.equal(v.preview.approach_only, true);
    assert.deepEqual(v.mapped.intent.phase.map((a) => a.kind), ['move', 'attack']);
    const [{ o }] = results.get(c.id);
    assert.deepEqual([o.pc, o.notMade, o.spent('sta')], [['move'], true, 0]);
});
