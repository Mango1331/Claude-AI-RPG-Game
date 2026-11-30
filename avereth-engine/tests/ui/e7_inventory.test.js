// E7 (UI masterplan §6.6, action catalog §3.2, F2, GPR5): inventory, equipment and the ground. The system actions (#take of
// a free ground object, #drop, #use of a restorative or food outside a fight, #unequip, #equip) book what the very handler
// books for the planned command, and nothing of a story turn: no PULSE draw, no time, no planner, narrator or world
// reading. Handing over is a typed turn with its story (confirmed in the pane). Refusals are plain German before any
// turn. Archived game states: tests/ui/fixtures/scenarios.json.gz and the User20 originals.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';
import { validateActionSelection, actionPrefix, reconcileHudPlan } from '../../src/action_input.js';
import { inventoryModel, presentModel } from '../../src/ui/model/panes.js';
import { inventoryHtml, presentHtml } from '../../src/ui/view/hub.js';
import { systemPreview } from '../../src/ui/model/system_actions.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { itemTraits } from '../../src/v4/items.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url)))).chat;
const MARKET = SC.s07_kampf.chat;        // at 25: Alderwatch, a trail ration, worn gear, two people here
const SWORD = 'obj.t20.rusted_old_sword'; // U20 at 25: a free old sword on the floor of a catacomb room
const RATION = 'obj.t23.trail_ration';

function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`);
        return next.content;
    };
}
/** A system command as the composer sends it: no model call may happen. */
async function system(chat, text) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    assert.deepEqual(calls, [], `${text}: no model call`);
    return r;
}
async function planned(chat, command, quote) {
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, ...command, quote }] }) }]) });
}
const HANDLER = new Set(['object.moved', 'object.consumed', 'object.created', 'resource.changed', 'item.changed', 'item.equipped', 'coin.changed']);
const handlerEvents = (chat) => (rec(chat.at(-1))?.events || []).filter((e) => HANDLER.has(e.t)).map((e) => ({ ...e, d: { ...e.d, quote: undefined } }));
const turnEvents = (chat) => (rec(chat.at(-1))?.events || []).map((e) => e.t);
const outcome = (chat) => (rec(chat.at(-1))?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;

/** The market state at 25 with two healing potions and HP lowered (as tests/v4/patch72_items.test.js builds them). */
function withPotions(hp = 30) {
    const chat = structuredClone(MARKET.slice(0, 25)), s = foldChat(chat).state;
    const potion = { id: 'obj.test.healing_potion', name: 'healing potion', kind: 'item', stack: true, qty: 2, unit: null, ...itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: potion } }, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: hp } });
    return chat;
}

test('E7 F2/GPR5: #take of a free ground object books the planned take; no PULSE, no time, no model call', async () => {
    const base = structuredClone(U20.slice(0, 25));
    assert.ok(presentModel(foldChat(base).state, content).ground.some((g) => g.id === SWORD && g.take));
    const a = structuredClone(base), b = structuredClone(base);
    const r = await system(a, `#take ${SWORD}`);
    assert.equal(r.action, 'panels', 'a system panel, no narration');
    await planned(b, { type: 'take', object: SWORD }, 'I pick up the old sword.');
    assert.deepEqual(handlerEvents(a), handlerEvents(b), 'the same handler booking');
    assert.equal(foldChat(a).state.objects[SWORD].holder.entity, 'pc');
    assert.ok(!turnEvents(a).includes('pulse.rolled') && !turnEvents(a).includes('time.advanced'), 'no PULSE draw, no time');
    assert.ok(turnEvents(b).includes('pulse.rolled'), 'the planned turn draws PULSE (a story turn)');
    assert.equal(foldChat(a).state.clock.minute, foldChat(base).state.clock.minute);
});

test('E7 F2/GPR5: #use of food and of a healing potion outside a fight books the planned use; capped; one unit', async () => {
    const a = structuredClone(MARKET.slice(0, 25)), b = structuredClone(MARKET.slice(0, 25));
    await system(a, `#use ${RATION}`);
    await planned(b, { type: 'use', object: RATION, qty: 1 }, 'I eat the trail ration.');
    assert.deepEqual(handlerEvents(a), handlerEvents(b));
    assert.ok(handlerEvents(a).some((e) => e.t === 'object.consumed'));
    const p = withPotions(30), q = withPotions(30);
    await system(p, '#use obj.test.healing_potion');
    await planned(q, { type: 'use', object: 'obj.test.healing_potion', qty: 1 }, 'I drink a healing potion.');
    assert.deepEqual(handlerEvents(p), handlerEvents(q));
    const sp = foldChat(p).state;
    assert.equal(sp.entities.pc.sheet.hp, 60, 'HP 30 → 60 (+30)');
    assert.equal(sp.objects['obj.test.healing_potion'].qty, 1, 'one unit used');
    // at full HP the handler refuses: nothing used up, the reason in German before any turn
    const full = foldChat(withPotions(80)).state;
    assert.deepEqual(systemPreview(full, content, { type: 'use', object: 'obj.test.healing_potion', qty: 1 }), { ok: false, reason: 'Es hätte jetzt keine Wirkung.' });
});

test('E7 F2/GPR5: #drop and #unequip book the planned drop and unequip; worn gear comes back to the pack', async () => {
    const base = structuredClone(MARKET.slice(0, 25));
    const a = structuredClone(base), b = structuredClone(base);
    await system(a, `#drop ${RATION}`);
    await planned(b, { type: 'drop', object: RATION }, 'I put the trail ration down.');
    assert.deepEqual(handlerEvents(a), handlerEvents(b));
    assert.equal(foldChat(a).state.objects[RATION].holder.loc, foldChat(a).state.scene.at);
    const s = foldChat(base).state, worn = s.entities.pc.sheet.equipment.weapon;
    const ref = typeof worn === 'string' ? worn : worn.object || worn.id;
    const c = structuredClone(base), d = structuredClone(base);
    await system(c, '#unequip weapon');
    await planned(d, { type: 'unequip', object: `item.${ref}` }, 'I take my weapon off.');
    assert.deepEqual(handlerEvents(c), handlerEvents(d));
    assert.equal(foldChat(c).state.entities.pc.sheet.equipment.weapon ?? null, null);
    assert.ok(!turnEvents(c).includes('pulse.rolled'));
    // the starter staff taken off is template gear of the sheet: the pane offers to wear it again, #equip does it
    const back = inventoryModel(foldChat(c).state, content).groups.flatMap((g) => g.items).find((i) => i.id === `item.${ref}`);
    assert.ok(back?.equippable, 'Ausrüsten for the template gear');
    await system(c, `#equip item.${ref}`);
    assert.equal(foldChat(c).state.entities.pc.sheet.equipment.weapon, ref);
});

test('E7 refusals: a keeper\'s thing, a tool through #use, a fight; each a German reason first and a refusal panel without a turn', async () => {
    const s = foldChat(MARKET, 25).state;
    assert.equal(systemPreview(s, content, { type: 'use', object: 'item.small_pouch', qty: 1 }).ok, true, 'the handler itself lets a tool be used');
    const tool = structuredClone(MARKET.slice(0, 25));
    const r = await system(tool, '#use item.small_pouch');
    assert.equal(r.action, 'panels');
    assert.match(r.panels.join('\n'), /#use is for healing items and food/);
    assert.equal(handlerEvents(tool).length, 0, 'nothing booked');
    // an object a person here keeps is never taken by a click
    const kept = Object.values(s.objects).find((o) => o.holder?.entity && o.holder.entity !== 'pc');
    if (kept) {
        const k = structuredClone(MARKET.slice(0, 25));
        const rk = await system(k, `#take ${kept.id}`);
        assert.match(rk.panels.join('\n'), /free object on the ground/);
        assert.equal(handlerEvents(k).length, 0);
    }
    // a fight: every admin action waits
    const fight = SC.s07_kampf.chat.slice(0, 81);
    assert.ok(foldChat(fight).state.encounter);
    assert.equal(systemPreview(foldChat(fight).state, content, { type: 'take', object: SWORD }).reason, 'Nicht während eines Kampfes.');
    const f = structuredClone(fight);
    const rf = await system(f, `#drop ${RATION}`);
    assert.match(rf.panels.join('\n'), /Finish the current encounter/);
    // a system action the handler refuses (a healing potion at full HP) is told in plain words on the turn card too
    const u = withPotions(80);
    const r2 = await system(u, '#use obj.test.healing_potion');
    assert.equal(r2.action, 'panels');
    assert.equal(handlerEvents(u).length, 0, 'nothing drunk');
    const card = turnChanges(foldChat(u, u.length - 1).state, foldChat(u).state, rec(u.at(-1)), null, content);
    assert.ok(card.items.some((i) => i.text === 'Nicht benutzt: Es hätte jetzt keine Wirkung.'), JSON.stringify(card.items));
});

test('E7: handing over is a typed turn with its story; the same booking as the planned give; only to a person here; confirmed', async () => {
    const base = structuredClone(MARKET.slice(0, 25)), s = foldChat(base).state;
    const to = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc');
    const sel = { id: 'g', kind: 'give', object: RATION, to };
    const check = validateActionSelection(sel, s, content);
    assert.ok(check.ok);
    assert.match(check.preview.label, / an /);
    const a = structuredClone(base), b = structuredClone(base), calls = [];
    a.push({ mes: 'Geben', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(a), encounter: null, mode: 'hud_roleplay', selection: sel, text: 'Geben', label: 'Geben' } } });
    const r = await prepareGenerationAsync(a, content, { type: 'normal', llm: scripted([], calls) });
    assert.deepEqual(calls, [], 'no planner call; the narration follows as for every turn');
    assert.equal(r.action, 'context', 'a story turn (narration next)');
    await planned(b, { type: 'give', object: RATION, to }, 'I give him the trail ration.');
    assert.deepEqual(handlerEvents(a), handlerEvents(b));
    assert.equal(foldChat(a).state.objects[RATION].holder.entity, to);
    // only a person here; not more than he carries
    assert.equal(validateActionSelection({ ...sel, to: 'npc.nobody' }, s, content).reason, 'Diese Person ist nicht hier.');
    assert.equal(validateActionSelection({ ...sel, qty: 5 }, s, content).reason, 'Ungültige Menge');
    // the mixed mode binds object, person and amount
    const input = { selection: sel, text: 'x' };
    assert.equal(reconcileHudPlan(input, [{ seq: 1, type: 'give', object: RATION, to, quote: 'x' }], { id: 'g', decision: 'use', seqs: [1] }).ok, true);
    assert.equal(reconcileHudPlan(input, [{ seq: 1, type: 'give', object: RATION, to: 'npc.other', quote: 'x' }], { id: 'g', decision: 'use', seqs: [1] }).ok, false);
});

test('E7 panes: the actions each item allows; contract pieces and handing over ask again; in a fight the pane is for reading', () => {
    const s = foldChat(MARKET, 25).state;
    const m = inventoryModel(s, content);
    const items = m.groups.flatMap((g) => g.items);
    const ration = items.find((i) => i.id === RATION), slip = items.find((i) => i.quest), pouch = items.find((i) => i.id === 'item.small_pouch');
    assert.equal(ration.useAs, 'system');
    assert.equal(pouch.useAs, 'turn');
    assert.ok(ration.drop && ration.give);
    const html = inventoryHtml(m);
    assert.match(html, new RegExp(`data-av-use-now="${RATION.replace(/\./g, '\\.')}"`));
    assert.match(html, new RegExp(`data-av-drop-ask="${slip.id.replace(/\./g, '\\.')}"`), 'a contract piece asks again');
    assert.match(html, /data-av-unequip="weapon"/);
    assert.match(inventoryHtml(m, { pending: { kind: 'give', id: RATION } }), /data-av-give-select=.*data-av-give-yes/s);
    assert.match(inventoryHtml(m, { pending: { kind: 'drop', id: slip.id } }), /Wirklich hier liegen lassen\?/);
    // the ground: a free object is taken at once
    assert.match(presentHtml(presentModel(foldChat(U20, 25).state, content)), /data-av-take="obj\.t20\.rusted_old_sword"/);
    // a fight: no action in the pane (F3)
    const fight = inventoryModel(foldChat(SC.s07_kampf.chat, 81).state, content);
    assert.ok(fight.groups.flatMap((g) => g.items).every((i) => !i.useAs && !i.drop && !i.give && !i.equippable));
    assert.ok(fight.worn.every((w) => !w.unequip));
    assert.match(inventoryHtml(fight), /Kampfsteuerung/);
});
