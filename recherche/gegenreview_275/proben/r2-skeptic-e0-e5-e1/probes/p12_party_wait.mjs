// Fachplan §3.7 / cases 15, 41: a waiting member stays where he waits; the click changes no party mode and asks no one.
// (The first reviewer could not exercise a waiting member.) s07_kampf, Alaric with Ossen (follows) in Alderwatch.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, SC, typed, reply, outcomeOf, rec, evs, scripted, prepareGenerationAsync, ENGINE } from './lib.mjs';
const TO = await import(pathToFileURL(path.join(ENGINE, 'src/v4/travel_options.js')).href);
const src = SC.s07_kampf.chat;
for (const n of [26, 34, 48]) {
    const chat = structuredClone(src.slice(0, n + 1));
    let s = foldChat(chat).state;
    const who = Object.values(s.party.members)[0].who;
    chat.push({ mes: '#party wait ' + who, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    s = foldChat(chat).state;
    const m = s.party.members[who];
    console.log(`\n#${n} at ${s.scene.at}: "#party wait" -> action=${r?.action} mode=${m.mode} at=${m.at || '-'} notice=${JSON.stringify(String(r?.notice || rec(chat.at(-1))?.command?.text || '').slice(0, 120))} calls=[${calls}]`);
    if (m.mode !== 'wait') continue;
    const t = TO.travelOptions(s, content);
    console.log('  panel party:', JSON.stringify(t.party));
    const o = t.options.find((x) => x.group === 'far' && x.to === 'loc.old_crown_catacombs') || t.options.find((x) => x.group === 'far' && !x.disabled);
    console.log(`  choice: "${o.label}" option.party=${JSON.stringify(o.party || null)}`);
    const c2 = [];
    await typed(chat, { id: 'sel-1', kind: 'go', move: 'go', to: o.to, ...(o.gate ? { gate: true } : {}), label: o.label }, { calls: c2 });
    const out = outcomeOf(chat, chat.length - 1);
    console.log(`  typed: calls=[${c2}] go.with=${JSON.stringify(out.auth.gos[0].with || null)} followers=${JSON.stringify(out.auth.gos[0].followers || null)} party events in the player turn: ${(rec(chat.at(-1)).events || []).filter((e) => e.t.startsWith('party.')).length}`);
    await reply(chat, 'He walks out of town alone and reaches the place.', { scene: 'here', expected: { 1: { arrived: true, at: o.to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: o.to, with: null, forced_by: null }], memory: null });
    const s2 = foldChat(chat).state;
    const m2 = s2.party.members[who];
    console.log(`  after the confirmed arrival: at=${s2.scene.at} member mode=${m2.mode} waits at=${m2.at} present here=${s2.scene.present.includes(who)} entity.at=${s2.entities[who].at || '-'}`);
    console.log('  panel party now:', JSON.stringify(TO.travelOptions(s2, content).party));
}
