// Q4 (D11): the stealth scope per option kind over all real states; the typed stealth step against the handler and the
// planner contract (the same command as a planner answer must be valid there too).
import { content, SC, U20, u20, chatOf, foldChat, rec, runTyped, runPlanned, selectionOf, outcome, last } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
import { travelOptions, stealthOf } from '../src/v4/travel_options.js';
import { validateActionSelection } from '../src/action_input.js';
import { previewCommand } from '../src/v4/commands.js';
import { dungeonOf } from '../src/v4/dungeon.js';
import { sameSettlement, placeName } from '../src/v4/domain.js';
import { rulesetOf } from '../src/content.js';
const sources = [...CHATS.map((c) => [c, loadChat(c)]), ...Object.entries(SC).map(([k, v]) => ['SC:' + k, v.chat]), ['U20', U20.chat]];
const agg = {}; let bad = 0, n = 0, capMismatch = 0;
for (const [name, chat] of sources) for (let i = 0; i < chat.length; i++) {
    if (chat[i].is_user) continue;
    const s = foldChat(chat.slice(0, i + 1)).state;
    if (!s?.entities?.pc?.sheet || s.mode !== 'story' || rulesetOf(s) < 2 || s.entities.pc.status === 'dead') continue;
    const t = travelOptions(s, content);
    if (t.blocked) continue;
    for (const o of t.options) {
        if (o.disabled) { if (stealthOf(o) !== null) { bad++; console.log('stealth offered on a disabled option', name, i, o.key); } continue; }
        n++;
        const kind = o.kind === 'continue' ? 'continue' : o.enter ? 'enter (at the gate)' : o.gate ? 'to the gate from outside' : typeof o.to !== 'string' ? 'next/lower section' : o.group === 'out' ? 'combined way out'
            : dungeonOf(s, s.scene.at) && dungeonOf(s, o.to) === dungeonOf(s, s.scene.at) ? 'exit / way out within the Dungeon' : sameSettlement(s, o.to, s.scene.at) ? 'same settlement' : 'outside the settlement';
        const want = ['enter (at the gate)', 'next/lower section', 'exit / way out within the Dungeon', 'same settlement'].includes(kind) ? 'action' : 'destination';
        const key = `${kind} -> ${o.scope} / "${stealthOf(o).label}"`;
        agg[key] = (agg[key] || 0) + 1;
        if (o.scope !== want) { bad++; if (bad < 5) console.log('SCOPE not as the D11 table', name, i, o.key, o.scope, 'want', want); }
        const v = validateActionSelection(selectionOf(o, { stealth: true }), s, content);
        const m = v.ok && v.mapped.commands[0].manner;
        if (!v.ok || !m || m.kind !== 'stealth' || m.scope !== o.scope || Object.keys(m).length !== 2) { bad++; console.log('BAD manner', name, i, o.key, v.reason, JSON.stringify(m)); continue; }
        // the handler's own time cap distinction for this step (commands.js: default cap inside / same settlement, else travel cap)
        if (o.kind === 'go' && typeof o.to === 'string' && !o.enter) {
            const r = previewCommand(s, content, v.mapped.commands[0]);
            const local = (dungeonOf(s, s.scene.at) && dungeonOf(s, s.scene.at) === dungeonOf(s, o.to)) || sameSettlement(s, o.to, s.scene.at);
            if (r.status === 'authorized' && !o.gate && (local ? 'action' : 'destination') !== o.scope) { capMismatch++; if (capMismatch < 4) console.log('scope differs from the handler cap rule', name, i, o.key, o.scope); }
        }
    }
}
console.log({ openOptions: n, bad, capMismatch });
for (const k of Object.keys(agg).sort()) console.log(String(agg[k]).padStart(6), k);

// P level: one typed stealth step per kind; the same command as a planner answer (contract validity)
const cases = [['s01_stadt', (o) => o.group === 'here' && /Guild hall/.test(o.label)], ['s02_gildenbrett', (o) => o.label === 'Crownheart'], ['s02_gildenbrett', (o) => o.gate], ['s10_charakter', (o) => o.enter],
    ['s06_dungeon', (o) => o.key === 'go:new:on'], ['s06_dungeon', (o) => /^Hinaus:/.test(o.label)], ['s06_dungeon', (o) => o.group === 'out'], ['s05_pulse_halt', (o) => o.group === 'underway']];
for (const [id, pick] of cases) {
    const base = chatOf(id), s = foldChat(base).state;
    const o = travelOptions(s, content).options.find(pick);
    const a = structuredClone(base);
    await runTyped(a, selectionOf(o, { stealth: true }));
    const oa = outcome(a), go = oa?.auth.gos[0];
    const cmd = rec(a.at(-1)).events?.find((e) => e.t === 'cmd.interpreted')?.d.commands[0];
    const words = `${cmd.quote} quietly`;
    const b = structuredClone(base);
    const pl = await runPlanned(b, words + '.', [{ ...cmd, gateFirst: undefined, quote: words }]);
    const gb = outcome(b)?.auth.gos[0];
    console.log(`${id} "${o.label}" (${stealthOf(o).label}): typed manner=${JSON.stringify(go?.manner)} sneakLine=${(oa?.extra || []).some((x) => x.startsWith('SNEAKING TRAVEL'))} ${last(a)?.action_error || ''} | as a planner answer: calls=${pl.calls} manner=${JSON.stringify(gb?.manner)} ${last(b)?.interp?.error || last(b)?.action_error || ''}`);
}
// continue (journey.continue) with stealth: no fixture offers it; contract check only
{
    const b = chatOf('s05_pulse_halt');
    const pl = await runPlanned(b, 'I continue the journey quietly.', [{ seq: 1, type: 'journey.continue', quote: 'I continue the journey quietly', manner: { kind: 'stealth', scope: 'destination' } }]);
    console.log('journey.continue + manner destination as a planner answer: calls=', pl.calls, 'gos=', JSON.stringify(outcome(b)?.auth.gos.map((g) => ({ to: g.to, manner: g.manner }))), last(b)?.interp?.error || '');
}
// in combat
{
    const f = chatOf('s07_kampf'), s = foldChat(f).state;
    console.log('in a fight: options', travelOptions(s, content).options.length, 'blocked:', travelOptions(s, content).blocked, '| stealth selection:', JSON.stringify(validateActionSelection({ id: 'x', kind: 'go', move: 'go', to: 'loc.old_crown_catacombs', stealth: true, label: 'x' }, s, content)));
}
