import { content, SC, foldChat, rec, typed, reply, outcomeOf, scripted, prepareGenerationAsync } from './lib.mjs';
import { travelOptions } from '../engine/src/v4/travel_options.js';
const base = structuredClone(SC.s07_kampf.chat.slice(0, 75));
const s0 = foldChat(base).state, o = travelOptions(s0, content).options.find((x) => x.group === 'out' && !x.disabled);
const modes = (c) => JSON.stringify(Object.values(foldChat(c).state.party?.members || {}).map((m) => [m.who, m.mode, m.at || null]));
for (const cmd of ['#party wait Ossen', '#party wait ossen', '#party wait npc.ossen']) {
    const chat = structuredClone(base); const calls = [];
    chat.push({ mes: cmd, is_user: true, is_system: false, extra: {} });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    const s1 = foldChat(chat).state, t1 = travelOptions(s1, content);
    console.log(`"${cmd}": action=${r?.action} ${JSON.stringify(r?.panels || r?.notice || '').slice(0, 200)} calls=${JSON.stringify(calls)} modes ${modes(chat)}`);
    if (!t1.party.wait.length) continue;
    console.log(`  panel party line: follow=${t1.party.follow.map((f) => f.label)} wait=${t1.party.wait.map((f) => `${f.label}@${f.at}`)}; option party=${JSON.stringify(t1.options.find((x) => x.to === o.to)?.party || null)}`);
    const b = structuredClone(chat); const cb = []; await typed(b, { id: 'sel', kind: 'go', move: 'go', to: o.to, label: o.label }, { calls: cb });
    console.log(`  waiting member: go.with=${JSON.stringify(outcomeOf(b, b.length - 1)?.auth?.gos?.map((g) => g.with || null))} calls=${JSON.stringify(cb)} modes after the choice ${modes(b)} err=${rec(b.at(-1)).action_error || ''}`);
    await reply(b, 'He climbs out of the catacombs alone and walks the road back to Alderwatch.', { scene: 'here', expected: { 1: { arrived: true, at: o.to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: o.to, with: null, forced_by: null }], memory: null });
    const z = foldChat(b).state;
    console.log(`  Z: at ${z.scene.at}; present ${JSON.stringify(z.scene.present)}; modes ${modes(b)}; entity.at ${z.entities['npc.ossen'].at}`);
    break;
}
