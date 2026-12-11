// Nutzertest Phase 2, wave D (N6-R-42008, Rogue, user profile user_v3, candidate N6 adb2d3ca):
// SHOWN-01 (#56–#58, D3/D4: the engine protects possession; the item counts and is not copied): the cobbler's reply laid out
// "tin of dubbin" on the shelf and offered "tin of dubbin for the boots" for a gold, without naming the one as the other.
// "right, one gold then *i pay for the dubbin*" (#57) bought it and the engine made a second tin in his pack; "*i take the
// dubbin*" (#58) then took the shown one for nothing: two tins for one gold. A goods line without its object is the one
// thing the story showed in the same reply as the offer where the offer is, whose name is the line's or within it: buying
// it moves that thing.
// HUD-20 (#27): "Zurückweichen" chosen, "easy now *i say quietly and step back a few paces, giving her the den*" typed; the
// plan's step back named the vixen, the one other being there, and was refused as "Ziel: ausgewählt nichts, dein Text Red
// Fox Vixen A", while the same choice without words (#29) stepped back from her. It is the selection's step now.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn, loadNaturtest, userIndex } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N6-R-42008.json.gz';
const E = await engineAt(root);
const run = loadNaturtest(RUN);
const SHOWN = 'obj.t112.tin_of_dubbin';
const dubbin = (st) => Object.values(st.objects).filter((o) => /dubbin/.test(o.name));
const next = (t) => t.chat.concat(run.messages.slice(t.chat.length));
const refusal = (t) => E.host.rec(t.chat[t.index])?.action_error || '';

test('SHOWN-01 N6-R-42008 #57: buying the dubbin the cobbler laid out moves that tin to him; nothing is made', async () => {
    const t = await replayTurn(E, RUN, 57, { reply: true });
    assert.deepEqual(t.errors, []);
    assert.equal(t.before.objects[SHOWN].holder.loc, 'loc.ashbridge.dritts_cobbler_shop');
    assert.equal(t.after.entities.pc.sheet.gold, t.before.entities.pc.sheet.gold - 1);
    assert.deepEqual(dubbin(t.after).map((o) => [o.id, o.holder.entity]), [[SHOWN, 'pc']]);
    assert.ok(![...t.events, ...t.replyEvents].some((e) => e.t === 'object.created' && /dubbin/.test(e.d.object.name)));
});

test('SHOWN-01 N6-R-42008 #58: taking the dubbin after the purchase takes nothing more', async () => {
    const t57 = await replayTurn(E, RUN, 57, { reply: true });
    const t = await replayTurn(E, RUN, 58, { reply: true, chat: next(t57), carry: true });
    assert.deepEqual(t.errors, []);
    assert.match(t.after.last.outcome.actions[0], /^1\. NOTHING TO DO — he holds tin of dubbin already\./);
    assert.equal(dubbin(t.after).length, 1);
});

test('SHOWN-01 guard: a thing of other words laid out in that reply is not the line\'s ware; the purchase is made as before', async () => {
    const i = userIndex(run, 56) + 1;
    const extracted = run.answers[i].map((a) => ({ ...a, content: a.content.replace('"name":"tin of dubbin"', '"name":"squat clay pot"') }));
    const t56 = await replayTurn(E, RUN, 56, { reply: true, extracted });
    const pot = Object.values(t56.after.objects).find((o) => o.name === 'squat clay pot');
    assert.ok(pot, 'the pot lies in the shop');
    const t = await replayTurn(E, RUN, 57, { reply: true, chat: next(t56), carry: true });
    assert.deepEqual(t.errors, []);
    assert.equal(t.after.objects[pot.id].holder.loc, 'loc.ashbridge.dritts_cobbler_shop');
    assert.deepEqual(dubbin(t.after).map((o) => [o.name, o.holder.entity]), [['tin of dubbin for the boots', 'pc']]);
});

test('HUD-20 N6-R-42008 #27: "Zurückweichen" with words naming the one being there steps back from her', async () => {
    const t = await replayTurn(E, RUN, 27, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.equal(refusal(t), '');
    assert.deepEqual(t.before.scene.present, ['pc', 'mon.vixenbramblekiln']);
    assert.match(t.after.last.outcome.actions[0], /^1\. MOVES — one step back from Red Fox Vixen A \(SHORT → MEDIUM\)/);
});

test('HUD-20 guard: a step back from someone who is not the one being there still contradicts the selection', async () => {
    const t = await replayTurn(E, RUN, 27, { reply: false, answers: [{ purpose: 'plan', content: JSON.stringify({
        commands: [{ seq: 1, type: 'move', dir: 'away', target: 'npc.dritt', sprint: null, quote: 'step back a few paces, giving her the den' }],
        hud_binding: { id: '0b390cf8-0ca4-404c-9b9e-e6f7b89eda1b', decision: 'use', seqs: [1] } }) }] });
    assert.deepEqual(t.errors, []);
    assert.match(refusal(t), /Widerspruch: Ziel: ausgewählt nichts, dein Text /);
});
