// Read-only timing probe for invariant tiers: full fold, linear record pass (checkEvents on a running state),
// validateState at every user turn (incremental fold), log-level L1-L4 style scan. Never writes to the engine.
//   node tiercost.mjs <checkout>/avereth-engine <chat.jsonl>   (Ergebnis z. B. rohdaten/tier5000.json)
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
const [ENGINE, CHAT] = process.argv.slice(2);
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat, messageEvents } = await imp('src/host.js');
const { validateState } = await imp('src/validate.js');
const stateMod = await imp('src/state.js');
const { loadContentPack } = await imp('src/content.js');
const { checkEvents } = await imp('tools/replay/mechanical_invariants.mjs');
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', n), 'utf8')));
const chat = fs.readFileSync(CHAT, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const t = () => performance.now();
let a = t(); const full = foldChat(chat); const foldMs = t() - a;
const events = chat.reduce((n, m) => n + messageEvents(m).length, 0);
// linear record pass: one running state, checkEvents per message (it clones the running state once per call)
a = t(); let s = stateMod.emptyState(), recs = 0, fails = 0;
for (const [i, m] of chat.entries()) { const evs = messageEvents(m); if (!evs.length) continue; try { checkEvents({ content, state: stateMod }, s, evs, '#' + i); } catch { fails++; } recs++; for (const e of evs) stateMod.applyEvent(s, e); }
const linearMs = t() - a;
// validateState at every user turn on the running state (incremental)
a = t(); s = stateMod.emptyState(); let vs = 0, vprob = 0; let vMs = 0;
for (const m of chat) { for (const e of messageEvents(m)) stateMod.applyEvent(s, e); if (m.is_user && s.meta.started) { const b = t(); vprob += validateState(s, content).length; vMs += t() - b; vs++; } }
const incMs = t() - a;
// log-level scan (L1-L4 style): ids created once, payout once per quest, encounter end once, turn order
a = t(); const seen = new Set(), paid = new Set(); let dup = 0, lastTurn = -1;
for (const m of chat) for (const e of messageEvents(m)) { const d = e.d || {}; if (e.t === 'turn.begun') { if (!(d.turn > lastTurn)) dup++; lastTurn = d.turn; }
  const id = e.t === 'entity.created' ? d.entity?.id : e.t === 'object.created' ? d.object?.id : e.t === 'place.created' ? d.place?.id : e.t === 'quest.created' ? 'q:' + d.quest?.id : null;
  if (id) { if (seen.has(id)) dup++; seen.add(id); }
  if (e.t === 'transaction.completed' && d.from === 'guild' && d.quest) { if (paid.has(d.quest)) dup++; paid.add(d.quest); } }
const logMs = t() - a;
console.log(JSON.stringify({ chat: path.basename(path.dirname(CHAT)) + '/' + path.basename(CHAT), messages: chat.length, events, foldMs: Math.round(foldMs), foldFailures: full.failures.length,
  linearRecordPassMs: Math.round(linearMs), records: recs, recordFails: fails, validateEveryUserTurn: { states: vs, problems: vprob, validateMs: Math.round(vMs), totalMs: Math.round(incMs) }, logScanMs: Math.round(logMs), logDup: dup }));
