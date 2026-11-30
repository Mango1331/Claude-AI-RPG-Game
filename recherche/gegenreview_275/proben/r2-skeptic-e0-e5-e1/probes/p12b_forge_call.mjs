// Is the 'forge' helper call seen with the typed choice at s07_kampf#26 (first contact with the Dungeon) a call of the
// typed path only, or the same call for #go and planned free text (no additional mandatory model call)?
import { foldChat, content, SC, typed, rec, scripted, prepareGenerationAsync, outcomeOf } from './lib.mjs';
const src = SC.s07_kampf.chat, n = 26, CATA = 'loc.old_crown_catacombs';
const tolerant = (calls, plan) => async ({ purpose }) => { calls.push(purpose); if (purpose === 'plan') return JSON.stringify(plan); throw new Error('no helper in this probe'); };
for (const way of ['typed', '#go', 'planned']) {
    const chat = structuredClone(src.slice(0, n + 1));
    const calls = [];
    const plan = { commands: [{ seq: 1, type: 'go', to: CATA, quote: 'I go to the gate of the Old Crown Catacombs' }] };
    if (way === 'typed') {
        const base = (await import('./lib.mjs')).actionPrefix(chat);
        chat.push({ mes: 'Reise: Zum Tor: Old Crown Catacombs', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: base, encounter: null, mode: 'hud_roleplay', selection: { id: 's', kind: 'go', move: 'go', to: CATA, gate: true, label: 'Zum Tor: Old Crown Catacombs' }, text: 'Reise: Zum Tor: Old Crown Catacombs', label: 'Reise: Zum Tor: Old Crown Catacombs' } } });
    } else chat.push({ mes: way === '#go' ? '#go ' + CATA : 'I go to the gate of the Old Crown Catacombs.', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: tolerant(calls, plan) });
    const o = outcomeOf(chat, chat.length - 1);
    console.log(`${way.padEnd(8)} calls=[${calls.join(', ')}] go=${JSON.stringify(o?.auth?.gos?.map((g) => [g.to, g.mode, g.way_in || false]))} events=${(rec(chat.at(-1)).events || []).length} dungeon established before: ${!!foldChat(src.slice(0, n + 1)).state.dungeons?.[CATA]}`);
}
