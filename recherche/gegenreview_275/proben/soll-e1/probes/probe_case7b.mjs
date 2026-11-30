// Case 7, the journey.continue button itself ("Weiter: <journey>"): no archived state has one, so a test event
// (quest.journey for an active, not ready contract) makes the stored journey; then the typed choice against the
// planned free text "I continue the journey" (journey.continue), and the stealth switch of a continuation.
import { content, SC, foldChat, rec, typed, outcomeOf, scripted, prepareGenerationAsync } from './lib.mjs';
import { travelOptions, stealthOf } from '../engine/src/v4/travel_options.js';
import { validateActionSelection } from '../engine/src/action_input.js';
for (const id of ['s09_party', 's02_gildenbrett', 's01_stadt']) {
    const chat = structuredClone(SC[id].chat);
    const s = foldChat(chat).state;
    const q = Object.values(s.quests).find((x) => x.status === 'active' && !x.ready && !x.journey);
    if (!q) { console.log(id, 'no active contract'); continue; }
    const last = chat.findLastIndex((m) => !m.is_user && rec(m)?.events);
    rec(chat[last]).events.push({ t: 'quest.journey', d: { id: q.id, at: s.scene.at } });
    const s1 = foldChat(chat).state;
    const t = travelOptions(s1, content), o = t.options.find((x) => x.kind === 'continue');
    console.log(`${id}: quest "${q.title}" journey set -> option: ${o ? `${o.label} | sub=${o.sub} | scope=${o.scope} | stealth=${JSON.stringify(stealthOf(o))}` : '(none)'}`);
    if (!o) continue;
    const sel = { id: 'sel', kind: 'go', move: 'continue', label: o.label };
    const v = validateActionSelection({ ...sel, stealth: true }, s1, content);
    console.log('   validate with stealth:', v.ok, JSON.stringify(v.mapped?.commands));
    const mech = (c) => (rec(c.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded'].includes(e.t)).map((e) => JSON.parse(JSON.stringify(e, (k, v) => (['quote', 'input', 'input_hash', 'why'].includes(k) ? undefined : v))));
    const view = (c) => { const out = outcomeOf(c, c.length - 1); return JSON.stringify({ gos: (out?.auth?.gos || []).map((g) => ({ to: g.to, journey: g.journey || null, mode: g.mode, with: g.with })), pulse: out?.auth?.pulse && { rolled: out.auth.pulse.rolled, reason: out.auth.pulse.reason ?? null, open: out.auth.pulse.open ?? null, roll: out.auth.pulse.roll ?? null }, line: (out?.actions || [])[0]?.slice(0, 110), err: rec(c.at(-1)).action_error || null }); };
    const a = structuredClone(chat); const ca = []; await typed(a, sel, { calls: ca });
    const b = structuredClone(chat); b.push({ mes: 'I continue the journey.', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(b, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'journey.continue', quote: 'I continue the journey' }] }) }]) });
    console.log('   typed  :', view(a), 'calls', JSON.stringify(ca));
    console.log('   planned:', view(b));
    console.log('   same mechanical events:', JSON.stringify(mech(a)) === JSON.stringify(mech(b)));
    break;
}
{
    const chat = structuredClone(SC.s09_party.chat);
    const s = foldChat(chat).state;
    const q = Object.values(s.quests).find((x) => x.status === 'active' && !x.ready && !x.journey);
    const last = chat.findLastIndex((m) => !m.is_user && rec(m)?.events);
    rec(chat[last]).events.push({ t: 'quest.journey', d: { id: q.id, at: s.scene.at } });
    const s1 = foldChat(chat).state, o = travelOptions(s1, content).options.find((x) => x.kind === 'continue');
    const a = structuredClone(chat); await typed(a, { id: 'sel', kind: 'go', move: 'continue', label: o.label });
    const out = outcomeOf(a, a.length - 1);
    console.log('   resolutions:', JSON.stringify(out.resolutions), '\n   actions:', JSON.stringify(out.actions).slice(0, 500));
    const { continueOptions } = await import('../engine/src/v4/intents.js');
    console.log('   engine continueOptions:', JSON.stringify(continueOptions(s1, { c: true }).map((x) => `${x.kind}:${x.label}`)));
}
