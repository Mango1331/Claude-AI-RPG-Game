// Q1: '#go <id>' vs the typed choice (hud_roleplay) vs planned free text with the same command: all events of the player
// record compared (quote/input/input_hash/why/ms removed). Differences are printed by path.
import { content, SC, U20, foldChat, rec, runGo, runTyped, runPlanned, selectionOf, events, diff, outcome, last } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
import { rulesetOf } from '../src/content.js';
import { placeName } from '../src/v4/domain.js';
const STEP = Number(process.argv[2] || 8), ONLY = process.argv[3] || null;
const sources = [...Object.entries(SC).map(([k, v]) => ['SC:' + k, v.chat, 1e9]), ['U20', U20.chat, 6], ...CHATS.map((c) => [c, loadChat(c), c.includes('archiv') ? STEP * 6 : STEP])].filter(([n]) => !ONLY || n.includes(ONLY));
const agg = {}, ex = {};
let runs = 0, statesN = 0;
const note = (k, e) => { agg[k] = (agg[k] || 0) + 1; ex[k] ||= e; };
const t0 = Date.now();
for (const [name, chat, step] of sources) {
    const idx = [];
    for (let i = 0; i < chat.length; i++) if (!chat[i].is_user) idx.push(i);
    const picked = step >= 1e9 ? [idx.at(-1)] : idx.filter((_, k) => k % step === step - 1 || k === idx.length - 1);
    for (const i of picked) {
        const base = chat.slice(0, i + 1);
        const s = foldChat(base).state;
        if (!s?.entities?.pc?.sheet || s.mode !== 'story' || rulesetOf(s) < 2 || s.entities.pc.status === 'dead') continue;
        const t = travelOptions(s, content);
        if (t.blocked) continue;
        statesN++;
        for (const o of t.options.filter((x) => !x.disabled)) {
            const kind = o.kind === 'continue' ? 'continue' : o.enter ? 'enter' : o.gate ? 'gate' : typeof o.to !== 'string' ? 'new' : o.group;
            const tag = `${t.situation.kind}/${kind}`;
            const b = structuredClone(base);
            const typed = await runTyped(b, selectionOf(o));
            runs++;
            if (typed.calls.length) note(`${tag}: typed made calls ${typed.calls}`, `${name}@${i} ${o.key}`);
            const eb = events(b);
            if (!outcome(b)) note(`${tag}: typed no outcome: ${last(b)?.action_error || (last(b)?.command?.panels || []).join('|').slice(0, 80)}`, `${name}@${i} ${o.key}`);
            if (o.kind === 'go' && typeof o.to === 'string') {
                const a = structuredClone(base);
                await runGo(a, o.to); runs++;
                const d = diff(events(a), eb);
                if (d.length) for (const line of d) note(`${tag}: #go != typed at ${line.split(':')[0].replace(/\/\d+\//g, '/N/')}`, `${name}@${i} ${o.key}\n      ${line}`);
                else note(`${tag}: #go == typed`, '');
            }
            // planned free text with the same command (what the planner can express: type, to; a quote of the message)
            const words = o.kind === 'continue' ? 'I continue the journey' : typeof o.to !== 'string' ? (o.to.new === 'down' ? 'I go down' : 'I go on') : `I go to ${placeName(s, o.to)}`;
            const cmd = o.kind === 'continue' ? { seq: 1, type: 'journey.continue', quote: words } : { seq: 1, type: 'go', to: o.to, quote: words };
            const c = structuredClone(base);
            const pl = await runPlanned(c, words + '.', [cmd]); runs++;
            if (pl.calls.join() !== 'plan') note(`${tag}: planned calls ${pl.calls}`, `${name}@${i} ${o.key}`);
            const ec = events(c);
            const d2 = diff(ec, eb);
            if (d2.length) for (const line of d2) note(`${tag}: planned != typed at ${line.split(':')[0].replace(/\/\d+\//g, '/N/')}`, `${name}@${i} ${o.key}\n      ${line}`);
            else note(`${tag}: planned == typed`, '');
        }
    }
}
console.log({ statesN, runs, sec: Math.round((Date.now() - t0) / 1000) });
for (const k of Object.keys(agg).sort()) console.log(String(agg[k]).padStart(6), k, ex[k] ? '\n      e.g. ' + ex[k] : '');
