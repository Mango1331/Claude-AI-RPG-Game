// Q2: exclusions of the target set (real states, changed only by appended events): a disproved report, a realm node, a
// room of another Dungeon, an unknown room; the combined way out: its four sources, "Mehr" beyond four, disabled without a way.
import { content, u20, chatOf, foldChat, rec, runGo, runTyped, selectionOf, outcome, last } from './lib.mjs';
import { travelOptions, travelById, OUT_SHOWN } from '../src/v4/travel_options.js';
const say = (name, chat, r) => console.log(`  ${name}: action=${r.action} notice=${JSON.stringify(r.notice || '')} events=${last(chat)?.events?.length || 0}`);
// --- 1. a report that proved false (s01_stadt: "the stake-house" is known by report)
{
    const ID = 'loc.the_stake_house';
    const c = chatOf('s01_stadt');
    console.log('1. disproved report. before:', JSON.stringify(foldChat(c).state.places[ID].known), 'offered:', !!travelById(foldChat(c).state, content, ID));
    rec(c.at(-1)).events.push({ t: 'place.updated', d: { id: ID, set: { known: 'false' } } });
    const s = foldChat(c).state;
    console.log('   after place.updated known=false:', JSON.stringify(s.places[ID].known), '| in options:', travelOptions(s, content).options.some((o) => o.to === ID), '| travelById:', travelById(s, content, ID));
    const a = structuredClone(c); say('#go', a, (await runGo(a, ID)).r);
    const b = structuredClone(c); say('typed', b, (await runTyped(b, { id: 'x', kind: 'go', move: 'go', to: ID, label: 'x' })).r);
}
// --- 2. realm node, room of another Dungeon, unknown room
{
    const c = chatOf('s01_stadt');
    const s = foldChat(c).state;
    const rooms = Object.values(s.places).filter((p) => p.id.startsWith('loc.mossback_warrens.')).map((p) => p.id);
    console.log('2. from town', s.scene.at, '| realm of here:', s.places[s.scene.at].realm, '| known rooms of Mossback Warrens:', rooms);
    for (const id of ['realm.duskreach', rooms[0], 'loc.old_crown_catacombs.l1_s1', 'loc.nowhere']) { const a = structuredClone(c); say(`#go ${id} (exists=${!!s.places[id]}, kind=${s.places[id]?.kind})`, a, (await runGo(a, id)).r); }
    const inside = u20(48);
    const si = foldChat(inside).state;
    console.log('   inside', si.scene.at, '| rooms of this Dungeon in state:', Object.keys(si.places).filter((k) => k.startsWith('loc.old_crown_catacombs.')));
    for (const id of ['loc.old_crown_catacombs.l1_s1', 'loc.old_crown_catacombs.l1_s2', 'loc.old_crown_catacombs.l2_s1', 'loc.crownheart', 'realm.valedorn_crown']) { const a = structuredClone(inside); say(`#go ${id} (exists=${!!si.places[id]})`, a, (await runGo(a, id)).r); }
}
// --- 3. the combined way out: sources, order, "Mehr", no way to the gate
{
    const c = u20(48);
    const ev = rec(c[48]).events;
    const intent = (n, place, status = 'active') => ({ t: 'intent.set', d: { intent: { id: 'intent.' + n, goal: 'reach ' + place, place, status, since: { turn: 20, minute: 700 }, updated: { turn: 20, minute: 700 }, quote: null, why: 'his decision' } } });
    ev.push(intent(11, 'loc.crownheart'), intent(12, 'loc.crownheart.guild_hall', 'paused'), intent(13, 'loc.alderwatch.verge'), intent(14, 'loc.old_crown_catacombs.l1_s1'), intent(15, 'realm.valedorn_crown'), intent(16, 'loc.marrows_ford', 'done'), intent(17, 'loc.mossback_warrens.l1_s1'));
    const s = foldChat(c).state;
    console.log('3. intents:', Object.values(s.intents).map((i) => `${i.place}:${i.status}`).join(', '), '| approaching:', s.scene.approaching || '-');
    const out = travelOptions(s, content).options.filter((o) => o.group === 'out');
    console.log('   out group:', out.map((o) => `${o.to}${o.more ? ' [Mehr]' : ''}${o.disabled ? ' DISABLED' : ''}`));
    console.log('   shown (not more):', out.filter((o) => !o.more).length, 'of limit', OUT_SHOWN, '| #go reaches a "Mehr" one:', !!travelById(s, content, out.find((o) => o.more)?.to));
    // a known bar on the way to the gate: all of them disabled with the reason, #go refused
    const link = Object.values(s.links).find((l) => [l.a, l.b].includes('loc.old_crown_catacombs.l1_s1') && [l.a, l.b].includes('loc.old_crown_catacombs.l1_s2'));
    ev.push({ t: 'feature.set', d: { feature: { id: 'feat.8', at: 'loc.old_crown_catacombs.l1_s2', name: 'fallen portcullis', kind: 'obstacle', hidden: false, status: 'active', trigger: null, stat: null, difficulty: null, harm: null, on: null, since: { turn: 21, minute: 800 }, found: { turn: 21, minute: 800, how: 'seen' }, history: [], by: 'test' } } }, { t: 'link.set', d: { link: { ...link, feature: 'feat.8' } } });
    const s2 = foldChat(c).state;
    const o2 = travelOptions(s2, content).options;
    console.log('   with a KNOWN bar between part 2 and part 1:', o2.filter((o) => o.group === 'out' || /Ausgang/.test(o.label)).map((o) => `${o.label} -> ${o.disabled || 'open'}`));
    const a = structuredClone(c); say('#go hall behind the known bar', a, (await runGo(a, 'loc.alderwatch.guild_hall')).r);
}
