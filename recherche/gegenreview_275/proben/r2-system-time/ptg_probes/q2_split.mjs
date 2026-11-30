// Q2: splitting tricks. Foes at hand but no fight yet (s06_dungeon end: two risen bones in the room, mode story).
import { SC, U20, foldChat, content, clone, system, planned, typed, reply, facts, rec, ROOT, ENGINE, evs, outcomeOf } from './lib.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const items = await import(pathToFileURL(path.join(ROOT, 'src/v4/items.js')).href);
const sh = await import(pathToFileURL(path.join(ROOT, 'src/v4/scene_handles.js')).href);
const derived = await import(pathToFileURL(path.join(ROOT, 'src/derived.js')).href);
const POTION = 'obj.test.healing_potion';
function inject(chat, events) {
    const i = chat.findLastIndex((m) => m.extra?.avereth?.events?.length);
    chat[i].extra.avereth.events.splice(-1, 0, ...events);
    return chat;
}
function potions(chat, hp, n = 3) {
    const s = foldChat(chat).state;
    const potion = { id: POTION, name: 'healing potion', kind: 'item', stack: true, qty: n, unit: null, ...items.itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    return inject(chat, [{ t: 'object.created', d: { object: potion } }, ...(hp != null ? [{ t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: hp } }] : [])]);
}
const show = (label, chat, r, calls, base) => {
    const f = facts(chat, r, calls, base), s = foldChat(chat).state;
    const panel = (r?.panels || []).join(' / ').replace(/\n/g, ' ⏎ ').slice(0, 230);
    console.log(`  ${label.padEnd(34)} -> ${String(f.action).padEnd(8)} min ${f.minutes} | ${f.clock} | turn ${f.turn} | PULSE ${f.pulse} | calls [${f.calls}] | HP ${s.entities.pc.sheet.hp} MP ${s.entities.pc.sheet.mp} | pending ${(s.pending_combat || []).length} enc ${!!s.encounter}${panel ? `\n      panel: ${panel}` : ''}${f.error ? `\n      refused: ${f.error}` : ''}`);
    return f;
};
console.log(`=== ENGINE ${ENGINE}`);
// ---------------------------------------------------------------- A: foes at hand, no fight
const base = potions(clone(SC.s06_dungeon.chat), 30);
const s0 = foldChat(base).state;
const max = derived.deriveCharacter(s0.entities.pc.sheet, content).maxHp;
console.log(`A. s06_dungeon end: at ${s0.scene.at}, mode ${s0.mode}, encounter ${!!s0.encounter}, pending ${(s0.pending_combat || []).length}, foes at hand (tacticalHere hostile): ${sh.tacticalHere(s0, { friendly: false }).join(', ')}; HP ${s0.entities.pc.sheet.hp}/${max}, 3 healing potions`);
{
    const c = clone(base), calls = [];
    let r = await system(c, `#use ${POTION}`, calls); show('#use potion (1)', c, r, calls, base);
    const b2 = clone(c); r = await system(c, `#use ${POTION}`, calls); show('#use potion (2)', c, r, calls, b2);
    const s = foldChat(c).state;
    console.log(`  => after two clicks: HP ${s0.entities.pc.sheet.hp} -> ${s.entities.pc.sheet.hp}, clock ${s0.clock.minute} -> ${s.clock.minute}, pulse.rolled events ${[c.at(-1), c.at(-2)].filter((m) => (rec(m)?.events || []).some((e) => e.t === 'pulse.rolled')).length}, foes still at hand ${sh.tacticalHere(s, { friendly: false }).length}, pending ${(s.pending_combat || []).length}`);
}
{
    const s = foldChat(base).state, worn = s.entities.pc.sheet.equipment.weapon, ref = typeof worn === 'string' ? worn : worn?.object || worn?.id;
    const c = clone(base); let calls = [];
    let r = await system(c, '#unequip weapon', calls); show('#unequip weapon', c, r, calls, base);
    const b2 = clone(c); calls = []; r = await system(c, `#equip item.${ref}`, calls); show(`#equip item.${ref}`, c, r, calls, b2);
    const d = clone(base); calls = []; r = await system(d, `#drop ${POTION} 1`, calls); show('#drop potion 1', d, r, calls, base);
    const laid = Object.values(foldChat(d).state.objects).find((o) => o.holder?.loc === foldChat(d).state.scene.at);
    if (laid) { const b3 = clone(d); calls = []; r = await system(d, `#take ${laid.id}`, calls); show(`#take ${laid.id} (own, laid down)`, d, r, calls, b3); }
}
for (const cmd of ['#rest 60', '#rest 480', '#rest until dawn']) {
    const c = clone(base), calls = [];
    let r; try { r = await system(c, cmd, calls); show(cmd, c, r, calls, base); } catch (e) { console.log(`  ${cmd} -> ERROR ${e.message}`); }
}
{
    // the same potion as a narrated turn: typed "Benutzen" (hud_roleplay), then a reply in which the foes turn on him
    const c = clone(base), calls = [];
    const r = await typed(c, { kind: 'use', object: POTION }, { text: 'Benutzen: healing potion', calls }); show('typed use (hud_roleplay)', c, r, calls, base);
    const foes = sh.tacticalHere(s0, { friendly: false });
    const x = await reply(c, 'Alaric pulls the cork and drinks. The risen bones lunge at Alaric, rusted blades swinging.', { scene: 'here', expected: { 1: { done: true } }, deltas: [{ seq: 1, type: 'hostile', by: foes, evidence: 'The risen bones lunge at Alaric, rusted blades swinging.' }], memory: null });
    const s = foldChat(c).state;
    console.log(`  reply with a hostile delta: extraction ${rec(c.at(-1))?.extraction?.status}; events ${evs(c, -1).map((e) => e.t).join(',')}; rejected ${JSON.stringify((rec(c.at(-1))?.rejected || []).map((z) => z.rule || z))}; pending_combat ${(s.pending_combat || []).length}; minutes ${evs(c, -1, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0)}`);
    const b2 = clone(c), calls2 = [];
    const r2 = await system(c, `#use ${POTION}`, calls2); show('#use potion (after the reply)', c, r2, calls2, b2);
}
{
    const c = clone(base), calls = [];
    const r = await planned(c, { type: 'use', object: POTION, qty: 1 }, 'I drink a healing potion.', { calls }); show('free text use', c, r, calls, base);
}

// ---------------------------------------------------------------- B: no foes, in the dungeon between fights (U20 end: l1_s2, HP 52)
{
    const base = potions(clone(U20.chat), null, 3);
    const s0 = foldChat(base).state, max = derived.deriveCharacter(s0.entities.pc.sheet, content).maxHp;
    console.log(`B. U20 end: at ${s0.scene.at}, HP ${s0.entities.pc.sheet.hp}/${max}, foes at hand ${sh.tacticalHere(s0, { friendly: false }).length}, pulse state ${JSON.stringify(s0.pulse)}`);
    const a = clone(base); let calls = [];
    for (let i = 1; i <= 3; i++) { const b = clone(a); calls = []; const r = await system(a, `#use ${POTION}`, calls); show(`#use potion (${i})`, a, r, calls, b); }
    const sa = foldChat(a).state;
    console.log(`  => system: HP ${s0.entities.pc.sheet.hp} -> ${sa.entities.pc.sheet.hp}, minutes ${sa.clock.minute - s0.clock.minute}, PULSE draws 0, pulse state ${JSON.stringify(sa.pulse)}`);
    const n = clone(base); let draws = [];
    for (let i = 1; i <= 3; i++) {
        const b = clone(n); calls = [];
        const r = await typed(n, { kind: 'use', object: POTION }, { text: 'Benutzen: healing potion', calls });
        const f = show(`typed use (${i})`, n, r, calls, b); draws.push(f.pulse);
        if (r?.action !== 'context') break;
        await reply(n, 'Alaric drinks. Warmth spreads through him.', { scene: 'here', expected: { 1: { done: true } }, deltas: [], memory: null });
    }
    const sn = foldChat(n).state;
    console.log(`  => narrated: HP ${s0.entities.pc.sheet.hp} -> ${sn.entities.pc.sheet.hp}, minutes ${sn.clock.minute - s0.clock.minute}, pulse state ${JSON.stringify(sn.pulse)}`);
}
