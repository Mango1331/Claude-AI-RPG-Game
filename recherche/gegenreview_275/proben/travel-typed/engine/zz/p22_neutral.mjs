// Q8: computing options, choosing (validate), the stealth switch and #go's lookup change nothing: state, rng, content rules.
import { content, SC, U20, foldChat, selectionOf } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
import { travelOptions, travelById, travelChoice, stealthOf } from '../src/v4/travel_options.js';
import { validateActionSelection, hudCommands } from '../src/action_input.js';
import { rulesetOf } from '../src/content.js';
const sources = [...CHATS.map((c) => [c, loadChat(c)]), ...Object.entries(SC).map(([k, v]) => ['SC:' + k, v.chat]), ['U20', U20.chat]];
const rules0 = JSON.stringify(content.rules);
let states = 0, calls = 0, changed = 0;
for (const [name, chat] of sources) {
    const idx = chat.map((m, i) => i).filter((i) => !chat[i].is_user);
    for (const i of idx.filter((_, k) => k % 3 === 2 || k === idx.length - 1)) {
        const s = foldChat(chat.slice(0, i + 1)).state;
        if (!s?.entities?.pc?.sheet) continue;
        states++;
        const before = JSON.stringify(s), rng = JSON.stringify(s.rng);
        const t = travelOptions(s, content);
        for (const o of t.options) {
            calls += 4;
            validateActionSelection(selectionOf(o), s, content);
            validateActionSelection(selectionOf(o, { stealth: true }), s, content);
            if (typeof o.to === 'string') travelById(s, content, o.to);
            travelChoice(s, content, { kind: o.kind, to: o.to, gate: !!o.gate, enter: !!o.enter });
            stealthOf(o); hudCommands(selectionOf(o));
        }
        if (JSON.stringify(s) !== before || JSON.stringify(s.rng) !== rng) { changed++; console.log('CHANGED', name, i); }
    }
}
console.log({ states, calls, statesChanged: changed, contentRulesChanged: JSON.stringify(content.rules) !== rules0 });
