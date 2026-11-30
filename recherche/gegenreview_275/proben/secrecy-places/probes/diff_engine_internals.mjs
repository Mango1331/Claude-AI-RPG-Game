// Engine internals the player never sees: the dice state, PULSE counters, the last turn's stored outcome with its
// trap conditionals (a rolled, not yet met trap), the Dungeon's bookkeeping. They must not move anything in the place UI.
import { foldChat, fixtures, differential } from './lib_ui.mjs';
import { listChatFiles, loadChat } from './lib_chats.mjs';
const FX = fixtures();
const M = {
    'X1 dice state (rng) and PULSE counters': (t) => { t.rng = { ...(t.rng || {}), n: (t.rng?.n || 0) + 977, seed: 'other-seed' }; t.pulse = { misses: 9, recent: ['danger', 'danger'], counts: { wild: 9, town: 9, dungeon: 9 } }; return 'rng, pulse'; },
    'X2 the last outcome holds a rolled hidden trap (conditional spring, failure) and a stop': (t) => { if (!t.last?.outcome) return false; t.last.outcome.conditionals = [...(t.last.outcome.conditionals || []), { seq: 1, kind: 'spring', condition: 'arrive', at: t.scene.at, feature: 'feat.secret', success: false, record: { roll: 99, chance: 5 } }]; t.last.outcome.auth = { ...(t.last.outcome.auth || {}), gos: [...(t.last.outcome.auth?.gos || []), { seq: 9, to: t.scene.at, stop: t.scene.at, mode: 'travel' }] }; return 'conditionals, auth.gos'; },
    'X3 Dungeon bookkeeping: booked_to, deferred renewals, clears, pass internals': (t) => { let n = 0; for (const x of Object.values(t.dungeons || {})) { x.booked_to = (x.booked_to || 0) + 5000; x.clears = [...(x.clears || []), { floor: 2, credit: 'others', turn: 1 }]; x.since = { turn: 0, minute: 0 }; n++; } return n ? `${n}` : false; },
    'X4 searches, threads he does not have, memories of others': (t) => { t.searches = [...(t.searches || []), { id: 'search.secret', at: t.scene.at, focus: ['secret', 'door'], found: false }]; return 'searches'; },
};
const STATES = [['U20@48', FX.U20.chat, 49], ['U20@30', FX.U20.chat, 31], ['s07@68', FX.SC.s07_kampf.chat, 69], ['s01@110', FX.SC.s01_stadt.chat, 111], ['s05@24', FX.SC.s05_pulse_halt.chat, 25], ['s10@88', FX.SC.s10_charakter.chat, 89], ['s09', FX.SC.s09_party.chat, 41]];
let pairs = 0, clean = 0;
const run = (name, s) => { for (const [m, fn] of Object.entries(M)) { const r = differential(s, fn); if (r.skipped) continue; pairs++; if (!r.diffs.length) { clean++; continue; } console.log(`DIFF ${name} × ${m}`); for (const d of r.diffs.slice(0, 5)) console.log('     ', d.slice(0, 300)); } };
for (const [name, chat, n] of STATES) run(name, foldChat(chat, n).state);
const files = listChatFiles();
for (let i = 0; i < files.length; i += 6) { let chat; try { chat = loadChat(files[i]); } catch { continue; } if (chat.length < 6) continue; const s = foldChat(chat).state; if (!s?.scene?.at || !s.places?.[s.scene.at] || !s.entities?.pc?.sheet || !s.meta?.started) continue; run(files[i].split('testrun_10b/')[1], s); }
console.log(`pairs ${pairs}; identical ${clean}`);
