// Q3: give: the quantity semantics (none, 1, a part, the whole stack) for an object stack and a sheet item stack; the
// kinds of recipient; a regenerate gives once
import { load, scenarios, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, ai } = await load(root);
const { heldUnits } = await import(`${root}/src/v4/trade.js`);
const { inventoryModel } = await import(`${root}/src/ui/model/panes.js`);
const SC = scenarios(root);
const push = (chat, selection, text = 'Geben') => chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel-1', ...selection }, text, label: text } } });
const run = async (chat, answers = [], type = 'normal') => { const calls = []; const r = await prepareGenerationAsync(chat, content, { type, llm: scripted(structuredClone(answers), calls, { strict: false }) }); return { r, calls }; };
const strip = (c) => JSON.stringify((rec(c.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted'].includes(e.t)).map((e) => { const d = structuredClone(e.d); if (e.t === 'cmd.resolved') delete d.quote; if (e.t === 'outcome.recorded') { for (const x of d.outcome?.resolutions || []) delete x.quote; d.outcome.actions = d.outcome.actions.map((a) => a.replace(/"[^"]*"/g, '"…"')); } return [e.t, d]; }));
const theirs = (s, to, name) => Object.values(s.objects).filter((o) => o.holder?.entity === to && o.name === name).reduce((n, o) => n + (o.qty ?? 1), 0);

const base = structuredClone(SC.s07_kampf.chat.slice(0, 75));
// a sheet item stack: three small pouches (the engine's own event, a test precondition)
rec(base.findLast((m) => m.extra?.avereth?.events?.length)).events.splice(-1, 0, { t: 'item.changed', d: { id: 'pc', item: 'small_pouch', qty: 2, why: 'test precondition' } });
const s0 = foldChat(base).state, BONES = 'obj.loot.risen_bones.bone.f', POUCH = 'item.small_pouch', TO = 'npc.ossen';
console.log(`held: bones ${heldUnits(s0, BONES)}, pouches ${heldUnits(s0, POUCH)}; the pane lists them with units ${inventoryModel(s0, content, {}).groups.flatMap((g) => g.items).filter((i) => [BONES, POUCH].includes(i.id)).map((i) => i.id + '=' + i.units).join(', ')}`);
for (const [obj, name] of [[BONES, 'F-Rank Risen Bones Bone'], [POUCH, 'Small Pouch']]) for (const qty of [undefined, 1, 2, 3, 4, 0, -1, 1.5, '2']) {
    const sel = { kind: 'give', object: obj, to: TO, ...(qty !== undefined ? { qty } : {}) };
    const v = ai.validateActionSelection({ id: 'x', ...sel }, s0, content);
    if (!v.ok) { console.log(`  ${obj} qty=${JSON.stringify(qty)}: check refuses "${v.reason}"`); continue; }
    const a = structuredClone(base), b = structuredClone(base);
    push(a, sel);
    const ta = await run(a);
    b.push({ mes: 'I hand it to Ossen.', is_user: true, is_system: false, extra: {} });
    const tb = await run(b, [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'give', object: obj, to: TO, qty: qty ?? null, quote: 'I hand it to Ossen.' }] }) }]);
    const sa = foldChat(a).state;
    console.log(`  ${obj} qty=${JSON.stringify(qty)}: mapped ${JSON.stringify(v.mapped.commands[0])} -> he keeps ${heldUnits(sa, obj)} of ${heldUnits(s0, obj)}, Ossen holds ${theirs(sa, TO, name)}; calls [${ta.calls}]; typed vs planned ${strip(a) === strip(b) ? 'EQUAL' : 'DIFFER'}; line: ${(rec(a.at(-1)).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.actions[0] || '').slice(0, 90)}`);
    if (qty === 1 && obj === BONES) { const snap = JSON.stringify(rec(a.at(-1)).events); for (const type of ['regenerate', 'swipe']) { await run(a, [], type); } console.log(`     regenerate + swipe: record unchanged ${JSON.stringify(rec(a.at(-1)).events) === snap}, he keeps ${heldUnits(foldChat(a).state, obj)}`); }
}
console.log('recipients:');
const s = s0;
for (const to of [TO, 'pc', 'npc.nobody', 'mon.old_crown_catacombs_c1_l2_e2', null, 42, 'npc.garrick']) {
    const v = ai.validateActionSelection({ id: 'x', kind: 'give', object: BONES, to }, s, content);
    console.log(`  to=${JSON.stringify(to)} (${s.entities[to]?.kind || '-'}, present ${s.scene.present.includes(to)}): ${v.ok ? 'ok' : v.reason}`);
}
// a dead and a hostile person here
{
    const c = structuredClone(base), r = rec(c.findLast((m) => m.extra?.avereth?.events?.length));
    r.events.splice(-1, 0, { t: 'entity.status', d: { id: TO, status: 'dead' } });
    const sd = foldChat(c).state;
    console.log(`  Ossen dead: check ${ai.validateActionSelection({ id: 'x', kind: 'give', object: BONES, to: TO }, sd, content).reason}; the pane offers people: ${JSON.stringify(inventoryModel(sd, content, {}).people)}`);
}
