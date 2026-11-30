// Cases 3 (way back to where he set out from), 4 (a place known only by report; a refuted one), 21 (refusal without a
// turn), 19/20/40 at the runtime level (mixed mode), and R3c rule 3 (a name at a trap room of this turn).
import { content, FX, SC, upTo, foldChat, rec, typed, hashGo, reply, outcomeOf, evs, text, scores, NEVER, scripted, prepareGenerationAsync, playerAgain, actionPrefix, S4, S3, S2, S1, CATA, HALL, TOWN, QUEST } from './lib.mjs';
import { travelOptions, travelById } from '../engine/src/v4/travel_options.js';
const mech = (c) => (rec(c.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded'].includes(e.t)).map((e) => JSON.parse(JSON.stringify(e, (k, v) => (['quote', 'input', 'input_hash', 'why'].includes(k) ? undefined : v))));
const pv = (c) => { const p = outcomeOf(c, c.length - 1)?.auth?.pulse; return p && JSON.stringify({ rolled: p.rolled, reason: p.reason ?? null, open: p.open ?? null, roll: p.roll ?? null, exposure: p.exposure ?? null }); };
async function three(base, o, quote) {
    const a = structuredClone(base); const ca = []; await hashGo(a, o.to, { calls: ca });
    const b = structuredClone(base); const cb = []; await typed(b, { id: 'sel', kind: 'go', move: 'go', to: o.to, ...(o.gate ? { gate: true } : {}), label: o.label }, { calls: cb });
    const c = structuredClone(base); const cc = []; c.push({ mes: quote + '.', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: o.to, quote }] }) }], cc) });
    return { a, b, c, same: JSON.stringify(mech(a)) === JSON.stringify(mech(b)) && JSON.stringify(mech(a)) === JSON.stringify(mech(c)), pulse: [pv(a), pv(b), pv(c)], calls: [ca, cb, cc] };
}
// case 3: from the gate of the catacombs back to Alderwatch (where he set out from)
{
    const base = structuredClone(SC.s10_charakter.chat), s = foldChat(base).state;
    const o = travelOptions(s, content).options.find((x) => x.to === TOWN);
    const w = await three(base, o, 'I walk back to Alderwatch');
    console.log(`case 3: from ${s.scene.at} back to ${o.label} [${o.group}, scope ${o.scope}]: three ways book the same events: ${w.same}; PULSE equal: ${new Set(w.pulse).size === 1} ${w.pulse[0]}; calls ${JSON.stringify(w.calls)}`);
    await reply(w.b, 'He walks the road back and comes in by the lower gate of Alderwatch.', { scene: 'here', expected: { 1: { arrived: true, at: TOWN, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: TOWN, with: null, forced_by: null }], memory: null });
    const z = foldChat(w.b).state;
    console.log(`        Z: arrived at ${z.scene.at}; minutes booked ${evs(w.b, w.b.length - 1, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0)} (go_min_elsewhere ${content.rules.time.engine_clock.go_min_elsewhere}); reload folds the same: ${JSON.stringify(z) === JSON.stringify(foldChat(JSON.parse(JSON.stringify(w.b))).state)}`);
    const n = structuredClone(SC.s10_charakter.chat); await typed(n, { id: 'sel', kind: 'go', move: 'go', to: TOWN, label: o.label });
    await reply(n, 'He sets off down the road and stops to retie a boot.', { scene: 'here', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [], memory: null });
    console.log(`        Z without a confirmed arrival: still at ${foldChat(n).state.scene.at}`);
}
// case 4: a place known only by report: offered with its tag; refuted: not offered, #go refused
{
    const base = structuredClone(SC.s02_gildenbrett.chat), s = foldChat(base).state;
    const o = travelOptions(s, content).options.find((x) => x.tags.includes('gehört') && s.places[x.to]?.kind === 'settlement') || travelOptions(s, content).options.find((x) => x.tags.includes('gehört'));
    const w = await three(base, o, `I set off for ${s.places[o.to].name}`);
    console.log(`case 4: ${o.label} | tags ${o.tags.join(',')} | sub "${o.sub}" | known=${s.places[o.to].known}: three ways book the same events: ${w.same}; PULSE equal: ${new Set(w.pulse).size === 1} ${w.pulse[0]}`);
    const refuted = structuredClone(s); refuted.places[o.to].known = 'false';
    console.log(`        refuted report (known:'false'): offered=${travelOptions(refuted, content).options.some((x) => x.to === o.to)} #go=${travelById(refuted, content, o.to) ? 'accepted' : 'refused'}`);
}
// case 21: an id that is no open option: refused without a turn, an event or a call
{
    const chat = upTo(48); const calls = [];
    const r = await hashGo(chat, 'loc.crownheart', { calls });
    const record = rec(chat.at(-1));
    console.log(`case 21: "#go loc.crownheart" from inside the Dungeon (a known town, not one of the four sources): action=${r?.action} error="${record.action_error}" events=${(record.events || []).length} calls=${JSON.stringify(calls)}`);
}
// cases 19, 20, 40 through the runtime (mixed mode, hud_free)
{
    const sel = { id: 'sel', kind: 'go', move: 'go', to: HALL, label: "Hinaus und weiter: Adventurers' Guild hall, Alderwatch" };
    const run = async (name, selection, textIn, plan) => {
        const chat = upTo(48); const calls = [];
        await typed(chat, selection, { text: textIn, mode: 'hud_free', answers: [{ purpose: 'plan', content: JSON.stringify(plan) }], calls });
        const record = rec(chat.at(-1)), o = outcomeOf(chat, chat.length - 1);
        console.log(`  ${name}: error="${record.action_error || ''}" events=${(record.events || []).filter((e) => !['turn.begun', 'cmd.interpreted'].includes(e.t)).length} gos=${JSON.stringify((o?.auth?.gos || []).map((g) => [g.to?.split('.').at(-1), g.manner?.scope || null, g.stop || null]))} resolutions=${JSON.stringify((o?.resolutions || []).map((x) => [x.seq, x.type, x.status, x.reason || null]))}`);
    };
    console.log('mixed mode through the runtime:');
    await run('case 20 second GO to the same place', sel, 'I go home, straight home.', { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'go', to: HALL, quote: 'straight home' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } });
    await run('case 19 contradiction (conflict)', sel, 'No, not the hall after all, I stay.', { commands: [], hud_binding: { id: 'sel', decision: 'conflict', seqs: [] } });
    await run('case 40 stealth + a second leg', { ...sel, stealth: true }, 'I go to part 3 first, then home.', { commands: [{ seq: 1, type: 'go', to: S3, quote: 'I go to part 3 first' }, { seq: 2, type: 'go', to: HALL }], hud_binding: { id: 'sel', decision: 'use', seqs: [2] } });
    await run('case 44 another leg first, no stealth', sel, 'I go to part 3 first, then home.', { commands: [{ seq: 1, type: 'go', to: S3, quote: 'I go to part 3 first' }, { seq: 2, type: 'go', to: HALL }], hud_binding: { id: 'sel', decision: 'use', seqs: [2] } });
    await run('planner changes the destination of the bound GO', sel, 'I go home.', { commands: [{ seq: 1, type: 'go', to: TOWN, quote: 'I go home' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } });
    await run('planner adds its own manner/gateFirst to the bound GO', sel, 'I go home quietly.', { commands: [{ seq: 1, type: 'go', to: HALL, manner: { kind: 'stealth', scope: 'action' }, gateFirst: true }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } });
    await run('case 18 a condition (needs) kept', sel, 'I rest ten minutes; only then I go home.', { commands: [{ seq: 1, type: 'activity', kind: 'rest', what: null, minutes: 10, until: null, quote: 'I rest ten minutes' }, { seq: 2, type: 'go', to: HALL, needs: 1 }], hud_binding: { id: 'sel', decision: 'use', seqs: [2] } });
}
// R3c rule 3: the reply names the trap of this turn's way by its NAME (no id) at another room: no copy
{
    const chat = upTo(50);
    await playerAgain(chat, 49, FX.answers['49']);
    const ex = JSON.parse(FX.answers['50'][0].content);
    for (const d of ex.deltas) if (d.type === 'feature') { d.feature = d.name; }
    delete chat[50].extra.avereth;
    const { processReplyAny, runExtraction } = await import('../engine/src/v4/runtime.js');
    processReplyAny(chat, 50, content, {}); await runExtraction(chat, 50, content, scripted([{ purpose: 'extract', content: JSON.stringify(ex) }]));
    const s = foldChat(chat).state;
    console.log(`R3c rule 3 (by name, told at part 3, the trap is of part 2 of this turn's way): rejected=${evs(chat, 50, 'delta.rejected').filter((e) => e.d.item?.type === 'feature').map((e) => e.d.rule + ': ' + e.d.why).join(' | ') || '-'} | features named swept ring: ${Object.values(s.features).filter((f) => /swept ring/.test(f.name)).map((f) => `${f.id}@${f.at.split('.').at(-1)}`).join(', ')}`);
}
