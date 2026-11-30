// Probe 7: #rest until dawn/morning against the planned command with `until`: minutes, PULSE (closed, open, cut short),
// recovery; the companions' recovery; the pause block; what the pane says about the length.
import { content, SC, U20, system, planned, events, fold, clone, normEvent, outcomeOf, lastUser, diffStates } from './lib.mjs';
import { pauseSafety } from '../src/v4/pulse.js';
import { untilMinutes } from '../src/v4/commands.js';
import { formatClock } from '../src/util.js';
import { following } from '../src/party.js';

function findState(pred) {
    for (const [k, v] of [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['U20', U20]]) {
        for (let i = 2; i <= v.length; i++) {
            if (!(v[i]?.is_user || i === v.length)) continue;
            const s = fold(v, i).state;
            if (s.mode !== 'story' || s.encounter || s.pending_combat?.length || !s.scene?.at) continue;
            if (pred(s)) return { k, i, chat: v.slice(0, i), s };
        }
    }
    return null;
}
async function withForce(force, fn) { const old = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = old; } }
async function compare(label, base, until, force) {
    return withForce(force, async () => {
        const a = clone(base), b = clone(base);
        const ra = await system(a, `#rest until ${until}`);
        const rb = await planned(b, { type: 'activity', kind: 'rest', until }, `I rest until ${until}.`);
        const ua = lastUser(a), ub = lastUser(b);
        const ea = events(a, ua).map(normEvent), eb = events(b, ub).map(normEvent);
        const strip = (l) => l.filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded'].includes(e.t));
        const same = JSON.stringify(strip(ea)) === JSON.stringify(strip(eb));
        const s0 = fold(base).state, sa = fold(a).state, sb = fold(b).state;
        const d = diffStates(sa, sb).filter((x) => !/^(inputs|last)/.test(x));
        const oa = outcomeOf(a), ob = outcomeOf(b);
        const res = (s) => `HP ${s.entities.pc.sheet.hp} MP ${s.entities.pc.sheet.mp} STA ${s.entities.pc.sheet.sta}`;
        console.log(`\n=== ${label}: until ${until}, force ${JSON.stringify(force)}`);
        console.log(` clock ${formatClock(s0.clock.minute)} → native ${formatClock(sa.clock.minute)} (+${sa.clock.minute - s0.clock.minute}) | planned ${formatClock(sb.clock.minute)} (+${sb.clock.minute - s0.clock.minute}) | untilMinutes ${untilMinutes(content, s0, until)}`);
        console.log(` native : ${ra.action} calls ${JSON.stringify(ra.calls)} | ${events(a, ua).map((e) => e.t).join(' ')}`);
        console.log(` planned: ${rb.action} calls ${JSON.stringify(rb.calls)} | ${events(b, ub).map((e) => e.t).join(' ')}`);
        console.log(` events equal (without frame): ${same} | state diff: ${d.length ? d.slice(0, 8).join(' ; ') : 'none'}`);
        console.log(` pulse native ${JSON.stringify(oa.auth.pulse)}\n pulse planned ${JSON.stringify(ob.auth.pulse)}`);
        console.log(` before ${res(s0)} | native ${res(sa)} | planned ${res(sb)}`);
        if (ra.panels) console.log(' native panel:', JSON.stringify(ra.panels).slice(0, 400));
        return { a, b };
    });
}
const exposed = findState((s) => pauseSafety(s, content) === 'exposed' && !(s.scene.threats || []).length && !s.scene.present.some((id) => s.entities[id]?.kind === 'creature' && s.entities[id].status !== 'dead'));
console.log('exposed state:', exposed?.k, exposed?.i, exposed && exposed.s.places[exposed.s.scene.at]?.name, exposed && formatClock(exposed.s.clock.minute));
const safe = findState((s) => pauseSafety(s, content) === 'safe' && s.entities.pc.sheet.hp < 60);
console.log('safe state:', safe?.k, safe?.i, safe && safe.s.places[safe.s.scene.at]?.name, safe && formatClock(safe.s.clock.minute));
const party = findState((s) => following(s).length > 0 && pauseSafety(s, content) !== 'dungeon');
console.log('party state:', party?.k, party?.i, party && party.s.places[party.s.scene.at]?.name);
if (exposed) {
    await compare('exposed, window closed', exposed.chat, 'morning', { open: false });
    await compare('exposed, danger (cut short)', exposed.chat, 'morning', { open: true, kind: 'danger' });
    await compare('exposed, danger (cut short)', exposed.chat, 'dawn', { open: true, kind: 'danger' });
    await compare('exposed, meeting (not cutting)', exposed.chat, 'dawn', { open: true, kind: 'meeting' });
}
if (safe) await compare('safe lodging, closed', safe.chat, 'dawn', { open: false });
if (party) { await compare('with companions, closed', party.chat, 'morning', { open: false }); }
// the pause block: a second rest right after the first, with and without a system action between
if (exposed) {
    await withForce(null, async () => {
        const x = clone(exposed.chat);
        await system(x, '#rest 60'); const p1 = outcomeOf(x).auth.pulse;
        if (x.at(-1).is_user) x.push({ mes: 'He rested.', is_user: false, is_system: false, extra: {} });
        const y = clone(x), z = clone(x);
        await system(y, '#rest 120');
        const inv = fold(z).state; const worn = Object.keys(inv.entities.pc.sheet.equipment).find((k) => inv.entities.pc.sheet.equipment[k]);
        await system(z, `#unequip ${worn}`); z.push({ mes: '```panel```', is_user: false, is_system: true, extra: { avereth_panel: true } });
        await system(z, '#rest 120');
        console.log('\n=== pause block');
        console.log(' first rest pulse:', JSON.stringify(p1));
        console.log(' second rest directly after:', JSON.stringify(outcomeOf(y).auth.pulse));
        console.log(' second rest after one #unequip between:', JSON.stringify(outcomeOf(z).auth.pulse));
    });
}
