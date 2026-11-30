// (a) Leitregel 1 ("nur wo handlungsfähig") in the inventory pane: which items get "Benutzen…" (a narrated turn), and
//     what such a turn books for the Guild plate / contract slip (U20@25).
// (b) Canon (class choice): "kein Neuwürfeln durch Aufschub": "Später" (typed development.decline of dec.class.e) keeps
//     the same options, also after a later planned turn (s10_charakter@83).
// (c) #use / #unequip beside hostile people outside a fight (s09_party@37, three ambushers): panel or refusal; #take.
import { ROOT, content, SC, U20, foldChat, rec, typed, planned, system, booked } from './h.mjs';
const { inventoryModel } = await import(`${ROOT}/src/ui/model/panes.js`);
const { tacticalHere } = await import(`${ROOT}/src/v4/scene_handles.js`);
// (a)
{
  const s = foldChat(U20.chat, 25).state, inv = inventoryModel(s, content);
  const items = inv.groups.flatMap((g) => g.items).map((i) => ({ id: i.id, name: i.name, use: i.use, useAs: i.useAs }));
  console.log('(a) inventory U20@25', JSON.stringify(items));
  for (const it of items.filter((i) => i.useAs === 'turn')) {
    const chat = structuredClone(U20.chat.slice(0, 25));
    const { r, calls } = await typed(chat, { kind: 'use', object: it.id }, { text: `Benutzen: ${it.name}` });
    console.log('(a) typed use', it.id, JSON.stringify({ action: r.action, calls, booked: booked(chat).map((e) => e.t), resolved: (rec(chat.at(-1))?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => e.d.type + ':' + e.d.status + (e.d.reason ? '(' + e.d.reason + ')' : '')), action_error: rec(chat.at(-1))?.action_error || null }));
  }
}
// (b)
{
  const base = SC.s10_charakter.chat.slice(0, 83), s = foldChat(base).state;
  const dec = (st) => (st.decisions || []).find((d) => d.kind === 'class');
  const before = dec(s);
  console.log('(b) class decision', before?.id, JSON.stringify((before?.options || []).map((o) => o.id)));
  const chat = structuredClone(base);
  const { r, calls } = await typed(chat, { kind: 'development.decline', offer: before.id }, { text: 'Ablehnen: ' + before.id });
  const after = dec(foldChat(chat).state);
  console.log('(b) after Später', JSON.stringify({ action: r.action, calls, booked: booked(chat).map((e) => e.t), still_open: !!after, same_options: JSON.stringify(after?.options?.map((o) => o.id)) === JSON.stringify(before.options.map((o) => o.id)) }));
  chat.push({ mes: 'He nodded and put the thought aside for now.', is_user: false, is_system: false, extra: {} });
  await planned(chat, [{ type: 'activity', kind: 'rest', minutes: 30, until: null, what: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: null }], 'I rest a little.');
  const later = dec(foldChat(chat).state);
  console.log('(b) after a later planned turn', JSON.stringify({ still_open: !!later, same_options: JSON.stringify(later?.options?.map((o) => o.id)) === JSON.stringify(before.options.map((o) => o.id)) }));
}
// (c)
{
  const base = SC.s09_party.chat.slice(0, 37), s = foldChat(base).state;
  const foes = tacticalHere(s, { friendly: false });
  const food = Object.values(s.objects || {}).find((o) => o.holder?.entity === 'pc' && /ration|bread|cheese|stew|meal/i.test(o.name));
  console.log('(c) s09_party@37', JSON.stringify({ encounter: !!s.encounter, pending: (s.pending_combat || []).length, foes_at_hand: foes, food: food?.id }));
  for (const cmd of [food ? `#use ${food.id}` : null, '#unequip weapon', food ? `#drop ${food.id}` : null].filter(Boolean)) {
    const chat = structuredClone(base);
    const { r, calls } = await system(chat, cmd);
    console.log('(c)', cmd, JSON.stringify({ action: r.action, calls, panel: (r.panels || []).join(' | ').slice(0, 160), booked: booked(chat).map((e) => e.t) }));
  }
}
