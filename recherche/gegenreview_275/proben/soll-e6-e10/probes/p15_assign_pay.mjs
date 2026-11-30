// Probe 15 (GPR5 for the buttons on existing system commands): #assign and #pay: events, turn counter, calls, reload.
import { content, SC, foldChat, rec, system, planned, scripted, types, out, processReplyAny, runExtraction } from './lib.mjs';
import { paymentsModel } from '../engine/src/ui/model/panes.js';
{
    const chat = structuredClone(SC.s10_charakter.chat.slice(0, 83)), s0 = foldChat(chat).state;
    const { r, calls } = await system(chat, '#assign INT 2 WIL 1');
    const s1 = foldChat(chat).state;
    out('#assign: action/calls/events', [r.action, calls, types(chat)]);
    out('  turn / minute / free points', [[s0.turn, s1.turn], [s0.clock.minute, s1.clock.minute], [s0.entities.pc.sheet.free_points, s1.entities.pc.sheet.free_points]]);
    out('  reload equal', JSON.stringify(foldChat(JSON.parse(JSON.stringify(chat))).state) === JSON.stringify(s1));
    const c2 = structuredClone(SC.s10_charakter.chat.slice(0, 83));
    const bad = await system(c2, '#assign INT 99');
    out('  over-asking: panel / events', [(bad.r.panels || []).join(' | ').slice(0, 110), types(c2)]);
    const c3 = structuredClone(SC.s07_kampf.chat.slice(0, 81)), f0 = foldChat(c3).state;
    out('  in a fight: free points', f0.entities.pc.sheet.free_points);
    if (f0.entities.pc.sheet.free_points) { const x = await system(c3, '#assign INT 1'); out('  #assign in a running fight (typed by hand)', [(x.r.panels || []).join(' | ').slice(0, 120), types(c3)]); }
}
{
    const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25)), s = foldChat(chat).state;
    const seller = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id]?.name);
    const name = s.entities[seller].name, m = `I leave five copper on the counter for ${name}.`;
    await planned(chat, { type: 'pay', to: seller, amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: name }, m);
    chat.push({ mes: `${name} looks at the coins.`, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    if (processReplyAny(chat, i, content, {})?.extract) await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) }]));
    const s0 = foldChat(chat).state, id = paymentsModel(s0, content)[0].id;
    // an assign first: does the card survive a V3-routed command?
    const a = structuredClone(chat);
    await system(a, '#status');
    out('\ncard open after #status', paymentsModel(foldChat(a).state, content).length);
    const { r, calls } = await system(chat, `#pay ${id}`);
    const s1 = foldChat(chat).state;
    out('#pay: action/calls/events', [r.action, calls, types(chat)]);
    out('  turn / minute / coin', [[s0.turn, s1.turn], [s0.clock.minute, s1.clock.minute], [s0.entities.pc.sheet.coin_cp, s1.entities.pc.sheet.coin_cp]]);
}
