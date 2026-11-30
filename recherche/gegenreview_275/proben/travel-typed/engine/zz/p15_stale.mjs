// Q6: stale selection, double send, re-validation at execution, a system action between choosing and sending.
import { content, u20, chatOf, foldChat, rec, runTyped, runGo, selectionOf, outcome, last, scripted, prepareGenerationAsync, actionPrefix } from './lib.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall';
const res = (name, chat, r, calls = []) => console.log(`${name}\n    -> action=${r.action} notice=${JSON.stringify(r.notice || '')} events=${last(chat)?.events?.length || 0} gos=${outcome(chat)?.auth.gos.length ?? '-'} calls=${calls.join(',') || 'none'}`);
const push = (chat, selection, { base, mode = 'hud_roleplay', text = null } = {}) => { const label = text ?? `Reise: ${selection.label}`; chat.push({ mes: label, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-' + chat.length, revision: 1, base_revision: base, encounter: null, mode, selection, text: label, label } } }); };
const go = async (chat, calls = []) => prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });

const base = u20(48);
const s0 = foldChat(base).state;
const exit = travelOptions(s0, content).options.find((o) => o.to === CATA);
const stamp0 = actionPrefix(base);

// (b) a system action between choosing and sending
{
    const chat = structuredClone(base);
    chat.push({ mes: '#status', is_user: true, is_system: false, extra: {} });
    const r1 = await go(chat);
    console.log('system action #status ->', r1.action, '| prefix changed:', actionPrefix(chat) !== stamp0, '| events of it:', last(chat)?.events?.length || 0);
    if (r1.panels) chat.push({ mes: r1.panels.join('\n'), is_user: false, is_system: true, extra: {} });
    console.log('  prefix after its panel message changed:', actionPrefix(chat) !== stamp0);
    const calls = [];
    push(chat, selectionOf(exit), { base: stamp0 });
    res('(b) choice stamped before a system action (#status), sent after it', chat, await go(chat, calls), calls);
}
{
    const chat = structuredClone(base);
    chat.push({ mes: '#rest 30', is_user: true, is_system: false, extra: {} });
    const r1 = await go(chat);
    if (r1.panels) chat.push({ mes: r1.panels.join('\n'), is_user: false, is_system: true, extra: {} });
    const calls = [];
    push(chat, selectionOf(exit), { base: stamp0 });
    res(`(b2) choice stamped before "#rest 30" (${r1.action}, time now ${foldChat(chat.slice(0, -1)).state.clock.minute} vs ${s0.clock.minute}), sent after it`, chat, await go(chat, calls), calls);
}
// (c) double send
{
    const chat = structuredClone(base);
    const sel = selectionOf(exit);
    push(chat, sel, { base: stamp0 });
    const r1 = await go(chat);
    const ev1 = JSON.stringify(last(chat).events);
    const r1b = await go(chat); // the same message generated again (swipe / regenerate of the reply)
    console.log('(c1) the same player message prepared twice: first', r1.action, 'second', r1b.action, '| record unchanged:', JSON.stringify(last(chat).events) === ev1);
    const calls = [];
    push(chat, { ...sel }, { base: stamp0 }); // a second message with the same selection and the old stamp
    res('(c2) the same choice sent a second time (a second message, old stamp)', chat, await go(chat, calls), calls);
    chat.pop();
    push(chat, { ...sel }, { base: actionPrefix(chat) }); // and with a fresh stamp (no reply yet)
    res('(c3) the same choice a second time with a fresh stamp, before any reply', chat, await go(chat, calls), calls);
}
// (d)-(j): crafted or outdated selections, all with a correct stamp
const crafted = async (name, chat0, selection, extra = {}) => { const chat = structuredClone(chat0); const calls = []; push(chat, selection, { base: actionPrefix(chat), ...extra }); res(name, chat, await go(chat, calls), calls); return chat; };
const town = chatOf('s02_gildenbrett');
await crafted('(h) from town: Dungeon by id WITHOUT the gate flag (try to skip "Zum Tor")', town, { id: 'x', kind: 'go', move: 'go', to: CATA, label: 'x' });
await crafted('(i) from town: enter flag (not at the gate)', town, { id: 'x', kind: 'go', move: 'go', to: CATA, enter: true, label: 'x' });
await crafted('(i2) from town: a room of the Dungeon', town, { id: 'x', kind: 'go', move: 'go', to: 'loc.old_crown_catacombs.l1_s1', label: 'x' });
await crafted('(g) unknown field in the selection (within)', town, { id: 'x', kind: 'go', move: 'go', to: 'loc.crownheart', within: 'loc.alderwatch', label: 'x' });
await crafted('(g2) unknown field (quote)', town, { id: 'x', kind: 'go', move: 'go', to: 'loc.crownheart', quote: 'I go alone', label: 'x' });
await crafted('(g3) stealth not boolean', town, { id: 'x', kind: 'go', move: 'go', to: 'loc.crownheart', stealth: { kind: 'stealth', scope: 'action' }, label: 'x' });
await crafted('(g4) to: a realm node', town, { id: 'x', kind: 'go', move: 'go', to: 'realm.valedorn_crown', label: 'x' });
await crafted('(g5) to: {new: "anywhere"}', town, { id: 'x', kind: 'go', move: 'go', to: { new: 'anywhere' }, label: 'x' });
await crafted('(g6) to: {scene: "the well"}', town, { id: 'x', kind: 'go', move: 'go', to: { scene: 'the well' }, label: 'x' });
await crafted('(j) unknown mode', town, { id: 'x', kind: 'go', move: 'go', to: 'loc.crownheart', label: 'x' }, { mode: 'hud_other' });
await crafted('(k) continue with no stored journey', town, { id: 'x', kind: 'go', move: 'continue', label: 'x' });
const fight = chatOf('s07_kampf');
await crafted('(d) in a fight: a travel choice', fight, { id: 'x', kind: 'go', move: 'go', to: 'loc.old_crown_catacombs', label: 'x' });
await crafted('(d2) in a fight: with stealth', fight, { id: 'x', kind: 'go', move: 'go', to: 'loc.old_crown_catacombs', stealth: true, label: 'x' });
// (e) text differs from the stored input
{
    const chat = structuredClone(base); const calls = [];
    push(chat, selectionOf(exit), { base: stamp0 });
    chat.at(-1).mes = 'Reise: something else';
    res('(e) message text edited after binding (text != stored input text)', chat, await go(chat, calls), calls);
}
// (f) booked, then the selection edited
{
    const chat = structuredClone(base);
    push(chat, selectionOf(exit), { base: stamp0 });
    await go(chat);
    const n = last(chat).events.length;
    chat.at(-1).extra.avereth_action_input.selection.to = HALL;
    const r = await go(chat);
    console.log('(f) booked, then the stored selection edited to another destination ->', r.action, JSON.stringify(r.notice || ''), '| events still', last(chat).events.length === n);
}
