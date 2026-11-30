// Case 7: does the option kind 'continue' (journey.continue, "Weiter: <journey>") occur in archived play, and when it
// does, is the typed choice the same turn as the planned "I continue the journey"? Also intents-based "Weiter nach".
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { content, FX, SC, foldChat, rec, typed, outcomeOf, scripted, prepareGenerationAsync } from './lib.mjs';
import { travelOptions, travelCommands, stealthOf } from '../engine/src/v4/travel_options.js';
import { validateActionSelection, hudCommands, reconcileHudPlan } from '../engine/src/action_input.js';
import { continueOptions } from '../engine/src/v4/intents.js';
const chats = { user20: FX.chat, ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])) };
for (const f of ['archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz', 'archiv/batch-20261103-103117Z/originals/002-guild-mage.chat.jsonl.gz']) {
    const raw = gunzipSync(fs.readFileSync('/home/user/Claude-AI-RPG-Game/testrun_10b/' + f)).toString('utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l)); chats[f.split('/').at(-1).slice(0, 18)] = raw;
}
let states = 0, cont = [], goOn = 0;
for (const [name, chat] of Object.entries(chats)) {
    for (let n = 1; n <= chat.length; n++) {
        if (chat[n - 1].is_user) continue;
        let s; try { s = foldChat(chat, n).state; } catch { continue; }
        if (!s?.scene?.at || s.mode !== 'story') continue;
        states++;
        const t = travelOptions(s, content);
        if (t.options.some((o) => o.kind === 'continue')) cont.push({ name, n, chat: chat.slice(0, n) });
        if (t.options.some((o) => o.group === 'underway' && o.kind === 'go')) goOn++;
    }
}
console.log(`story states ${states}: with a "Weiter: <journey>" (journey.continue) option: ${cont.length}; with a "Weiter nach …/Zurück zum Weg" GO option: ${goOn}`);
for (const c of cont.slice(0, 3)) {
    const s = foldChat(c.chat).state, o = travelOptions(s, content).options.find((x) => x.kind === 'continue');
    console.log(`  ${c.name}#${c.n - 1}: ${o.label} | sub=${o.sub} scope=${o.scope} stealth=${JSON.stringify(stealthOf(o))} | commands=${JSON.stringify(travelCommands(o, { stealth: true }))} | continueOptions=${JSON.stringify(continueOptions(s, { c: true }).map((x) => x.kind + ':' + x.label))}`);
    const sel = { id: 'sel', kind: 'go', move: 'continue', label: o.label };
    const v = validateActionSelection(sel, s, content);
    console.log('    validate:', v.ok, v.reason || '', JSON.stringify(v.mapped?.commands), '| bound for the planner:', JSON.stringify(hudCommands(sel)));
    const a = structuredClone(c.chat); const ca = []; await typed(a, sel, { calls: ca });
    const b = structuredClone(c.chat); b.push({ mes: 'I continue the journey.', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(b, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'journey.continue', quote: 'I continue the journey' }] }) }]) });
    const mech = (x) => (rec(x.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded'].includes(e.t)).map((e) => JSON.parse(JSON.stringify(e, (k, v) => (['quote', 'input', 'input_hash', 'why'].includes(k) ? undefined : v))));
    console.log('    typed vs planned journey.continue: same events', JSON.stringify(mech(a)) === JSON.stringify(mech(b)), '| typed calls', JSON.stringify(ca), '| lines:', (outcomeOf(a, a.length - 1)?.actions || []).map((l) => l.slice(0, 90)).join(' / '), rec(a.at(-1)).action_error || '');
}
// the binding rules for a continuation in the mixed mode (pure function)
const csel = { id: 'c', kind: 'go', move: 'continue', label: 'Weiter: x' };
console.log('binding continue:', JSON.stringify(hudCommands(csel)));
const ok = reconcileHudPlan({ selection: csel, text: 'I go on and greet the carter.' }, [{ seq: 1, type: 'journey.continue', quote: 'I go on' }], { id: 'c', decision: 'use', seqs: [1] });
const dup = reconcileHudPlan({ selection: csel, text: 'I go on and on.' }, [{ seq: 1, type: 'journey.continue' }, { seq: 2, type: 'journey.continue', quote: 'and on' }], { id: 'c', decision: 'use', seqs: [1] });
const quiet = reconcileHudPlan({ selection: { ...csel, stealth: true }, text: 'I go on, then to the mill.' }, [{ seq: 1, type: 'journey.continue' }, { seq: 2, type: 'go', to: 'loc.x', quote: 'then to the mill' }], { id: 'c', decision: 'use', seqs: [1] });
console.log('  bound continuation accepted:', ok.ok, '| second journey.continue refused:', !dup.ok, dup.reason, '| stealth + further leg refused:', !quiet.ok, quiet.reason);
