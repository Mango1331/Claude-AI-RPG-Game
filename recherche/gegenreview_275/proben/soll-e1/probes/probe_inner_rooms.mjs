// A known room several parts away inside the Dungeon: one GO by free text, not reachable by #go or the panel.
// User20 world at M48 (part 4); the trap of part 2 removed so that only the reach is shown.
import { content, upTo, hashGo, outcomeOf, rec, scripted, prepareGenerationAsync, foldChat, S1, S4 } from './lib.mjs';
import { travelById } from '../engine/src/v4/travel_options.js';
const base = () => { const c = upTo(48); const r = c[30].extra.avereth; r.events = r.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1')); return c; };
const a = base(); const ca = [];
const r = await hashGo(a, S1, { calls: ca });
console.log(`#go ${S1} from part 4: option=${!!travelById(foldChat(base()).state, content, S1)} action=${r?.action} error="${rec(a.at(-1)).action_error || ''}" events=${(rec(a.at(-1)).events || []).length}`);
const b = base(); const cb = [];
b.push({ mes: 'I walk back to the first gallery.', is_user: true, is_system: false, extra: {} });
await prepareGenerationAsync(b, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: S1, quote: 'I walk back to the first gallery' }] }) }], cb) });
const o = outcomeOf(b, b.length - 1);
console.log(`planned free text GO ${S1}: gos=${JSON.stringify(o.auth.gos.map((g) => [g.to, g.mode, g.stop || null]))} | ${o.actions[0].slice(0, 120)} | ${o.extra.find((l) => /THE WAY/.test(l))?.slice(0, 140)}`);
