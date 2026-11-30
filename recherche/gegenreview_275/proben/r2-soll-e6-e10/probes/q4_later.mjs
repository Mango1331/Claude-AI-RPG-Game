// q4 (catalog §3.6 Klassenwahl, D3): "Später" of the E class choice as the pane sends it (typed development.decline of the
// class decision, hud_roleplay): what a postponement costs: a narrated turn, its PULSE roll, the offer afterwards.
import { content, SC, U20, foldChat, rec, typed, booked, outcome, out } from './lib.mjs';
let n = 0, open = 0;
for (const [id, chat] of [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['U20', U20]]) {
  for (let i = 3; i <= chat.length; i++) {
    let s; try { s = foldChat(chat, i).state; } catch { continue; }
    if (!s?.entities?.pc?.sheet || s.mode !== 'story' || s.encounter || s.pending_combat?.length) continue;
    if (chat[i - 1]?.is_user) continue;
    const cls = (s.decisions || []).find((d) => d.kind === 'class' && d.state !== 'closed');
    if (!cls) continue;
    const c = structuredClone(chat.slice(0, i));
    const t = await typed(c, { kind: 'development.decline', offer: cls.id }, { text: 'Ablehnen: Klassenwahl (Rang E)' });
    const p = outcome(c)?.auth?.pulse;
    n++; if (p?.open) open++;
    if (n <= 3 || p?.open) out(`${id}@${i}`, JSON.stringify({ action: t.r.action, calls: t.calls, booked: booked(c).map((e) => e.t), pulse: p && { rolled: p.rolled, open: p.open, reason: p.reason, kind: p.kind, exposure: p.exposure }, offerAfter: (foldChat(c).state.decisions || []).filter((d) => d.kind === 'class').map((d) => d.state ?? 'open'), turn: [s.turn, foldChat(c).state.turn] }));
  }
}
out('states with an open class choice', n, '');
out('PULSE windows opened by "Später"', open);
