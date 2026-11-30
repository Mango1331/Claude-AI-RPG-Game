// Q2: is any destination offered (open) that the GO handler then refuses? (handler on a private copy: previewCommand)
import { content, SC, U20, foldChat, selectionOf } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
import { travelOptions, travelById } from '../src/v4/travel_options.js';
import { validateActionSelection } from '../src/action_input.js';
import { previewCommand } from '../src/v4/commands.js';
import { rulesetOf } from '../src/content.js';
import { dungeonOf, trueDungeonOf, isRoom } from '../src/v4/dungeon.js';
const sources = [...CHATS.map((c) => [c, loadChat(c)]), ...Object.entries(SC).map(([k, v]) => ['SC:' + k, v.chat]), ['U20', U20.chat]];
const agg = {}, examples = {};
let states = 0, opts = 0, disabled = 0, invalid = 0, byIdMismatch = 0;
const sit = {};
for (const [name, chat] of sources) {
    for (let i = 0; i < chat.length; i++) {
        if (chat[i].is_user) continue;
        const s = foldChat(chat.slice(0, i + 1)).state;
        if (!s?.entities?.pc?.sheet || s.mode !== 'story' || rulesetOf(s) < 2 || s.entities.pc.status === 'dead') continue;
        const before = JSON.stringify(s);
        const t = travelOptions(s, content);
        if (JSON.stringify(s) !== before) console.log('STATE CHANGED by travelOptions', name, i);
        if (t.blocked) { sit['blocked:' + t.blocked] = (sit['blocked:' + t.blocked] || 0) + 1; continue; }
        states++;
        sit[t.situation.kind] = (sit[t.situation.kind] || 0) + 1;
        for (const o of t.options) {
            opts++;
            // exclusions asked in Q2
            if (typeof o.to === 'string') {
                const p = s.places[o.to];
                if (p.kind === 'realm') console.log('REALM OFFERED', name, i, o.key);
                if (p.known === 'false') console.log('DISPROVED OFFERED', name, i, o.key);
                if (isRoom(s, o.to) && dungeonOf(s, o.to) !== dungeonOf(s, s.scene.at)) console.log('ROOM OF OTHER DUNGEON OFFERED', name, i, o.key);
                if (isRoom(s, o.to) && o.group !== 'exits') console.log('ROOM AS FAR DESTINATION', name, i, o.key, o.group);
            }
            if (o.disabled) { disabled++; continue; }
            const v = validateActionSelection(selectionOf(o), s, content);
            if (!v.ok) { invalid++; console.log('OPEN OPTION NOT VALID', name, i, o.key, v.reason); continue; }
            if (o.kind === 'go' && typeof o.to === 'string') {
                const b = travelById(s, content, o.to);
                if (!b) { byIdMismatch++; console.log('NOT REACHED BY #go', name, i, o.key); }
            }
            const r = previewCommand(s, content, v.mapped.commands[0]);
            const stepKind = o.kind === 'continue' ? 'continue' : o.enter ? 'enter' : o.gate ? 'gate' : typeof o.to !== 'string' ? 'new:' + o.to.new : o.group;
            const key = `${t.situation.kind}/${stepKind} -> ${r.status}${r.reason ? ' (' + r.reason + ')' : ''}`;
            agg[key] = (agg[key] || 0) + 1;
            if (!examples[key]) examples[key] = `${name}@${i} at=${s.scene.at} ${o.key} "${o.label}": ${String(r.line || '').slice(0, 260)}`;
        }
    }
}
console.log({ states, opts, disabled, invalid, byIdMismatch, sit });
for (const k of Object.keys(agg).sort()) console.log(String(agg[k]).padStart(6), k, k.includes('authorized') ? '' : '\n         e.g. ' + examples[k]);
