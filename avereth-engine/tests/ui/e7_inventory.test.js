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
import { inventoryHtml, presentHtml, giveAmount } from '../../src/ui/view/hub.js';
import { systemPreview } from '../../src/ui/model/system_actions.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { rewardDescription } from '../../src/v4/special_rewards.js';
import { itemTraits, itemProfile, restoreEffect, priceAudit, priceOf } from '../../src/v4/items.js';
import { heldUnits } from '../../src/v4/trade.js';
import { deriveCharacter } from '../../src/derived.js';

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
    assert.equal(outcome(b).auth.pulse.frame, 'dungeon');
    assert.equal(turnEvents(b).filter(t=>t==='pulse.rolled').length,1, 'a planned action in a living dungeon retains its window');
    assert.equal(foldChat(a).state.clock.minute, foldChat(base).state.clock.minute);
});

test('E7 F2/GPR5: #use of food and of a healing potion outside a fight books the planned use; capped; one unit', async () => {
    const a = structuredClone(MARKET.slice(0, 25)), b = structuredClone(MARKET.slice(0, 25));
    await system(a, `#use ${RATION}`);
    await planned(b, { type: 'use', object: RATION, qty: 1 }, 'I eat the trail ration.');
    assert.deepEqual(handlerEvents(a), handlerEvents(b));
    assert.ok(handlerEvents(a).some((e) => e.t === 'object.consumed'));
    const p = withPotions(30), q = withPotions(30);
    const actual = await system(p, '#use obj.test.healing_potion');
    await planned(q, { type: 'use', object: 'obj.test.healing_potion', qty: 1 }, 'I drink a healing potion.');
    assert.deepEqual(handlerEvents(p), handlerEvents(q));
    const sp = foldChat(p).state;
    assert.equal(sp.entities.pc.sheet.hp, 43, '16% of 80, rounded to 13');
    assert.match(actual.panels.join(' '), /HP 30 → 43 \(\+13\)/);
    assert.doesNotMatch(outcome(q).actions.join(' '), /lost/);
    assert.equal(handlerEvents(p).find(e=>e.t==='resource.changed').d.why, 'healing potion (13 HP)');
    assert.equal(sp.objects['obj.test.healing_potion'].qty, 1, 'one unit used');
    // the cap: at 70 HP the potion heals to the maximum, as the planned use does (review of .275: the name promised it)
    const c = withPotions(70), d = withPotions(70), max = deriveCharacter(foldChat(c).state.entities.pc.sheet, content).maxHp;
    assert.equal(max, 80);
    assert.match(systemPreview(foldChat(c).state, content, {type:'use',object:'obj.test.healing_potion',qty:1}).line, /\+10; 3 beyond his maximum of 80 is lost/);
    await system(c, '#use obj.test.healing_potion');
    await planned(d, { type: 'use', object: 'obj.test.healing_potion', qty: 1 }, 'I drink a healing potion.');
    assert.deepEqual(handlerEvents(c), handlerEvents(d));
    assert.match(outcome(d).actions.join(' '), /\+10; 3 beyond his maximum of 80 is lost/);
    assert.equal(foldChat(c).state.entities.pc.sheet.hp, max, `HP 70 → ${max} (capped)`);
    // at full HP the handler refuses: nothing used up, the reason in German before any turn
    const full = foldChat(withPotions(80)).state;
    assert.deepEqual(systemPreview(full, content, { type: 'use', object: 'obj.test.healing_potion', qty: 1 }), { ok: false, reason: 'No effect right now.' });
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
    assert.ok(back?.equippable, 'Equip for the template gear');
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
    assert.equal(systemPreview(foldChat(fight).state, content, { type: 'take', object: SWORD }).reason, 'Unavailable during combat.');
    const f = structuredClone(fight);
    const rf = await system(f, `#drop ${RATION}`);
    assert.match(rf.panels.join('\n'), /Finish the current encounter/);
    // a system action the handler refuses (a healing potion at full HP) is told in plain words on the turn card too
    const u = withPotions(80);
    const r2 = await system(u, '#use obj.test.healing_potion');
    assert.equal(r2.action, 'panels');
    assert.equal(handlerEvents(u).length, 0, 'nothing drunk');
    const card = turnChanges(foldChat(u, u.length - 1).state, foldChat(u).state, rec(u.at(-1)), null, content);
    assert.ok(card.items.some((i) => i.text === 'Not used: No effect right now.'), JSON.stringify(card.items));
});

test('E7: handing over is a typed turn with its story; the same booking as the planned give; only to a person here; confirmed', async () => {
    const base = structuredClone(MARKET.slice(0, 25)), s = foldChat(base).state;
    const to = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc');
    const sel = { id: 'g', kind: 'give', object: RATION, to };
    const check = validateActionSelection(sel, s, content);
    assert.ok(check.ok);
    assert.match(check.preview.label, / to /);
    const a = structuredClone(base), b = structuredClone(base), calls = [];
    a.push({ mes: 'Geben', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(a), encounter: null, mode: 'hud_roleplay', selection: sel, text: 'Geben', label: 'Geben' } } });
    const r = await prepareGenerationAsync(a, content, { type: 'normal', llm: scripted([], calls) });
    assert.deepEqual(calls, [], 'no planner call; the narration follows as for every turn');
    assert.equal(r.action, 'context', 'a story turn (narration next)');
    await planned(b, { type: 'give', object: RATION, to }, 'I give him the trail ration.');
    assert.deepEqual(handlerEvents(a), handlerEvents(b));
    assert.equal(foldChat(a).state.objects[RATION].holder.entity, to);
    // only a person here; not more than he carries
    assert.equal(validateActionSelection({ ...sel, to: 'npc.nobody' }, s, content).reason, 'That person is not here.');
    assert.equal(validateActionSelection({ ...sel, qty: 5 }, s, content).reason, 'Invalid quantity');
    // the mixed mode binds object, person and amount
    const input = { selection: sel, text: 'x' };
    assert.equal(reconcileHudPlan(input, [{ seq: 1, type: 'give', object: RATION, to, quote: 'x' }], { id: 'g', decision: 'use', seqs: [1] }).ok, true);
    assert.equal(reconcileHudPlan(input, [{ seq: 1, type: 'give', object: RATION, to: 'npc.other', quote: 'x' }], { id: 'g', decision: 'use', seqs: [1] }).ok, false);
});

test('E7: one of a stack (engine side): the typed give with quantity 1 hands over exactly one unit, as the planned give of one does', async () => {
    // s07_kampf at 75: three risen bones in his pack, Ossen here. Review of .275: the pane sent the quantity 1 as none, and
    // without a quantity the give handler moves the whole stack; the row itself is checked in the host (ops273
    // giveStackOne, red on 7348dc67), this case pins what the engine books for the quantity the row now sends
    const base = structuredClone(MARKET.slice(0, 75)), s = foldChat(base).state, BONES = 'obj.loot.risen_bones.bone.f';
    const held = (chat) => heldUnits(foldChat(chat).state, BONES);
    assert.equal(held(base), 3);
    const sel = { id: 'g1', kind: 'give', object: BONES, to: 'npc.ossen', qty: 1 };
    assert.ok(validateActionSelection(sel, s, content).ok);
    const a = structuredClone(base), b = structuredClone(base), calls = [];
    a.push({ mes: 'Geben', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(a), encounter: null, mode: 'hud_roleplay', selection: sel, text: 'Geben', label: 'Geben' } } });
    await prepareGenerationAsync(a, content, { type: 'normal', llm: scripted([], calls) });
    assert.deepEqual(calls, []);
    await planned(b, { type: 'give', object: BONES, to: 'npc.ossen', qty: 1 }, 'I hand Ossen one of the bones.');
    assert.deepEqual(handlerEvents(a), handlerEvents(b));
    assert.equal(held(a), 2, 'one bone handed over, two kept');
    // without a quantity the whole stack goes (the handler's rule, unchanged)
    const c = structuredClone(base);
    c.push({ mes: 'Geben', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(c), encounter: null, mode: 'hud_roleplay', selection: { ...sel, qty: undefined }, text: 'Geben', label: 'Geben' } } });
    await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([]) });
    assert.equal(held(c), 0);
});

test('E7 (review of .275): a dead PC: no system action (a potion books nothing: the campaign has ended); typed turns stay refused', async () => {
    const chat = withPotions(30);
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 0 } }, { t: 'entity.status', d: { id: 'pc', status: 'dead' } });
    const s = foldChat(chat).state;
    assert.equal(s.entities.pc.status, 'dead');
    const npc = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && !s.party?.members?.[id]);
    for (const cmd of ['#use obj.test.healing_potion', '#drop obj.test.healing_potion', '#unequip weapon', `#use ${RATION}`, `#party invite ${npc}`]) {
        const c = structuredClone(chat);
        const r = await system(c, cmd);
        assert.equal(r.action, 'panels', cmd);
        assert.match(r.panels.join('\n'), /Alaric is dead \(0 HP\)\. The campaign has ended/, cmd);
        assert.deepEqual(handlerEvents(c), [], `${cmd}: nothing booked`);
        assert.equal(foldChat(c).state.entities.pc.sheet.hp, 0, `${cmd}: no HP for a dead character`);
    }
    assert.equal(systemPreview(s, content, { type: 'use', object: 'obj.test.healing_potion', qty: 1 }).reason, 'Alaric is dead. Campaign over.');
    const to = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc');
    // typed turns were refused for a dead PC before (validateActionSelection), unchanged
    assert.equal(validateActionSelection({ id: 'g', kind: 'give', object: RATION, to }, s, content).ok, false);
});

test('E7 F2 (review of .275): #take only of a free thing nobody may keep: not by a trader (Deylmere\'s counter), not with foes at hand (the wolves at the weirs)', async () => {
    for (const [id, n, obj, why, said] of [
        ['s10_charakter', 43, 'obj.t42.e_rank_frost_ward_skill_stone_grey_with_a_pale_blue_thread', 'trader', /A trader is here/],
        ['s01_stadt', 95, 'obj.t94.intact_weir_basket', 'foes', /Not with foes at hand/]]) {
        const chat = structuredClone(SC[id].chat.slice(0, n)), s = foldChat(chat).state, m = presentModel(s, content);
        const g = m.ground.find((o) => o.id === obj);
        assert.deepEqual([g.take, g.why], [false, why], `${id}: no Pick up`);
        assert.ok(!presentHtml(m).includes(`data-av-take="${obj}"`), `${id}: no button`);
        // the pane says why (second review of .275)
        assert.match(presentHtml(m), why === 'trader' ? /Merchant present/ : /Enemies nearby/, `${id}: the reason`);
        const r = await system(chat, `#take ${obj}`);
        assert.equal(r.action, 'panels');
        assert.match(r.panels.join('\n'), said);
        assert.deepEqual(handlerEvents(chat), [], `${id}: nothing booked`);
        assert.notEqual(foldChat(chat).state.objects[obj].holder?.entity, 'pc');
    }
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
    assert.match(inventoryHtml(m, { pending: { kind: 'drop', id: slip.id } }), /Drop it here\?/);
    // the ground: a free object is taken at once
    assert.match(presentHtml(presentModel(foldChat(U20, 25).state, content)), /data-av-take="obj\.t20\.rusted_old_sword"/);
    // a fight: no action in the pane (F3)
    const fight = inventoryModel(foldChat(SC.s07_kampf.chat, 81).state, content);
    assert.ok(fight.groups.flatMap((g) => g.items).every((i) => !i.useAs && !i.drop && !i.give && !i.equippable));
    assert.ok(fight.worn.every((w) => !w.unequip));
    assert.match(inventoryHtml(fight), /controls on the latest combat message/);
});

test('E7 F2 (second review of .275): what he laid down himself he takes back at once, a trader here or not', async () => {
    const chat = structuredClone(SC.s10_charakter.chat.slice(0, 43)), s = foldChat(chat).state;
    assert.ok(presentModel(s, content).ground.some((g) => g.why === 'trader'), 'a trader is here (Deylmere)');
    const item = inventoryModel(s, content).groups.flatMap((g) => g.items).find((i) => i.drop && !i.quest);
    assert.ok(item, 'something to lay down');
    await system(chat, `#drop ${item.id}`);
    const laid = Object.values(foldChat(chat).state.objects).find((o) => o.laid_by_pc && o.holder?.loc);
    assert.ok(laid, 'laid down here');
    const g = presentModel(foldChat(chat).state, content).ground.find((x) => x.id === laid.id);
    assert.deepEqual([g.take, g.why], [true, null], 'his own: Pick up');
    await system(chat, `#take ${laid.id}`);
    assert.equal(foldChat(chat).state.objects[laid.id].holder?.entity, 'pc', 'back in his pack');
});

test('E7 (review of .275): the amount of a give row: 1 to the stack as that quantity (1 included), nothing else; no field, no quantity', () => {
    assert.deepEqual(giveAmount(null, undefined), { ok: true, qty: null }, 'a single unit has no amount field');
    for (const [raw, qty] of [['1', 1], ['2', 2], ['3', 3]]) assert.deepEqual(giveAmount(raw, '3'), { ok: true, qty }, raw);
    for (const raw of ['', ' ', '0', '4', '-1', '1.5', 'x']) assert.deepEqual(giveAmount(raw, '3'), { ok: false, reason: 'Quantity between 1 and 3 to select.' }, `'${raw}'`);
});

test('Bühne · Teilstapel aus dem Inventar und vom Boden bleiben nach Reload mengengetreu', async () => {
    const chat=withPotions(),id='obj.test.healing_potion';
    const items=()=>Object.values(foldChat(JSON.parse(JSON.stringify(chat))).state.objects)
        .filter(o=>o.name==='healing potion' && (o.holder?.loc || o.holder?.entity==='pc'));
    const count=()=>items().reduce((n,o)=>n+o.qty,0);
    const total=count();
    await system(chat,'#drop '+id+' 2');
    const onGround=items().find(o=>o.holder.loc && o.laid_by_pc);
    assert.equal(onGround.qty,2);
    await system(chat,'#take '+onGround.id+' 1');
    assert.equal(items().find(o=>o.id===onGround.id).qty,1);
    assert.equal(count(),total);
    const piece=items().find(o=>o.holder.entity==='pc' && o.qty===1);
    await system(chat,'#drop '+piece.id+' 2');
    assert.deepEqual(handlerEvents(chat),[]);
    assert.equal(count(),total);
});

test('Dose · pack, single-item help, reward and free-text stack use read the same active profile', async () => {
    const chat = withPotions(60), id='obj.test.healing_potion';
    const s = foldChat(chat).state, o=s.objects[id];
    assert.match(rewardDescription(s,content,o), /13 HP per use/);
    assert.match((await system(structuredClone(chat), '#item '+id)).panels.join(' '), /Restores 13 HP/);
    assert.match((await system(structuredClone(chat), '#bag')).panels.join(' '), /healing potion .*13 HP/);
    assert.match(inventoryHtml(inventoryModel(s,content)), /13 HP/);
    assert.equal(validateActionSelection({id:'dose',kind:'use',object:id},s,content).preview.restore.of, 13);
    await planned(chat,{type:'use',object:id,qty:2}, 'I drink both healing potions.');
    assert.match(outcome(chat).actions.join(' '), /HP 60 → 80 \(\+20; 6 beyond his maximum of 80 is lost\)/);
    const events=handlerEvents(chat);
    assert.equal(events.find(e=>e.t==='resource.changed').d.why, 'healing potion (2 × 13 HP)');
    const replay=foldChat(JSON.parse(JSON.stringify(chat)));
    assert.deepEqual(replay.failures, []);
    assert.equal(replay.state.entities.pc.sheet.hp,80);
    assert.equal(replay.state.objects[id].holder.consumed,'pc');
    assert.deepEqual([o.profile.amount,o.profile.value_gold,o.qty],[30,24,2]);
});

test('Dose · stronger than the nominal profile at high max HP, fixed D/C, mana, stamina and retail values', () => {
    const dose=(p,h)=>restoreEffect(content,p,{level:20,current:{hp:h,mp:0,sta:0},max:{hp:300,mp:100,sta:100}});
    for(const [name,raw,full] of [
        ['Healing Potion',30,48], ['E-Rank Healing Potion',53,85], ['fine E-Rank Healing Potion',66,106],
        ['D-Rank Healing Potion',75,75], ['C-Rank Healing Potion',98,98], ['Mana Potion',25,25], ['Stamina Tonic',30,30],
    ]) {
        const p=itemProfile(content,{name}), x=dose(p,20);
        assert.deepEqual([p.amount,x.of,x.amount],[raw,full,full],name);
        if(p.resource==='hp') assert.deepEqual([dose(p,297).of,dose(p,297).amount],[full,3]);
    }
    const s=foldChat(withPotions(100)).state, sheet=s.entities.pc.sheet;
    sheet.level=20;
    sheet.stats.VIT=30;
    assert.equal(deriveCharacter(sheet,content).maxHp,300);
    const use={type:'use',object:'obj.test.healing_potion',qty:1};
    assert.match(systemPreview(s,content,use).line,/HP 100 → 148 \(\+48\)/);
    assert.match(rewardDescription(s,content,s.objects[use.object]), /48 HP per use/);
    const p=itemProfile(content,{name:'Healing Potion'});
    assert.equal(priceOf(content,p),24);
    assert.doesNotMatch(priceAudit(content,p,240), /30 HP/);
    const flat={...content,rules:{...content.rules,fe:undefined}};
    assert.equal(restoreEffect(flat,p,{level:20,current:{hp:20},max:{hp:300}}).of,30);
});
