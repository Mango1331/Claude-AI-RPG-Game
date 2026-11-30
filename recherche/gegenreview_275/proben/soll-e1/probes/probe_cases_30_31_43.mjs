// Cases 30, 31, 43 on the User20 world (M48, inside part 4): the combined way out as ONE GO to the hall, three input
// ways (#go, typed hud_roleplay, planned free text), without a trap, with an avoided trap, with a trap that catches him.
import { content, FX, upTo, hashGo, typed, reply, scores, NEVER, outcomeOf, text, evs, foldChat, rec, scripted, prepareGenerationAsync, S4, S3, S2, S1, CATA, HALL, TOWN } from './lib.mjs';
import { travelOptions } from '../engine/src/v4/travel_options.js';

const noTrap = (chat) => { const r = chat[30].extra.avereth; r.events = r.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1')); return chat; };
const mech = (chat) => (rec(chat.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded'].includes(e.t)).map((e) => JSON.parse(JSON.stringify(e, (k, v) => (['quote', 'input', 'input_hash', 'why'].includes(k) ? undefined : v))));
const gos = (o) => (o?.auth?.gos || []).map((g) => ({ to: g.to, mode: g.mode, stop: g.stop ?? null }));
const pulse = (o) => o?.auth?.pulse && { rolled: o.auth.pulse.rolled, reason: o.auth.pulse.reason ?? null, open: o.auth.pulse.open ?? null };
async function three(prep) {
    const out = {};
    const a = prep(upTo(48)); const ca = []; await hashGo(a, HALL, { calls: ca }); out.go = { chat: a, calls: ca };
    const b = prep(upTo(48)); const cb = []; const opt = travelOptions(foldChat(b).state, content).options.find((o) => o.group === 'out' && o.to === HALL);
    await typed(b, { id: 'sel', kind: 'go', move: 'go', to: HALL, label: opt.label }, { calls: cb }); out.typed = { chat: b, calls: cb };
    const c = prep(upTo(48)); const cc = [];
    c.push({ mes: 'I leave the catacombs and walk back to the Guild hall.', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: HALL, quote: 'I leave the catacombs and walk back to the Guild hall' }] }) }], cc) });
    out.planned = { chat: c, calls: cc };
    return out;
}
function report(name, ways) {
    const ref = ways.go;
    console.log(`\n== ${name}`);
    for (const [k, w] of Object.entries(ways)) {
        const o = outcomeOf(w.chat, w.chat.length - 1);
        const sameEv = JSON.stringify(mech(w.chat)) === JSON.stringify(mech(ref.chat));
        const t = text(o);
        console.log(`  ${k.padEnd(8)} calls=${JSON.stringify(w.calls)} gos=${JSON.stringify(gos(o))} pulse=${JSON.stringify(pulse(o))} springs=${JSON.stringify((o.conditionals || []).filter((x) => x.kind === 'spring').map((x) => [x.feature, x.success, !!x.passed]))} sameEventsAsHashGo=${sameEv}`);
        console.log(`           lines: walkStops=${/walk stops/.test(t)} untilHeArrives=${/until he arrives/.test(t)} THE_ROAD=${/THE ROAD/.test(t)} goesOn=${/the walk goes on/.test(t)} GOES="${(t.match(/GOES — [^\n]{0,140}/) || [''])[0]}"`);
    }
}
// case 30: no trap
const w30 = await three(noTrap); report('case 30: combined way out, no trap', w30);
// Z: arrival only on confirmation
{
    const chat = w30.typed.chat;
    await reply(chat, 'He starts up the long stair and stops halfway to listen.', { scene: 'here', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [], memory: null });
    console.log('  Z (reply without arrival): scene.at =', foldChat(chat).state.scene.at, '| rejected:', evs(chat, chat.length - 1, 'delta.rejected').map((e) => e.d.rule).join(',') || '-');
    const chat2 = (await three(noTrap)).typed.chat;
    await reply(chat2, 'He climbs out of the catacombs, walks the road back and pushes open the Guild hall door.', { scene: 'here', expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null }], memory: null });
    const s = foldChat(chat2).state, again = foldChat(JSON.parse(JSON.stringify(chat2))).state;
    console.log('  Z (reply with arrival): scene.at =', s.scene.at, '| minutes booked:', evs(chat2, chat2.length - 1, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0), '| reload folds the same:', JSON.stringify(s) === JSON.stringify(again));
}
// case 31: the archived dice (the trap is avoided)
report('case 31: combined way out, trap avoided (archived dice)', await three((c) => c));
// case 43 / 35: the trap catches him
await scores({ moderate: NEVER }, async () => { report('case 43/35: combined way out, the trap catches him (forced)', await three((c) => c)); });
// full text of the halted single GO for the record
await scores({ moderate: NEVER }, async () => {
    const chat = upTo(48); await hashGo(chat, HALL);
    const o = outcomeOf(chat, 49);
    console.log('\n-- narrator lines of the halted single GO --'); for (const l of [...o.actions, ...o.extra]) console.log('   ' + l.slice(0, 330));
});
